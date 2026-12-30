import { createHash, randomBytes, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { exchangeGoogleCredential, googleWebConfig, verifiedGoogleIdentity } from "../../../../lib/google-auth";
import { autoAssignTemplates } from "../../../../lib/auto-assign";
import { programTemplates } from "../../../../lib/program-templates";
import { getStore, type Account, type Store } from "../../../../lib/store";
import { canonicalExercise, knownExercises, liftNoteMax, maxSetsPerLift, noteLimit, performedExercise, prescribedSetsLogged, supersetColors, units, type Day, type LiftNote, type LiftSwap, type LoggedSet, type MessageRef } from "../../../../lib/training";

const token = () => randomBytes(32).toString("hex");
const digest = (value: string) => createHash("sha256").update(value).digest("hex");
const cookie = "bbt_google_session";
const sessionAge = 60 * 60 * 24 * 30;
/** Which side a coach is using: their coach screens, or their own client profile. Clients ignore it. */
const viewCookie = "bbt_view";
const views = ["coach", "client"] as const;
type View = (typeof views)[number];
const id = z.uuid();
const label = z.string().trim().min(1).max(80);
const emailAddress = z.string().trim().toLowerCase().max(254).pipe(z.email());
const rpe = z.number().min(1).max(10);
const volume = z.number().int().min(1).max(100);
const exercise = z.enum(knownExercises).transform(canonicalExercise);
const day = z.object({
  name: label,
  lifts: z.array(z.object({
    exercise, sets: volume.max(12), reps: z.number().int().min(0).max(100), repsMax: volume.optional(),
    rpe: rpe.nullable(), rpeMax: rpe.optional(), note: z.string().trim().max(noteLimit).optional(),
    color: z.enum(supersetColors).optional(),
  }).transform(({ repsMax, rpeMax, note, color, ...lift }) => ({
    ...lift,
    ...(repsMax != null && lift.reps > 0 && repsMax > lift.reps ? { repsMax } : {}),
    ...(rpeMax != null && lift.rpe != null && rpeMax > lift.rpe ? { rpeMax } : {}),
    ...(note ? { note } : {}),
    ...(color ? { color } : {}),
  }))).min(1).max(20),
});
const setValues = z.object({
  weight: z.number().min(0).max(2000),
  reps: volume,
  rpe: rpe.nullable(),
  unit: z.enum(units),
});
const loggedSet = setValues.extend({
  lift: z.number().int().min(0).max(19),
  set: z.number().int().min(0).max(maxSetsPerLift - 1),
});

const liftNote = z.string().trim().max(liftNoteMax);

/** Non-empty notes for lifts that exist, one per lift, in lift order. */
function liftNotes(notes: LiftNote[], liftCount: number): LiftNote[] {
  const seen = new Set<number>();
  return notes.filter((note) => note.text && note.lift < liftCount && !seen.has(note.lift) && seen.add(note.lift))
    .sort((a, b) => a.lift - b.lift);
}

/** Swaps for lifts that exist, one per lift, in lift order. Picking the prescribed exercise again is no swap. */
function liftSwaps(swaps: LiftSwap[], day: Day): LiftSwap[] {
  const seen = new Set<number>();
  return swaps.filter((swap) => day.lifts[swap.lift] && swap.exercise !== canonicalExercise(day.lifts[swap.lift].exercise)
    && !seen.has(swap.lift) && seen.add(swap.lift)).sort((a, b) => a.lift - b.lift);
}

/** Resolves the workout (and exercise, as the client did it, swaps included) a message is about, with names copied in. */
async function messageRef(db: Store, client: string, input: { assignment: string; day: number; lift?: number }): Promise<MessageRef> {
  const assignment = requireValue(await db.assignment(client, input.assignment), "Workout not found.");
  const day = requireValue(assignment.days[input.day], "Workout not found.");
  const ref: MessageRef = { assignment_id: assignment.id, day: input.day, day_name: day.name, program: assignment.name };
  if (input.lift == null) return ref;
  requireValue(day.lifts[input.lift], "Exercise not found.");
  const workout = (await db.workouts(client)).find((log) => log.assignment_id === assignment.id && log.day === input.day);
  return { ...ref, lift: input.lift, exercise: performedExercise(day, input.lift, workout?.swaps) };
}

type Context = { params: Promise<{ action: string }> };

class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function requireValue<T>(value: T | undefined | null, message: string): T {
  if (value == null) throw new ApiError(404, message);
  return value;
}

function coachOnly(account: Account) {
  if (account.role !== "coach") throw new ApiError(403, "This action requires a coach account.");
}

function sessionToken(request: NextRequest) {
  return request.headers.get("authorization")?.match(/^Bearer ([a-f0-9]{64})$/i)?.[1]
    ?? request.cookies.get(cookie)?.value;
}

function requestedView(request: NextRequest): View {
  const value = request.headers.get("x-bbt-view") ?? request.cookies.get(viewCookie)?.value;
  return value === "client" ? "client" : "coach";
}

/**
 * The signed-in account to act as. A coach who switched to client view acts as their own client profile, a separate
 * client account whose coach is them, so everything they do there is checked exactly like a real client's.
 */
async function currentUser(db: Store, request: NextRequest) {
  const secret = sessionToken(request);
  if (!secret) return undefined;
  const signedIn = await db.accountForSession(digest(secret));
  if (!signedIn) return undefined;
  if (signedIn.role !== "coach") return { account: signedIn, canSwitch: false, view: "client" as View };
  const view = requestedView(request);
  return { account: view === "client" ? await db.selfClient(signedIn) : signedIn, canSwitch: true, view };
}

function returnToApp(location: "/" | "/?sign-in=failed") {
  return new NextResponse(null, { status: 303, headers: { Location: location, "Cache-Control": "no-store" } });
}

async function signIn(db: Store, request: NextRequest, idToken: string, redirect = false) {
  const identity = await verifiedGoogleIdentity(idToken);
  if (!identity) throw new ApiError(401, "Sign in with a verified Google account.");
  const account = await db.googleAccount(identity, randomUUID());
  if (!account) throw new ApiError(409, "This Google account is already linked to a different profile.");

  const secret = token();
  await db.createSession(digest(secret), account.id);
  const native = !redirect && request.headers.get("x-bbt-auth") === "token" && !request.headers.has("origin");
  const response = redirect ? returnToApp("/") : NextResponse.json(native ? { token: secret } : { ok: true });
  if (!native) response.cookies.set(cookie, secret, {
    httpOnly: true, sameSite: "lax", secure: process.env.VERCEL === "1" || request.nextUrl.protocol === "https:",
    path: "/", maxAge: sessionAge,
  });
  return response;
}

async function googleCallback(request: NextRequest) {
  try {
    const csrfCookie = request.cookies.get("g_csrf_token")?.value;
    const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim();
    if (!csrfCookie || contentType !== "application/x-www-form-urlencoded") return returnToApp("/?sign-in=failed");

    const raw = await request.text();
    if (raw.length > 24_000) return returnToApp("/?sign-in=failed");
    const form = new URLSearchParams(raw);
    const credential = form.get("credential");
    if (form.get("g_csrf_token") !== csrfCookie || !credential || credential.length > 16_000) {
      return returnToApp("/?sign-in=failed");
    }

    const idToken = await exchangeGoogleCredential(credential, request.nextUrl.origin);
    if (idToken) return await signIn(await getStore(), request, idToken, true);
  } catch (error) {
    if (!(error instanceof ApiError)) console.error("Google sign-in callback failed", error instanceof Error ? error.message : error);
  }
  return returnToApp("/?sign-in=failed");
}

async function clientScope(db: Store, account: Account, client: string | null) {
  if (account.role === "client") return account.id;
  if (!client) return undefined;
  if (!await db.ownsClient(account.id, id.parse(client))) throw new ApiError(404, "Client not found.");
  return client;
}

async function get(db: Store, request: NextRequest, action: string) {
  const user = await currentUser(db, request);
  const account = user?.account;
  if (!user || !account) {
    if (action !== "state") throw new ApiError(401, "Sign in to continue.");
    return NextResponse.json({ account: null, google: googleWebConfig() });
  }

  const scope = await clientScope(db, account, request.nextUrl.searchParams.get("client"));
  if (action === "history") {
    if (!scope) throw new ApiError(400, "Select a client first.");
    const lift = exercise.parse(request.nextUrl.searchParams.get("exercise"));
    return NextResponse.json(await db.history(scope, lift, request.nextUrl.searchParams.get("all") === "1"));
  }
  if (action === "unread") return NextResponse.json(await db.unread(account));
  if (action === "queue") {
    coachOnly(account);
    return NextResponse.json(await db.queue(account.id));
  }
  if (action === "client-reports") {
    // Phone reports from this coach's clients (page jumps while logging), for debugging. Open this URL while signed in.
    coachOnly(account);
    return NextResponse.json(await db.clientReports(account.id, 20));
  }
  if (action === "client-detail") {
    // One client's programs, logs and thread, for opening a queue item without leaving the Queue tab. Reads nothing as seen.
    coachOnly(account);
    if (!scope) throw new ApiError(400, "Select a client first.");
    const [assignments, workouts, messages] = await Promise.all([db.assignments(scope), db.workouts(scope), db.messages(scope, account.id)]);
    return NextResponse.json({ assignments, workouts, messages });
  }
  if (action !== "state") throw new ApiError(404, "Endpoint not found.");

  if (account.role === "coach") await autoAssignTemplates(db, account.id);
  const coach = account.role === "client" && account.coach_id ? await db.coachProfile(account.coach_id) : undefined;
  const threadCoach = account.role === "coach" ? account.id : coach?.id;
  const [clients, invites, programs, assignments, workouts, messages, coaches, unread] = await Promise.all([
    account.role === "coach" ? db.clients(account.id) : [],
    account.role === "coach" ? db.invites(account.id) : [],
    account.role === "coach" ? db.programs(account.id) : [],
    scope ? db.assignments(scope) : [],
    scope ? db.workouts(scope) : [],
    scope && threadCoach ? db.messages(scope, threadCoach) : [],
    account.role === "client" && !coach ? db.coaches() : [],
    db.unread(account),
  ]);
  return NextResponse.json({ account: { ...account, can_switch: user.canSwitch, view: user.view }, clients, invites, programs, assignments, workouts, messages, unread, coach: coach ? { id: coach.id, name: coach.name } : null,
    coaches: coaches.map(({ id, name }) => ({ id, name })) });
}

async function post(db: Store, request: NextRequest, action: string) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const allowedOrigin = process.env.BBT_ORIGIN || (host
    ? `${request.nextUrl.protocol}//${host}`
    : request.nextUrl.origin);
  if (origin && origin !== allowedOrigin) throw new ApiError(403, "Invalid request origin.");
  if (!request.headers.get("content-type")?.includes("application/json")) {
    throw new ApiError(415, "Expected a JSON request.");
  }
  const raw = await request.text();
  if (raw.length > 150_000) throw new ApiError(413, "Request is too large.");
  let body: unknown;
  try { body = JSON.parse(raw); } catch { throw new ApiError(400, "Invalid JSON."); }

  if (action === "login") {
    const { idToken } = z.object({ idToken: z.string().min(1).max(16_000) }).parse(body);
    return signIn(db, request, idToken);
  }

  const user = await currentUser(db, request);
  if (!user) throw new ApiError(401, "Sign in to continue.");
  const { account } = user;

  switch (action) {
    case "logout": {
      await db.revokeSession(digest(sessionToken(request)!));
      const response = NextResponse.json({ ok: true });
      response.cookies.delete(cookie);
      response.cookies.delete(viewCookie);
      return response;
    }
    case "view": {
      if (!user.canSwitch) throw new ApiError(403, "Only coaches can switch views.");
      const input = z.object({ view: z.enum(views) }).parse(body);
      const response = NextResponse.json({ view: input.view });
      response.cookies.set(viewCookie, input.view, {
        httpOnly: true, sameSite: "lax", secure: process.env.VERCEL === "1" || request.nextUrl.protocol === "https:",
        path: "/", maxAge: 60 * 60 * 24 * 365,
      });
      return response;
    }
    case "connect-coach": {
      if (account.role !== "client") throw new ApiError(403, "Only users can connect with a coach.");
      const input = z.object({ coach: id }).parse(body);
      if (!await db.connectCoach(account.id, input.coach)) {
        throw new ApiError(409, "That coach is unavailable or you’re already connected to a coach.");
      }
      break;
    }
    case "add-client": {
      coachOnly(account);
      const input = z.object({ name: label, email: emailAddress }).parse(body);
      const result = await db.addClient(account.id, input.name, input.email);
      if (result === "is-coach") throw new ApiError(409, "That email belongs to a coach account.");
      if (result === "has-coach") throw new ApiError(409, "That person is already connected to another coach.");
      return NextResponse.json({ result }, { status: 201 });
    }
    case "cancel-invite": {
      coachOnly(account);
      const input = z.object({ email: emailAddress }).parse(body);
      await db.cancelInvite(account.id, input.email);
      break;
    }
    case "remove-client": {
      coachOnly(account);
      const input = z.object({ client: id }).parse(body);
      if (!await db.removeClient(account.id, input.client)) throw new ApiError(404, "That client isn’t on your list, or is your own client view.");
      break;
    }
    case "program": {
      coachOnly(account);
      const input = z.object({ id: id.optional(), name: label, days: z.array(day).min(1).max(36) }).parse(body);
      const program = { ...input, id: input.id ?? randomUUID() };
      if (input.id) {
        if (!await db.updateProgram(account.id, program)) throw new ApiError(404, "Program not found.");
      } else {
        await db.createProgram(account.id, program);
      }
      return NextResponse.json({ id: program.id }, { status: input.id ? 200 : 201 });
    }
    case "delete-program": {
      coachOnly(account);
      const input = z.object({ program: id }).parse(body);
      if (!await db.deleteProgram(account.id, input.program)) throw new ApiError(404, "Program not found.");
      break;
    }
    case "template-colors": {
      coachOnly(account);
      const input = z.object({ program: id }).parse(body);
      const program = (await db.programs(account.id)).find((item) => item.id === input.program);
      const template = program && programTemplates.find((item) => item.name === program.name);
      if (!template) throw new ApiError(404, "Program not found.");
      const copies = await db.applySupersetColors(account.id, input.program, template.days);
      if (copies === false) throw new ApiError(404, "Program not found.");
      return NextResponse.json({ copies });
    }
    case "assign": {
      coachOnly(account);
      const input = z.object({ client: id, program: id, assignment: id.optional() }).parse(body);
      await clientScope(db, account, input.client);
      const assignmentId = input.assignment ?? randomUUID();
      if (!await db.assign(account.id, input.client, input.program, assignmentId)) {
        throw new ApiError(404, "Program not found.");
      }
      return NextResponse.json({ id: assignmentId }, { status: 201 });
    }
    case "personal-workout": {
      if (account.role !== "client") {
        throw new ApiError(403, "Only clients can log their workouts.");
      }
      const input = z.object({
        id, name: label,
        lifts: z.array(z.object({
          exercise, sets: z.array(setValues).min(1).max(12), note: liftNote.optional(),
        })).min(1).max(20),
      }).parse(body);
      const notes = liftNotes(input.lifts.map((lift, index) => ({ lift: index, text: lift.note ?? "" })), input.lifts.length);
      const lifts = input.lifts.map((lift) => ({
        exercise: lift.exercise, sets: lift.sets.length, reps: lift.sets[0].reps, rpe: lift.sets[0].rpe ?? 7,
      }));
      const sets = input.lifts.flatMap((lift, index) => lift.sets.map((set, position) => ({
        ...set, exercise: lift.exercise, lift: index, set: position,
      })));
      const workout = { id: input.id, name: input.name, days: [{ name: input.name, lifts }] };
      if (!await db.savePersonalWorkout(account.id, workout, sets, notes)) {
        throw new ApiError(404, "Workout not found.");
      }
      return NextResponse.json({ id: workout.id });
    }
    case "workout": {
      if (account.role !== "client") throw new ApiError(403, "Only clients can log their workouts.");
      const input = z.object({
        assignment: id, day: z.number().int().min(0).max(35), sets: z.array(loggedSet).max(400),
        finish: z.boolean().optional(),
        notes: z.array(z.object({ lift: z.number().int().min(0).max(19), text: liftNote })).max(20).optional(),
        swaps: z.array(z.object({ lift: z.number().int().min(0).max(19), exercise })).max(20).optional(),
      }).parse(body);
      const assignment = await db.assignment(account.id, input.assignment);
      if (assignment?.personal) throw new ApiError(400, "Use the personal workout endpoint.");
      const prescription = requireValue(assignment?.days[input.day], "Workout not found.");
      const seen = new Set<string>();
      const sets: LoggedSet[] = input.sets.map((set) => {
        const lift = prescription.lifts[set.lift];
        const key = `${set.lift}:${set.set}`;
        // Sets past the prescription are ones the client added; any row up to maxSetsPerLift is allowed.
        if (!lift || seen.has(key)) throw new ApiError(400, "Invalid or duplicate set.");
        seen.add(key);
        return { ...set, exercise: lift.exercise };
      });
      sets.sort((a, b) => a.lift - b.lift || a.set - b.set);
      const target = prescription.lifts.reduce((count, lift) => count + lift.sets, 0);
      const isComplete = (logged: LoggedSet[]) => target > 0 && prescribedSetsLogged(prescription, logged) >= target;
      await db.log(account.id, account.coach_id, input.assignment, input.day, prescription.name, sets,
        input.notes && liftNotes(input.notes, prescription.lifts.length),
        input.swaps && liftSwaps(input.swaps, prescription), input.finish === true, isComplete);
      break;
    }
    case "client-report": {
      const value = z.union([z.string().max(300), z.number(), z.boolean(), z.null()]);
      const input = z.object({
        kind: z.string().max(40), version: z.string().max(40), agent: z.string().max(400), standalone: z.boolean(),
        screen: z.string().max(40), events: z.array(z.record(z.string().max(20), value)).max(100),
      }).parse(body);
      await db.saveClientReport(account.id, account.name, account.role === "client" ? account.coach_id : account.id, input);
      break;
    }
    case "message": {
      const coach = account.role === "coach" ? account.id
        : account.coach_id ? (await db.coachProfile(account.coach_id))?.id : undefined;
      if (!coach) throw new ApiError(409, "Connect with a coach before sending a check-in.");
      const input = z.object({
        client: id.optional(), body: z.string().trim().min(1).max(3000),
        ref: z.object({ assignment: id, day: z.number().int().min(0).max(35), lift: z.number().int().min(0).max(19).optional() }).optional(),
      }).parse(body);
      const scope = await clientScope(db, account, input.client ?? null);
      if (!scope) throw new ApiError(400, "Select a client first.");
      const recipient = account.role === "coach" ? scope : coach;
      const ref = input.ref && await messageRef(db, scope, input.ref);
      await db.send(scope, coach, recipient, { id: randomUUID(), sender_id: account.id, sender: account.name, body: input.body, ...(ref ? { ref } : {}) });
      break;
    }
    case "read-messages": {
      const input = z.object({ client: id.optional() }).parse(body);
      const scope = await clientScope(db, account, input.client ?? null);
      if (!scope) throw new ApiError(400, "Select a client first.");
      await db.markMessagesRead(account.id, scope);
      break;
    }
    case "reviewed": {
      coachOnly(account);
      const input = z.object({ client: id, assignment: id, day: z.number().int().min(0).max(35) }).parse(body);
      await clientScope(db, account, input.client);
      await db.markWorkoutReviewed(account.id, input.client, input.assignment, input.day);
      break;
    }
    default:
      throw new ApiError(404, "Endpoint not found.");
  }
  return NextResponse.json({ ok: true });
}

async function handle(request: NextRequest, context: Context) {
  try {
    const { action } = await context.params;
    if (request.method === "POST" && action === "google-callback") return googleCallback(request);
    const db = await getStore();
    const response = await (request.method === "GET" ? get : post)(db, request, action);
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch (error) {
    if (error instanceof ApiError) return NextResponse.json({ error: error.message }, { status: error.status });
    if (error instanceof z.ZodError) {
      const issue = error.issues[0];
      return NextResponse.json({ error: `${issue.path.join(".") || "Input"}: ${issue.message}` }, { status: 400 });
    }
    if ((error as { code?: string })?.code === "23505") {
      return NextResponse.json({ error: "That record already exists." }, { status: 409 });
    }
    console.error("BBT request failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "The server could not complete the request." }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
