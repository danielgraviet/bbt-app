import "server-only";
import type { Day, LoggedSet } from "./training";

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
export type Workout = { assignment_id: string; day: number; sets: LoggedSet[]; completed_at: string; finished_at?: string };
export type History = { completed_at: string; day_name: string; logged_set: LoggedSet };
export type Invite = { name: string; email: string; created_at: string; program?: string };
export type AddClientResult = "linked" | "invited" | "has-coach" | "is-coach";
export type Message = { id: string; sender_id: string; sender: string; body: string; created_at: string };

export interface Store {
  googleAccount(identity: GoogleIdentity, newId: string): Promise<Account | undefined>;
  coaches(): Promise<Profile[]>;
  coachProfile(id: string): Promise<Profile | undefined>;
  connectCoach(client: string, coach: string): Promise<boolean>;
  accountForSession(token: string): Promise<Account | undefined>;
  createSession(token: string, account: string): Promise<void>;
  revokeSession(token: string): Promise<void>;
  clients(coach: string): Promise<Profile[]>;
  addClient(coach: string, name: string, email: string): Promise<AddClientResult>;
  invites(coach: string): Promise<Invite[]>;
  cancelInvite(coach: string, email: string): Promise<void>;
  /** Sets the program an invited client gets when they first sign in. */
  setInviteProgram(coach: string, email: string, program: string): Promise<boolean>;
  ownsClient(coach: string, client: string): Promise<boolean>;
  programs(coach: string): Promise<Program[]>;
  createProgram(coach: string, program: Program): Promise<void>;
  updateProgram(coach: string, program: Program): Promise<boolean>;
  /** Copies superset colors onto a program and every client copy assigned from it. Returns the number of client copies updated, or false. */
  applySupersetColors(coach: string, program: string, source: Day[]): Promise<number | false>;
  assign(coach: string, client: string, program: string, assignment: string): Promise<boolean>;
  /** Program ids already assigned to a client. */
  assignedPrograms(client: string): Promise<string[]>;
  assignments(client: string): Promise<Assignment[]>;
  assignment(client: string, id: string): Promise<Assignment | undefined>;
  savePersonalWorkout(client: string, workout: Program, sets: LoggedSet[]): Promise<boolean>;
  workouts(client: string): Promise<Workout[]>;
  log(client: string, assignment: string, day: number, dayName: string, sets: LoggedSet[], finish?: boolean): Promise<void>;
  history(client: string, exercise: string): Promise<History[]>;
  messages(client: string, coach: string): Promise<Message[]>;
  send(client: string, coach: string, message: Omit<Message, "created_at">): Promise<void>;
}

export async function getStore(): Promise<Store> {
  const { firestoreStore } = await import("./firestore");
  return firestoreStore();
}
