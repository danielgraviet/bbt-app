import "server-only";
import type { Day, LoggedSet } from "./training";

export type Account = {
  id: string;
  name: string;
  email: string;
  role: "coach" | "client";
  coach_id: string | null;
};
export type Credentials = Account & { password: string };
export type Program = { id: string; name: string; days: Day[] };
export type Assignment = Program & { personal?: boolean };
export type Workout = { assignment_id: string; day: number; sets: LoggedSet[]; completed_at: string };
export type History = { completed_at: string; day_name: string; logged_set: LoggedSet };
export type Message = { id: string; sender_id: string; sender: string; body: string; created_at: string };

export interface Store {
  coach(): Promise<string | undefined>;
  credentials(email: string): Promise<Credentials | undefined>;
  accountForSession(token: string): Promise<Account | undefined>;
  createSession(token: string, account: string): Promise<void>;
  revokeSession(token: string): Promise<void>;
  createCoach(account: Credentials): Promise<boolean>;
  createClient(account: Credentials, invite: string): Promise<boolean>;
  invite(token: string, coach: string, email: string): Promise<void>;
  clients(coach: string): Promise<Pick<Account, "id" | "name" | "email">[]>;
  ownsClient(coach: string, client: string): Promise<boolean>;
  programs(coach: string): Promise<Program[]>;
  createProgram(coach: string, program: Program): Promise<void>;
  updateProgram(coach: string, program: Program): Promise<boolean>;
  assign(coach: string, client: string, program: string, assignment: string): Promise<boolean>;
  assignments(client: string): Promise<Assignment[]>;
  assignment(client: string, id: string): Promise<Assignment | undefined>;
  savePersonalWorkout(client: string, coach: string, workout: Program, sets: LoggedSet[]): Promise<boolean>;
  workouts(client: string): Promise<Workout[]>;
  log(client: string, assignment: string, day: number, dayName: string, sets: LoggedSet[]): Promise<void>;
  history(client: string, exercise: string): Promise<History[]>;
  messages(client: string): Promise<Message[]>;
  send(client: string, message: Omit<Message, "created_at">): Promise<void>;
}

export function usesEmbeddedStore() {
  return !process.env.VERCEL && (!process.env.FIREBASE_PROJECT_ID
    || (process.env.NODE_ENV === "development" && process.env.BBT_DEMO_MODE === "1"));
}

export async function getStore(): Promise<Store> {
  if (usesEmbeddedStore()) {
    const { localStore } = await import("./db");
    return localStore();
  }
  const { firestoreStore } = await import("./firestore");
  return firestoreStore();
}
