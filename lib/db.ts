import "server-only";
import type { PGlite } from "@electric-sql/pglite";
import type { Account, Assignment, Credentials, History, Message, Store, Workout } from "./store";

type Database = {
  query<T>(sql: string, params?: unknown[]): Promise<{ rows: T[] }>;
  exec(sql: string): Promise<void>;
};

const schema = `
  CREATE TABLE IF NOT EXISTS accounts (
    id uuid PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL UNIQUE,
    password text NOT NULL,
    role text NOT NULL CHECK (role IN ('coach', 'client')),
    coach_id uuid REFERENCES accounts(id)
  );
  CREATE UNIQUE INDEX IF NOT EXISTS one_coach ON accounts (role) WHERE role = 'coach';
  CREATE TABLE IF NOT EXISTS sessions (
    token text PRIMARY KEY,
    account_id uuid NOT NULL REFERENCES accounts(id),
    expires_at timestamptz NOT NULL
  );
  CREATE TABLE IF NOT EXISTS invitations (
    token text PRIMARY KEY,
    coach_id uuid NOT NULL REFERENCES accounts(id),
    email text NOT NULL,
    expires_at timestamptz NOT NULL
  );
  CREATE TABLE IF NOT EXISTS programs (
    id uuid PRIMARY KEY,
    coach_id uuid NOT NULL REFERENCES accounts(id),
    name text NOT NULL,
    days jsonb NOT NULL
  );
  CREATE TABLE IF NOT EXISTS assignments (
    id uuid PRIMARY KEY,
    program_id uuid NOT NULL REFERENCES programs(id),
    client_id uuid NOT NULL REFERENCES accounts(id),
    created_at timestamptz NOT NULL DEFAULT now()
  );
  CREATE TABLE IF NOT EXISTS workouts (
    assignment_id uuid NOT NULL REFERENCES assignments(id),
    day integer NOT NULL,
    sets jsonb NOT NULL,
    completed_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (assignment_id, day)
  );
  CREATE TABLE IF NOT EXISTS messages (
    id uuid PRIMARY KEY,
    sender_id uuid NOT NULL REFERENCES accounts(id),
    client_id uuid NOT NULL REFERENCES accounts(id),
    body text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  );
  ALTER TABLE programs ADD COLUMN IF NOT EXISTS personal boolean NOT NULL DEFAULT false;
  ALTER TABLE assignments ADD COLUMN IF NOT EXISTS snapshot_name text;
  ALTER TABLE assignments ADD COLUMN IF NOT EXISTS snapshot_days jsonb;
  UPDATE assignments AS a SET snapshot_name = p.name, snapshot_days = p.days
    FROM programs AS p WHERE a.program_id = p.id AND a.snapshot_days IS NULL;
  CREATE INDEX IF NOT EXISTS assignments_client ON assignments (client_id, created_at);
  CREATE INDEX IF NOT EXISTS messages_client ON messages (client_id, created_at);
`;

async function connect(): Promise<Database> {
  const { PGlite } = await import("@electric-sql/pglite");
  const local: PGlite = new PGlite(process.env.BBT_LOCAL_DB || ".bbt-data");
  const db: Database = {
    query: (sql, params) => local.query(sql, params),
    async exec(sql) { await local.exec(sql); },
  };
  await db.exec(schema);
  return db;
}

const runtime = globalThis as typeof globalThis & { bbtDatabase?: Promise<Database> };

function database() {
  runtime.bbtDatabase ??= connect().catch((error) => {
    delete runtime.bbtDatabase;
    throw error;
  });
  return runtime.bbtDatabase;
}

export async function localStore(): Promise<Store> {
  const db = await database();
  async function list<T>(sql: string, ...params: unknown[]) {
    return (await db.query<T>(sql, params)).rows;
  }
  async function first<T>(sql: string, ...params: unknown[]) {
    return (await list<T>(sql, ...params))[0];
  }
  return {
    async coach() {
      return (await first<{ id: string }>("SELECT id FROM accounts WHERE role = 'coach'"))?.id;
    },
    credentials: (email) => first<Credentials>("SELECT * FROM accounts WHERE email = $1", email),
    accountForSession: (token) => first<Account>(
      `SELECT a.id, a.name, a.email, a.role, a.coach_id FROM accounts a
       JOIN sessions s ON a.id = s.account_id WHERE s.token = $1 AND s.expires_at > now()`, token,
    ),
    async createSession(token, account) {
      await list("INSERT INTO sessions VALUES ($1, $2, now() + interval '30 days')", token, account);
    },
    async revokeSession(token) {
      await list("DELETE FROM sessions WHERE token = $1", token);
    },
    async createCoach(account) {
      return Boolean(await first(
        "INSERT INTO accounts VALUES ($1, $2, $3, $4, 'coach', NULL) ON CONFLICT DO NOTHING RETURNING id",
        account.id, account.name, account.email, account.password,
      ));
    },
    async createClient(account, invite) {
      return Boolean(await first(
        `WITH invite AS (
           DELETE FROM invitations WHERE token = $5 AND email = $3 AND expires_at > now() RETURNING coach_id
         )
         INSERT INTO accounts SELECT $1, $2, $3, $4, 'client', coach_id FROM invite RETURNING id`,
        account.id, account.name, account.email, account.password, invite,
      ));
    },
    async invite(token, coach, email) {
      await list("INSERT INTO invitations VALUES ($1, $2, $3, now() + interval '7 days')", token, coach, email);
    },
    clients: (coach) => list("SELECT id, name, email FROM accounts WHERE coach_id = $1 ORDER BY name, email", coach),
    async ownsClient(coach, client) {
      return Boolean(await first(
        "SELECT id FROM accounts WHERE id = $1 AND coach_id = $2 AND role = 'client'", client, coach,
      ));
    },
    programs: (coach) => list("SELECT id, name, days FROM programs WHERE coach_id = $1 AND NOT personal ORDER BY name, id", coach),
    async createProgram(coach, program) {
      await list("INSERT INTO programs (id, coach_id, name, days) VALUES ($1, $2, $3, $4)", program.id, coach, program.name, JSON.stringify(program.days));
    },
    async updateProgram(coach, program) {
      return Boolean(await first(
        "UPDATE programs SET name = $3, days = $4 WHERE id = $1 AND coach_id = $2 AND NOT personal RETURNING id",
        program.id, coach, program.name, JSON.stringify(program.days),
      ));
    },
    async assign(coach, client, program, assignment) {
      return Boolean(await first(
        `INSERT INTO assignments (id, program_id, client_id, snapshot_name, snapshot_days)
         SELECT $1, id, $2, name, days FROM programs WHERE id = $3 AND coach_id = $4 AND NOT personal
         ON CONFLICT (id) DO UPDATE SET id = EXCLUDED.id
         WHERE assignments.client_id = EXCLUDED.client_id AND assignments.program_id = EXCLUDED.program_id
         RETURNING id`,
        assignment, client, program, coach,
      ));
    },
    assignments: (client) => list<Assignment>(
      `SELECT a.id, a.snapshot_name AS name, a.snapshot_days AS days, p.personal
       FROM assignments a JOIN programs p ON p.id = a.program_id
       WHERE a.client_id = $1 ORDER BY a.created_at DESC, a.id`, client,
    ),
    assignment: (client, id) => first<Assignment>(
      `SELECT a.id, a.snapshot_name AS name, a.snapshot_days AS days, p.personal
       FROM assignments a JOIN programs p ON p.id = a.program_id
       WHERE a.client_id = $1 AND a.id = $2`, client, id,
    ),
    async savePersonalWorkout(client, coach, workout, sets) {
      const record = await first(
        `WITH personal_program AS (
           INSERT INTO programs (id, coach_id, name, days, personal)
           SELECT $1, $2, $3, $4, true WHERE NOT EXISTS (
             SELECT 1 FROM assignments WHERE id = $1 AND (client_id <> $5 OR program_id <> $1)
           )
           ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, days = EXCLUDED.days
           WHERE programs.personal AND EXISTS (
             SELECT 1 FROM assignments WHERE id = $1 AND client_id = $5
           ) RETURNING id, name, days
         ), personal_assignment AS (
           INSERT INTO assignments (id, program_id, client_id, snapshot_name, snapshot_days)
           SELECT id, id, $5, name, days FROM personal_program
           ON CONFLICT (id) DO UPDATE SET snapshot_name = EXCLUDED.snapshot_name, snapshot_days = EXCLUDED.snapshot_days
           WHERE assignments.client_id = $5 AND assignments.program_id = $1 RETURNING id
         )
         INSERT INTO workouts (assignment_id, day, sets) SELECT id, 0, $6 FROM personal_assignment
         ON CONFLICT (assignment_id, day) DO UPDATE SET sets = EXCLUDED.sets RETURNING assignment_id`,
        workout.id, coach, workout.name, JSON.stringify(workout.days), client, JSON.stringify(sets),
      );
      return Boolean(record);
    },
    workouts: (client) => list<Workout>(
      `SELECT w.assignment_id, w.day, w.sets, w.completed_at FROM workouts w
       JOIN assignments a ON a.id = w.assignment_id WHERE a.client_id = $1
       ORDER BY w.completed_at DESC, w.assignment_id, w.day`, client,
    ),
    async log(_client, assignment, day, _dayName, sets) {
      await list(
        `INSERT INTO workouts (assignment_id, day, sets) VALUES ($1, $2, $3)
         ON CONFLICT (assignment_id, day) DO UPDATE SET sets = EXCLUDED.sets`,
        assignment, day, JSON.stringify(sets),
      );
    },
    history: (client, exercise) => list<History>(
      `SELECT w.completed_at, a.snapshot_days -> w.day ->> 'name' AS day_name, logs.entry AS logged_set
       FROM workouts w JOIN assignments a ON a.id = w.assignment_id
       CROSS JOIN LATERAL jsonb_array_elements(w.sets) WITH ORDINALITY AS logs(entry, position)
       WHERE a.client_id = $1 AND logs.entry ->> 'exercise' = $2
       ORDER BY w.completed_at DESC, w.assignment_id, w.day, logs.position LIMIT 24`,
      client, exercise,
    ),
    messages: (client) => list<Message>(
      `SELECT m.id, m.sender_id, a.name AS sender, m.body, m.created_at FROM messages m
       JOIN accounts a ON a.id = m.sender_id WHERE m.client_id = $1 ORDER BY m.created_at, m.id`, client,
    ),
    async send(client, message) {
      await list("INSERT INTO messages (id, sender_id, client_id, body) VALUES ($1, $2, $3, $4)",
        message.id, message.sender_id, client, message.body);
    },
  };
}

export async function addLocalClient(account: Credentials) {
  const db = await database();
  await db.query("INSERT INTO accounts VALUES ($1, $2, $3, $4, 'client', $5)",
    [account.id, account.name, account.email, account.password, account.coach_id]);
}
