"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { isDemoClient } from "../lib/demo-client";
import { estimatedMax, exercises, type Day, type LoggedSet, type Prescription, type Unit } from "../lib/training";

type Account = { id: string; name: string; email: string; role: "coach" | "client" };
type Client = Pick<Account, "id" | "name" | "email">;
type Program = { id: string; name: string; days: Day[] };
type Assignment = Program & { personal?: boolean };
type Workout = { assignment_id: string; day: number; sets: LoggedSet[]; completed_at: string };
type Message = { id: string; sender_id: string; sender: string; created_at: string; body: string };
type HistoryRow = { completed_at: string; day_name: string; logged_set: LoggedSet };
type State = {
  account: Account;
  localAdmin: boolean;
  clients: Client[];
  programs: Program[];
  assignments: Assignment[];
  workouts: Workout[];
  messages: Message[];
} | { account: null; needsSetup: boolean; localAdmin: boolean };

async function api<T>(path: string, body?: object): Promise<T> {
  const response = await fetch(`/api/v1/${path}`, body ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  } : { cache: "no-store" });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "The request failed.");
  return result;
}

const date = (value: string) => new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
const estimate = (weight: number, reps: number, rpe: number | null) =>
  estimatedMax(weight, reps, rpe).toLocaleString(undefined, { maximumFractionDigits: 1 });
const setEstimate = (set: LoggedSet) => set.weight > 0 ? `${estimate(set.weight, set.reps, set.rpe)} ${set.unit}` : "—";

function useAction() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return {
    pending, error,
    async run(work: () => Promise<void>) {
      if (pending) return;
      setError("");
      setPending(true);
      try { await work(); } catch (failure) {
        setError(failure instanceof Error ? failure.message : "Something went wrong.");
      } finally { setPending(false); }
    },
  };
}

function ErrorText({ error }: { error: string }) {
  return error ? <p className="error" role="alert">{error}</p> : null;
}

function Auth({ needsSetup, localAdmin, refresh }: {
  needsSetup: boolean; localAdmin: boolean; refresh: () => Promise<void>;
}) {
  const [register, setRegister] = useState(needsSetup && !localAdmin);
  const [username, setUsername] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const code = params.get("invite");
    if (!code || needsSetup) return;
    setRegister(true);
    setUsername(params.get("email") ?? "");
    setInviteCode(code);
  }, [needsSetup]);
  const isLocalAdmin = localAdmin && !register && username.trim().toLowerCase() === "admin";
  const action = useAction();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    void action.run(async () => {
      await api(register ? "register" : "login", isLocalAdmin ? { username: "admin" } : form);
      if (new URLSearchParams(window.location.hash.slice(1)).has("invite")) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      await refresh();
    });
  }
  return <section className="auth">
    <h1>{register ? (needsSetup ? "Set up your coach account" : "Create your account") : "Sign in"}</h1>
    <form className="panel stack" onSubmit={submit}>
      {register && <label>Name<input name="name" autoComplete="name" required maxLength={80} /></label>}
      <label>{localAdmin && !register ? "Username or email" : "Email"}
        <input name="email" type={localAdmin && !register ? "text" : "email"} autoComplete="username"
          value={username} onChange={(event) => setUsername(event.target.value)} required maxLength={254} />
      </label>
      {localAdmin && !register && <p className="muted">Enter admin to open the local coach dashboard.</p>}
      {!isLocalAdmin && <label>Password<input name="password" type="password" autoComplete={register ? "new-password" : "current-password"}
        minLength={register ? 10 : undefined} maxLength={128} required /></label>}
      {register && <label>{needsSetup ? "Coach setup key" : "Invitation code"}
        <input name="code" type="password" autoComplete="off" value={inviteCode}
          onChange={(event) => setInviteCode(event.target.value)} required maxLength={256} />
      </label>}
      <ErrorText error={action.error} />
      <button className="primary" disabled={action.pending}>{register ? "Create account" : "Sign in"}</button>
    </form>
    {(!needsSetup || localAdmin) && <button className="text-button" onClick={() => {
      setUsername("");
      setInviteCode("");
      setRegister(!register);
    }}>
      {register ? "Back to sign in" : needsSetup ? "Set up a coach account" : "Join with an invitation"}
    </button>}
  </section>;
}

const newLift = (): Prescription => ({ exercise: exercises[0], sets: 3, reps: 5, rpe: 7 });
const newDay = (number: number): Day => ({ name: `Day ${number}`, lifts: [newLift()] });

function ExerciseSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <select aria-label="Exercise" value={value} onChange={(event) => onChange(event.target.value)}>
    {exercises.map((name) => <option key={name}>{name}</option>)}
  </select>;
}

function ProgramBuilder({ initial, client, singleWorkout, onSaved, onCancel }: {
  initial?: Program; client?: string; singleWorkout?: boolean; onSaved: () => Promise<void>; onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [days, setDays] = useState<Day[]>(initial?.days ?? [newDay(1)]);
  const [savedId, setSavedId] = useState(initial?.id);
  const assignmentId = useRef<string>(undefined);
  const action = useAction();
  function updateDay(index: number, changes: Partial<Day>) {
    setDays((current) => current.map((day, i) => i === index ? { ...day, ...changes } : day));
  }
  return <form className="panel stack" onSubmit={(event) => {
      event.preventDefault();
      void action.run(async () => {
        const plan = { id: savedId, name, days: singleWorkout ? [{ ...days[0], name }] : days };
        const program = await api<{ id: string }>("program", plan);
        setSavedId(program.id);
        if (client) {
          assignmentId.current ??= crypto.randomUUID();
          await api("assign", { client, program: program.id, assignment: assignmentId.current });
        }
        await onSaved();
      });
    }}>
      <h2>{singleWorkout ? "New workout" : initial ? "Edit program" : "New program"}</h2>
      <label>{singleWorkout ? "Workout name" : "Program name"}<input value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} autoFocus /></label>
      {days.map((day, index) => <fieldset key={index} className="program-day stack">
        <legend>Workout {index + 1}</legend>
        {!singleWorkout && <div className="section-heading">
          <label>Workout name<input value={day.name} required maxLength={80}
            onChange={(event) => updateDay(index, { name: event.target.value })} /></label>
          {days.length > 1 && <button type="button" onClick={() => setDays(days.filter((_, i) => i !== index))}>Remove workout</button>}
        </div>}
        {day.lifts.map((lift, liftIndex) => {
          const edit = (changes: Partial<Prescription>) =>
            updateDay(index, { lifts: day.lifts.map((item, i) => i === liftIndex ? { ...item, ...changes } : item) });
          return <div className="lift-editor" key={liftIndex}>
            <label>Exercise<ExerciseSelect value={lift.exercise} onChange={(exercise) => edit({ exercise })} /></label>
            <label>Sets<input type="number" min="1" max="12" required value={lift.sets || ""}
              onChange={(event) => edit({ sets: +event.target.value })} /></label>
            <label>Reps<input type="number" min="1" max="100" required value={lift.reps || ""}
              onChange={(event) => edit({ reps: +event.target.value })} /></label>
            <label>RPE<input type="number" min="1" max="10" step="any" required value={lift.rpe || ""}
              onChange={(event) => edit({ rpe: +event.target.value })} /></label>
            {day.lifts.length > 1 && <button type="button" aria-label={`Remove exercise ${liftIndex + 1}`}
              onClick={() => updateDay(index, { lifts: day.lifts.filter((_, i) => i !== liftIndex) })}>Remove</button>}
          </div>;
        })}
        <button type="button" disabled={day.lifts.length >= 20}
          onClick={() => updateDay(index, { lifts: [...day.lifts, newLift()] })}>Add exercise</button>
      </fieldset>)}
      <ErrorText error={action.error} />
      <div className="actions">
        {!singleWorkout && <button type="button" disabled={days.length >= 36}
          onClick={() => setDays([...days, newDay(days.length + 1)])}>Add workout</button>}
        <button className="primary" disabled={action.pending}>{client ? "Save and assign" : "Save program"}</button>
        <button type="button" disabled={action.pending} onClick={onCancel}>Cancel</button>
      </div>
  </form>;

}

function Programs({ programs, refresh }: { programs: Program[]; refresh: () => Promise<void> }) {
  const [editor, setEditor] = useState<Program | "new">();
  return <section className="stack">
    <div className="section-heading"><h1>Programs</h1>
      {!editor && <button className="primary" onClick={() => setEditor("new")}>New program</button>}
    </div>
    {editor && <ProgramBuilder key={editor === "new" ? "new" : editor.id}
      initial={editor === "new" ? undefined : editor}
      onCancel={() => setEditor(undefined)}
      onSaved={async () => { await refresh(); setEditor(undefined); }} />}
    {!programs.length && !editor && <p className="panel muted">No programs yet. Create a reusable plan here or assign a workout from a client’s page.</p>}
    {programs.map((program) => <details className="panel" key={program.id}>
      <summary>{program.name} <span className="muted">· {program.days.length} {program.days.length === 1 ? "workout" : "workouts"}</span></summary>
      {program.days.map((day, index) => <div className="program-preview" key={index}>
        <h3>{day.name}</h3>
        <ul>{day.lifts.map((lift, i) => <li key={i}>{lift.exercise} · {lift.sets} × {lift.reps} @ RPE {lift.rpe}</li>)}</ul>
      </div>)}
      <button type="button" className="details-body" onClick={() => setEditor(program)}>Edit program</button>
    </details>)}
  </section>;
}

function AddDemoClient({ onAdded }: { onAdded: (client: string) => void }) {
  const action = useAction();
  const [open, setOpen] = useState(false);
  if (!open) return <button className="primary" onClick={() => setOpen(true)}>Add client manually</button>;
  return <form className="panel stack" onSubmit={(event) => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    void action.run(async () => {
      const result = await api<{ id: string }>("demo-client", { name });
      onAdded(result.id);
      setOpen(false);
    });
  }}>
    <label>Client name<input name="name" required maxLength={80} autoFocus /></label>
    <ErrorText error={action.error} />
    <div className="actions">
      <button className="primary" disabled={action.pending}>Add client</button>
      <button type="button" disabled={action.pending} onClick={() => setOpen(false)}>Cancel</button>
    </div>
  </form>;
}

function Invite() {
  const action = useAction();
  const [invite, setInvite] = useState<{ email: string; link: string }>();
  const [copied, setCopied] = useState(false);
  return <details className="panel">
    <summary>Invite a client</summary>
    <form className="stack details-body" onSubmit={(event) => {
      event.preventDefault();
      const email = String(new FormData(event.currentTarget).get("email"));
      void action.run(async () => {
        const result = await api<{ code: string }>("invite", { email });
        setCopied(false);
        const link = new URL(window.location.pathname, window.location.origin);
        link.hash = new URLSearchParams({ invite: result.code, email: email.trim().toLowerCase() }).toString();
        setInvite({ email, link: link.toString() });
      });
    }}>
      <label>Client email<input name="email" type="email" required maxLength={254} /></label>
      <button disabled={action.pending}>Create invitation</button>
      <ErrorText error={action.error} />
      {invite && <div className="stack">
        <p>Share this link with {invite.email}. It expires in seven days.</p>
        <label>Invitation link<input readOnly value={invite.link} onFocus={(event) => event.currentTarget.select()} /></label>
        <button type="button" onClick={() => void action.run(async () => {
          await navigator.clipboard.writeText(invite.link);
          setCopied(true);
        })}>{copied ? "Copied" : "Copy link"}</button>
      </div>}
    </form>
  </details>;
}

function Assign({ client, programs, refresh }: { client: string; programs: Program[]; refresh: () => Promise<void> }) {
  const action = useAction();
  const [done, setDone] = useState("");
  const [editor, setEditor] = useState<"workout" | "program">();
  const attempt = useRef<{ program: string; id: string }>(undefined);
  async function assigned() {
    await refresh();
    setEditor(undefined);
    setDone("Assigned. The client can open it in Training.");
  }
  if (editor) return <ProgramBuilder client={client} singleWorkout={editor === "workout"}
    onSaved={assigned} onCancel={() => setEditor(undefined)} />;

  return <section className="panel stack">
    <h2>Assign training</h2>
    {programs.length > 0 && <form className="assignment-picker" onSubmit={(event) => {
      event.preventDefault();
      const program = String(new FormData(event.currentTarget).get("program"));
      setDone("");
      void action.run(async () => {
        if (attempt.current?.program !== program) attempt.current = { program, id: crypto.randomUUID() };
        await api("assign", { client, program, assignment: attempt.current.id });
        await assigned();
        attempt.current = undefined;
      });
    }}>
      <label>Saved program<select name="program" defaultValue="" required>
        <option value="" disabled>Select a program</option>
        {programs.map((program) => <option value={program.id} key={program.id}>{program.name}</option>)}
      </select></label>
      <button className="primary" disabled={action.pending}>Assign program</button>
    </form>}
    <div className="actions">
      <button className={programs.length ? undefined : "primary"} onClick={() => setEditor("workout")}>Create a workout</button>
      <button onClick={() => setEditor("program")}>Create a program</button>
    </div>
    <ErrorText error={action.error} />
    {done && <p role="status">{done}</p>}
  </section>;
}

function CheckIns({ account, messages, client, refresh }: {
  account: Account; messages: Message[]; client?: string; refresh: () => Promise<void>;
}) {
  const action = useAction();
  const [body, setBody] = useState("");
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    let active = true;
    refresh().catch((error: Error) => {
      if (active) setLoadError(error.message);
    });
    return () => { active = false; };
  }, [refresh]);

  return <section className="stack">
    <div className="section-heading"><h2>Check-ins</h2>
      <button type="button" disabled={action.pending} onClick={() => void action.run(async () => { setLoadError(""); await refresh(); })}>Refresh</button>
    </div>
    <ErrorText error={loadError} />
    {messages.length ? <ol className="messages">
      {messages.map((message) => <li className="panel" key={message.id}>
        <div className="message-meta"><strong>{account.id === message.sender_id ? "You" : message.sender}</strong>
          <time dateTime={message.created_at}>{date(message.created_at)}</time></div>
        <p>{message.body}</p>
      </li>)}
    </ol> : <p className="muted">No messages yet.</p>}
    <form className="panel stack" onSubmit={(event) => {
      event.preventDefault();
      void action.run(async () => {
        await api("message", { client, body });
        setBody("");
        await refresh();
      });
    }}>
      <label>Message<textarea value={body} onChange={(event) => setBody(event.target.value)} required maxLength={3000} rows={3} /></label>
      <button className="primary" disabled={action.pending || !body.trim()}>Send message</button>
      <ErrorText error={action.error} />
    </form>
  </section>;
}

function ExerciseHistory({ exercise, client }: { exercise: string; client?: string }) {
  const [result, setResult] = useState<HistoryRow[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({ exercise, ...(client ? { client } : {}) });
    api<HistoryRow[]>(`history?${query}`).then(
      (rows) => { if (active) setResult(rows); },
      (failure: Error) => { if (active) setError(failure.message); },
    );
    return () => { active = false; };
  }, [exercise, client]);
  if (error) return <ErrorText error={error} />;
  if (!result) return <p className="muted" role="status">Loading history…</p>;
  if (!result.length) return <p className="muted">No sets logged for this exercise yet.</p>;
  return <div className="table-wrap"><table>
    <thead><tr><th>Workout</th><th>Weight</th><th>Reps</th><th>RPE</th><th>Est. 1RM</th></tr></thead>
    <tbody>{result.map(({ completed_at, day_name, logged_set: set }, index) => <tr key={index}>
      <td>{day_name}<small>{date(completed_at)}</small></td><td>{set.weight} {set.unit}</td><td>{set.reps}</td>
      <td>{set.rpe ?? "—"}</td><td>{setEstimate(set)}</td>
    </tr>)}</tbody>
  </table></div>;
}

function Library({ client, showHistory }: { client?: string; showHistory: boolean }) {
  const [exercise, setExercise] = useState<string>(exercises[0]);
  return <section className="stack">
    <h1>Exercises</h1>
    {showHistory ? <div className="panel stack">
      <label>Exercise<ExerciseSelect value={exercise} onChange={setExercise} /></label>
      <h2>Recent history</h2>
      <ExerciseHistory key={`${client ?? ""}:${exercise}`} exercise={exercise} client={client} />
    </div> : <ul className="panel exercise-list">{exercises.map((name) => <li key={name}>{name}</li>)}</ul>}
  </section>;
}

function Calculator() {
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [rpe, setRpe] = useState("");
  const [unit, setUnit] = useState<Unit>("lb");
  const valid = weight !== "" && +weight >= 0 && +weight <= 2000 &&
    Number.isInteger(+reps) && +reps >= 1 && +reps <= 100 && (!rpe || (+rpe >= 1 && +rpe <= 10));
  return <section className="stack">
    <h1>Estimated one-rep max</h1>
    <div className="panel stack">
      <div className="input-grid">
        <label>Weight<input type="number" inputMode="decimal" min="0" max="2000" step="any" value={weight}
          onChange={(event) => setWeight(event.target.value)} /></label>
        <label>Unit<select value={unit} onChange={(event) => setUnit(event.target.value as Unit)}>
          <option value="lb">lb</option><option value="kg">kg</option>
        </select></label>
        <label>Reps<input type="number" inputMode="numeric" min="1" max="100" value={reps} onChange={(event) => setReps(event.target.value)} /></label>
        <label>RPE (optional)<input type="number" inputMode="decimal" min="1" max="10" step="any" value={rpe}
          onChange={(event) => setRpe(event.target.value)} /></label>
      </div>
      <output className="estimate" aria-live="polite">{valid ? `${estimate(+weight, +reps, rpe ? +rpe : null)} ${unit}` : "—"}</output>
      <p className="muted">Uses the Epley formula. Enter RPE to account for estimated reps in reserve.</p>
    </div>
  </section>;
}

type DraftSet = { weight: string; reps: string; rpe: string; unit: Unit };

function WorkoutForm({ assignment, dayIndex, workout, refresh }: {
  assignment: Program; dayIndex: number; workout?: Workout; refresh: () => Promise<void>;
}) {
  const day = assignment.days[dayIndex];
  const action = useAction();
  const [saved, setSaved] = useState(false);
  const [revision, setRevision] = useState(0);
  const [openHistory, setOpenHistory] = useState<number>();
  const [unit, setUnit] = useState<Unit>(workout?.sets[0]?.unit ?? "lb");
  const [draft, setDraft] = useState<Record<string, DraftSet>>(() => Object.fromEntries(
    (workout?.sets ?? []).map((set) => [`${set.lift}:${set.set}`, {
      weight: String(set.weight), reps: String(set.reps), rpe: set.rpe == null ? "" : String(set.rpe),
      unit: set.unit,
    }]),
  ));
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void action.run(async () => {
      const sets = Object.entries(draft).filter(([, set]) => set.weight !== "").map(([key, set]) => {
        const [lift, position] = key.split(":").map(Number);
        if (set.reps === "") throw new Error("Enter reps for every set with a weight.");
        return { lift, set: position, weight: +set.weight, reps: +set.reps, rpe: set.rpe === "" ? null : +set.rpe, unit: set.unit };
      });
      if (Object.values(draft).some((set) => set.weight === "" && set.rpe !== "")) {
        throw new Error("Enter a weight (or 0) for each set with an RPE before saving.");
      }
      if (!sets.length) throw new Error("Enter a weight for at least one set. Use zero for an unweighted set.");
      await api("workout", { assignment: assignment.id, day: dayIndex, sets });
      setSaved(true);
      setRevision((value) => value + 1);
      await refresh();
    });
  }
  return <form className="stack workout-form" onSubmit={submit}>
    <div className="section-heading">
      <h2>{day.name}</h2>
      <label className="inline-label">Weight unit<select value={unit} onChange={(event) => setUnit(event.target.value as Unit)}>
        <option value="lb">lb</option><option value="kg">kg</option>
      </select></label>
    </div>
    <p className="muted">Log the sets you completed. Enter 0 for an unweighted set. RPE is optional (1–10).</p>
    {day.lifts.map((lift, liftIndex) => <div className="panel stack" key={liftIndex}>
      <div className="section-heading">
        <div><h3>{lift.exercise}</h3><p className="muted">{lift.sets} × {lift.reps} @ RPE {lift.rpe}</p></div>
        <button type="button" aria-expanded={openHistory === liftIndex}
          onClick={() => setOpenHistory(openHistory === liftIndex ? undefined : liftIndex)}>Recent history</button>
      </div>
      {openHistory === liftIndex && <ExerciseHistory key={`${liftIndex}:${revision}`} exercise={lift.exercise} />}
      <div className="set-grid">
        <span>Set</span><span>Weight</span><span>Reps</span><span>RPE</span>
        {Array.from({ length: lift.sets }, (_, index) => {
          const key = `${liftIndex}:${index}`;
          const set = draft[key] ?? { weight: "", reps: String(lift.reps), rpe: "", unit };
          const weightUnit = set.weight === "" ? unit : set.unit;
          const label = `${lift.exercise}, set ${index + 1}`;
          function edit(field: "weight" | "reps" | "rpe", value: string) {
            setSaved(false);
            setDraft((previous) => ({ ...previous, [key]: { ...set, unit: weightUnit, [field]: value } }));
          }
          return <div className="set-row" key={key}>
            <span>{index + 1}</span>
            <div className="weight-input">
              <input aria-label={`${label}, weight in ${weightUnit}`} type="number" inputMode="decimal"
                min="0" max="2000" step="any" value={set.weight} placeholder="—" onChange={(event) => edit("weight", event.target.value)} />
              <span>{weightUnit}</span>
            </div>
            <input aria-label={`${label}, reps`} type="number" inputMode="numeric" min="1" max="100" value={set.reps}
              onChange={(event) => edit("reps", event.target.value)} required={set.weight !== ""} />
            <input aria-label={`${label}, RPE`} type="number" inputMode="decimal" min="1" max="10" step="any"
              value={set.rpe} placeholder="—" onChange={(event) => edit("rpe", event.target.value)} />
          </div>;
        })}
      </div>
    </div>)}
    <div className="actions">
      <button className="primary" disabled={action.pending}>Save workout</button>
      {saved && <span role="status">Workout saved.</span>}
    </div>
    <ErrorText error={action.error} />
  </form>;
}

function WorkoutLog({ workout }: { workout?: Workout }) {
  if (!workout) return <p className="muted">No sets logged yet.</p>;
  return <div className="table-wrap"><table>
    <thead><tr><th>Exercise</th><th>Set</th><th>Weight</th><th>Reps</th><th>RPE</th><th>Est. 1RM</th></tr></thead>
    <tbody>{workout.sets.map((set) => <tr key={`${set.lift}:${set.set}`}>
      <td>{set.exercise}</td><td>{set.set + 1}</td><td>{set.weight} {set.unit}</td>
      <td>{set.reps}</td><td>{set.rpe ?? "—"}</td><td>{setEstimate(set)}</td>
    </tr>)}</tbody>
  </table></div>;
}

type PersonalLift = { exercise: string; sets: DraftSet[] };

function PersonalWorkout({ assignment, workout, refresh, onClose, onSaved }: {
  assignment?: Assignment; workout?: Workout; refresh: () => Promise<void>; onClose: () => void; onSaved: () => void;
}) {
  const [workoutId] = useState(() => assignment?.id ?? crypto.randomUUID());
  const [name, setName] = useState(assignment?.name ?? "My workout");
  const [unit, setUnit] = useState<Unit>(workout?.sets[0]?.unit ?? "lb");
  const emptySet = (): DraftSet => ({ weight: "", reps: "", rpe: "", unit });
  const [lifts, setLifts] = useState<PersonalLift[]>(() => assignment?.days[0].lifts.map((lift, i) => ({
    exercise: lift.exercise,
    sets: (workout?.sets.filter((set) => set.lift === i) ?? []).map((set) => ({
      weight: String(set.weight), reps: String(set.reps), rpe: set.rpe == null ? "" : String(set.rpe), unit: set.unit,
    })),
  })) ?? [{ exercise: exercises[0], sets: [emptySet()] }]);
  const [history, setHistory] = useState<number>();
  const action = useAction();

  function editLift(index: number, next: PersonalLift) {
    setLifts((current) => current.map((lift, i) => i === index ? next : lift));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void action.run(async () => {
      await api("personal-workout", {
        id: workoutId, name,
        lifts: lifts.map((lift) => ({
          exercise: lift.exercise,
          sets: lift.sets.map((set) => ({
            weight: +set.weight, reps: +set.reps, rpe: set.rpe ? +set.rpe : null, unit: set.unit,
          })),
        })),
      });
      await refresh();
      onSaved();
      onClose();
    });
  }

  return <form className="stack workout-form" onSubmit={submit}>
    <div className="panel stack">
      <div className="section-heading"><h2>{assignment ? "Edit your workout" : "Log your own workout"}</h2>
        <button type="button" onClick={onClose} disabled={action.pending}>Back to workouts</button>
      </div>
      <div className="input-grid">
        <label>Workout name<input value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} /></label>
        <label>Unit for new sets<select value={unit} onChange={(event) => {
          const updatedUnit = event.target.value as Unit;
          setUnit(updatedUnit);
          setLifts((current) => current.map((lift) => ({
            ...lift, sets: lift.sets.map((set) => set.weight ? set : { ...set, unit: updatedUnit }),
          })));
        }}><option value="lb">lb</option><option value="kg">kg</option></select></label>
      </div>
      <p className="muted">Enter 0 for an unweighted set. RPE is optional and runs from 1 to 10.</p>
    </div>
    {lifts.map((lift, index) => <div className="panel stack" key={index}>
      <div className="section-heading">
        <label>Exercise<ExerciseSelect value={lift.exercise} onChange={(exercise) => editLift(index, { ...lift, exercise })} /></label>
        <div className="actions">
          <button type="button" aria-expanded={history === index} onClick={() => setHistory(history === index ? undefined : index)}>Recent history</button>
          {lifts.length > 1 && <button type="button" onClick={() => {
            setLifts(lifts.filter((_, i) => i !== index));
            setHistory(undefined);
          }}>Remove exercise</button>}
        </div>
      </div>
      {history === index && <ExerciseHistory key={lift.exercise} exercise={lift.exercise} />}
      <div className="set-grid personal-sets">
        <span>Set</span><span>Weight</span><span>Reps</span><span>RPE</span><span />
        {lift.sets.map((set, position) => {
          const label = `${lift.exercise}, set ${position + 1}`;
          function edit(field: "weight" | "reps" | "rpe", value: string) {
            editLift(index, { ...lift, sets: lift.sets.map((item, i) => i === position ? { ...item, [field]: value } : item) });
          }
          return <div className="set-row" key={position}>
            <span>{position + 1}</span>
            <div className="weight-input"><input aria-label={`${label}, weight in ${set.unit}`} type="number"
              inputMode="decimal" min="0" max="2000" step="any" placeholder="—" value={set.weight} required
              onChange={(event) => edit("weight", event.target.value)} /><span>{set.unit}</span></div>
            <input aria-label={`${label}, reps`} type="number" inputMode="numeric" min="1" max="100" value={set.reps}
              onChange={(event) => edit("reps", event.target.value)} required />
            <input aria-label={`${label}, RPE`} type="number" inputMode="decimal" min="1" max="10" step="any"
              placeholder="—" value={set.rpe} onChange={(event) => edit("rpe", event.target.value)} />
            {lift.sets.length > 1 ? <button className="remove-set" type="button" aria-label={`Remove ${label}`}
              onClick={() => editLift(index, { ...lift, sets: lift.sets.filter((_, i) => i !== position) })}>×</button> : <span />}
          </div>;
        })}
      </div>
      <button type="button" disabled={lift.sets.length >= 12}
        onClick={() => editLift(index, { ...lift, sets: [...lift.sets, emptySet()] })}>Add set</button>
    </div>)}
    <ErrorText error={action.error} />
    <div className="actions">
      <button type="button" disabled={lifts.length >= 20}
        onClick={() => setLifts([...lifts, {
          exercise: exercises.find((exercise) => !lifts.some((lift) => lift.exercise === exercise)) ?? exercises[0],
          sets: [emptySet()],
        }])}>Add exercise</button>
      <button className="primary" disabled={action.pending}>Save workout</button>
    </div>
  </form>;
}

function Training({ assignments, workouts, refresh, readOnly = false }: {
  assignments: Assignment[]; workouts: Workout[]; refresh: () => Promise<void>; readOnly?: boolean;
}) {
  const [selection, setSelection] = useState<{ program: string; day: number }>();
  const [personal, setPersonal] = useState(false);
  const [notice, setNotice] = useState("");
  const assigned = assignments.filter((item) => !item.personal);
  const selfLogged = assignments.filter((item) => item.personal);
  const assignment = assignments.find((item) => item.id === selection?.program);
  const dayIndex = selection?.day ?? 0;
  const workout = workouts.find((item) => item.assignment_id === assignment?.id && item.day === dayIndex);
  const done = () => { setPersonal(false); setSelection(undefined); };
  const findLog = (assignment: Assignment, day: number) =>
    workouts.find((item) => item.assignment_id === assignment.id && item.day === day);

  if (personal || (assignment?.personal && !readOnly)) {
    return <PersonalWorkout key={assignment?.id ?? "new"} assignment={assignment} workout={workout} refresh={refresh} onClose={done}
      onSaved={() => setNotice("Workout saved.")} />;
  }

  if (assignment) {
    const day = assignment.days[dayIndex];
    return <div className="stack">
      <button onClick={done}>Back to workouts</button>
      {readOnly
        ? <div className="panel stack">
          <h3>{day.name}</h3>
          {!assignment.personal && <ul className="prescription-list">{day.lifts.map((lift, i) =>
            <li key={i}>{lift.exercise} · {lift.sets} × {lift.reps} at RPE {lift.rpe}</li>)}</ul>}
          <WorkoutLog workout={workout} />
        </div>
        : <WorkoutForm key={`${assignment.id}:${dayIndex}`} assignment={assignment} dayIndex={dayIndex}
          workout={workout} refresh={refresh} />}
    </div>;
  }

  return <section className="stack">
    {notice && <p role="status">{notice}</p>}
    {!readOnly && <button className="primary" onClick={() => { setNotice(""); setPersonal(true); }}>Log your own workout</button>}
    <h2>Assigned workouts</h2>
    {!assigned.length && <div className="panel"><p className="muted">
      {readOnly ? "No training assigned yet. Use Assign training above to get started." : "Your coach’s workouts will appear here. You can log your own in the meantime."}
    </p></div>}
    {assigned.map((program) => <div className="panel stack" key={program.id}>
      <h3>{program.name}</h3>
      <ul className="workout-list">
        {program.days.map((day, index) => {
          const log = findLog(program, index);
          const target = day.lifts.reduce((count, lift) => count + lift.sets, 0);
          const logged = log?.sets.length ?? 0;
          const status = logged === target ? "Logged" : logged ? `${logged} of ${target} sets logged` : `${day.lifts.length} exercises · ${target} sets`;
          return <li key={index}><div><strong>{day.name}</strong><small>{status}</small></div>
            <button aria-label={`${readOnly ? "Review" : log ? "Resume" : "Start"} ${day.name}`}
              onClick={() => { setNotice(""); setSelection({ program: program.id, day: index }); }}>
              {readOnly ? "Review" : log ? logged === target ? "Review / edit" : "Resume" : "Start workout"}
            </button>
          </li>;
        })}
      </ul>
    </div>)}
    <h2>{readOnly ? "Client-logged workouts" : "Your workout log"}</h2>
    {!selfLogged.length ? <p className="muted">No self-logged workouts yet.</p> : <div className="panel">
      <ul className="workout-list">
        {selfLogged.map((program) => {
          const log = findLog(program, 0);
          return <li key={program.id}><div><strong>{program.name}</strong><small>
            {log ? `${date(log.completed_at)} · ${log.sets.length} sets` : "No sets logged"}
          </small></div><button aria-label={`${readOnly ? "Review" : "Edit"} ${program.name}`}
            onClick={() => { setNotice(""); setSelection({ program: program.id, day: 0 }); }}>
            {readOnly ? "Review" : "Edit workout"}
          </button></li>;
        })}
      </ul>
    </div>}
  </section>;
}

export default function Home() {
  const [state, setState] = useState<State>();
  const [tab, setTab] = useState("");
  const [client, setClient] = useState("");
  const [clientPane, setClientPane] = useState("Training");
  const [loadingError, setLoadingError] = useState("");
  const action = useAction();
  const currentClient = useRef("");
  const requestVersion = useRef(0);
  const refresh = useCallback(async () => {
    if (currentClient.current !== client) return;
    const version = ++requestVersion.current;
    const next = await api<State>(client ? `state?client=${encodeURIComponent(client)}` : "state");
    if (version === requestVersion.current) {
      setState(next);
      setLoadingError("");
    }
  }, [client]);

  useEffect(() => {
    let active = true;
    refresh().catch((error: Error) => { if (active) setLoadingError(error.message); });
    return () => { active = false; };
  }, [refresh]);

  const account = state?.account;
  const coach = account?.role === "coach";
  const tabs = coach ? ["Clients", "Programs", "Exercises", "Calculator"] : ["Training", "Check-ins", "Exercises", "Calculator"];
  const activeTab = tabs.includes(tab) ? tab : tabs[0];

  const selectedClient = state?.account ? state.clients.find((person) => person.id === client) : undefined;
  const demoClient = state?.localAdmin && selectedClient && isDemoClient(selectedClient);

  function selectClient(id: string) {
    requestVersion.current++;
    currentClient.current = id;
    setClient(id);
    setClientPane("Training");
    setState((previous) => previous?.account
      ? { ...previous, assignments: [], workouts: [], messages: [] }
      : previous);
  }

  async function showAccount(clientId = "") {
    requestVersion.current++;
    currentClient.current = clientId;
    setState(undefined);
    setClient(clientId);
    setClientPane("Training");
    setTab("");
    try {
      setState(await api<State>(clientId ? `state?client=${encodeURIComponent(clientId)}` : "state"));
      setLoadingError("");
    } catch (error) {
      setLoadingError(error instanceof Error ? error.message : "Unable to load account.");
    }
  }

  return <>
    <header className="site-header"><div className="header-inner">
      <div className="brand"><img src="/bbt.svg" alt="" width="30" height="30" />Barbell Therapy</div>
      {account && <div className="account">
        <span>{account.name}</span>
        {state?.localAdmin && account.role === "client" && isDemoClient(account) &&
          <button disabled={action.pending} onClick={() => void action.run(async () => {
            await api("demo-coach-view", {});
            await showAccount(account.id);
          })}>Back to coach view</button>}
        <button disabled={action.pending} onClick={() => void action.run(async () => {
          await api("logout", {});
          await showAccount();
        })}>Sign out</button>
      </div>}
    </div></header>
    <main>
      <ErrorText error={action.error || loadingError} />
      {loadingError && <button onClick={() => void action.run(refresh)}>Retry</button>}
      {!state && !loadingError && <p className="muted" role="status">Loading…</p>}
      {state?.account === null && <Auth needsSetup={state.needsSetup} localAdmin={state.localAdmin} refresh={refresh} />}
      {state?.account && <>
        <nav aria-label="Main" className="tabs">
          {tabs.map((item) => <button type="button" key={item} aria-current={activeTab === item ? "page" : undefined}
            onClick={() => setTab(item)}>{item}</button>)}
        </nav>
        {activeTab === "Programs" && <Programs programs={state.programs} refresh={refresh} />}
        {activeTab === "Training" && <section className="stack">
          <div className="section-heading"><h1>Training</h1>
            <button disabled={action.pending} onClick={() => void action.run(refresh)}>Refresh training</button>
          </div>
          <Training assignments={state.assignments} workouts={state.workouts} refresh={refresh} />
        </section>}
        {activeTab === "Calculator" && <Calculator />}
        {activeTab === "Exercises" && <Library showHistory={!coach || Boolean(client)} client={client || undefined} />}
        {activeTab === "Check-ins" && <CheckIns account={state.account} messages={state.messages} refresh={refresh} />}
        {activeTab === "Clients" && <section className="stack">
          <div className="section-heading"><h1>Clients</h1>
            <button onClick={() => void action.run(refresh)} disabled={action.pending}>Refresh clients</button>
          </div>
          {state.localAdmin && <AddDemoClient onAdded={selectClient} />}
          <Invite />
          {state.clients.length > 0 ? <div className="section-heading">
            <label className="client-picker">Client
              <select value={client} onChange={(event) => selectClient(event.target.value)}>
                <option value="">Select a client</option>
                {state.clients.map((person) => <option key={person.id} value={person.id}>
                  {isDemoClient(person) ? person.name : `${person.name} (${person.email})`}
                </option>)}
              </select>
            </label>
            {demoClient && <button disabled={action.pending} onClick={() => void action.run(async () => {
              await api("demo-client-view", { client });
              await showAccount();
            })}>Open client view</button>}
          </div> : <p className="muted">No clients yet.</p>}
          {selectedClient && <div className="stack client-detail" key={client}>
            <h2>{selectedClient.name}</h2>
            <nav className="tabs secondary" aria-label="Client">
              {["Training", "Check-ins"].map((item) => <button type="button" key={item}
                aria-current={clientPane === item ? "page" : undefined} onClick={() => setClientPane(item)}>{item}</button>)}
            </nav>
            {clientPane === "Training" ? <>
              <Assign client={client} programs={state.programs} refresh={refresh} />
              <button disabled={action.pending} onClick={() => void action.run(refresh)}>Refresh training</button>
              <Training assignments={state.assignments} workouts={state.workouts} refresh={refresh} readOnly />
            </> : <CheckIns account={state.account} messages={state.messages} client={client} refresh={refresh} />}
          </div>}
        </section>}
      </>}
    </main>
  </>;
}
