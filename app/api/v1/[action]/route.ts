import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { demoClientEmail, isDemoClient } from "../../../../lib/demo-client";
import { getStore, usesEmbeddedStore, type Account, type Store } from "../../../../lib/store";
import { exercises, units, type LoggedSet } from "../../../../lib/training";

const derive = promisify(scrypt);
const token = () => randomBytes(32).toString("hex");
const digest = (value: string) => createHash("sha256").update(value).digest("hex");
const cookie = process.env.NODE_ENV === "development" && process.env.BBT_DEMO_MODE === "1"
  ? "bbt_demo_session"
  : "bbt_session";
const sessionAge = 60 * 60 * 24 * 30;
const id = z.uuid();
const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());
const password = z.string().min(10).max(128);
const label = z.string().trim().min(1).max(80);
const rpe = z.number().min(1).max(10);
const volume = z.number().int().min(1).max(100);
const exercise = z.enum(exercises);
const day = z.object({
  name: label,
  lifts: z.array(z.object({ exercise, sets: volume.max(12), reps: volume, rpe })).min(1).max(20),
});
const setValues = z.object({
  weight: z.number().min(0).max(2000),
  reps: volume,
  rpe: rpe.nullable(),
  unit: z.enum(units),
});
const loggedSet = setValues.extend({
  lift: z.number().int().min(0).max(19),
  set: z.number().int().min(0).max(11),
});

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

function localAdminEnabled(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  return process.env.NODE_ENV === "development"
    && usesEmbeddedStore()
    && /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host);
}

async function currentAccount(db: Store, request: NextRequest) {
  const secret = sessionToken(request);
  if (!secret) return undefined;
  return db.accountForSession(digest(secret));
}

async function signIn(db: Store, accountId: string, request: NextRequest) {
  const secret = token();
  await db.createSession(digest(secret), accountId);
  const native = request.headers.get("x-bbt-auth") === "token" && !request.headers.has("origin");
  const response = NextResponse.json(native ? { token: secret } : { ok: true });
  if (!native) response.cookies.set(cookie, secret, {
    httpOnly: true, sameSite: "lax", secure: process.env.VERCEL === "1" || request.nextUrl.protocol === "https:",
    path: "/", maxAge: sessionAge,
  });
  return response;
}

async function switchDemoAccount(db: Store, accountId: string, request: NextRequest) {
  const response = await signIn(db, accountId, request);
  await db.revokeSession(digest(sessionToken(request)!));
  return response;
}

async function clientScope(db: Store, account: Account, client: string | null) {
  if (account.role === "client") return account.id;
  if (!client) return undefined;
  if (!await db.ownsClient(account.id, id.parse(client))) throw new ApiError(404, "Client not found.");
  return client;
}

async function get(db: Store, request: NextRequest, action: string) {
  const account = await currentAccount(db, request);
  if (!account) {
    if (action !== "state") throw new ApiError(401, "Sign in to continue.");
    return NextResponse.json({
      account: null, needsSetup: !await db.coach(), localAdmin: localAdminEnabled(request),
    });
  }

  const scope = await clientScope(db, account, request.nextUrl.searchParams.get("client"));
  if (action === "history") {
    if (!scope) throw new ApiError(400, "Select a client first.");
    const lift = exercise.parse(request.nextUrl.searchParams.get("exercise"));
    return NextResponse.json(await db.history(scope, lift));
  }
  if (action !== "state") throw new ApiError(404, "Endpoint not found.");

  const [clients, programs, assignments, workouts, messages] = await Promise.all([
    account.role === "coach" ? db.clients(account.id) : [],
    account.role === "coach" ? db.programs(account.id) : [],
    scope ? db.assignments(scope) : [],
    scope ? db.workouts(scope) : [],
    scope ? db.messages(scope) : [],
  ]);
  return NextResponse.json({ account, clients, programs, assignments, workouts, messages, localAdmin: localAdminEnabled(request) });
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

  if (action === "login" && localAdminEnabled(request)
    && z.object({ username: z.literal("admin") }).safeParse(body).success) {
    await db.createCoach({
      id: randomUUID(), name: "Admin", email: "admin@bbt.local", role: "coach", coach_id: null,
      password: `${token()}:${randomBytes(64).toString("hex")}`,
    });
    const coach = requireValue(await db.coach(), "Unable to initialize the local coach account.");
    return signIn(db, coach, request);
  }

  if (action === "login" || action === "register") {
    const input = z.object({ email, password, name: label.optional(), code: z.string().min(1).max(256).optional() }).parse(body);
    const existing = await db.credentials(input.email);
    if (action === "login") {
      const [salt, hash] = existing?.password.split(":") ?? ["unregistered", "0".repeat(128)];
      const actual = await derive(input.password, salt, 64) as Buffer;
      if (!timingSafeEqual(actual, Buffer.from(hash, "hex")) || !existing) {
        throw new ApiError(401, "Email or password is incorrect.");
      }
      return signIn(db, existing.id, request);
    }
    if (!input.name || !input.code) throw new ApiError(400, "Enter your name and setup or invitation code.");
    if (existing) throw new ApiError(409, "An account already exists for that email.");
    const accountId = randomUUID();
    const salt = token();
    const hash = (await derive(input.password, salt, 64) as Buffer).toString("hex");
    const credentials = {
      id: accountId, name: input.name, email: input.email, password: `${salt}:${hash}`,
      coach_id: null,
    };
    const setupKey = process.env.BBT_SETUP_KEY;
    if (setupKey && timingSafeEqual(Buffer.from(digest(setupKey)), Buffer.from(digest(input.code)))) {
      if (!await db.createCoach({ ...credentials, role: "coach" })) {
        throw new ApiError(409, "A coach account already exists.");
      }
    } else if (!await db.createClient({ ...credentials, role: "client" }, digest(input.code))) {
      throw new ApiError(400, "The invitation code is invalid or expired.");
    }
    return signIn(db, accountId, request);
  }

  const account = await currentAccount(db, request);
  if (!account) throw new ApiError(401, "Sign in to continue.");

  switch (action) {
    case "logout": {
      await db.revokeSession(digest(sessionToken(request)!));
      const response = NextResponse.json({ ok: true });
      response.cookies.delete(cookie);
      return response;
    }
    case "demo-client": {
      coachOnly(account);
      if (!localAdminEnabled(request)) throw new ApiError(404, "Endpoint not found.");
      const { name } = z.object({ name: label }).parse(body);
      const clientId = randomUUID();
      const { addLocalClient } = await import("../../../../lib/db");
      await addLocalClient({
        id: clientId, name, email: demoClientEmail(clientId), role: "client", coach_id: account.id,
        password: `${token()}:${randomBytes(64).toString("hex")}`,
      });
      return NextResponse.json({ id: clientId }, { status: 201 });
    }
    case "demo-client-view": {
      coachOnly(account);
      if (!localAdminEnabled(request)) throw new ApiError(404, "Endpoint not found.");
      const { client } = z.object({ client: id }).parse(body);
      const demo = (await db.clients(account.id)).find((person) => person.id === client && isDemoClient(person));
      if (!demo) throw new ApiError(404, "Demo client not found.");
      return switchDemoAccount(db, demo.id, request);
    }
    case "demo-coach-view": {
      if (!localAdminEnabled(request)) throw new ApiError(404, "Endpoint not found.");
      if (account.role !== "client" || !isDemoClient(account) || !account.coach_id) {
        throw new ApiError(403, "This action requires a demo client account.");
      }
      return switchDemoAccount(db, account.coach_id, request);
    }
    case "invite": {
      coachOnly(account);
      const input = z.object({ email }).parse(body);
      if (await db.credentials(input.email)) {
        throw new ApiError(409, "An account already exists for that email.");
      }
      const secret = token();
      await db.invite(digest(secret), account.id, input.email);
      return NextResponse.json({ code: secret }, { status: 201 });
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
      if (account.role !== "client" || !account.coach_id) {
        throw new ApiError(403, "Only clients can log their workouts.");
      }
      const input = z.object({
        id, name: label,
        lifts: z.array(z.object({ exercise, sets: z.array(setValues).min(1).max(12) })).min(1).max(20),
      }).parse(body);
      const lifts = input.lifts.map((lift) => ({
        exercise: lift.exercise, sets: lift.sets.length, reps: lift.sets[0].reps, rpe: lift.sets[0].rpe ?? 7,
      }));
      const sets = input.lifts.flatMap((lift, index) => lift.sets.map((set, position) => ({
        ...set, exercise: lift.exercise, lift: index, set: position,
      })));
      const workout = { id: input.id, name: input.name, days: [{ name: input.name, lifts }] };
      if (!await db.savePersonalWorkout(account.id, account.coach_id, workout, sets)) {
        throw new ApiError(404, "Workout not found.");
      }
      return NextResponse.json({ id: workout.id });
    }
    case "workout": {
      if (account.role !== "client") throw new ApiError(403, "Only clients can log their workouts.");
      const input = z.object({
        assignment: id, day: z.number().int().min(0).max(35), sets: z.array(loggedSet).min(1).max(240),
      }).parse(body);
      const assignment = await db.assignment(account.id, input.assignment);
      if (assignment?.personal) throw new ApiError(400, "Use the personal workout endpoint.");
      const prescription = requireValue(assignment?.days[input.day], "Workout not found.");
      const seen = new Set<string>();
      const sets: LoggedSet[] = input.sets.map((set) => {
        const lift = prescription.lifts[set.lift];
        const key = `${set.lift}:${set.set}`;
        if (!lift || set.set >= lift.sets || seen.has(key)) throw new ApiError(400, "Invalid or duplicate set.");
        seen.add(key);
        return { ...set, exercise: lift.exercise };
      });
      sets.sort((a, b) => a.lift - b.lift || a.set - b.set);
      await db.log(account.id, input.assignment, input.day, prescription.name, sets);
      break;
    }
    case "message": {
      const input = z.object({ client: id.optional(), body: z.string().trim().min(1).max(3000) }).parse(body);
      const scope = await clientScope(db, account, input.client ?? null);
      if (!scope) throw new ApiError(400, "Select a client first.");
      await db.send(scope, { id: randomUUID(), sender_id: account.id, sender: account.name, body: input.body });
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
