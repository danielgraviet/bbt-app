import "server-only";
import type { Day, LiftNote, LiftSwap, LoggedSet, MessageRef } from "./training";

export type Account = {
  id: string;
  name: string;
  email: string;
  role: "coach" | "client";
  coach_id: string | null;
};
export type Profile = Pick<Account, "id" | "name" | "email">;
export type GoogleIdentity = { uid: string; name: string; email: string };
export type Program = { id: string; name: string; days: Day[] };
export type Assignment = Program & { personal?: boolean };
/** finished_at is set when the client taps Finish workout; auto-saves leave it unset. */
export type Workout = { assignment_id: string; day: number; sets: LoggedSet[]; notes?: LiftNote[]; swaps?: LiftSwap[]; completed_at: string; finished_at?: string; needs_review?: boolean };
/** client_note / coach_note: the client's note and the program's prescription note for this exercise in that session, on every row of it. */
export type History = { completed_at: string; day_name: string; logged_set: LoggedSet; client_note?: string; coach_note?: string };
export type Invite = { name: string; email: string; created_at: string; program?: string };
export type AddClientResult = "linked" | "invited" | "has-coach" | "is-coach";
/** ref: the workout (and exercise) a coach comment was made on, if any. */
export type Message = { id: string; sender_id: string; sender: string; body: string; created_at: string; ref?: MessageRef };
/** Unread counts for badges. Coaches get one entry per client on their roster; clients get their own thread only. */
export type Unread = { messages: number; workouts: number; clients: Record<string, { messages: number; workouts: number }> };
/**
 * One entry in a coach's queue. A finished workout waiting for review is one entry, dated when it was done.
 * A client's unread messages are one entry per thread, dated by the oldest unread message, so the wait shows from the start.
 */
export type QueueItem = { kind: "workout"; client: string; client_name: string; at: string; assignment_id: string; day: number; day_name: string; program: string }
  | { kind: "messages"; client: string; client_name: string; at: string; count: number; latest: string; latest_at: string };

export interface Store {
  googleAccount(identity: GoogleIdentity, newId: string): Promise<Account | undefined>;
  coaches(): Promise<Profile[]>;
  coachProfile(id: string): Promise<Profile | undefined>;
  connectCoach(client: string, coach: string): Promise<boolean>;
  accountForSession(token: string): Promise<Account | undefined>;
  /** The coach's own client profile (created on first use), whose coach is that coach. */
  selfClient(coach: Account): Promise<Account>;
  createSession(token: string, account: string): Promise<void>;
  revokeSession(token: string): Promise<void>;
  clients(coach: string): Promise<Profile[]>;
  addClient(coach: string, name: string, email: string): Promise<AddClientResult>;
  invites(coach: string): Promise<Invite[]>;
  cancelInvite(coach: string, email: string): Promise<void>;
  /**
   * Takes a client off the coach's roster. Their account, programs, logged workouts and messages are kept,
   * so adding the same email again brings everything back. A coach's own client profile cannot be removed.
   */
  removeClient(coach: string, client: string): Promise<boolean>;
  /** Sets the program an invited client gets when they first sign in. */
  setInviteProgram(coach: string, email: string, program: string): Promise<boolean>;
  ownsClient(coach: string, client: string): Promise<boolean>;
  programs(coach: string): Promise<Program[]>;
  createProgram(coach: string, program: Program): Promise<void>;
  /** Records, once per coach and key, that a template was put in the coach's Programs. False when it was already recorded. */
  claimTemplateAdd(coach: string, key: string): Promise<boolean>;
  updateProgram(coach: string, program: Program): Promise<boolean>;
  /**
   * Deletes one of the coach's saved programs. Copies already assigned to clients are separate documents,
   * so they and every set logged against them are kept.
   */
  deleteProgram(coach: string, program: string): Promise<boolean>;
  /** Copies superset colors onto a program and every client copy assigned from it. Returns the number of client copies updated, or false. */
  applySupersetColors(coach: string, program: string, source: Day[]): Promise<number | false>;
  /**
   * Replaces the days of a program made from a template, if `isOld` says its days are an earlier template version,
   * and of each client copy that is also an earlier version. In a copy, days the client already logged keep their old
   * prescription and the other days update (copies whose day count would change are left alone if anything is logged).
   * Returns the number of client copies updated, or false when the program was not updated.
   */
  upgradeTemplateProgram(coach: string, program: string, isOld: (days: Day[]) => boolean, days: Day[]): Promise<number | false>;
  assign(coach: string, client: string, program: string, assignment: string): Promise<boolean>;
  /** Program ids already assigned to a client. */
  assignedPrograms(client: string): Promise<string[]>;
  assignments(client: string): Promise<Assignment[]>;
  assignment(client: string, id: string): Promise<Assignment | undefined>;
  savePersonalWorkout(client: string, workout: Program, sets: LoggedSet[], notes: LiftNote[]): Promise<boolean>;
  workouts(client: string): Promise<Workout[]>;
  /**
   * Saves a workout log. The first save where the workout is done (finish tapped or every prescribed set logged)
   * flags it for the client's coach to review, unless it was already done before.
   */
  log(client: string, coach: string | null, assignment: string, day: number, dayName: string, sets: LoggedSet[],
    notes: LiftNote[] | undefined, swaps: LiftSwap[] | undefined, finish: boolean, isComplete: (sets: LoggedSet[]) => boolean): Promise<void>;
  /** Logged sets of one exercise, newest session first: the newest 12 sessions, or every session when `all` is set. */
  history(client: string, exercise: string, all?: boolean): Promise<History[]>;
  messages(client: string, coach: string): Promise<Message[]>;
  /** recipient is the account the message is unread for until they open the thread. */
  send(client: string, coach: string, recipient: string, message: Omit<Message, "created_at">): Promise<void>;
  unread(account: Account): Promise<Unread>;
  /** The coach's queue: workouts to review and unread message threads across their roster, oldest first. Same sources as the unread counts. */
  queue(coach: string): Promise<QueueItem[]>;
  /** Clears unread messages for reader in one client's thread. */
  markMessagesRead(reader: string, client: string): Promise<void>;
  /** Saves a phone report (see useJumpReports in app/page.tsx) from a client, tagged with their coach. */
  saveClientReport(client: string, clientName: string, coach: string | null, report: Record<string, unknown>): Promise<void>;
  /** The newest phone reports from the coach's clients, newest first. */
  clientReports(coach: string, limit: number): Promise<Record<string, unknown>[]>;
  /** Clears a completed workout from the coach's review count. */
  markWorkoutReviewed(coach: string, client: string, assignment: string, day: number): Promise<void>;
}

export async function getStore(): Promise<Store> {
  const { firestoreStore } = await import("./firestore");
  return firestoreStore();
}
