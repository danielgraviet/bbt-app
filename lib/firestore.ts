import "server-only";
import { createHash } from "node:crypto";
import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, type DocumentSnapshot } from "firebase-admin/firestore";
import type { Account, Assignment as AssignmentData, Credentials, Message, Program, Store, Workout } from "./store";

const DAY = 86_400_000;
const isoNow = () => new Date().toISOString();
const keyForEmail = (email: string) => createHash("sha256").update(email).digest("hex");

type Session = { account: string; expires: number };
type Invitation = { coach: string; email: string; expires: number };
type StoredProgram = Program & { coach: string };
type Assignment = AssignmentData & { client: string; created_at: string; program_id?: string };
type StoredWorkout = Workout & { client: string; day_name: string; exercises: string[] };

function read<T>(document: DocumentSnapshot) {
  return document.data() as T | undefined;
}

function publicAccount({ id, name, email, role, coach_id }: Credentials): Account {
  return { id, name, email, role, coach_id };
}

function programData({ id, name, days }: Program): Program {
  return { id, name, days };
}

function assignmentData(assignment: Assignment): AssignmentData {
  return { ...programData(assignment), personal: assignment.personal === true };
}

function recentWorkouts(a: Workout, b: Workout) {
  return b.completed_at.localeCompare(a.completed_at) || a.assignment_id.localeCompare(b.assignment_id) || a.day - b.day;
}

export function firestoreStore(): Store {
  const name = "bbt";
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Missing Firebase project ID.");
  if (process.env.VERCEL && process.env.FIRESTORE_EMULATOR_HOST) {
    throw new Error("Remove FIRESTORE_EMULATOR_HOST from the deployment.");
  }
  const credentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const app = getApps().find((item) => item.name === name) ?? initializeApp({
    projectId,
    ...(process.env.FIRESTORE_EMULATOR_HOST ? {} : {
      credential: credentials ? cert(JSON.parse(credentials)) : applicationDefault(),
    }),
  }, name);

  const db = getFirestore(app);
  const accounts = db.collection("accounts");
  const emails = db.collection("accountEmails");
  const sessions = db.collection("sessions");
  const invitations = db.collection("invitations");
  const programs = db.collection("programs");
  const assignments = db.collection("assignments");
  const workouts = db.collection("workouts");
  const messages = db.collection("messages");
  const coachRef = db.doc("settings/coach");

  return {
    async coach() {
      return read<{ id: string }>(await coachRef.get())?.id;
    },
    async credentials(email) {
      const entry = read<{ id: string }>(await emails.doc(keyForEmail(email)).get());
      return entry ? read<Credentials>(await accounts.doc(entry.id).get()) : undefined;
    },
    async accountForSession(token) {
      const session = read<Session>(await sessions.doc(token).get());
      if (!session || session.expires <= Date.now()) return undefined;
      const account = read<Credentials>(await accounts.doc(session.account).get());
      return account && publicAccount(account);
    },
    async createSession(token, account) {
      await sessions.doc(token).create({ account, expires: Date.now() + 30 * DAY });
    },
    async revokeSession(token) {
      await sessions.doc(token).delete();
    },
    createCoach(account) {
      const emailRef = emails.doc(keyForEmail(account.email));
      return db.runTransaction(async (transaction) => {
        const [coach, email] = await transaction.getAll(coachRef, emailRef);
        if (coach.exists || email.exists) return false;
        transaction.create(coachRef, { id: account.id });
        transaction.create(emailRef, { id: account.id });
        transaction.create(accounts.doc(account.id), account);
        return true;
      });
    },
    createClient(account, token) {
      const inviteRef = invitations.doc(token);
      const emailRef = emails.doc(keyForEmail(account.email));
      return db.runTransaction(async (transaction) => {
        const [invitation, email] = await transaction.getAll(inviteRef, emailRef);
        const invite = read<Invitation>(invitation);
        if (!invite || invite.expires <= Date.now() || invite.email !== account.email || email.exists) return false;
        transaction.delete(inviteRef);
        transaction.create(emailRef, { id: account.id });
        transaction.create(accounts.doc(account.id), { ...account, coach_id: invite.coach });
        return true;
      });
    },
    async invite(token, coach, email) {
      await invitations.doc(token).create({ coach, email, expires: Date.now() + 7 * DAY });
    },
    async clients(coach) {
      const snapshot = await accounts.where("coach_id", "==", coach).select("id", "name", "email").get();
      return snapshot.docs.map((doc) => doc.data() as Pick<Account, "id" | "name" | "email">)
        .sort((a, b) => a.name.localeCompare(b.name) || a.email.localeCompare(b.email));
    },
    async ownsClient(coach, client) {
      const account = read<Credentials>(await accounts.doc(client).get());
      return account?.role === "client" && account.coach_id === coach;
    },
    async programs(coach) {
      const snapshot = await programs.where("coach", "==", coach).get();
      return snapshot.docs.map((doc) => programData(read<StoredProgram>(doc)!))
        .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
    },
    async createProgram(coach, program) {
      await programs.doc(program.id).create({ ...program, coach });
    },
    updateProgram(coach, program) {
      const ref = programs.doc(program.id);
      return db.runTransaction(async (transaction) => {
        const previous = read<StoredProgram>(await transaction.get(ref));
        if (previous?.coach !== coach) return false;
        transaction.update(ref, { name: program.name, days: program.days });
        return true;
      });
    },
    assign(coach, client, program, assignment) {
      const ref = assignments.doc(assignment);
      return db.runTransaction(async (transaction) => {
        const [storedProgram, existing] = await transaction.getAll(programs.doc(program), ref);
        const template = read<StoredProgram>(storedProgram);
        if (template?.coach !== coach) return false;
        const previous = read<Assignment>(existing);
        if (previous) return previous.client === client && previous.program_id === program;
        transaction.create(ref, {
          ...programData(template), id: assignment, program_id: program, client, created_at: isoNow(),
        });
        return true;
      });
    },
    async assignments(client) {
      const snapshot = await assignments.where("client", "==", client).get();
      return snapshot.docs.map((doc) => read<Assignment>(doc)!)
        .sort((a, b) => b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id))
        .map(assignmentData);
    },
    async assignment(client, id) {
      const assignment = read<Assignment>(await assignments.doc(id).get());
      return assignment?.client === client ? assignmentData(assignment) : undefined;
    },
    savePersonalWorkout(client, _coach, workout, sets) {
      const assignment = assignments.doc(workout.id);
      const log = workouts.doc(`${workout.id}-0`);
      return db.runTransaction(async (transaction) => {
        const [current, previous] = await transaction.getAll(assignment, log);
        const data = read<Assignment>(current);
        if (data && (!data.personal || data.client !== client)) return false;
        const now = isoNow();
        transaction.set(assignment, { ...workout, personal: true, client, created_at: data?.created_at ?? now });
        transaction.set(log, {
          client, assignment_id: workout.id, day: 0, day_name: workout.days[0].name, sets,
          exercises: [...new Set(sets.map((set) => set.exercise))],
          completed_at: read<StoredWorkout>(previous)?.completed_at ?? now,
        });
        return true;
      });
    },
    async workouts(client) {
      const snapshot = await workouts.where("client", "==", client).get();
      return snapshot.docs.map((doc) => {
        const { assignment_id, day, sets, completed_at } = read<StoredWorkout>(doc)!;
        return { assignment_id, day, sets, completed_at };
      }).sort(recentWorkouts);
    },
    async log(client, assignment, day, dayName, sets) {
      const ref = workouts.doc(`${assignment}-${day}`);
      await db.runTransaction(async (transaction) => {
        const previous = read<StoredWorkout>(await transaction.get(ref));
        transaction.set(ref, {
          client, assignment_id: assignment, day, day_name: dayName, sets,
          exercises: [...new Set(sets.map((set) => set.exercise))],
          completed_at: previous?.completed_at ?? isoNow(),
        });
      });
    },
    async history(client, exercise) {
      const snapshot = await workouts.where("client", "==", client)
        .where("exercises", "array-contains", exercise).get();
      return snapshot.docs.map((doc) => read<StoredWorkout>(doc)!).sort(recentWorkouts)
        .flatMap(({ completed_at, day_name, sets }) => sets.filter((set) => set.exercise === exercise)
          .map((logged_set) => ({ completed_at, day_name, logged_set }))).slice(0, 24);
    },
    async messages(client) {
      const snapshot = await messages.where("client", "==", client).get();
      return snapshot.docs.map((doc) => {
        const { id, sender_id, sender, body, created_at } = read<Message>(doc)!;
        return { id, sender_id, sender, body, created_at };
      }).sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
    },
    async send(client, message) {
      await messages.doc(message.id).create({ ...message, client, created_at: isoNow() });
    },
  };
}
