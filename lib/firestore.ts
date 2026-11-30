import "server-only";
import { createHash } from "node:crypto";
import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore, type DocumentSnapshot } from "firebase-admin/firestore";
import { coachEmails, isCoachEmail } from "./coach-allowlist";
import { canonicalExercise, storedNamesFor, type Day, type LoggedSet } from "./training";
import type { Account, Assignment as AssignmentData, Message, Program, Store, Workout } from "./store";

const DAY = 86_400_000;
const isoNow = () => new Date().toISOString();
const keyForEmail = (email: string) => createHash("sha256").update(email).digest("hex");

type Session = { account: string; expires: number };
type StoredAccount = Account & { google_uid?: string; coach_connected_at?: string };
type StoredMessage = Message & { coach?: string };
type StoredProgram = Program & { coach: string };
type Assignment = AssignmentData & { client: string; created_at: string; program_id?: string };
type StoredWorkout = Workout & { client: string; day_name: string; exercises: string[] };

function read<T>(document: DocumentSnapshot) {
  return document.data() as T | undefined;
}

function publicAccount({ id, name, email, coach_id }: StoredAccount): Account {
  return { id, name, email, role: isCoachEmail(email) ? "coach" : "client", coach_id: coach_id ?? null };
}

function profile({ id, name, email }: StoredAccount) {
  return { id, name, email };
}

const canonicalDays = (days: Day[]) =>
  days.map((day) => ({ ...day, lifts: day.lifts.map((lift) => ({ ...lift, exercise: canonicalExercise(lift.exercise) })) }));
const canonicalSets = (sets: LoggedSet[]) => sets.map((set) => ({ ...set, exercise: canonicalExercise(set.exercise) }));

function programData({ id, name, days }: Program): Program {
  return { id, name, days: canonicalDays(days) };
}

function assignmentData(assignment: Assignment): AssignmentData {
  return { ...programData(assignment), personal: assignment.personal === true };
}

function recentWorkouts(a: Workout, b: Workout) {
  return b.completed_at.localeCompare(a.completed_at) || a.assignment_id.localeCompare(b.assignment_id) || a.day - b.day;
}

export function firebaseAdminApp() {
  const name = "bbt";
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Missing Firebase project ID.");
  if (process.env.VERCEL && (process.env.FIRESTORE_EMULATOR_HOST || process.env.FIREBASE_AUTH_EMULATOR_HOST)) {
    throw new Error("Firebase emulators cannot be enabled in the deployment.");
  }
  const credentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  return getApps().find((item) => item.name === name) ?? initializeApp({
    projectId,
    ...(process.env.FIRESTORE_EMULATOR_HOST ? {} : {
      credential: credentials ? cert(JSON.parse(credentials)) : applicationDefault(),
    }),
  }, name);

}

export function firestoreStore(): Store {
  const db = getFirestore(firebaseAdminApp());
  const accounts = db.collection("accounts");
  const emails = db.collection("accountEmails");
  const sessions = db.collection("googleSessions");
  const identities = db.collection("googleIdentities");
  const programs = db.collection("programs");
  const assignments = db.collection("assignments");
  const workouts = db.collection("workouts");
  const messages = db.collection("messages");

  return {
    googleAccount(identity, newId) {
      const identityRef = identities.doc(identity.uid);
      const emailRef = emails.doc(keyForEmail(identity.email));
      return db.runTransaction(async (transaction) => {
        const [providerIndex, emailIndex] = await transaction.getAll(identityRef, emailRef);
        const provider = read<{ id: string }>(providerIndex);
        const byEmail = read<{ id: string }>(emailIndex);
        if (provider && byEmail && provider.id !== byEmail.id) return undefined;
        const id = provider?.id ?? byEmail?.id ?? newId;
        const accountRef = accounts.doc(id);
        const old = read<StoredAccount>(await transaction.get(accountRef));
        if (old?.google_uid && old.google_uid !== identity.uid) return undefined;
        const account = publicAccount({
          id, email: identity.email, name: identity.name,
          role: "client", coach_id: old?.coach_id ?? null,
        });
        if (account.role === "coach") account.coach_id = null;
        if (old && old.email !== account.email) transaction.delete(emails.doc(keyForEmail(old.email)));
        transaction.set(accountRef, { ...account, google_uid: identity.uid, password: FieldValue.delete() }, { merge: true });
        transaction.set(identityRef, { id });
        transaction.set(emailRef, { id });
        return account;
      });
    },
    async coaches() {
      const emailsAllowed = coachEmails();
      if (!emailsAllowed.length) return [];
      const snapshots = await db.getAll(...emailsAllowed.map((email) => emails.doc(keyForEmail(email))));
      const refs = snapshots.flatMap((doc) => {
        const entry = read<{ id: string }>(doc);
        return entry ? [accounts.doc(entry.id)] : [];
      });
      if (!refs.length) return [];
      return (await db.getAll(...refs)).flatMap((doc) => {
        const account = read<StoredAccount>(doc);
        return account?.google_uid && isCoachEmail(account.email) ? [profile(account)] : [];
      }).sort((a, b) => a.name.localeCompare(b.name) || a.email.localeCompare(b.email));
    },
    async coachProfile(id) {
      const account = read<StoredAccount>(await accounts.doc(id).get());
      return account && isCoachEmail(account.email) ? profile(account) : undefined;
    },
    connectCoach(client, coach) {
      const clientRef = accounts.doc(client);
      return db.runTransaction(async (transaction) => {
        const [clientDoc, coachDoc] = await transaction.getAll(clientRef, accounts.doc(coach));
        const user = read<StoredAccount>(clientDoc);
        const trainer = read<StoredAccount>(coachDoc);
        if (!user || isCoachEmail(user.email) || !trainer?.google_uid || !isCoachEmail(trainer.email)) return false;
        if (user.coach_id === coach) return true;
        if (user.coach_id) {
          const existingCoach = read<StoredAccount>(await transaction.get(accounts.doc(user.coach_id)));
          if (existingCoach && isCoachEmail(existingCoach.email)) return false;
        }
        transaction.update(clientRef, { coach_id: coach, coach_connected_at: isoNow() });
        return true;
      });
    },
    async accountForSession(token) {
      const session = read<Session>(await sessions.doc(token).get());
      if (!session || session.expires <= Date.now()) return undefined;
      const account = read<StoredAccount>(await accounts.doc(session.account).get());
      return account?.google_uid ? publicAccount(account) : undefined;
    },
    async createSession(token, account) {
      await sessions.doc(token).create({ account, expires: Date.now() + 30 * DAY });
    },
    async revokeSession(token) {
      await sessions.doc(token).delete();
    },
    async clients(coach) {
      const snapshot = await accounts.where("coach_id", "==", coach).select("id", "name", "email").get();
      return snapshot.docs.map((doc) => read<StoredAccount>(doc)!)
        .filter((account) => !isCoachEmail(account.email)).map(profile)
        .sort((a, b) => a.name.localeCompare(b.name) || a.email.localeCompare(b.email));
    },
    async ownsClient(coach, client) {
      const account = read<StoredAccount>(await accounts.doc(client).get());
      return Boolean(account && !isCoachEmail(account.email) && account.coach_id === coach);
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
    savePersonalWorkout(client, workout, sets) {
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
        return { assignment_id, day, sets: canonicalSets(sets), completed_at };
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
        .where("exercises", "array-contains-any", storedNamesFor(exercise)).get();
      return snapshot.docs.map((doc) => read<StoredWorkout>(doc)!).sort(recentWorkouts)
        .flatMap(({ completed_at, day_name, sets }) => canonicalSets(sets).filter((set) => set.exercise === exercise)
          .map((logged_set) => ({ completed_at, day_name, logged_set }))).slice(0, 24);
    },
    async messages(client, coach) {
      const [clientDoc, snapshot] = await Promise.all([
        accounts.doc(client).get(), messages.where("client", "==", client).get(),
      ]);
      const user = read<StoredAccount>(clientDoc);
      if (user?.coach_id !== coach) return [];
      return snapshot.docs.flatMap((doc) => {
        const { id, sender_id, sender, body, created_at, coach: senderCoach } = read<StoredMessage>(doc)!;
        const sameThread = senderCoach === coach || (!senderCoach && !user.coach_connected_at);
        return sameThread ? [{ id, sender_id, sender, body, created_at }] : [];
      }).sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
    },
    async send(client, coach, message) {
      await messages.doc(message.id).create({ ...message, client, coach, created_at: isoNow() });
    },
  };
}
