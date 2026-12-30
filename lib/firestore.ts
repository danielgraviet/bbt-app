import "server-only";
import { createHash } from "node:crypto";
import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore, type DocumentSnapshot } from "firebase-admin/firestore";
import { coachEmailKeys, isCoachEmail } from "./coach-allowlist";
import { canonicalExercise, dayPrescription, sameSupersetColors, storedNamesFor, withSupersetColors, type Day, type LoggedSet } from "./training";
import type { Account, Assignment as AssignmentData, Invite, Message, Program, QueueItem, Store, Unread, Workout } from "./store";

const DAY = 86_400_000;
const isoNow = () => new Date().toISOString();
const keyForEmail = (email: string) => createHash("sha256").update(email).digest("hex");

type StoredInvite = Invite & { coach: string };
const inviteAssignmentId = (program: string, client: string) => {
  const hex = createHash("sha256").update(`invite:${program}:${client}`).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
};
type Session = { account: string; expires: number };
/**
 * self_of marks a coach's own client profile (their "client view"): a separate account, with no Google sign-in of its own,
 * whose coach is that coach. It shares the coach's name and email but is always a client.
 */
type StoredAccount = Account & { google_uid?: string; coach_connected_at?: string; self_of?: string };
/** unread_by holds the recipient's account id until they open the thread; messages sent before badges have none. */
type StoredMessage = Message & { coach?: string; client?: string; unread_by?: string };
type StoredProgram = Program & { coach: string };
type Assignment = AssignmentData & { client: string; created_at: string; program_id?: string };
/**
 * done_at is when the workout first counted as done; review_coach holds the coach id while it waits for that coach to open it.
 * Workouts done before badges shipped have neither, so they never show up as new.
 */
type StoredWorkout = Workout & {
  client: string; day_name: string; exercises: string[]; done_at?: string; review_coach?: string;
  /** When the client last saved this workout. Missing on workouts saved before auto-finish existed. */
  saved_at?: string;
  /** The coach id while the workout is partly logged and not yet finished, so the coach's app can auto-finish it. */
  open_coach?: string;
};

/**
 * Clients often skip logging accessories and never tap Finish, so a partly logged workout finishes by itself
 * once this long has passed since its last save, or as soon as the client saves a different assigned workout.
 * Long enough that nobody is still mid-session.
 */
const AUTO_FINISH_AFTER = 3 * 3_600_000;
const isOpen = (workout: StoredWorkout) => !workout.finished_at && !workout.done_at && workout.sets.length > 0;

function read<T>(document: DocumentSnapshot) {
  return document.data() as T | undefined;
}

function publicAccount({ id, name, email, coach_id, self_of }: StoredAccount): Account {
  return { id, name, email, role: !self_of && isCoachEmail(email) ? "coach" : "client", coach_id: coach_id ?? null };
}

/** True for accounts that can sit on a coach's roster: regular clients and a coach's own client profile. */
function isClientRecord(account: Pick<StoredAccount, "email" | "self_of" | "coach_id">) {
  return account.self_of ? account.self_of === account.coach_id : !isCoachEmail(account.email);
}

/** Stable id of a coach's own client profile. */
function selfClientId(coach: string) {
  const hex = createHash("sha256").update(`self-client:${coach}`).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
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
  const invites = db.collection("clientInvites");
  const templateAdds = db.collection("templateAdds");
  const clientReports = db.collection("clientReports");

  /**
   * Finishes the partly logged workouts among docs whose last save is AUTO_FINISH_AFTER old (or all of them with now),
   * dated at their last save, and sends them to the coach's review queue. Workouts saved before auto-finish existed
   * are only marked finished, so old sessions don't flood the queue. Returns true if anything changed.
   */
  async function autoFinish(docs: DocumentSnapshot[], now = false) {
    const stale = (workout: StoredWorkout) =>
      isOpen(workout) && (now || Date.now() - Date.parse(workout.saved_at ?? workout.completed_at) >= AUTO_FINISH_AFTER);
    const candidates = docs.filter((doc) => { const workout = read<StoredWorkout>(doc); // Self-logged workouts never get swaps or saved_at; skip them without a read. Assigned logs saved before
      // swaps existed (early December 2026) are skipped too.
      return workout && ("swaps" in workout || workout.saved_at) && stale(workout); });
    let changed = false;
    for (const doc of candidates) {
      changed = await db.runTransaction(async (transaction) => {
        // Re-read so a save that lands meanwhile (the client came back to it) is never finished out from under them.
        const workout = read<StoredWorkout>(await transaction.get(doc.ref));
        if (!workout || !stale(workout)) return false;
        // Self-logged workouts share this collection but have no Finish step or review.
        const program = read<Assignment>(await transaction.get(assignments.doc(workout.assignment_id)));
        if (!program || program.personal) return false;
        const at = workout.saved_at ?? workout.completed_at;
        transaction.update(doc.ref, {
          finished_at: at, done_at: at, auto_finished: true, open_coach: FieldValue.delete(),
          ...(workout.saved_at && workout.open_coach && !workout.review_coach ? { review_coach: workout.open_coach } : {}),
        });
        return true;
      }) || changed;
    }
    return changed;
  }

  async function autoFinishForCoach(coach: string) {
    await autoFinish((await workouts.where("open_coach", "==", coach).get()).docs);
  }

  return {
    googleAccount(identity, newId) {
      const identityRef = identities.doc(identity.uid);
      const emailRef = emails.doc(keyForEmail(identity.email));
      const inviteRef = invites.doc(keyForEmail(identity.email));
      return db.runTransaction(async (transaction) => {
        const [providerIndex, emailIndex, inviteDoc] = await transaction.getAll(identityRef, emailRef, inviteRef);
        const provider = read<{ id: string }>(providerIndex);
        const byEmail = read<{ id: string }>(emailIndex);
        const invite = read<StoredInvite>(inviteDoc);
        if (provider && byEmail && provider.id !== byEmail.id) return undefined;
        const id = provider?.id ?? byEmail?.id ?? newId;
        const accountRef = accounts.doc(id);
        const old = read<StoredAccount>(await transaction.get(accountRef));
        if (old?.google_uid && old.google_uid !== identity.uid) return undefined;
        const invitedProgram = invite?.program
          ? read<StoredProgram>(await transaction.get(programs.doc(invite.program)))
          : undefined;
        const account = publicAccount({
          id, email: identity.email, name: identity.name,
          role: "client", coach_id: old?.coach_id ?? null,
        });
        if (account.role === "coach") account.coach_id = null;
        const joinsInvitingCoach = Boolean(invite && account.role === "client" && !account.coach_id);
        if (joinsInvitingCoach) account.coach_id = invite!.coach;
        if (invite) transaction.delete(inviteRef);
        if (joinsInvitingCoach && invitedProgram?.coach === invite!.coach) {
          const assignment = inviteAssignmentId(invitedProgram.id, id);
          transaction.set(assignments.doc(assignment), {
            ...programData(invitedProgram), id: assignment, program_id: invitedProgram.id, client: id, created_at: isoNow(),
          });
        }
        if (old && old.email !== account.email) transaction.delete(emails.doc(keyForEmail(old.email)));
        transaction.set(accountRef, {
          ...account, google_uid: identity.uid, password: FieldValue.delete(),
          ...(joinsInvitingCoach ? { coach_connected_at: isoNow() } : {}),
        }, { merge: true });
        transaction.set(identityRef, { id });
        transaction.set(emailRef, { id });
        return account;
      });
    },
    async coaches() {
      const keysAllowed = coachEmailKeys();
      if (!keysAllowed.length) return [];
      const snapshots = await db.getAll(...keysAllowed.map((key) => emails.doc(key)));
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
    async selfClient(coach) {
      const ref = accounts.doc(selfClientId(coach.id));
      const stored = read<StoredAccount>(await ref.get());
      const wanted = { id: ref.id, name: coach.name, email: coach.email, role: "client" as const, coach_id: coach.id, self_of: coach.id };
      if (!stored || stored.name !== wanted.name || stored.email !== wanted.email || stored.coach_id !== coach.id || stored.self_of !== coach.id) {
        await ref.set({ ...wanted, ...(stored ? {} : { coach_connected_at: isoNow() }) }, { merge: true });
      }
      return publicAccount(wanted);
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
      const snapshot = await accounts.where("coach_id", "==", coach).select("id", "name", "email", "coach_id", "self_of").get();
      return snapshot.docs.map((doc) => read<StoredAccount>(doc)!)
        .filter(isClientRecord).map(profile)
        .sort((a, b) => a.name.localeCompare(b.name) || a.email.localeCompare(b.email));
    },
    addClient(coach, name, email) {
      const key = keyForEmail(email);
      const inviteRef = invites.doc(key);
      return db.runTransaction(async (transaction) => {
        if (isCoachEmail(email)) return "is-coach" as const;
        const [emailIndex, existingInvite] = await transaction.getAll(emails.doc(key), inviteRef);
        const entry = read<{ id: string }>(emailIndex);
        const accountRef = entry ? accounts.doc(entry.id) : undefined;
        const user = accountRef ? read<StoredAccount>(await transaction.get(accountRef)) : undefined;
        if (accountRef && user?.google_uid) {
          if (user.coach_id === coach) return "linked" as const;
          if (user.coach_id) {
            const current = read<StoredAccount>(await transaction.get(accounts.doc(user.coach_id)));
            if (current && isCoachEmail(current.email)) return "has-coach" as const;
          }
          transaction.update(accountRef, { coach_id: coach, coach_connected_at: isoNow() });
          if (existingInvite.exists) transaction.delete(inviteRef);
          return "linked" as const;
        }
        const pending = read<StoredInvite>(existingInvite);
        if (pending && pending.coach !== coach) return "has-coach" as const;
        transaction.set(inviteRef, { name, email, coach, created_at: pending?.created_at ?? isoNow() });
        return "invited" as const;
      });
    },
    async invites(coach) {
      const snapshot = await invites.where("coach", "==", coach).get();
      return snapshot.docs.map((doc) => {
        const { name, email, created_at, program } = read<StoredInvite>(doc)!;
        return { name, email, created_at, ...(program ? { program } : {}) };
      }).sort((a, b) => a.name.localeCompare(b.name) || a.email.localeCompare(b.email));
    },
    async cancelInvite(coach, email) {
      const ref = invites.doc(keyForEmail(email));
      await db.runTransaction(async (transaction) => {
        const invite = read<StoredInvite>(await transaction.get(ref));
        if (invite?.coach === coach) transaction.delete(ref);
      });
    },
    removeClient(coach, client) {
      const ref = accounts.doc(client);
      return db.runTransaction(async (transaction) => {
        const user = read<StoredAccount>(await transaction.get(ref));
        if (!user || user.self_of || !isClientRecord(user) || user.coach_id !== coach) return false;
        const inviteRef = invites.doc(keyForEmail(user.email.toLowerCase()));
        const invite = read<StoredInvite>(await transaction.get(inviteRef));
        if (invite?.coach === coach) transaction.delete(inviteRef);
        transaction.update(ref, { coach_id: FieldValue.delete(), coach_connected_at: FieldValue.delete() });
        return true;
      });
    },
    setInviteProgram(coach, email, program) {
      const ref = invites.doc(keyForEmail(email));
      return db.runTransaction(async (transaction) => {
        const [inviteDoc, programDoc] = await transaction.getAll(ref, programs.doc(program));
        const invite = read<StoredInvite>(inviteDoc);
        if (invite?.coach !== coach || read<StoredProgram>(programDoc)?.coach !== coach) return false;
        transaction.update(ref, { program });
        return true;
      });
    },
    async ownsClient(coach, client) {
      const account = read<StoredAccount>(await accounts.doc(client).get());
      return Boolean(account && isClientRecord(account) && account.coach_id === coach);
    },
    async programs(coach) {
      const snapshot = await programs.where("coach", "==", coach).get();
      return snapshot.docs.map((doc) => programData(read<StoredProgram>(doc)!))
        .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
    },
    async createProgram(coach, program) {
      await programs.doc(program.id).create({ ...program, coach });
    },
    async claimTemplateAdd(coach, key) {
      try {
        await templateAdds.doc(key).create({ coach, created_at: FieldValue.serverTimestamp() });
        return true;
      } catch (error) {
        // 6 = ALREADY_EXISTS: this template was added for this coach before.
        if ((error as { code?: number }).code === 6) return false;
        throw error;
      }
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
    deleteProgram(coach, program) {
      const ref = programs.doc(program);
      return db.runTransaction(async (transaction) => {
        const previous = read<StoredProgram>(await transaction.get(ref));
        if (previous?.coach !== coach) return false;
        transaction.delete(ref);
        return true;
      });
    },
    applySupersetColors(coach, program, source) {
      const ref = programs.doc(program);
      return db.runTransaction(async (transaction) => {
        const stored = read<StoredProgram>(await transaction.get(ref));
        if (stored?.coach !== coach) return false;
        const copies = await transaction.get(assignments.where("program_id", "==", program));
        transaction.update(ref, { days: withSupersetColors(stored.days, source) });
        let updated = 0;
        for (const doc of copies.docs) {
          const copy = read<Assignment>(doc)!;
          const days = withSupersetColors(copy.days, source);
          if (sameSupersetColors(days, copy.days)) continue;
          transaction.update(doc.ref, { days });
          updated += 1;
        }
        return updated;
      });
    },
    upgradeTemplateProgram(coach, program, isOld, days) {
      const ref = programs.doc(program);
      return db.runTransaction(async (transaction) => {
        const stored = read<StoredProgram>(await transaction.get(ref));
        if (stored?.coach !== coach || !isOld(stored.days)) return false;
        const copies = (await transaction.get(assignments.where("program_id", "==", program))).docs
          .map((doc) => ({ ref: doc.ref, copy: read<Assignment>(doc)! }))
          .filter(({ copy }) => isOld(copy.days));
        const changed = (copy: Assignment) => days.flatMap((day, i) => copy.days[i] &&
          JSON.stringify(dayPrescription(day)) === JSON.stringify(dayPrescription(copy.days[i])) ? [] : [i]);
        const updates = [];
        for (const item of copies) {
          const indexes = changed(item.copy);
          const logs = indexes.length ? await transaction.getAll(...indexes.map((i) => workouts.doc(`${item.copy.id}-${i}`))) : [];
          const logged = new Set(indexes.filter((_, n) => logs[n].exists));
          if (!logged.size) { updates.push({ ref: item.ref, days }); continue; }
          // Days the client already logged keep the prescription they were logged against; the rest update.
          // A change in the number of days could shift logged days, so such copies are left alone.
          if (days.length !== item.copy.days.length) continue;
          updates.push({ ref: item.ref, days: days.map((day, i) => logged.has(i) ? item.copy.days[i] : day) });
        }
        transaction.update(ref, { days });
        for (const update of updates) transaction.update(update.ref, { days: update.days });
        return updates.length;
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
    async assignedPrograms(client) {
      const snapshot = await assignments.where("client", "==", client).select("program_id").get();
      return snapshot.docs.flatMap((doc) => read<{ program_id?: string }>(doc)?.program_id ?? []);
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
    savePersonalWorkout(client, workout, sets, notes) {
      const assignment = assignments.doc(workout.id);
      const log = workouts.doc(`${workout.id}-0`);
      return db.runTransaction(async (transaction) => {
        const [current, previous] = await transaction.getAll(assignment, log);
        const data = read<Assignment>(current);
        if (data && (!data.personal || data.client !== client)) return false;
        const now = isoNow();
        transaction.set(assignment, { ...workout, personal: true, client, created_at: data?.created_at ?? now });
        transaction.set(log, {
          client, assignment_id: workout.id, day: 0, day_name: workout.days[0].name, sets, notes,
          exercises: [...new Set(sets.map((set) => set.exercise))],
          completed_at: read<StoredWorkout>(previous)?.completed_at ?? now,
        });
        return true;
      });
    },
    async workouts(client) {
      let snapshot = await workouts.where("client", "==", client).get();
      if (await autoFinish(snapshot.docs)) snapshot = await workouts.where("client", "==", client).get();
      return snapshot.docs.map((doc) => {
        const { assignment_id, day, sets, notes, swaps, completed_at, finished_at, review_coach } = read<StoredWorkout>(doc)!;
        return {
          assignment_id, day, sets: canonicalSets(sets), notes: notes ?? [], completed_at,
          ...(swaps?.length ? { swaps: swaps.map((swap) => ({ ...swap, exercise: canonicalExercise(swap.exercise) })) } : {}),
          ...(finished_at ? { finished_at } : {}), ...(review_coach ? { needs_review: true } : {}),
        };
      }).sort(recentWorkouts);
    },
    async log(client, coach, assignment, day, dayName, prescribedSets, notes, swaps, finish, isComplete) {
      const ref = workouts.doc(`${assignment}-${day}`);
      const editedFinished = await db.runTransaction(async (transaction) => {
        const previous = read<StoredWorkout>(await transaction.get(ref));
        // A save that sends no swaps (e.g. from a page loaded before swaps existed) keeps the saved ones,
        // and sets are always stored under the exercise actually done, so history and e1RM follow it.
        const liftSwaps = swaps ?? previous?.swaps ?? [];
        const sets = prescribedSets.map((set) => {
          const swap = liftSwaps.find((item) => item.lift === set.lift);
          return swap ? { ...set, exercise: swap.exercise } : set;
        });
        // Once finished, a workout stays finished: later auto-saves of edits keep the original finish time.
        const finished_at = previous?.finished_at ?? (finish ? isoNow() : undefined);
        // A workout that was already done before (including before badges existed) is never flagged again.
        const wasDone = Boolean(previous && (previous.done_at || previous.finished_at || isComplete(previous.sets)));
        const newlyDone = !wasDone && (finish || isComplete(sets));
        const done_at = previous?.done_at ?? (newlyDone ? isoNow() : undefined);
        const review_coach = previous?.review_coach ?? (newlyDone && coach ? coach : undefined);
        const now = isoNow();
        const open = !finished_at && !done_at && sets.length > 0;
        transaction.set(ref, {
          client, assignment_id: assignment, day, day_name: dayName, sets,
          // A save that sends no notes (e.g. from a page loaded before notes existed) keeps the saved ones.
          notes: notes ?? previous?.notes ?? [],
          swaps: liftSwaps,
          exercises: [...new Set(sets.map((set) => set.exercise))],
          completed_at: previous?.completed_at ?? isoNow(),
          ...(finished_at ? { finished_at } : {}),
          ...(done_at ? { done_at } : {}),
          ...(review_coach ? { review_coach } : {}),
          saved_at: now,
          ...(open && coach ? { open_coach: coach } : {}),
        });
        return Boolean(previous?.finished_at || previous?.done_at);
      });
      // Logging a new assigned workout means the client has moved on from any other partly logged one.
      // Editing an already finished workout (e.g. fixing last week's numbers) doesn't count.
      if (editedFinished) return;
      const others = await workouts.where("client", "==", client).get();
      await autoFinish(others.docs.filter((doc) => doc.id !== ref.id), true);
    },
    async history(client, exercise, all = false) {
      const snapshot = await workouts.where("client", "==", client)
        .where("exercises", "array-contains-any", storedNamesFor(exercise)).get();
      // Whole sessions only (newest 12, or all for PRs), sets in the order they were done, so a day is never cut in half.
      const sessions = snapshot.docs.map((doc) => read<StoredWorkout>(doc)!).sort(recentWorkouts)
        .map((workout) => ({ workout, sets: canonicalSets(workout.sets).filter((set) => set.exercise === exercise)
          .sort((a, b) => a.lift - b.lift || a.set - b.set) }))
        .filter(({ sets }) => sets.length).slice(0, all ? undefined : 12);
      // Notes only for the recent list; PR's reads every session and shows none. Coach notes come from the prescription
      // the client was given (the assigned copy), at the same exercise position the sets were logged under.
      const programIds = all ? [] : [...new Set(sessions.map(({ workout }) => workout.assignment_id))];
      const programDocs = programIds.length ? await db.getAll(...programIds.map((id) => assignments.doc(id))) : [];
      const programsById = new Map(programDocs.map((doc) => [doc.id, read<Assignment>(doc)]));
      const join = (texts: (string | undefined)[]) => [...new Set(texts.map((text) => text?.trim()).filter(Boolean))].join(" · ") || undefined;
      return sessions.flatMap(({ workout: { assignment_id, day, day_name, completed_at, notes }, sets }) => {
        const lifts = [...new Set(sets.map((set) => set.lift))];
        const program = programsById.get(assignment_id);
        const client_note = all ? undefined : join(lifts.map((lift) => notes?.find((note) => note.lift === lift)?.text));
        const coach_note = all || !program || program.client !== client || program.personal ? undefined
          : join(lifts.map((lift) => program.days[day]?.lifts[lift]?.note));
        return sets.map((logged_set) => ({ completed_at, day_name, logged_set,
          ...(client_note ? { client_note } : {}), ...(coach_note ? { coach_note } : {}) }));
      });
    },
    async messages(client, coach) {
      const [clientDoc, snapshot] = await Promise.all([
        accounts.doc(client).get(), messages.where("client", "==", client).get(),
      ]);
      const user = read<StoredAccount>(clientDoc);
      if (user?.coach_id !== coach) return [];
      return snapshot.docs.flatMap((doc) => {
        const { id, sender_id, sender, body, created_at, ref, coach: senderCoach } = read<StoredMessage>(doc)!;
        const sameThread = senderCoach === coach || (!senderCoach && !user.coach_connected_at);
        return sameThread ? [{ id, sender_id, sender, body, created_at, ...(ref ? { ref } : {}) }] : [];
      }).sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
    },
    async send(client, coach, recipient, message) {
      await messages.doc(message.id).create({ ...message, client, coach, unread_by: recipient, created_at: isoNow() });
    },
    async unread(account) {
      const result: Unread = { messages: 0, workouts: 0, clients: {} };
      const unreadMessages = messages.where("unread_by", "==", account.id).select("client", "coach").get();
      if (account.role === "client") {
        // Only messages from the coach the client is connected to now.
        result.messages = (await unreadMessages).docs
          .filter((doc) => read<StoredMessage>(doc)!.coach === account.coach_id).length;
        return result;
      }
      await autoFinishForCoach(account.id);
      const [roster, messageDocs, workoutDocs] = await Promise.all([
        accounts.where("coach_id", "==", account.id).select("email", "coach_id", "self_of").get(),
        unreadMessages,
        workouts.where("review_coach", "==", account.id).select("client").get(),
      ]);
      const clients = new Set(roster.docs.filter((doc) => isClientRecord(read<StoredAccount>(doc)!)).map((doc) => doc.id));
      const entry = (client: string) => result.clients[client] ??= { messages: 0, workouts: 0 };
      for (const doc of messageDocs.docs) {
        const { client, coach } = read<StoredMessage>(doc)!;
        if (!client || coach !== account.id || !clients.has(client)) continue;
        entry(client).messages += 1;
        result.messages += 1;
      }
      for (const doc of workoutDocs.docs) {
        const { client } = read<StoredWorkout>(doc)!;
        if (!clients.has(client)) continue;
        entry(client).workouts += 1;
        result.workouts += 1;
      }
      return result;
    },
    async queue(coach) {
      await autoFinishForCoach(coach);
      const [roster, messageDocs, workoutDocs] = await Promise.all([
        accounts.where("coach_id", "==", coach).select("name", "email", "coach_id", "self_of").get(),
        messages.where("unread_by", "==", coach).select("client", "coach", "body", "created_at").get(),
        workouts.where("review_coach", "==", coach)
          .select("client", "assignment_id", "day", "day_name", "done_at", "finished_at", "completed_at").get(),
      ]);
      const names = new Map(roster.docs.map((doc) => [doc.id, read<StoredAccount>(doc)!] as const)
        .filter(([, account]) => isClientRecord(account)).map(([id, account]) => [id, account.name]));
      const threads = new Map<string, { count: number; at: string; latest: string; latest_at: string }>();
      for (const doc of messageDocs.docs) {
        const { client, coach: threadCoach, body, created_at } = read<StoredMessage>(doc)!;
        if (!client || threadCoach !== coach || !names.has(client)) continue;
        const thread = threads.get(client);
        if (!thread) threads.set(client, { count: 1, at: created_at, latest: body, latest_at: created_at });
        else {
          thread.count += 1;
          if (created_at < thread.at) thread.at = created_at;
          if (created_at > thread.latest_at) { thread.latest = body; thread.latest_at = created_at; }
        }
      }
      const pending = workoutDocs.docs.map((doc) => read<StoredWorkout>(doc)!).filter((workout) => names.has(workout.client));
      const programIds = [...new Set(pending.map((workout) => workout.assignment_id))];
      const programDocs = programIds.length
        ? await db.getAll(...programIds.map((id) => assignments.doc(id)), { fieldMask: ["name"] }) : [];
      const programNames = new Map(programDocs.map((doc) => [doc.id, read<{ name?: string }>(doc)?.name ?? ""]));
      const items: QueueItem[] = [
        ...pending.map((workout): QueueItem => ({
          kind: "workout", client: workout.client, client_name: names.get(workout.client)!,
          at: workout.done_at ?? workout.finished_at ?? workout.completed_at,
          assignment_id: workout.assignment_id, day: workout.day, day_name: workout.day_name,
          program: programNames.get(workout.assignment_id) ?? "",
        })),
        ...[...threads].map(([client, thread]): QueueItem => ({ kind: "messages", client, client_name: names.get(client)!, ...thread })),
      ];
      return items.sort((a, b) => a.at.localeCompare(b.at) || a.client.localeCompare(b.client));
    },
    async markMessagesRead(reader, client) {
      const snapshot = await messages.where("unread_by", "==", reader).select("client").get();
      const docs = snapshot.docs.filter((doc) => read<StoredMessage>(doc)!.client === client);
      for (let start = 0; start < docs.length; start += 400) {
        const batch = db.batch();
        for (const doc of docs.slice(start, start + 400)) batch.update(doc.ref, { unread_by: FieldValue.delete() });
        await batch.commit();
      }
    },
    async saveClientReport(client, clientName, coach, report) {
      await clientReports.add({ ...report, client, client_name: clientName, coach, created_at: isoNow() });
    },
    async clientReports(coach, limit) {
      // Few reports exist, so sort here instead of needing a Firestore index.
      const snapshot = await clientReports.where("coach", "==", coach).get();
      return snapshot.docs.map((doc) => doc.data())
        .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).slice(0, limit);
    },
    async markWorkoutReviewed(coach, client, assignment, day) {
      const ref = workouts.doc(`${assignment}-${day}`);
      await db.runTransaction(async (transaction) => {
        const workout = read<StoredWorkout>(await transaction.get(ref));
        if (workout?.client === client && workout.review_coach === coach) {
          transaction.update(ref, { review_coach: FieldValue.delete() });
        }
      });
    },
  };
}
