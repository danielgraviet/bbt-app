"use client";

import Script from "next/script";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { googleSignIn, type GoogleConfig } from "../lib/google-browser";
import { buildPrograms, checkImport, coachPrompt, importTemplate, sourceNumbers, unknownExercise, unknownKey, unsupportedNumbers, type ImportCheck, type ImportRow } from "../lib/import-csv";
import { programTemplates } from "../lib/program-templates";
import { chartReps, estimatedMax, exerciseGroupLabel, formatPrescription, exerciseGroups, exercises, liftGroups, liftNoteMax, maxSetsPerLift, noteLimit, performedExercise, personalRecords, prReps, prescribedSetsLogged, sameSupersetColors, supersetColorName, supersetColors, weightFor, withSupersetColors, workoutSetRows, type Day, type LiftNote, type LiftSwap, type LoggedSet, type MessageRef, type Prescription, type SupersetColor, type Unit } from "../lib/training";

/** can_switch is true for coaches, who can use the app as their own client; view says which side is showing. */
type Account = { id: string; name: string; email: string; role: "coach" | "client"; can_switch?: boolean; view?: "coach" | "client" };
type Client = Pick<Account, "id" | "name" | "email">;
type Coach = Pick<Account, "id" | "name">;
type Program = { id: string; name: string; days: Day[] };
type Assignment = Program & { personal?: boolean };
type Workout = { assignment_id: string; day: number; sets: LoggedSet[]; notes?: LiftNote[]; swaps?: LiftSwap[]; completed_at: string; finished_at?: string; needs_review?: boolean };
type Counts = { messages: number; workouts: number };
type Unread = Counts & { clients: Record<string, Counts> };
type QueueItem = { kind: "workout"; client: string; client_name: string; at: string; assignment_id: string; day: number; day_name: string; program: string }
  | { kind: "messages"; client: string; client_name: string; at: string; count: number; latest: string; latest_at: string };
type ClientDetail = { assignments: Assignment[]; workouts: Workout[]; messages: Message[] };
const noUnread: Unread = { messages: 0, workouts: 0, clients: {} };
type Invite = { name: string; email: string; created_at: string; program?: string };
type Message = { id: string; sender_id: string; sender: string; created_at: string; body: string; ref?: MessageRef };
/** A workout to open from a message: which assigned workout, and the exercise to scroll to. nonce makes a repeat tap open it again. */
type WorkoutFocus = { assignment: string; day: number; lift?: number; nonce: number };
type HistoryRow = { completed_at: string; day_name: string; logged_set: LoggedSet; client_note?: string; coach_note?: string };
type State = {
  account: Account;
  coach: Coach | null;
  coaches: Coach[];
  clients: Client[];
  invites: Invite[];
  programs: Program[];
  assignments: Assignment[];
  workouts: Workout[];
  messages: Message[];
  unread: Unread;
} | { account: null; google: GoogleConfig | null };

/** Short commit id of this deploy (Vercel sets it at build time); empty when running locally. */
const appVersion = (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7);

async function api<T>(path: string, body?: object, keepalive = false): Promise<T> {
  const response = await fetch(`/api/v1/${path}`, body ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive,
  } : { cache: "no-store" });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "The request failed.");
  return result;
}

const date = (value: string) => new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
const dateTime = (value: string) => new Date(value).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
/** How long a queue item has waited: "5 min", "3 h", "2 days". */
const waited = (value: string) => {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 60_000));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours} h`;
  return `${Math.round(hours / 24)} days`;
};
const queueKey = (item: QueueItem) => item.kind === "workout" ? `w:${item.client}:${item.assignment_id}:${item.day}` : `m:${item.client}`;
const estimate = (weight: number, reps: number, rpe: number | null) => {
  const max = estimatedMax(weight, reps, rpe);
  return max == null ? null : Math.round(max).toLocaleString();
};
/** Live e1RM while a set is being typed: whole number, or "—" until weight (> 0), reps and RPE (1-10) are all filled in. */
const liveEstimate = (weight: string, reps: string, rpe: string) => {
  if (weight.trim() === "" || reps.trim() === "" || rpe.trim() === "") return "—";
  const rpeValue = Number(rpe);
  if (!(rpeValue >= 1) || rpeValue > 10) return "—";
  const pounds = Number(weight);
  if (!(pounds > 0)) return "—";
  return estimate(pounds, Number(reps), rpeValue) ?? "—";
};
function LiveEstimate({ weight, reps, rpe, unit, label }: { weight: string; reps: string; rpe: string; unit: Unit; label: string }) {
  const value = liveEstimate(weight, reps, rpe);
  return <output className="live-e1rm" aria-live="polite" aria-label={`${label}, estimated 1RM ${value === "—" ? "not available yet" : `${value} ${unit}`}`}>{value}</output>;
}
const longDate = (value: string) => new Date(value).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
/** "250 lb × 5 @ 9", or "Bodyweight × 10" when no weight and no RPE. */
const setLine = (set: LoggedSet) =>
  `${set.weight > 0 ? `${set.weight.toLocaleString()} ${set.unit}` : "Bodyweight"} × ${set.reps}${set.rpe != null ? ` @ ${set.rpe}` : ""}`;
const setEstimate = (set: LoggedSet) => {
  const value = set.weight > 0 ? estimate(set.weight, set.reps, set.rpe) : null;
  return value == null ? "—" : `${value} ${set.unit}`;
};

/** Red count bubble shown on a tab. Renders nothing at zero. */
function Badge({ count, label }: { count: number; label: string }) {
  if (count <= 0) return null;
  return <span className="badge" aria-label={`${count} ${label}`}>{count > 99 ? "99+" : count}</span>;
}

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

type SaveStatus = "idle" | "saving" | "saved" | "error";
const autosaveDelay = 1200;

/**
 * Saves a form in the background shortly after each edit, and right away when the form closes
 * or the page is hidden. Every save (automatic or explicit) runs one at a time, in order.
 * `send` builds the request from the latest entries; it returns null when there is nothing new to save.
 */
function useAutosave(send: (keepalive: boolean) => Promise<void> | null) {
  const sendRef = useRef(send);
  useEffect(() => { sendRef.current = send; });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const failures = useRef(0);
  const [status, setStatus] = useState<SaveStatus>("idle");

  const enqueue = useCallback(function enqueue(work: () => Promise<void> | null): Promise<void> {
    const next = queue.current.catch(() => undefined).then(async () => {
      const request = work();
      if (!request) return;
      setStatus("saving");
      try {
        await request;
        failures.current = 0;
        setStatus("saved");
      } catch (error) {
        setStatus("error");
        throw error;
      }
    });
    queue.current = next;
    return next;
  }, []);

  const flush = useCallback(function flush(keepalive = false) {
    if (timer.current === undefined) return;
    clearTimeout(timer.current);
    timer.current = undefined;
    enqueue(() => sendRef.current(keepalive)).catch(() => {
      // Retry a few times in case the connection dropped for a moment.
      if (++failures.current <= 3 && timer.current === undefined) {
        timer.current = setTimeout(() => flush(), 5000 * failures.current);
      }
    });
  }, [enqueue]);

  const schedule = useCallback(() => {
    failures.current = 0;
    if (timer.current !== undefined) clearTimeout(timer.current);
    timer.current = setTimeout(() => flush(), autosaveDelay);
  }, [flush]);

  /** Runs an explicit save after any automatic save already underway, replacing a pending one. */
  const exclusive = useCallback((work: () => Promise<void>) => {
    if (timer.current !== undefined) clearTimeout(timer.current);
    timer.current = undefined;
    return enqueue(work);
  }, [enqueue]);

  useEffect(() => {
    const hide = () => { if (document.visibilityState === "hidden") flush(true); };
    const leave = () => flush(true);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", leave);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", leave);
      flush(true);
    };
  }, [flush]);

  return { status, schedule, exclusive };
}

function AutosaveStatus({ status }: { status: SaveStatus }) {
  if (status === "idle") return null;
  return <span role="status" className={`autosave-status${status === "error" ? " error" : ""}`}>
    {status === "saving" ? "Saving…" : status === "saved" ? "All entries saved"
      : "Couldn’t save automatically. Your entries are still here. Tap Save workout to try again."}
  </span>;
}

type SetValues = Omit<LoggedSet, "lift" | "set" | "exercise">;

/** The values of a set row if they are complete and in range, otherwise null. */
function completeSet(set: DraftSet): SetValues | null {
  if (set.weight.trim() === "" || set.reps.trim() === "") return null;
  const weight = +set.weight, reps = +set.reps, rpe = set.rpe.trim() === "" ? null : +set.rpe;
  if (!Number.isFinite(weight) || weight < 0 || weight > 2000) return null;
  if (!Number.isInteger(reps) || reps < 1 || reps > 100) return null;
  if (rpe != null && !(rpe >= 1 && rpe <= 10)) return null;
  return { weight, reps, rpe, unit: set.unit };
}

const draftFrom = (set: SetValues): DraftSet => ({
  weight: String(set.weight), reps: String(set.reps), rpe: set.rpe == null ? "" : String(set.rpe), unit: set.unit,
  saved: { weight: set.weight, reps: set.reps, rpe: set.rpe, unit: set.unit },
});

function ErrorText({ error }: { error: string }) {
  return error ? <p className="error" role="alert">{error}</p> : null;
}

type GoogleIdentity = {
  initialize(options: {
    client_id: string;
    ux_mode: "redirect";
    login_uri: string;
  }): void;
  renderButton(container: HTMLElement, options: { theme: "outline"; size: "large"; text: "continue_with" }): void;
};

function Auth({ google, refresh }: { google: GoogleConfig | null; refresh: () => Promise<void> }) {
  const action = useAction();
  const googleButton = useRef<HTMLDivElement>(null);
  const [googleScriptFailed, setGoogleScriptFailed] = useState(false);
  const [redirectFailed, setRedirectFailed] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("sign-in") !== "failed") return;
    setRedirectFailed(true);
    url.searchParams.delete("sign-in");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  function signIn() {
    if (!google) return;
    setRedirectFailed(false);
    void action.run(async () => {
      let idToken: string;
      try {
        idToken = await googleSignIn(google);
      } catch (error) {
        const code = (error as { code?: string }).code;
        if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return;
        if (code === "auth/popup-blocked") throw new Error("Allow pop-ups for this site and try again.");
        if (code === "auth/web-storage-unsupported") throw new Error("Open this site directly in Safari or Chrome and try again.");
        throw new Error("Google sign-in couldn’t finish. Try again.");
      }
      await api("login", { idToken });
      await refresh();
    });
  }

  function renderGoogleButton() {
    const identity = (window as Window & { google?: { accounts?: { id?: GoogleIdentity } } }).google?.accounts?.id;
    const container = googleButton.current;
    const clientId = google?.googleClientId;
    if (!identity || !container || !clientId) {
      setGoogleScriptFailed(true);
      return;
    }
    identity.initialize({
      client_id: clientId,
      ux_mode: "redirect",
      login_uri: new URL("/api/v1/google-callback", window.location.origin).href,
    });
    container.replaceChildren();
    identity.renderButton(container, { theme: "outline", size: "large", text: "continue_with" });
  }

  return <section className="auth">
    <img className="auth-logo" src="/logo.png" alt="Barbell Therapy" width="397" height="120" />
    <h1>Sign in</h1>
    <div className="panel stack">
      <p>Use your Google account to get started or return to your training.</p>
      <ErrorText error={action.error || (redirectFailed ? "Google sign-in couldn’t finish. Try again." : "")} />
      {!google ? <p className="error" role="alert">Google sign-in is unavailable. Contact the site owner.</p>
        : google.googleClientId && !googleScriptFailed ? <>
          <Script src="https://accounts.google.com/gsi/client" onReady={renderGoogleButton}
            onError={() => setGoogleScriptFailed(true)} />
          <div ref={googleButton} />
        </> : <button className="primary" disabled={action.pending} onClick={() => signIn()}>
          {action.pending ? "Signing in…" : "Continue with Google"}
        </button>}
    </div>
  </section>;
}

function CoachConnection({ coach, coaches, refresh }: { coach: Coach | null; coaches: Coach[]; refresh: () => Promise<void> }) {
  const action = useAction();
  if (coach) return <p className="muted">Coach: {coach.name}</p>;
  return <details className="panel">
    <summary>Connect with a coach</summary>
    <div className="stack details-body">
      <p>Connect to receive workouts and send check-ins. Your coach will be able to see your training log.</p>
      {coaches.length ? <form className="stack" onSubmit={(event) => {
        event.preventDefault();
        const coach = new FormData(event.currentTarget).get("coach");
        void action.run(async () => {
          await api("connect-coach", { coach });
          await refresh();
        });
      }}>
        <label>Coach<select name="coach" defaultValue="" required>
          <option value="" disabled>Choose your coach</option>
          {coaches.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <button className="primary" disabled={action.pending}>Connect</button>
      </form> : <>
        <p className="muted">No coaches are available yet. You can log your workouts while you wait.</p>
        <button disabled={action.pending} onClick={() => void action.run(refresh)}>Refresh coaches</button>
      </>}
      <ErrorText error={action.error} />
    </div>
  </details>;
}

function inviteText(name: string, email: string) {
  const site = window.location.origin;
  return `Hi ${name.split(" ")[0]}, I've set you up on Barbell Therapy. Go to ${site} and tap Continue with Google, using ${email}. Your training will be waiting for you there.`;
}

function InviteShare({ name, email }: { name: string; email: string }) {
  const [copied, setCopied] = useState(false);
  const text = inviteText(name, email);
  const mail = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Your Barbell Therapy account")}&body=${encodeURIComponent(text)}`;
  return <div className="actions">
    <a className="button" href={mail}>Email invite</a>
    <button type="button" onClick={() => void navigator.clipboard.writeText(text).then(() => setCopied(true), () => setCopied(false))}>
      {copied ? "Copied" : "Copy invite text"}
    </button>
  </div>;
}

function AddClient({ invites, programs = [], refresh }: { invites: Invite[]; programs?: { id: string; name: string }[]; refresh: () => Promise<void> }) {
  const action = useAction();
  const [added, setAdded] = useState<{ name: string; email: string; result: "linked" | "invited" }>();
  return <section className="panel stack">
    <h2>Add a client</h2>
    <form className="add-client" onSubmit={(event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get("name")).trim();
      const email = String(data.get("email")).trim().toLowerCase();
      setAdded(undefined);
      void action.run(async () => {
        const { result } = await api<{ result: "linked" | "invited" }>("add-client", { name, email });
        form.reset();
        setAdded({ name, email, result });
        await refresh();
      });
    }}>
      <label>Name<input name="name" required maxLength={80} autoComplete="off" /></label>
      <label>Email<input name="email" type="email" required maxLength={254} autoComplete="off" /></label>
      <button className="primary" disabled={action.pending}>Add client</button>
    </form>
    <p className="muted">Use the email they sign in to Google with. When they sign in, they land on your client list.</p>
    <ErrorText error={action.error} />
    {added?.result === "linked" && <p role="status">{added.name} already had an account and is now on your client list.</p>}
    {added?.result === "invited" && <div className="stack" role="status">
      <p>{added.name} is added. Send them the invite so they know to sign in.</p>
      <InviteShare name={added.name} email={added.email} />
    </div>}
    {invites.length > 0 && <div className="stack">
      <h3>Waiting to sign in</h3>
      <ul className="invite-list">
        {invites.map((invite) => <li key={invite.email}>
          <div><strong>{invite.name}</strong> <span className="muted">{invite.email} · added {date(invite.created_at)}</span>
            {invite.program && <small className="muted">Gets {programs.find((program) => program.id === invite.program)?.name ?? "a program"} when they sign in</small>}</div>
          <div className="actions">
            <InviteShare name={invite.name} email={invite.email} />
            <button type="button" disabled={action.pending} onClick={() => void action.run(async () => {
              await api("cancel-invite", { email: invite.email });
              if (added?.email === invite.email) setAdded(undefined);
              await refresh();
            })}>Remove</button>
          </div>
        </li>)}
      </ul>
    </div>}
  </section>;
}

/** Takes a client off the coach's list. Their workouts and messages stay saved; adding the email again brings them back. */
function RemoveClient({ person, onRemoved }: { person: { id: string; name: string; email: string }; onRemoved: () => Promise<void> }) {
  const action = useAction();
  const [confirming, setConfirming] = useState(false);
  return <div className="stack remove-client">
    {confirming ? <div className="panel stack">
      <p>Remove <strong>{person.name}</strong> ({person.email}) from your client list? Their logged workouts and messages stay saved. Add the same email again to bring them back.</p>
      <div className="actions">
        <button type="button" className="danger" disabled={action.pending} onClick={() => void action.run(async () => {
          await api("remove-client", { client: person.id });
          await onRemoved();
        })}>Yes, remove</button>
        <button type="button" disabled={action.pending} onClick={() => setConfirming(false)}>Cancel</button>
      </div>
    </div> : <div className="actions"><button type="button" onClick={() => setConfirming(true)}>Remove client</button></div>}
    <ErrorText error={action.error} />
  </div>;
}

function SupersetTag({ color }: { color?: SupersetColor }) {
  return color ? <span className={`superset-tag superset-${color}`}>{supersetColorName(color)} superset</span> : null;
}

const supersetHint = "Exercises with the same color are a superset: do one set of each back to back, then rest.";
/** Every set scheme of one exercise, one line each, in the order the coach wrote them. */
function SchemeLines({ lifts }: { lifts: Prescription[] }) {
  return <>{lifts.map((lift, i) => <p className="muted" key={i}>{formatPrescription(lift)}</p>)}</>;
}

/** A day's exercises with their set schemes. An exercise with several schemes is listed once, with every scheme under it. */
function PrescriptionList({ day, className }: { day: Day; className?: string }) {
  return <ul className={className}>{liftGroups(day).map((group) => {
    const { exercise, color } = day.lifts[group[0]];
    return <li key={group[0]}>{group.length === 1
      ? <>{exercise} · {formatPrescription(day.lifts[group[0]])} <SupersetTag color={color} /></>
      : <>{exercise} <SupersetTag color={color} /><SchemeLines lifts={group.map((index) => day.lifts[index])} /></>}</li>;
  })}</ul>;
}

const hasSupersets = (day: Day) => day.lifts.some((lift) => lift.color);

const newLift = (): Prescription => ({ exercise: exercises[0], sets: 3, reps: 5, rpe: 7 });
const newDay = (number: number): Day => ({ name: `Day ${number}`, lifts: [newLift()] });

function searchExercises(query: string) {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return exerciseGroups.map((group) => {
    const label = exerciseGroupLabel(group);
    const matches = group.exercises.filter((name) => {
      // Each typed word must start a word of the name or group ("lat" finds Lat Pulldown, not Unilateral).
      const tokens = `${name} ${label}`.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      const starts = [...tokens, ...tokens.slice(1).map((token, i) => tokens[i] + token)];
      return words.every((word) => starts.some((start) => start.startsWith(word)));
    });
    return { label, matches };
  }).filter((group) => group.matches.length);
}

function ExerciseSelect({ value, onChange, autoFocus = false, label = "Exercise" }: {
  value: string; onChange: (value: string) => void; autoFocus?: boolean; label?: string;
}) {
  const listId = useId();
  const list = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const groups = searchExercises(query ?? "");
  const options: string[] = groups.flatMap((group) => group.matches);
  const retired = Boolean(value) && !(exercises as readonly string[]).includes(value);
  const shown = retired ? `${value} (retired)` : value;
  const typing = useRef(false);
  typing.current = query !== null;

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  // Until the person types, the chosen name acts as selected text: the first key replaces it, like a word processor.
  // iOS ignores select() on focus and moves the caret on tap, so this does not rely on the selection alone.
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    const replace = (event: InputEvent) => {
      if (typing.current || !event.cancelable) return;
      if (event.inputType.startsWith("insert") && event.data) {
        event.preventDefault();
        search(event.data);
      } else if (event.inputType.startsWith("delete")) {
        event.preventDefault();
        search("");
      }
    };
    element.addEventListener("beforeinput", replace);
    return () => element.removeEventListener("beforeinput", replace);
  });

  function selectAll() {
    if (typing.current) return;
    setTimeout(() => { if (!typing.current && document.activeElement === input.current) input.current?.setSelectionRange(0, input.current.value.length); });
  }
  function search(text: string) {
    typing.current = true;
    setQuery(text); setOpen(true); setActive(0);
    if (list.current) list.current.scrollTop = 0;
  }

  function close() {
    setOpen(false);
    setQuery(null);
  }
  function pick(name: string) {
    onChange(name);
    close();
  }
  function show() {
    setOpen(true);
    setActive(Math.max(0, options.indexOf(value)));
  }

  return <div className="combo">
    <input ref={input} role="combobox" aria-label={label} autoFocus={autoFocus} aria-expanded={open} aria-controls={listId} aria-autocomplete="list"
      aria-activedescendant={open && options.length ? `${listId}-${active}` : undefined}
      autoComplete="off" spellCheck={false} placeholder="Search exercises"
      value={query ?? shown}
      onFocus={(event) => { event.target.select(); selectAll(); show(); }}
      onClick={() => { selectAll(); if (!open) show(); }}
      onBlur={close}
      onChange={(event) => {
        const next = event.target.value;
        // Keyboards whose input can't be intercepted (Android composition): keep only what was typed after the old name.
        if (query === null && next.startsWith(shown)) search(next.slice(shown.length));
        else if (query === null && shown.startsWith(next)) search("");
        else search(next);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          if (!open) return show();
          if (!options.length) return;
          const step = event.key === "ArrowDown" ? 1 : -1;
          setActive((current) => (current + step + options.length) % options.length);
        } else if (event.key === "Enter") {
          if (open && options[active]) { event.preventDefault(); pick(options[active]); }
        } else if (event.key === "Escape") {
          if (open) { event.preventDefault(); close(); }
        } else if (event.key === "Tab" && open && query && options[active]) {
          pick(options[active]);
        }
      }} />
    {open && <ul className="combo-list" id={listId} role="listbox" ref={list} aria-label="Exercises">
      {groups.length ? groups.map((group) => <li key={group.label} role="presentation">
        <div className="combo-group" aria-hidden="true">{group.label}</div>
        <ul role="group" aria-label={group.label}>{group.matches.map((name) => {
          const index = options.indexOf(name);
          return <li key={name} id={`${listId}-${index}`} role="option" data-index={index}
            aria-selected={index === active} className={name === value ? "current" : undefined}
            onMouseDown={(event) => { event.preventDefault(); pick(name); }}
            onMouseMove={() => setActive(index)}>{name}</li>;
        })}</ul>
      </li>) : <li className="combo-empty" role="presentation">No exercise matches “{query}”</li>}
    </ul>}
  </div>;
}

function ProgramBuilder({ initial, client, singleWorkout, title, onSaved, onCancel }: {
  initial?: Program; client?: string; singleWorkout?: boolean; title?: string; onSaved: (id: string) => Promise<void>; onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [days, setDays] = useState<Day[]>(initial?.days ?? [newDay(1)]);
  const [savedId, setSavedId] = useState(initial?.id || undefined);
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
        await onSaved(program.id);
      });
    }}>
      <h2>{title ?? (singleWorkout ? "New workout" : initial ? "Edit program" : "New program")}</h2>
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
          return <div className={`lift-editor${lift.color ? ` superset-${lift.color}` : ""}`} key={liftIndex}>
            <label>Exercise<ExerciseSelect value={lift.exercise} onChange={(exercise) => edit({ exercise })} /></label>
            <label>Sets<input type="number" min="1" max="12" required value={lift.sets || ""}
              onChange={(event) => edit({ sets: +event.target.value })} /></label>
            <label>Reps<input type="number" min="1" max="100" placeholder="—" value={lift.reps || ""}
              onChange={(event) => edit({ reps: +event.target.value, ...(event.target.value ? {} : { repsMax: undefined }) })} /></label>
            <label>to<input type="number" min={lift.reps || 1} max="100" placeholder="—" aria-label="Top of rep range (optional)"
              disabled={!lift.reps} value={lift.repsMax ?? ""} onChange={(event) => edit({ repsMax: event.target.value ? +event.target.value : undefined })} /></label>
            <label>RPE<input type="number" min="1" max="10" step="any" placeholder="—" value={lift.rpe ?? ""}
              onChange={(event) => edit({ rpe: event.target.value ? +event.target.value : null })} /></label>
            <label>to<input type="number" min={lift.rpe ?? 1} max="10" step="any" placeholder="—" aria-label="Top of RPE range (optional)"
              disabled={lift.rpe == null} value={lift.rpeMax ?? ""}
              onChange={(event) => edit({ rpeMax: event.target.value ? +event.target.value : undefined })} /></label>
            <label className="lift-note">Note<input maxLength={noteLimit} placeholder="e.g. BW, optional" value={lift.note ?? ""}
              onChange={(event) => edit({ note: event.target.value || undefined })} /></label>
            <label>Superset<select value={lift.color ?? ""}
              onChange={(event) => edit({ color: (event.target.value || undefined) as SupersetColor | undefined })}>
              <option value="">None</option>
              {supersetColors.map((color) => <option key={color} value={color}>{supersetColorName(color)}</option>)}
            </select></label>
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
    {!editor && <ProgramTemplates programs={programs} refresh={refresh} />}
    {!programs.length && !editor && <p className="panel muted">No programs yet. Create a reusable plan here or assign a workout from a client’s page.</p>}
    {programs.map((program) => <details className="panel" key={program.id}>
      <summary>{program.name} <span className="muted">· {program.days.length} {program.days.length === 1 ? "workout" : "workouts"}</span></summary>
      {program.days.map((day, index) => <div className="program-preview" key={`${index}:${day.name}`}>
        <h3>{day.name}</h3>
        <PrescriptionList day={day} />
        {program.days.length > 1 && <ConfirmDelete label="Delete workout"
          question={<>Delete <strong>{day.name}</strong> from {program.name}? {keptNote}</>}
          onConfirm={async () => {
            await api("program", { id: program.id, name: program.name, days: program.days.filter((_, i) => i !== index) });
            await refresh();
          }} />}
      </div>)}
      <div className="actions details-body">
        <button type="button" onClick={() => setEditor(program)}>Edit program</button>
        <ConfirmDelete label={program.days.length === 1 ? "Delete workout" : "Delete program"}
          question={<>Delete <strong>{program.name}</strong>{program.days.length > 1 ? ` and all ${program.days.length} workouts in it` : ""}? {keptNote}</>}
          onConfirm={async () => {
            await api("delete-program", { program: program.id });
            await refresh();
          }} />
      </div>
    </details>)}
  </section>;
}

const keptNote = "Clients you already assigned it to keep their copy and every set they logged. This can't be undone.";

/** A delete button that asks first, in place, before anything is removed. */
function ConfirmDelete({ label, question, onConfirm }: { label: string; question: ReactNode; onConfirm: () => Promise<void> }) {
  const action = useAction();
  const [confirming, setConfirming] = useState(false);
  if (!confirming) return <button type="button" onClick={() => setConfirming(true)}>{label}</button>;
  return <div className="panel stack confirm-delete">
    <p>{question}</p>
    <div className="actions">
      <button type="button" className="danger" disabled={action.pending} onClick={() => void action.run(async () => {
        await onConfirm();
        setConfirming(false);
      })}>Yes, delete</button>
      <button type="button" disabled={action.pending} onClick={() => setConfirming(false)}>Cancel</button>
    </div>
    <ErrorText error={action.error} />
  </div>;
}

function ProgramTemplates({ programs, refresh }: { programs: Program[]; refresh: () => Promise<void> }) {
  const action = useAction();
  const [notice, setNotice] = useState("");
  const waiting = programTemplates.filter((template) => !programs.some((program) => program.name === template.name));
  const outdated = programs.flatMap((program) => {
    const template = programTemplates.find((item) => item.name === program.name);
    return template && !sameSupersetColors(withSupersetColors(program.days, template.days), program.days) ? [program] : [];
  });
  if (!waiting.length && !outdated.length) return notice ? <p role="status">{notice}</p> : null;
  return <div className="panel stack">
    <h2>{waiting.length ? "Ready to add" : "Updates ready"}</h2>
    <ul className="workout-list">{waiting.map((template) => <li key={template.name}>
      <div><strong>{template.name}</strong><small>{template.days.length} workouts</small></div>
      <button className="primary" disabled={action.pending} onClick={() => void action.run(async () => {
        await api("program", { name: template.name, days: template.days });
        await refresh();
      })}>Add to my programs</button>
    </li>)}
    {outdated.map((program) => <li key={program.id}>
      <div><strong>{program.name}</strong><small>Superset colors from the spreadsheet. Also updates copies already assigned to clients; logged sets stay as they are.</small></div>
      <button className="primary" disabled={action.pending} onClick={() => void action.run(async () => {
        const result = await api<{ copies: number }>("template-colors", { program: program.id });
        setNotice(`Superset colors added to ${program.name}${result.copies ? ` and ${result.copies} assigned ${result.copies === 1 ? "copy" : "copies"}` : ""}.`);
        await refresh();
      })}>Update superset colors</button>
    </li>)}</ul>
    {notice && <p role="status">{notice}</p>}
    <ErrorText error={action.error} />
  </div>;
}

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

function download(name: string, text: string, type = "text/csv") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = Object.assign(document.createElement("a"), { href: url, download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const issueText = (issue: { row: number; message: string }) => issue.row ? `Row ${issue.row}: ${issue.message}` : issue.message;

/** Labels for the parts of a row that are kept in the note because the program model has no field for them yet. */
const inNote = (row: ImportRow) => [row.weight != null && "weight", row.cap && "cap", row.tempo && "tempo"]
  .filter((item): item is string => Boolean(item));

function Import({ programs, clients, refresh }: { programs: Program[]; clients: Client[]; refresh: () => Promise<void> }) {
  const [csv, setCsv] = useState("");
  const [source, setSource] = useState("");
  const [fileName, setFileName] = useState("");
  const [check, setCheck] = useState<ImportCheck>();
  const [checkedSource, setCheckedSource] = useState("");
  // Library name picked for each unknown exercise; null skips its rows.
  const [mapping, setMapping] = useState<Record<string, string | null>>({});
  const [reps, setReps] = useState<Record<number, number>>({});
  const [names, setNames] = useState<Record<string, string>>({});
  const [created, setCreated] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string>();
  const [notice, setNotice] = useState("");
  const action = useAction();

  function runCheck() {
    setCheck(checkImport(csv));
    setCheckedSource(source.trim());
    setMapping({}); setReps({}); setNames({}); setCreated({}); setEditing(undefined); setNotice("");
  }
  async function copy(text: string, done: string) {
    setNotice(await copyText(text) ? done : "Copy didn't work in this browser. Select the text and copy it instead.");
  }

  const unknown = check ? [...new Map(check.rows.filter((row) => !row.exercise).map((row) => [unknownKey(row), row])).values()] : [];
  const unresolved = unknown.filter((row) => !(unknownKey(row) in mapping));
  const ready = check && !check.errors.length && check.rows.length > 0 && !unresolved.length;
  const rows = check?.rows.map((row) => row.reps == null && reps[row.row] ? { ...row, reps: reps[row.row] } : row) ?? [];
  const built = ready ? buildPrograms(rows, mapping) : undefined;
  const numbers = checkedSource ? sourceNumbers(checkedSource) : undefined;
  const nameOf = (original: string) => names[original] ?? original;
  const noReps = new Set(check?.rows.filter((row) => row.reps == null).map((row) => row.row));

  if (editing && built) {
    const program = built.programs.find((item) => item.name === editing);
    if (program) return <section className="stack">
      <h1>Import</h1>
      <ProgramBuilder title="Edit before creating" initial={{ id: "", name: nameOf(program.name), days: program.days }}
        onCancel={() => setEditing(undefined)}
        onSaved={async (id) => {
          setCreated((current) => ({ ...current, [program.name]: id }));
          setEditing(undefined);
          await refresh();
        }} />
    </section>;
  }

  return <section className="stack">
    <div className="section-heading"><h1>Import</h1></div>
    <p className="muted">Bring in programs a coach keeps in notes, docs or spreadsheets. Their own AI turns the notes into a CSV, and the app checks every row before anything is saved.</p>

    <div className="panel stack">
      <h2>1. Turn notes into a CSV</h2>
      <p>Copy the prompt, paste it into ChatGPT, Claude or any AI, then paste one client’s notes at the bottom. It replies with a CSV.</p>
      <div className="actions">
        <button className="primary" type="button" onClick={() => void copy(coachPrompt(), "Prompt copied. Paste it into your AI, then add your notes at the bottom.")}>Copy prompt</button>
        <button type="button" onClick={() => download("barbell-therapy-import.csv", importTemplate)}>Download blank CSV</button>
      </div>
      <details><summary>Show the prompt</summary><pre className="import-prompt">{coachPrompt()}</pre></details>
    </div>

    <form className="panel stack" onSubmit={(event) => { event.preventDefault(); runCheck(); }}>
      <h2>2. Upload the CSV</h2>
      <label>CSV file<input type="file" accept=".csv,.txt,text/csv,text/plain" onChange={(event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (file.size > 500_000) { setNotice("That file is too large. Import one client at a time."); return; }
        setFileName(file.name);
        void file.text().then((text) => { setCsv(text); setCheck(undefined); });
      }} /></label>
      <label>Or paste the CSV<textarea rows={6} value={csv} spellCheck={false} placeholder={importTemplate}
        onChange={(event) => { setCsv(event.target.value); setFileName(""); setCheck(undefined); }} /></label>
      {fileName && <small>Loaded {fileName}</small>}
      <label>Original notes (optional)<textarea rows={4} value={source} placeholder="Paste the notes you gave the AI. The app shows them next to the result and flags any number that isn’t in them."
        onChange={(event) => { setSource(event.target.value); setCheck(undefined); }} /></label>
      <div className="actions"><button className="primary" disabled={!csv.trim()}>Check CSV</button></div>
    </form>

    {notice && <p role="status">{notice}</p>}

    {check && check.errors.length > 0 && <div className="panel stack import-errors" role="alert">
      <h2>Fix {check.errors.length === 1 ? "this problem" : `these ${check.errors.length} problems`} first</h2>
      <p className="muted">Nothing was imported. Fix the rows in a spreadsheet, or copy the list back to your AI and ask for a corrected CSV.</p>
      <ul>{check.errors.map((issue, i) => <li key={i}>{issueText(issue)}</li>)}</ul>
      <button type="button" onClick={() => void copy(`The Barbell Therapy app rejected this CSV. Fix these rows and send the whole corrected CSV again, in the same format:\n${check.errors.map(issueText).join("\n")}`, "Problems copied. Paste them into your AI.")}>Copy problems for your AI</button>
    </div>}

    {check && !check.errors.length && unknown.length > 0 && <div className="panel stack">
      <h2>Exercises not in the library</h2>
      <p className="muted">Pick the library exercise to use for each one, or skip its rows. The coach’s own name stays in the note.</p>
      <ul className="workout-list">{unknown.map((row) => {
        const key = unknownKey(row);
        const count = check.rows.filter((item) => !item.exercise && unknownKey(item) === key).length;
        return <li key={key} className="import-unknown">
          <div className="workout-text"><strong>{row.originalName}</strong>
            <small>{count} {count === 1 ? "row" : "rows"}{row.given.toUpperCase() !== unknownExercise ? ` · the CSV says “${row.given}”, which isn’t a library name` : ""}
              {mapping[key] === null ? " · skipped" : ""}</small></div>
          <ExerciseSelect value={mapping[key] ?? ""} onChange={(exercise) => setMapping((current) => ({ ...current, [key]: exercise }))} />
          <button type="button" onClick={() => setMapping((current) => ({ ...current, [key]: null }))}>Skip</button>
        </li>;
      })}</ul>
      <button type="button" className="text-button" onClick={() => void copy(unknown.map((row) => row.originalName).join("\n"), "Names copied. Send them over if they should be added to the library.")}>Copy names to add to the library</button>
    </div>}

    {check && !check.errors.length && check.warnings.filter((issue) => !/^No reps/.test(issue.message)).map((issue, i) =>
      <p key={i} className="muted">{issueText(issue)}</p>)}

    {built && built.errors.length > 0 && <div className="panel stack import-errors" role="alert">
      <h2>Fix these first</h2>
      <ul>{built.errors.map((issue, i) => <li key={i}>{issueText(issue)}</li>)}</ul>
    </div>}

    {built && !built.errors.length && <div className={checkedSource ? "import-review" : "stack"}>
      {checkedSource && <div className="panel import-source"><h2>Original notes</h2><pre>{checkedSource}</pre></div>}
      <div className="stack">
        {!built.programs.length && <p className="panel muted">Every row was skipped, so there’s nothing to import.</p>}
        {built.programs.map((program) => {
          const name = nameOf(program.name);
          const missingReps = program.days.some((day) => day.lifts.some((lift) => !lift.reps));
          const id = created[program.name];
          const duplicate = !id && programs.some((item) => item.name === name.trim());
          return <div className="panel stack" key={program.name}>
            <label>Program name<input value={name} maxLength={80} disabled={Boolean(id)}
              onChange={(event) => setNames((current) => ({ ...current, [program.name]: event.target.value }))} /></label>
            {duplicate && <small className="error">You already have a program with this name. Creating it adds a second one.</small>}
            <small>{program.days.length} {program.days.length === 1 ? "workout" : "workouts"}. Prescribed weights, caps, tempo and video requests have no field of their own yet, so they’re kept in each exercise’s note.</small>
            {program.days.map((day, d) => <div key={d} className="stack import-day">
              <h3>{day.name}</h3>
              <div className="table-wrap"><table className="import-table">
                <thead><tr><th>Exercise</th><th>Prescription</th><th>Check</th></tr></thead>
                <tbody>{day.lifts.map((lift, i) => {
                  const row = program.rows[d][i];
                  const notFound = numbers ? unsupportedNumbers(noReps.has(row.row) ? { ...row, reps: null } : row, numbers) : [];
                  const kept = inNote(row);
                  return <tr key={i} className={lift.color ? `superset-${lift.color}` : undefined}>
                    <td><strong>{lift.exercise}</strong><small>Row {row.row} · {row.originalName}</small><SupersetTag color={lift.color} /></td>
                    <td className="import-prescription">{noReps.has(row.row) && !id
                      ? <label className="inline-label">{lift.sets} × <input type="number" min="1" max="100" aria-label={`Reps for ${lift.exercise}, row ${row.row}`}
                        className="import-reps" value={reps[row.row] ?? ""} placeholder="reps"
                        onChange={(event) => setReps((current) => ({ ...current, [row.row]: +event.target.value }))} />
                        {lift.rpe != null && ` @ RPE ${lift.rpe}`}</label>
                      : formatPrescription(lift)}
                      {noReps.has(row.row) && <small>{id ? "Reps added in review." : lift.note ?? "No reps in the notes. Add reps."}</small>}</td>
                    <td className="import-flags">
                      {notFound.length > 0 && <span className="flag warn">Not in notes: {notFound.join(", ")}</span>}
                      {kept.length > 0 && <span className="flag">In note: {kept.join(", ")}</span>}
                      {!row.exercise && <span className="flag">Mapped from {row.originalName}</span>}
                      {!notFound.length && !kept.length && row.exercise && <span className="muted">OK</span>}
                    </td>
                  </tr>;
                })}</tbody>
              </table></div>
            </div>)}
            {id ? <ImportAssign program={id} clients={clients} refresh={refresh} />
              : <div className="actions">
                <button className="primary" disabled={action.pending || missingReps || !name.trim()} onClick={() => void action.run(async () => {
                  const result = await api<{ id: string }>("program", { name: name.trim(), days: program.days });
                  setCreated((current) => ({ ...current, [program.name]: result.id }));
                  await refresh();
                })}>Create program</button>
                <button type="button" disabled={action.pending} onClick={() => setEditing(program.name)}>Edit before creating</button>
                {missingReps && <small>Add the missing reps first, or fix them in the editor.</small>}
              </div>}
          </div>;
        })}
        <ErrorText error={action.error} />
      </div>
    </div>}
  </section>;
}

function ImportAssign({ program, clients, refresh }: { program: string; clients: Client[]; refresh: () => Promise<void> }) {
  const action = useAction();
  const [client, setClient] = useState("");
  const [done, setDone] = useState("");
  const attempt = useRef<{ client: string; id: string }>(undefined);
  return <div className="stack">
    <p role="status">Program created. It’s in Programs.</p>
    {clients.length > 0 && <form className="assignment-picker" onSubmit={(event) => {
      event.preventDefault();
      void action.run(async () => {
        if (attempt.current?.client !== client) attempt.current = { client, id: crypto.randomUUID() };
        await api("assign", { client, program, assignment: attempt.current.id });
        setDone(`Assigned to ${clients.find((person) => person.id === client)?.name ?? "the client"}.`);
        attempt.current = undefined;
        await refresh();
      });
    }}>
      <label>Assign to a client (optional)<select value={client} required onChange={(event) => setClient(event.target.value)}>
        <option value="" disabled>Select a client</option>
        {clients.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
      </select></label>
      <button className="primary" disabled={action.pending || !client}>Assign</button>
    </form>}
    {done && <p role="status">{done}</p>}
    <ErrorText error={action.error} />
  </div>;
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

/** "Squat · Week 1 Day 2 · Program": what a coach comment is about. With onOpen it is a button that opens the workout. */
function RefTag({ value, onOpen }: { value: MessageRef; onOpen?: () => void }) {
  const text = [value.exercise, value.day_name, value.program].filter(Boolean).join(" · ");
  return onOpen
    ? <button type="button" className="message-ref" onClick={onOpen}>On {text} <span aria-hidden="true">›</span></button>
    : <p className="message-ref">On {text}</p>;
}

/** Coach comments on one workout (lift undefined: on the whole workout, not one exercise), oldest first. */
const commentsOn = (messages: Message[] | undefined, assignment: string, day: number, lift?: number) => (messages ?? [])
  .filter((message) => message.ref && message.ref.assignment_id === assignment && message.ref.day === day && message.ref.lift === lift);

/** coachView: the coach is reading, so their own comments read "Your comment". */
function CommentList({ comments, coachView = false }: { comments: Message[]; coachView?: boolean }) {
  if (!comments.length) return null;
  return <ul className="coach-comments">{comments.map((message) => <li key={message.id}>
    <strong>{coachView ? "Your comment" : `Coach ${message.sender.split(" ")[0]}`}</strong>
    <time dateTime={message.created_at}> · {dateTime(message.created_at)}</time>
    <p>{message.body}</p>
  </li>)}</ul>;
}

/** A coach's comment box for a workout or one exercise in it. Sends to the client's Check-ins, tied to that workout. */
function CommentForm({ client, assignment, day, lift, exercise, onSent, onCancel }: {
  client: string; assignment: string; day: number; lift?: number; exercise?: string; onSent: () => Promise<void> | void; onCancel?: () => void;
}) {
  const action = useAction();
  const [body, setBody] = useState("");
  return <form className="stack comment-form" onSubmit={(event) => {
    event.preventDefault();
    void action.run(async () => {
      await api("message", { client, body, ref: { assignment, day, ...(lift == null ? {} : { lift }) } });
      setBody("");
      await onSent();
    });
  }}>
    <label>{exercise ? `Comment on ${exercise}` : "Comment on this workout"}
      <textarea autoFocus={lift != null} value={body} onChange={(event) => setBody(event.target.value)} maxLength={3000} rows={2} /></label>
    <div className="actions">
      <button className="primary" disabled={action.pending || !body.trim()}>Send comment</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </div>
    <ErrorText error={action.error} />
  </form>;
}

function CheckIns({ account, messages, client, unread = 0, refresh, onOpenRef }: {
  account: Account; messages: Message[]; client?: string; unread?: number; refresh: () => Promise<void>;
  /** Opens the workout a message is about; without it the label is plain text. */
  onOpenRef?: (ref: MessageRef) => void;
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
  // Opening the thread reads it: clear the unread count, then reload so any new messages show up here.
  useEffect(() => {
    if (unread <= 0) return;
    let active = true;
    api("read-messages", client ? { client } : {}).then(() => refresh()).catch((error: Error) => {
      if (active) setLoadError(error.message);
    });
    return () => { active = false; };
  }, [unread, client, refresh]);

  return <section className="stack">
    <div className="section-heading"><h2>Check-ins</h2>
      <button type="button" disabled={action.pending} onClick={() => void action.run(async () => { setLoadError(""); await refresh(); })}>Refresh</button>
    </div>
    <ErrorText error={loadError} />
    {messages.length ? <ol className="messages">
      {messages.map((message) => <li className="panel" key={message.id}>
        <div className="message-meta"><strong>{account.id === message.sender_id ? "You" : message.sender}</strong>
          <time dateTime={message.created_at}>{date(message.created_at)}</time></div>
        {message.ref && <RefTag value={message.ref} onOpen={onOpenRef && (() => onOpenRef(message.ref!))} />}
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
  // One block per session, newest first: a bold date heading, then one line per set.
  const sessions: { key: string; completed_at: string; day_name: string; sets: LoggedSet[]; client_note?: string; coach_note?: string }[] = [];
  for (const { completed_at, day_name, logged_set, client_note, coach_note } of result) {
    const key = `${completed_at}|${day_name}`;
    const last = sessions.at(-1);
    if (last?.key === key) last.sets.push(logged_set);
    else sessions.push({ key, completed_at, day_name, sets: [logged_set], client_note, coach_note });
  }
  return <div className="history-list">
    {sessions.map((session) => <section key={session.key} className="history-session">
      <div className="history-head">
        <h3>{longDate(session.completed_at)}</h3>
        <span aria-hidden="true">e1RM</span>
      </div>
      {session.day_name && <small>{session.day_name}</small>}
      <ul>{session.sets.map((set, index) => <li key={index}>
        <span>{setLine(set)}</span>
        <span className="history-e1rm" aria-label={`e1RM ${setEstimate(set)}`}>{setEstimate(set)}</span>
      </li>)}</ul>
      {session.coach_note && <p className="history-note"><strong>Coach note:</strong> {session.coach_note}</p>}
      {session.client_note && <p className="history-note"><strong>Client note:</strong> {session.client_note}</p>}
    </section>)}
  </div>;
}

function PersonalRecordsList({ exercise, client }: { exercise: string; client?: string }) {
  const [result, setResult] = useState<HistoryRow[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({ exercise, all: "1", ...(client ? { client } : {}) });
    api<HistoryRow[]>(`history?${query}`).then(
      (rows) => { if (active) setResult(rows); },
      (failure: Error) => { if (active) setError(failure.message); },
    );
    return () => { active = false; };
  }, [exercise, client]);
  if (error) return <ErrorText error={error} />;
  if (!result) return <p className="muted" role="status">Loading PR’s…</p>;
  const { e1rm, byReps } = personalRecords(result);
  return <div className="pr-list">
    <section>
      <h3>Personal best e1RM</h3>
      {e1rm ? <p className="pr-e1rm"><strong>{e1rm.value.toLocaleString()} lb</strong> <span className="muted">on {date(e1rm.date)}
        {" "}({e1rm.set.weight.toLocaleString()} lb × {e1rm.set.reps}{e1rm.set.rpe != null ? ` @ ${e1rm.set.rpe}` : ""})</span></p>
        : <p className="muted">N/A</p>}
    </section>
    <section>
      <h3>Best weight for reps</h3>
      <table className="pr-table">
        <thead><tr><th scope="col">Reps</th><th scope="col">Weight</th><th scope="col">RPE</th><th scope="col">Date</th></tr></thead>
        <tbody>{prReps.map((reps, index) => {
          const record = byReps[index];
          return <tr key={reps} className={record ? undefined : "pr-empty"}>
            <th scope="row">{reps} ×</th>
            {record ? <>
              <td className="pr-weight">{record.weight.toLocaleString()} lb</td>
              <td>{record.rpe != null ? `@ ${record.rpe}` : ""}</td>
              <td>{date(record.date)}</td>
            </> : <td colSpan={3}>N/A</td>}
          </tr>;
        })}</tbody>
      </table>
    </section>
  </div>;
}

const historyViews = ["Search", "PR’s"] as const;

function Library({ client, showHistory }: { client?: string; showHistory: boolean }) {
  const [exercise, setExercise] = useState<string>(exercises[0]);
  const [view, setView] = useState<typeof historyViews[number]>("Search");
  return <section className="stack">
    <h1>History</h1>
    {showHistory ? <>
      <nav className="tabs secondary" aria-label="History">
        {historyViews.map((item) => <button type="button" key={item}
          aria-current={view === item ? "page" : undefined} onClick={() => setView(item)}>{item}</button>)}
      </nav>
      <div className="panel stack">
        <label>Exercise<ExerciseSelect value={exercise} onChange={setExercise} /></label>
        {view === "Search" ? <>
          <h2>Recent history</h2>
          <ExerciseHistory key={`${client ?? ""}:${exercise}`} exercise={exercise} client={client} />
        </> : <PersonalRecordsList key={`${client ?? ""}:${exercise}`} exercise={exercise} client={client} />}
      </div>
    </> : <>
      <p className="muted">Select a client under Clients to see their history and PR’s. The full exercise library is below.</p>
      <div className="panel stack">{exerciseGroups.map((group) => <div className="exercise-group" key={exerciseGroupLabel(group)}>
        <h2>{exerciseGroupLabel(group)}</h2>
        <ul className="exercise-list">{group.exercises.map((name) => <li key={name}>{name}</li>)}</ul>
      </div>)}</div>
    </>}
  </section>;
}

const tableRpes = [10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6];
const tableReps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function Calculator() {
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [rpe, setRpe] = useState("");
  const filled = weight !== "" && reps !== "" && rpe !== "";
  const valid = filled && +weight > 0 && +weight <= 2000 &&
    Number.isInteger(+reps) && +reps >= chartReps.min && +reps <= chartReps.max &&
    +rpe >= 0 && +rpe <= 10 && Number.isInteger(+rpe * 2);
  const max = valid ? estimatedMax(+weight, +reps, +rpe) : null;
  function clear() { setWeight(""); setReps(""); setRpe(""); }
  return <section className="stack calculator">
    <h1>Calculator</h1>
    <div className="calc-inputs">
      <label>Weight<span className="weight-input"><input type="number" inputMode="decimal" min="0" max="2000" step="any"
 value={weight} onChange={(event) => setWeight(event.target.value)} /><span>lb</span></span></label>
      <span className="calc-sep" aria-hidden="true">×</span>
      <label>Reps<input type="number" inputMode="numeric" min={chartReps.min} max={chartReps.max} step="1"
 value={reps} onChange={(event) => setReps(event.target.value)} /></label>
      <span className="calc-sep" aria-hidden="true">@</span>
      <label>RPE<input type="number" inputMode="decimal" min="0" max="10" step="0.5"
 value={rpe} onChange={(event) => setRpe(event.target.value)} /></label>
    </div>
    <div className="calc-result" aria-live="polite">
      <span>Estimated 1-rep max</span>
      {max != null ? <output className="calc-max">{Math.round(max).toLocaleString()} lb</output>
        : <p className="muted">{filled ? `Use reps from ${chartReps.min} to ${chartReps.max} and an RPE from 0 to 10 in half steps.`
          : "Enter weight, reps and RPE to fill in the table."}</p>}
      {(weight || reps || rpe) && <button type="button" className="text-button" onClick={clear}>Clear</button>}
    </div>
    <div className="table-wrap calc-table-wrap">
      <table className="calc-table">
        <caption className="muted">Weight in lb for each rep count (across) at each RPE (down)</caption>
        <thead><tr><th scope="col"><abbr title="RPE (down) by reps (across)">RPE</abbr></th>{tableReps.map((n) => <th scope="col" key={n}>{n}</th>)}</tr></thead>
        <tbody>{tableRpes.map((r) => <tr key={r}>
          <th scope="row">{r}</th>
          {tableReps.map((n) => {
            const value = max == null ? null : weightFor(max, n, r);
            const current = max != null && n === +reps && r === +rpe;
            return <td key={n} className={current ? "current" : undefined}>{value ?? ""}</td>;
          })}
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}

type DraftSet = { weight: string; reps: string; rpe: string; unit: Unit; saved?: SetValues; id?: string };

function NoteInput({ exercise, value, onChange }: { exercise: string; value: string; onChange: (value: string) => void }) {
  return <label className="lift-note">Notes
    <textarea aria-label={`${exercise}, notes`} rows={2} maxLength={liftNoteMax}
      placeholder="Optional, e.g. left knee felt off" value={value} onChange={(event) => onChange(event.target.value)} />
  </label>;
}

/** Trimmed, non-empty notes keyed by exercise position, in order. */
const noteList = (notes: Record<number, string>): LiftNote[] => Object.entries(notes)
  .map(([lift, text]) => ({ lift: +lift, text: text.trim() })).filter((note) => note.text).sort((a, b) => a.lift - b.lift);

/** Swaps keyed by exercise position, in order, leaving out any that point back at the prescribed exercise. */
const swapList = (swaps: Record<number, string>, day: Day): LiftSwap[] => Object.entries(swaps)
  .map(([lift, exercise]) => ({ lift: +lift, exercise })).filter((swap) => day.lifts[swap.lift] && swap.exercise !== day.lifts[swap.lift].exercise)
  .sort((a, b) => a.lift - b.lift);

const swipeActionWidth = 84;

// Swipe left on a touch screen to reveal a red action button (like iOS lists); tap it to run the action.
// Only horizontal drags are taken over: touch-action pan-y leaves vertical page scrolling to the browser,
// and a drag that starts mostly vertical is ignored. Mouse users keep the visible buttons as the fallback.
function SwipeToDelete({ actionLabel = "Delete", label, onAction, disabled = false, className, outerClassName = "", children }: {
  actionLabel?: string; label: string; onAction: () => void; disabled?: boolean; className: string; outerClassName?: string; children: ReactNode;
}) {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const offsetRef = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; id: number; base: number; horizontal: boolean | null } | null>(null);
  const swiped = useRef(false);
  const open = offset !== 0 && !dragging;
  const move = (value: number) => { offsetRef.current = value; setOffset(value); };
  const pressed = useRef<number | null>(null);
  const ranOnPointer = useRef(false);
  const runAction = () => { move(0); onAction(); };

  // Tapping anywhere else closes an open row, so only one is open at a time.
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) move(0); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  useEffect(() => { if (disabled) move(0); }, [disabled]);

  if (disabled) return <div className={`${outerClassName} swipe`.trim()}><div className={`${className} swipe-content`}>{children}</div></div>;
  return <div ref={root} className={`${outerClassName} swipe`.trim()}>
    <div className={`${className} swipe-content`} style={{ transform: offset ? `translateX(${offset}px)` : undefined, transition: dragging ? "none" : undefined }}
      onPointerDown={(event) => {
        // Scrolling or typing in the exercise search is never a swipe.
        if (event.pointerType === "mouse" || (event.target as Element).closest(".combo")) return;
        swiped.current = false;
        drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, base: offsetRef.current, horizontal: null };
      }}
      onPointerMove={(event) => {
        const current = drag.current;
        if (!current || current.id !== event.pointerId) return;
        const dx = event.clientX - current.x, dy = event.clientY - current.y;
        if (current.horizontal === null) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
          current.horizontal = Math.abs(dx) > Math.abs(dy) * 1.3;
          if (!current.horizontal) { drag.current = null; return; }
          swiped.current = true;
          setDragging(true);
          event.currentTarget.setPointerCapture(event.pointerId);
          (document.activeElement as HTMLElement | null)?.blur?.();
        }
        move(Math.max(-swipeActionWidth * 1.5, Math.min(0, current.base + dx)));
      }}
      onPointerUp={() => {
        if (drag.current?.horizontal) move(offsetRef.current < -swipeActionWidth / 2 ? -swipeActionWidth : 0);
        drag.current = null;
        setDragging(false);
      }}
      onPointerCancel={() => { if (drag.current?.horizontal) move(0); drag.current = null; setDragging(false); }}
      onClickCapture={(event) => {
        // A swipe that ends on a button or input is not a tap.
        if (swiped.current) { event.preventDefault(); event.stopPropagation(); swiped.current = false; }
      }}>
      {children}
    </div>
    {offset !== 0 && <button type="button" className="swipe-action" style={{ width: -offset, transition: dragging ? "none" : undefined }}
      aria-label={`${actionLabel} ${label}`}
      // Touch runs the action on lift-off: a tap right after a swipe can be read as a double tap and lose its click.
      onPointerDown={(event) => { pressed.current = event.pointerType === "mouse" ? null : event.pointerId; }}
      onPointerUp={(event) => { if (pressed.current === event.pointerId) { pressed.current = null; ranOnPointer.current = true; runAction(); } }}
      onPointerCancel={() => { pressed.current = null; }}
      onClick={() => { if (ranOnPointer.current) { ranOnPointer.current = false; return; } runAction(); }}><span>{actionLabel}</span></button>}
  </div>;
}

/**
 * Enter (the Go / Next key on a phone keyboard) in a number box moves to the next box.
 * The workout forms also never submit on their own (see ignoreSubmit): only their Finish / Save button saves.
 */
function enterMovesToNextBox(event: KeyboardEvent<HTMLFormElement>) {
  const target = event.target as HTMLElement;
  if (event.key !== "Enter" || !(target instanceof HTMLInputElement) || target.type !== "number") return;
  event.preventDefault();
  const boxes = Array.from(event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="number"]:not([disabled])'));
  const next = boxes[boxes.indexOf(target) + 1];
  if (next) next.focus(); else target.blur();
}

/**
 * Workout forms save only from their button (finishByButton), never from a form submit. Some phone keyboards
 * send Enter / Go in a way the keydown handler can't see, and an implicit submit finished the workout mid-entry.
 */
function ignoreSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); }

/** Runs the form's save after the browser's own checks (e.g. reps needed for a set with a weight) pass. */
function finishByButton(save: () => void) {
  return (event: MouseEvent<HTMLButtonElement>) => {
    if (event.currentTarget.form?.reportValidity() === false) return;
    save();
  };
}

/**
 * Phone report: while a workout form is open, keeps the last few dozen things the page saw (taps, keys, focus,
 * scrolling, keyboard size, background saves). When the page jumps by itself (a big scroll with no finger on the
 * screen), focus leaves a set box on its own, or the form tries to submit, it sends that list to the server so the
 * coach can read it at /api/v1/client-reports. Added to track down a page jump on one client's phone (Dec 2026).
 */
type ReportEvent = { t: number; e: string; [field: string]: string | number | boolean | null | undefined };
function useJumpReports(status: SaveStatus) {
  const events = useRef<ReportEvent[]>([]);
  const record = useRef<(event: string, fields?: Omit<ReportEvent, "t" | "e">) => void>(() => undefined);
  useEffect(() => { record.current("autosave", { status }); }, [status]);
  useEffect(() => {
    const started = performance.now();
    let lastTouch = -Infinity, touching = false, sent = 0, lastSent = -Infinity, pending = false;
    let lastY = window.scrollY, lastScrollEvent = started;
    const describe = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return target === document ? "document" : target === window ? "window" : null;
      return target.getAttribute("aria-label") ?? (target.textContent?.trim().slice(0, 30) || target.tagName.toLowerCase());
    };
    const viewport = () => ({ y: Math.round(window.scrollY), h: window.innerHeight, vh: Math.round(window.visualViewport?.height ?? 0),
      vy: Math.round(window.visualViewport?.offsetTop ?? 0), doc: document.documentElement.scrollHeight, active: describe(document.activeElement) });
    const add = (e: string, fields: Omit<ReportEvent, "t" | "e"> = {}) => {
      events.current.push({ t: Math.round(performance.now() - started), e, ...fields });
      if (events.current.length > 80) events.current.splice(0, events.current.length - 80);
    };
    record.current = add;
    const report = (kind: string) => {
      const now = performance.now();
      if (pending || sent >= 3 || now - lastSent < 10_000) return;
      pending = true;
      add("incident", { kind, ...viewport() });
      // Wait a moment so the report also shows what happened right after.
      setTimeout(() => {
        pending = false; sent++; lastSent = performance.now();
        const standalone = window.matchMedia("(display-mode: standalone)").matches || Boolean((navigator as { standalone?: boolean }).standalone);
        api("client-report", { kind, version: appVersion || "local", agent: navigator.userAgent, standalone,
          screen: `${window.innerWidth}x${window.innerHeight}@${window.devicePixelRatio}`, events: events.current.slice() }).catch(() => undefined);
      }, 2000);
    };
    const touchedRecently = () => touching || performance.now() - lastTouch < 1500;
    const listeners: [EventTarget, string, (event: Event) => void][] = [
      [document, "touchstart", (event) => { touching = true; add("touchstart", { on: describe(event.target) }); }],
      [document, "touchend", () => { touching = false; lastTouch = performance.now(); add("touchend"); }],
      [document, "touchcancel", () => { touching = false; lastTouch = performance.now(); add("touchcancel"); }],
      [document, "focusin", (event) => add("focusin", { on: describe(event.target) })],
      [document, "focusout", (event) => {
        const to = (event as FocusEvent).relatedTarget;
        add("focusout", { on: describe(event.target), to: describe(to) });
        if (!to && event.target instanceof HTMLInputElement && event.target.type === "number" && !touchedRecently()) {
          setTimeout(() => { if (document.activeElement === document.body && document.visibilityState === "visible") report("focus-lost"); }, 300);
        }
      }],
      [document, "keydown", (event) => { const key = event as globalThis.KeyboardEvent;
        add("keydown", { key: key.key, code: key.code, keyCode: key.keyCode, composing: key.isComposing }); }],
      [document, "beforeinput", (event) => { const input = event as InputEvent; add("beforeinput", { type: input.inputType, data: input.data }); }],
      [document, "input", (event) => add("input", { on: describe(event.target), value: (event.target as HTMLInputElement).value })],
      [document, "submit", () => { add("submit"); report("submit"); }],
      [document, "visibilitychange", () => add("visibility", { state: document.visibilityState })],
      [window, "pagehide", () => add("pagehide")],
      [window, "resize", () => add("resize", viewport())],
      [window, "scroll", () => {
        const now = performance.now(), y = window.scrollY;
        if (Math.abs(y - lastY) >= 40 || now - lastScrollEvent > 500) add("scroll", { y: Math.round(y), touched: touchedRecently() });
        // A big jump with no finger on the screen is the page moving by itself.
        if (Math.abs(y - lastY) > 300 && !touchedRecently()) report("scroll-jump");
        lastY = y; lastScrollEvent = now;
      }],
    ];
    if (window.visualViewport) listeners.push([window.visualViewport, "resize", () => add("keyboard", viewport())]);
    for (const [target, type, listener] of listeners) target.addEventListener(type, listener, { capture: true, passive: true });
    add("open", { ...viewport(), version: appVersion || "local" });
    return () => {
      record.current = () => undefined;
      for (const [target, type, listener] of listeners) target.removeEventListener(type, listener, { capture: true });
    };
  }, []);
}

function WorkoutForm({ assignment, dayIndex, workout, refresh, onLogged, onFinished, messages }: {
  assignment: Program; dayIndex: number; workout?: Workout; refresh: () => Promise<void>;
  /** The check-in thread: the coach's comments on this workout show at the top and under each exercise. */
  messages?: Message[];
  onLogged: (sets: LoggedSet[], notes: LiftNote[], swaps: LiftSwap[]) => void; onFinished: () => void;
}) {
  const day = assignment.days[dayIndex];
  const [swaps, setSwaps] = useState<Record<number, string>>(() => Object.fromEntries(
    (workout?.swaps ?? []).map((swap) => [swap.lift, swap.exercise])));
  const [changing, setChanging] = useState<number>();
  const swapsRef = useRef(swaps);
  useEffect(() => { swapsRef.current = swaps; }, [swaps]);
  const lastSwaps = useRef(JSON.stringify(workout?.swaps ?? []));
  const action = useAction();
  const [revision, setRevision] = useState(0);
  const [openHistory, setOpenHistory] = useState<number>();
  const [unit, setUnit] = useState<Unit>(workout?.sets[0]?.unit ?? "lb");
  const [draft, setDraft] = useState<Record<string, DraftSet>>(() => Object.fromEntries(
    (workout?.sets ?? []).map((set) => [`${set.lift}:${set.set}`, draftFrom(set)]),
  ));
  // Rows per exercise: the prescribed sets plus any the client added (kept when a saved workout reopens).
  const [rowCounts, setRowCounts] = useState<number[]>(() => day.lifts.map((lift, liftIndex) => Math.max(lift.sets,
    ...(workout?.sets ?? []).filter((set) => set.lift === liftIndex).map((set) => set.set + 1))));
  const [notes, setNotes] = useState<Record<number, string>>(() => Object.fromEntries(
    (workout?.notes ?? []).map((note) => [note.lift, note.text])));
  const [savedNotes] = useState(() => new Set((workout?.notes ?? []).map((note) => note.lift)));
  const draftRef = useRef(draft);
  useEffect(() => { draftRef.current = draft; }, [draft]);
  const notesRef = useRef(notes);
  useEffect(() => { notesRef.current = notes; }, [notes]);
  const lastSent = useRef(JSON.stringify((workout?.sets ?? [])
    .map(({ lift, set, weight, reps, rpe, unit }) => ({ lift, set, weight, reps, rpe, unit }))));
  const lastNotes = useRef(JSON.stringify(workout?.notes ?? []));

  const alreadyFinished = Boolean(workout?.finished_at);

  async function send(sets: Omit<LoggedSet, "exercise">[], keepalive: boolean, finish = false) {
    const body = JSON.stringify(sets);
    const liftNotes = noteList(notesRef.current);
    const liftSwaps = swapList(swapsRef.current, day);
    await api("workout", { assignment: assignment.id, day: dayIndex, sets, notes: liftNotes, swaps: liftSwaps, ...(finish ? { finish: true } : {}) }, keepalive);
    lastSent.current = body;
    lastNotes.current = JSON.stringify(liftNotes);
    lastSwaps.current = JSON.stringify(liftSwaps);
    const byKey = new Map(sets.map(({ lift, set, ...values }) => [`${lift}:${set}`, values]));
    setDraft((previous) => Object.fromEntries(Object.entries(previous)
      .map(([key, set]) => [key, { ...set, saved: byKey.get(key) }])));
    onLogged(sets.map((set) => ({ ...set, exercise: performedExercise(day, set.lift, liftSwaps)! })), liftNotes, liftSwaps);
  }

  // Background saves add and update sets but never remove one that is already logged:
  // a logged set whose row is mid-edit (or cleared) keeps its last saved values until Save workout.
  const autosave = useAutosave((keepalive) => {
    const sets = Object.entries(draftRef.current).flatMap(([key, set]) => {
      const values = completeSet(set) ?? set.saved;
      if (!values) return [];
      const [lift, position] = key.split(":").map(Number);
      return [{ lift, set: position, ...values }];
    }).sort((a, b) => a.lift - b.lift || a.set - b.set);
    // An empty list is only sent after the client removes the last logged (added) set.
    const notesChanged = JSON.stringify(noteList(notesRef.current)) !== lastNotes.current
      || JSON.stringify(swapList(swapsRef.current, day)) !== lastSwaps.current;
    if (!notesChanged && (JSON.stringify(sets) === lastSent.current || (!sets.length && lastSent.current === "[]"))) return null;
    return send(sets, keepalive);
  });

  function addSet(liftIndex: number) {
    const position = rowCounts[liftIndex];
    if (position >= maxSetsPerLift) return;
    setDraft((previous) => {
      const before = previous[`${liftIndex}:${position - 1}`];
      return { ...previous, [`${liftIndex}:${position}`]: {
        weight: "", reps: before?.reps || (day.lifts[liftIndex].reps ? String(day.lifts[liftIndex].reps) : ""), rpe: "", unit,
      } };
    });
    setRowCounts((counts) => counts.map((count, i) => i === liftIndex ? count + 1 : count));
  }

  // Removes an added set and moves any later added sets up one row. Saved in the background like any other change.
  function removeSet(liftIndex: number, position: number) {
    setDraft((previous) => Object.fromEntries(Object.entries(previous).flatMap(([key, set]) => {
      const [lift, index] = key.split(":").map(Number);
      if (lift !== liftIndex || index < position) return [[key, set]];
      return index === position ? [] : [[`${lift}:${index - 1}`, set]];
    })));
    setRowCounts((counts) => counts.map((count, i) => i === liftIndex ? count - 1 : count));
    autosave.schedule();
  }

  // Swipe "Clear" on a prescribed set: empties the row and drops its logged values on the next background save.
  // The row itself stays, because the coach prescribed it.
  function clearSet(liftIndex: number, position: number) {
    setDraft((previous) => {
      const { [`${liftIndex}:${position}`]: _cleared, ...rest } = previous;
      return rest;
    });
    autosave.schedule();
  }

  function submit() {
    void action.run(() => autosave.exclusive(async () => {
      const sets = Object.entries(draft).filter(([, set]) => set.weight !== "").map(([key, set]) => {
        const [lift, position] = key.split(":").map(Number);
        if (set.reps === "") throw new Error("Enter reps for every set with a weight.");
        return { lift, set: position, weight: +set.weight, reps: +set.reps, rpe: set.rpe === "" ? null : +set.rpe, unit: set.unit };
      }).sort((a, b) => a.lift - b.lift || a.set - b.set);
      if (Object.values(draft).some((set) => set.weight === "" && set.rpe !== "")) {
        throw new Error("Enter a weight (or 0) for each set with an RPE before saving.");
      }
      if (!sets.length) throw new Error("Enter a weight for at least one set. Use zero for an unweighted set.");
      await send(sets, false, true);
      setRevision((value) => value + 1);
      await refresh();
      onFinished();
    }));
  }
  useJumpReports(autosave.status);
  return <form className="stack workout-form" onSubmit={ignoreSubmit} onKeyDown={enterMovesToNextBox}>
    <div className="section-heading">
      <h2>{day.name}</h2>
      <label className="inline-label">Weight unit<select value={unit} onChange={(event) => setUnit(event.target.value as Unit)}>
        <option value="lb">lb</option><option value="kg">kg</option>
      </select></label>
    </div>
    <p className="muted">Log the sets you completed. Enter 0 for an unweighted set. RPE is optional (1–10), but sets without one get no e1RM and don’t count toward PR’s. On a phone, swipe a set left to delete a set you added or clear a logged one.</p>
    {hasSupersets(day) && <p className="superset-hint">{supersetHint}</p>}
    <CommentList comments={commentsOn(messages, assignment.id, dayIndex)} />
    {liftGroups(day, swapList(swaps, day)).map((group) => {
      // One card per exercise. Every set scheme for it is listed at the top and its sets run on in one table.
      // Panels (change exercise, history) are keyed by the first lift; added sets go on the last one, so they land at the end.
      const liftIndex = group[0];
      const lastLift = group[group.length - 1];
      const prescribed = day.lifts[liftIndex];
      const setRows = group.flatMap((of) => Array.from({ length: rowCounts[of] }, (_, index) => ({ of, index })));
      // One notes box, plus any other lift in the group that already had its own saved note.
      const noted = group.filter((of) => savedNotes.has(of));
      // The exercise the client is doing: their swap for this session, or the prescribed one. Same protocol either way.
      const lift = { ...prescribed, exercise: swaps[liftIndex] ?? prescribed.exercise };
      const swapped = lift.exercise !== prescribed.exercise;
      function swap(exercise: string) {
        setSwaps((previous) => {
          const rest = Object.fromEntries(Object.entries(previous).filter(([of]) => !group.includes(+of)));
          return exercise === prescribed.exercise ? rest : { ...rest, ...Object.fromEntries(group.map((of) => [of, exercise])) };
        });
        setChanging(undefined);
        if (openHistory === liftIndex) setOpenHistory(undefined);
        autosave.schedule();
      }
      return <div className={`panel stack${lift.color ? ` superset-${lift.color}` : ""}`} key={liftIndex} data-lift={group.join(" ")}>
      <div className="section-heading">
        <div><h3>{lift.exercise}</h3>
          {swapped && <p className="swap-note">Swapped from {prescribed.exercise} · <button type="button" className="link-button"
            onClick={() => swap(prescribed.exercise)}>Undo</button></p>}
          <SchemeLines lifts={group.map((of) => day.lifts[of])} /><SupersetTag color={lift.color} /></div>
        <div className="lift-actions">
          <button type="button" aria-expanded={changing === liftIndex}
            onClick={() => setChanging(changing === liftIndex ? undefined : liftIndex)}>Change exercise</button>
          <button type="button" aria-expanded={openHistory === liftIndex}
            onClick={() => setOpenHistory(openHistory === liftIndex ? undefined : liftIndex)}>Recent history</button>
        </div>
      </div>
      <CommentList comments={group.flatMap((of) => commentsOn(messages, assignment.id, dayIndex, of))} />
      {changing === liftIndex && <div className="swap-picker stack">
        <label>Do a different exercise today<ExerciseSelect autoFocus label={`Change ${lift.exercise} to`}
          value={lift.exercise} onChange={swap} /></label>
        <p className="muted">Same sets, reps and RPE. Only this workout changes, not your program.</p>
        <div className="actions"><button type="button" onClick={() => setChanging(undefined)}>Cancel</button></div>
      </div>}
      {openHistory === liftIndex && <ExerciseHistory key={`${liftIndex}:${lift.exercise}:${revision}`} exercise={lift.exercise} />}
      <div className="set-grid workout-sets">
        <span>Set</span><span>Weight</span><span>Reps</span><span>RPE</span><span className="live-e1rm-head">e1RM</span><span />
        {setRows.map(({ of, index }, position) => {
          const key = `${of}:${index}`;
          const scheme = day.lifts[of];
          const set = draft[key] ?? { weight: "", reps: scheme.reps ? String(scheme.reps) : "", rpe: "", unit };
          const weightUnit = set.weight === "" ? unit : set.unit;
          const added = index >= scheme.sets;
          const label = `${lift.exercise}, ${added ? "added " : ""}set ${position + 1}`;
          function edit(field: "weight" | "reps" | "rpe", value: string) {
            setDraft((previous) => {
              const current = previous[key] ?? set;
              return { ...previous, [key]: { ...current, unit: current.weight === "" ? unit : current.unit, [field]: value } };
            });
            autosave.schedule();
          }
          const hasValues = Boolean(draft[key] && (set.weight !== "" || set.rpe !== "" || set.saved));
          return <SwipeToDelete key={key} outerClassName="swipe-row" className={`set-row${added ? " added-set" : ""}`}
            label={label} actionLabel={added ? "Delete" : "Clear"} disabled={!added && !hasValues}
            onAction={() => added ? removeSet(of, index) : clearSet(of, index)}>
            <span className="set-number">{position + 1}{added && <small className="added-tag">Added</small>}</span>
            <div className="weight-input">
              <input aria-label={`${label}, weight in ${weightUnit}`} type="number" inputMode="decimal"
                min="0" max="2000" step="any" value={set.weight} placeholder="—" onChange={(event) => edit("weight", event.target.value)} />
              <span>{weightUnit}</span>
            </div>
            <input aria-label={`${label}, reps`} type="number" inputMode="numeric" min="1" max="100" value={set.reps}
              onChange={(event) => edit("reps", event.target.value)} required={set.weight !== ""} />
            <input aria-label={`${label}, RPE`} type="number" inputMode="decimal" min="1" max="10" step="any"
              value={set.rpe} placeholder="—" onChange={(event) => edit("rpe", event.target.value)} />
            <LiveEstimate weight={set.weight} reps={set.reps} rpe={set.rpe} unit={weightUnit} label={label} />
            {added ? <button className="remove-set" type="button" aria-label={`Remove ${label}`}
              onClick={() => removeSet(of, index)}>×</button> : <span />}
          </SwipeToDelete>;
        })}
      </div>
      <button type="button" className="add-set" disabled={rowCounts[lastLift] >= maxSetsPerLift}
        onClick={() => addSet(lastLift)}>+ Add set</button>
      {(noted.length ? noted : [liftIndex]).map((of) => <NoteInput key={of} exercise={lift.exercise} value={notes[of] ?? ""} onChange={(value) => {
        setNotes((previous) => ({ ...previous, [of]: value }));
        autosave.schedule();
      }} />)}
    </div>;
    })}
    <div className="actions">
      <button type="button" className="primary" disabled={action.pending} onClick={finishByButton(submit)}>{alreadyFinished ? "Save changes" : "Finish workout"}</button>
      <AutosaveStatus status={autosave.status} />
    </div>
    <ErrorText error={action.error} />
  </form>;
}

// Read-only copy of the client's tracking screen: one panel per exercise, superset colors, added sets tagged.
// Prescribed rows the client left empty show a dash, so the coach sees exactly what was entered.
type CommentTarget = { client: string; assignment: string; day: number; messages: Message[]; onSent: () => Promise<void> | void };

function WorkoutLog({ workout, day, personal = false, comments }: {
  workout?: Workout; day: Day; personal?: boolean;
  /** For a coach: show comments per exercise and a Comment button on each, tied to this workout. */
  comments?: CommentTarget;
}) {
  const [commenting, setCommenting] = useState<number>();
  if (!workout || (!workout.sets.length && !workout.notes?.length && !workout.swaps?.length)) return <p className="muted">No sets logged yet.</p>;
  const noteFor = (index: number) => workout.notes?.find((note) => note.lift === index)?.text;
  // One panel per exercise, like the client's screen. Self-logged exercises, and logged sets whose exercise left the day, stay on their own.
  const byLift = workoutSetRows(day, workout.sets, workout.swaps);
  const groups = [...(personal ? day.lifts.map((_, index) => [index]) : liftGroups(day, workout.swaps)),
    ...byLift.slice(day.lifts.length).map((_, index) => [day.lifts.length + index])];
  return <div className="stack workout-review">
    <p className="muted">{workout.finished_at ? `Finished ${date(workout.finished_at)}` : `In progress · last saved ${date(workout.completed_at)}`}</p>
    {!personal && hasSupersets(day) && <p className="superset-hint">{supersetHint}</p>}
    {groups.map((group) => {
      const groupIndex = group[0];
      const { lift, exercise, swappedFrom } = byLift[groupIndex];
      const schemes = group.flatMap((index) => byLift[index].lift ?? []);
      const rows = group.flatMap((index) => byLift[index].rows).map((row, position) => ({ ...row, index: position }));
      const clientNotes = lift ? group.flatMap((index) => noteFor(index) ?? []) : [];
      const color = personal ? undefined : lift?.color;
      return <div className={`panel stack${color ? ` superset-${color}` : ""}`} key={groupIndex} data-lift={group.join(" ")}>
        <div><h3>{exercise}{swappedFrom && <span className="swap-from"> (swapped from {swappedFrom})</span>}</h3>{!personal && <SchemeLines lifts={schemes} />}<SupersetTag color={color} /></div>
        <div className="set-grid review-sets" role="table" aria-label={`${exercise} sets`}>
          <span role="columnheader">Set</span><span role="columnheader">Weight</span><span role="columnheader">Reps</span>
          <span role="columnheader">RPE</span><span role="columnheader">Est. 1RM</span>
          {rows.filter((row) => !personal || row.logged).map(({ index, added, logged }) => {
            const tagged = added && !personal;
            return <div role="row" className={`set-row${tagged ? " added-set" : ""}${logged ? "" : " empty-set"}`} key={index}>
              <span role="cell" className="set-number">{index + 1}{tagged && <small className="added-tag">Added</small>}</span>
              <span role="cell" className="set-value">{logged ? `${logged.weight} ${logged.unit}` : "—"}</span>
              <span role="cell" className="set-value">{logged?.reps ?? "—"}</span>
              <span role="cell" className="set-value">{logged?.rpe ?? "—"}</span>
              <span role="cell" className="set-estimate">{logged ? setEstimate(logged) : "—"}</span>
            </div>;
          })}
        </div>
        {clientNotes.map((note, index) => <p className="lift-note-text" key={index}><strong>Client note:</strong> {note}</p>)}
        {comments && lift && <>
          <CommentList comments={group.flatMap((index) => commentsOn(comments.messages, comments.assignment, comments.day, index))} coachView />
          {commenting === groupIndex
            ? <CommentForm client={comments.client} assignment={comments.assignment} day={comments.day} lift={groupIndex} exercise={exercise}
              onCancel={() => setCommenting(undefined)} onSent={async () => { setCommenting(undefined); await comments.onSent(); }} />
            : <button type="button" className="comment-button" onClick={() => setCommenting(groupIndex)}>Comment on {exercise}</button>}
        </>}
      </div>;
    })}
  </div>;
}

/**
 * The coach's queue: every finished workout to review and every unread message thread, across all clients, oldest first.
 * Opening an item shows it here without marking anything; it leaves the queue when the coach marks it reviewed / read or replies.
 * A workout can also be marked reviewed straight from its row, for sessions the coach was there for in person.
 */
function Queue({ total, onChanged }: { total: number; onChanged: () => void }) {
  const [items, setItems] = useState<QueueItem[]>();
  const [loadError, setLoadError] = useState("");
  const [openKey, setOpenKey] = useState("");
  // Counts finished items, so a list requested before one was finished can't bring it back.
  const finished = useRef(0);
  const load = useCallback(async () => {
    const before = finished.current;
    try {
      const next = await api<QueueItem[]>("queue");
      if (before === finished.current) setItems(next);
      setLoadError("");
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Unable to load the queue.");
    }
  }, []);
  // Reloads whenever the badge counts change, so new workouts and messages show up with the minute poll.
  useEffect(() => { void load(); }, [load, total]);
  const finish = (key: string) => {
    finished.current += 1;
    setItems((current) => current?.filter((item) => queueKey(item) !== key));
    // Another item may be open with feedback half typed; leave it open.
    setOpenKey((current) => current === key ? "" : current);
    onChanged();
  };

  return <section className="stack">
    <div className="section-heading"><h1>Queue</h1>
      <button type="button" onClick={() => void load()}>Refresh queue</button>
    </div>
    <ErrorText error={loadError} />
    {!items && !loadError && <p className="muted" role="status">Loading…</p>}
    {items && !items.length && <p className="panel muted">All caught up. Finished workouts and new messages from your clients will show up here, oldest first.</p>}
    {items && items.length > 0 && <>
      <p className="muted">{items.length} to do · oldest first</p>
      <ol className="queue-list">
        {items.map((item) => {
          const key = queueKey(item);
          const open = key === openKey;
          return <QueueRow key={key} item={item} open={open} onToggle={() => setOpenKey(open ? "" : key)} onDone={() => finish(key)} />;
        })}
      </ol>
    </>}
  </section>;
}

const markWorkoutReviewed = (item: QueueItem & { kind: "workout" }) =>
  api("reviewed", { client: item.client, assignment: item.assignment_id, day: item.day });

function QueueRow({ item, open, onToggle, onDone }: { item: QueueItem; open: boolean; onToggle: () => void; onDone: () => void }) {
  const action = useAction();
  return <li className={`panel stack${open ? " open" : ""}`}>
    <div className={`queue-row ${item.kind}`}>
      <span className={`queue-kind ${item.kind}`}>{item.kind === "workout" ? "Workout" : "Message"}</span>
      <div className="queue-text">
        <strong>{item.client_name}</strong>
        {item.kind === "workout"
          ? <small>{item.day_name}{item.program ? ` · ${item.program}` : ""}</small>
          : <small className="queue-preview">{item.count > 1 ? `${item.count} new · ` : ""}{item.latest}</small>}
        <small className="muted"><time dateTime={item.at}>{item.kind === "workout" ? "Finished" : "Sent"} {dateTime(item.at)}</time> · waiting {waited(item.at)}</small>
      </div>
      <div className="queue-buttons">
        {/* Once open, the review form below has its own Mark reviewed button. */}
        {item.kind === "workout" && !open && <button type="button" disabled={action.pending}
          aria-label={`Mark reviewed: ${item.client_name}, ${item.day_name}`}
          onClick={() => void action.run(async () => { await markWorkoutReviewed(item); onDone(); })}>Mark reviewed</button>}
        <button type="button" aria-expanded={open} className={open ? undefined : "primary"} disabled={action.pending}
          onClick={onToggle}>{open ? "Close" : item.kind === "workout" ? "Review" : "Open"}</button>
      </div>
    </div>
    <ErrorText error={action.error} />
    {open && <QueueDetail item={item} onDone={onDone} />}
  </li>;
}

function QueueDetail({ item, onDone }: { item: QueueItem; onDone: () => void }) {
  const action = useAction();
  const [detail, setDetail] = useState<ClientDetail>();
  const [loadError, setLoadError] = useState("");
  const [body, setBody] = useState("");
  const [version, setVersion] = useState(0);
  // version reloads the detail after a per-exercise comment, so it shows under that exercise.
  useEffect(() => {
    let active = true;
    api<ClientDetail>(`client-detail?client=${encodeURIComponent(item.client)}`)
      .then((next) => { if (active) setDetail(next); })
      .catch((error: Error) => { if (active) setLoadError(error.message); });
    return () => { active = false; };
  }, [item.client, version]);
  const markDone = () => item.kind === "workout"
    ? markWorkoutReviewed(item)
    : api("read-messages", { client: item.client });
  const send = () => action.run(async () => {
    // Workout feedback is tied to the workout, so the client sees what it is about.
    await api("message", { client: item.client, body, ...(item.kind === "workout" ? { ref: { assignment: item.assignment_id, day: item.day } } : {}) });
    await markDone();
    setBody("");
    onDone();
  });

  if (loadError) return <ErrorText error={loadError} />;
  if (!detail) return <p className="muted" role="status">Loading…</p>;
  const first = item.client_name.split(" ")[0];
  let content: ReactNode;
  if (item.kind === "workout") {
    const assignment = detail.assignments.find((program) => program.id === item.assignment_id);
    const day = assignment ? assignment.days[item.day] : undefined;
    const workout = detail.workouts.find((log) => log.assignment_id === item.assignment_id && log.day === item.day);
    content = assignment && day ? <>
      {!assignment.personal && <PrescriptionList className="prescription-list" day={day} />}
      <WorkoutLog workout={workout} day={day} personal={assignment.personal} comments={{ client: item.client, assignment: assignment.id,
        day: item.day, messages: detail.messages, onSent: () => setVersion((value) => value + 1) }} />
      <CommentList comments={commentsOn(detail.messages, assignment.id, item.day)} coachView />
    </> : <p className="muted">This workout’s program was removed, so there is nothing left to show.</p>;
  } else {
    // The unread messages plus a little of what came before, for context.
    const recent = detail.messages.slice(-Math.max(item.count + 3, 5));
    content = <ol className="messages">
      {recent.map((message) => <li className="panel" key={message.id}>
        <div className="message-meta"><strong>{message.sender_id === item.client ? message.sender : "You"}</strong>
          <time dateTime={message.created_at}>{dateTime(message.created_at)}</time></div>
        {message.ref && <RefTag value={message.ref} />}
        <p>{message.body}</p>
      </li>)}
    </ol>;
  }

  return <div className="stack queue-detail">
    {content}
    <form className="stack" onSubmit={(event) => { event.preventDefault(); void send(); }}>
      <label>{item.kind === "workout" ? `Feedback on the whole workout to ${first} (optional)` : `Reply to ${first}`}
        <textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={3000} rows={3} /></label>
      <div className="actions">
        <button className="primary" disabled={action.pending || !body.trim()}>
          {item.kind === "workout" ? "Send and mark reviewed" : "Send reply"}</button>
        <button type="button" disabled={action.pending} onClick={() => void action.run(async () => { await markDone(); onDone(); })}>
          {item.kind === "workout" ? "Mark reviewed" : "Mark read, no reply"}</button>
      </div>
      <ErrorText error={action.error} />
    </form>
  </div>;
}

type PersonalLift = { exercise: string; sets: DraftSet[]; note: string };

function PersonalWorkout({ assignment, workout, refresh, onClose, onSaved }: {
  assignment?: Assignment; workout?: Workout; refresh: () => Promise<void>; onClose: () => void; onSaved: () => void;
}) {
  const [workoutId] = useState(() => assignment?.id ?? crypto.randomUUID());
  const [name, setName] = useState(assignment?.name ?? "My workout");
  const [unit, setUnit] = useState<Unit>(workout?.sets[0]?.unit ?? "lb");
  const emptySet = (): DraftSet => ({ weight: "", reps: "", rpe: "", unit, id: crypto.randomUUID() });
  const [lifts, setLifts] = useState<PersonalLift[]>(() => assignment?.days[0].lifts.map((lift, i) => ({
    exercise: lift.exercise,
    sets: (workout?.sets.filter((set) => set.lift === i) ?? []).map((set) => ({ ...draftFrom(set), id: crypto.randomUUID() })),
    note: workout?.notes?.find((note) => note.lift === i)?.text ?? "",
  })) ?? [{ exercise: exercises[0], sets: [emptySet()], note: "" }]);
  const [history, setHistory] = useState<number>();
  const action = useAction();
  const latest = useRef({ name, lifts });
  useEffect(() => { latest.current = { name, lifts }; }, [name, lifts]);
  const savedName = useRef(assignment?.name ?? "My workout");
  const lastSent = useRef("");

  async function send(body: { id: string; name: string; lifts: { exercise: string; sets: SetValues[]; note?: string }[] },
    rows: Map<string, SetValues>, keepalive: boolean) {
    const json = JSON.stringify(body);
    await api("personal-workout", body, keepalive);
    lastSent.current = json;
    savedName.current = body.name;
    setLifts((current) => current.map((lift) => ({
      ...lift, sets: lift.sets.map((set) => ({ ...set, saved: set.id ? rows.get(set.id) : undefined })),
    })));
  }

  // Background saves send complete sets only. A saved set whose row is mid-edit keeps its saved values.
  // Exercises with no complete sets yet stay on screen and are saved once a set is filled in.
  const autosave = useAutosave((keepalive) => {
    const rows = new Map<string, SetValues>();
    const sent = latest.current.lifts.map((lift) => ({
      exercise: lift.exercise,
      sets: lift.sets.flatMap((set) => {
        const values = completeSet(set) ?? set.saved;
        if (!values) return [];
        if (set.id) rows.set(set.id, values);
        return [values];
      }),
      ...(lift.note.trim() ? { note: lift.note.trim() } : {}),
    })).filter((lift) => lift.sets.length);
    if (!sent.length) return null;
    const body = { id: workoutId, name: latest.current.name.trim() || savedName.current, lifts: sent };
    if (JSON.stringify(body) === lastSent.current) return null;
    return send(body, rows, keepalive).then(() => refresh()).catch((error) => {
      if (lastSent.current === JSON.stringify(body)) return; // Saved; only the list refresh failed.
      throw error;
    });
  });
  const edited = useRef(false);
  useEffect(() => {
    if (edited.current) autosave.schedule();
    edited.current = true;
  }, [name, lifts, autosave.schedule]);

  function editLift(index: number, update: (lift: PersonalLift) => PersonalLift) {
    setLifts((current) => current.map((lift, i) => i === index ? update(lift) : lift));
  }
  function removeLift(index: number) {
    setLifts((current) => current.filter((_, i) => i !== index));
    setHistory(undefined);
  }
  function removePersonalSet(index: number, position: number) {
    editLift(index, (current) => ({ ...current, sets: current.sets.filter((_, i) => i !== position) }));
  }

  function submit() {
    void action.run(() => autosave.exclusive(async () => {
      const rows = new Map<string, SetValues>();
      await send({
        id: workoutId, name,
        lifts: lifts.map((lift) => ({
          exercise: lift.exercise,
          sets: lift.sets.map((set) => {
            const values = { weight: +set.weight, reps: +set.reps, rpe: set.rpe ? +set.rpe : null, unit: set.unit };
            if (set.id) rows.set(set.id, values);
            return values;
          }),
          ...(lift.note.trim() ? { note: lift.note.trim() } : {}),
        })),
      }, rows, false);
      await refresh();
      onSaved();
      onClose();
    }));
  }

  useJumpReports(autosave.status);
  return <form className="stack workout-form" onSubmit={ignoreSubmit} onKeyDown={enterMovesToNextBox}>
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
      <p className="muted">Enter 0 for an unweighted set. RPE is optional and runs from 1 to 10, but sets without one get no e1RM and don’t count toward PR’s. On a phone, swipe a set or an exercise left to delete it.</p>
    </div>
    {lifts.map((lift, index) => <div className="panel stack" key={index}>
      <SwipeToDelete className="section-heading" outerClassName="swipe-heading" label={lift.exercise}
        disabled={lifts.length < 2} onAction={() => removeLift(index)}>
        <label>Exercise<ExerciseSelect value={lift.exercise} onChange={(exercise) => editLift(index, (current) => ({ ...current, exercise }))} /></label>
        <div className="actions">
          <button type="button" aria-expanded={history === index} onClick={() => setHistory(history === index ? undefined : index)}>Recent history</button>
          {lifts.length > 1 && <button type="button" onClick={() => removeLift(index)}>Remove exercise</button>}
        </div>
      </SwipeToDelete>
      {history === index && <ExerciseHistory key={lift.exercise} exercise={lift.exercise} />}
      <div className="set-grid personal-sets">
        <span>Set</span><span>Weight</span><span>Reps</span><span>RPE</span><span className="live-e1rm-head">e1RM</span><span />
        {lift.sets.map((set, position) => {
          const label = `${lift.exercise}, set ${position + 1}`;
          function edit(field: "weight" | "reps" | "rpe", value: string) {
            editLift(index, (current) => ({ ...current, sets: current.sets.map((item, i) => i === position ? { ...item, [field]: value } : item) }));
          }
          return <SwipeToDelete key={set.id ?? position} outerClassName="swipe-row" className="set-row" label={label}
            disabled={lift.sets.length < 2} onAction={() => removePersonalSet(index, position)}>
            <span>{position + 1}</span>
            <div className="weight-input"><input aria-label={`${label}, weight in ${set.unit}`} type="number"
              inputMode="decimal" min="0" max="2000" step="any" placeholder="—" value={set.weight} required
              onChange={(event) => edit("weight", event.target.value)} /><span>{set.unit}</span></div>
            <input aria-label={`${label}, reps`} type="number" inputMode="numeric" min="1" max="100" value={set.reps}
              onChange={(event) => edit("reps", event.target.value)} required />
            <input aria-label={`${label}, RPE`} type="number" inputMode="decimal" min="1" max="10" step="any"
              placeholder="—" value={set.rpe} onChange={(event) => edit("rpe", event.target.value)} />
            <LiveEstimate weight={set.weight} reps={set.reps} rpe={set.rpe} unit={set.unit} label={label} />
            {lift.sets.length > 1 ? <button className="remove-set" type="button" aria-label={`Remove ${label}`}
              onClick={() => removePersonalSet(index, position)}>×</button> : <span />}
          </SwipeToDelete>;
        })}
      </div>
      <button type="button" disabled={lift.sets.length >= 12}
        onClick={() => editLift(index, (current) => ({ ...current, sets: [...current.sets, emptySet()] }))}>Add set</button>
      <NoteInput exercise={lift.exercise} value={lift.note} onChange={(note) => editLift(index, (current) => ({ ...current, note }))} />
    </div>)}
    <ErrorText error={action.error} />
    <div className="actions">
      <button type="button" disabled={lifts.length >= 20}
        onClick={() => setLifts([...lifts, {
          exercise: exercises.find((exercise) => !lifts.some((lift) => lift.exercise === exercise)) ?? exercises[0],
          sets: [emptySet()], note: "",
        }])}>Add exercise</button>
      <button type="button" className="primary" disabled={action.pending} onClick={finishByButton(submit)}>Save workout</button>
      <AutosaveStatus status={autosave.status} />
    </div>
  </form>;
}

function Training({ assignments, workouts, refresh, onLogged, readOnly = false, client, messages, focus, onFocused }: {
  assignments: Assignment[]; workouts: Workout[]; refresh: () => Promise<void>; readOnly?: boolean;
  onLogged?: (assignment: string, day: number, sets: LoggedSet[], notes: LiftNote[], swaps: LiftSwap[]) => void;
  /** Set for a coach's read-only view: opening a completed workout marks it reviewed. */
  client?: string;
  /** The check-in thread, for coach comments tied to a workout or exercise. */
  messages?: Message[];
  /** A workout to open (from a comment in Check-ins), scrolled to its exercise. onFocused is called once it is opened. */
  focus?: WorkoutFocus; onFocused?: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);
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
  const open = (program: string, day: number) => {
    setNotice("");
    setSelection({ program, day });
    const log = workouts.find((item) => item.assignment_id === program && item.day === day);
    if (readOnly && client && log?.needs_review) {
      api("reviewed", { client, assignment: program, day }).then(() => refresh()).catch(() => undefined);
    }
  };
  const openRef = useRef(open);
  useEffect(() => { openRef.current = open; });
  useEffect(() => {
    if (!focus) return;
    setPersonal(false);
    openRef.current(focus.assignment, focus.day);
    onFocused?.();
    // Scroll to the exercise the comment is about once the workout has rendered, else to the top of the workout.
    // No cleanup: onFocused clears focus right away, and that must not cancel the scroll.
    setTimeout(() => {
      const target = container.current?.querySelector(focus.lift == null ? "[data-workout-top]" : `[data-lift~="${focus.lift}"]`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      target?.classList.add("comment-focus");
      setTimeout(() => target?.classList.remove("comment-focus"), 2500);
    }, 80);
  }, [focus, onFocused]);

  if (personal || (assignment?.personal && !readOnly)) {
    return <PersonalWorkout key={assignment?.id ?? "new"} assignment={assignment} workout={workout} refresh={refresh} onClose={done}
      onSaved={() => setNotice("Workout saved.")} />;
  }

  if (assignment) {
    const day = assignment.days[dayIndex];
    return <div className="stack" ref={container}>
      <button onClick={done} data-workout-top>Back to workouts</button>
      {readOnly
        ? <div className="panel stack">
          <h3>{day.name}</h3>
          {!assignment.personal && <PrescriptionList className="prescription-list" day={day} />}
          <WorkoutLog workout={workout} day={day} personal={assignment.personal} comments={client
            ? { client, assignment: assignment.id, day: dayIndex, messages: messages ?? [], onSent: refresh } : undefined} />
          {client && <>
            <CommentList comments={commentsOn(messages, assignment.id, dayIndex)} coachView />
            <CommentForm client={client} assignment={assignment.id} day={dayIndex} onSent={refresh} />
          </>}
        </div>
        : <WorkoutForm key={`${assignment.id}:${dayIndex}`} assignment={assignment} dayIndex={dayIndex} messages={messages}
          workout={workout} refresh={refresh} onLogged={(sets, notes, swaps) => onLogged?.(assignment.id, dayIndex, sets, notes, swaps)}
          onFinished={() => { setNotice(workout?.finished_at ? "Changes saved." : `${day.name} complete. Nice work.`); done(); }} />}
    </div>;
  }

  return <section className="stack">
    {notice && <p role="status">{notice}</p>}
    {!readOnly && <button className="primary" onClick={() => { setNotice(""); setPersonal(true); }}>Log your own workout</button>}
    <h2>Assigned workouts</h2>
    {!assigned.length && <div className="panel"><p className="muted">
      {readOnly ? "No training assigned yet. Use Assign training above to get started." : "Your coach’s workouts will appear here. You can log your own in the meantime."}
    </p></div>}
    {assigned.map((program) => {
      const rows = program.days.map((day, index) => {
        const log = findLog(program, index);
        const target = day.lifts.reduce((count, lift) => count + lift.sets, 0);
        // Added sets don't count toward the target, so an extra set can't stand in for a prescribed one.
        const logged = log ? prescribedSetsLogged(day, log.sets) : 0;
        // Finished means the client tapped Finish workout, logged every prescribed set, or the server auto-finished a partial log
        // (3 hours after its last save, or once the client logged a different workout).
        const finished = Boolean(log?.finished_at) || (target > 0 && logged >= target);
        return { day, index, log, target, logged, finished };
      });
      const upNext = rows.find((row) => !row.finished)?.index;
      const finishedCount = rows.filter((row) => row.finished).length;
      return <div className="panel stack" key={program.id}>
        <div className="section-heading"><h3>{program.name}</h3>
          <small className="muted">{finishedCount} of {rows.length} done</small></div>
        <ul className="workout-list">
          {rows.map(({ day, index, log, target, logged, finished }) => {
            const next = index === upNext;
            const status = finished ? `Completed${log ? ` · ${date(log.finished_at ?? log.completed_at)}` : ""}`
              : logged ? `In progress · ${logged} of ${target} sets logged` : `${liftGroups(day).length} ${liftGroups(day).length === 1 ? "exercise" : "exercises"} · ${target} sets`;
            const verb = readOnly ? "Review" : finished ? "Review" : log ? "Resume" : "Start";
            return <li key={index} className={finished ? "done" : next ? "up-next" : undefined}>
              <span className="workout-mark" aria-hidden="true">{finished ? "✓" : ""}</span>
              <div className="workout-text">
                {next && <span className="up-next-tag">Up next</span>}
                {readOnly && log?.needs_review && <span className="new-tag">New</span>}
                <strong>{day.name}</strong><small>{status}</small>
              </div>
              <button className={next && !readOnly ? "primary" : undefined} aria-label={`${verb} ${day.name}${finished ? " (completed)" : ""}`}
                onClick={() => open(program.id, index)}>
                {readOnly ? "Review" : finished ? "Review / edit" : log ? "Resume" : "Start workout"}
              </button>
            </li>;
          })}
        </ul>
      </div>;
    })}
    <h2>{readOnly ? "Client-logged workouts" : "Your workout log"}</h2>
    {!selfLogged.length ? <p className="muted">No self-logged workouts yet.</p> : <div className="panel">
      <ul className="workout-list">
        {selfLogged.map((program) => {
          const log = findLog(program, 0);
          return <li key={program.id}><div><strong>{program.name}</strong><small>
            {log ? `${date(log.completed_at)} · ${log.sets.length} sets` : "No sets logged"}
          </small></div><button aria-label={`${readOnly ? "Review" : "Edit"} ${program.name}`}
            onClick={() => open(program.id, 0)}>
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
  const [unread, setUnread] = useState<Unread>(noUnread);
  const action = useAction();
  const currentClient = useRef("");
  const requestVersion = useRef(0);
  const refresh = useCallback(async () => {
    if (currentClient.current !== client) return;
    const version = ++requestVersion.current;
    const next = await api<State>(client ? `state?client=${encodeURIComponent(client)}` : "state");
    if (version === requestVersion.current) {
      setState(next);
      setUnread(next.account ? next.unread ?? noUnread : noUnread);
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
  const signedIn = Boolean(account);

  // Checks badge counts every minute while the page is visible, and right away when the person comes back to it.
  useEffect(() => {
    if (!signedIn) return;
    let active = true;
    const check = () => {
      if (document.visibilityState !== "visible") return;
      api<Unread>("unread").then((next) => { if (active) setUnread(next); }).catch(() => undefined);
    };
    const timer = setInterval(check, 60_000);
    document.addEventListener("visibilitychange", check);
    return () => { active = false; clearInterval(timer); document.removeEventListener("visibilitychange", check); };
  }, [signedIn]);
  const checkUnread = useCallback(() => {
    api<Unread>("unread").then(setUnread).catch(() => undefined);
  }, []);
  // The coach's total lives on Queue only, so the same count isn't shown twice; Clients keeps the per-client counts.
  const tabBadge = (item: string) => item === "Check-ins" ? unread.messages
    : item === "Queue" ? unread.messages + unread.workouts : 0;
  const clientCounts = unread.clients[client] ?? { messages: 0, workouts: 0 };
  const tabs = coach ? ["Queue", "Clients", "Programs", "Import", "History", "Calculator"] : ["Training", "Check-ins", "History", "Calculator"];
  const activeTab = tabs.includes(tab) ? tab : tabs[0];

  // A workout to open from a comment in Check-ins; Training clears it once opened.
  const [focus, setFocus] = useState<WorkoutFocus>();
  const clearFocus = useCallback(() => setFocus(undefined), []);
  const focusOn = (ref: MessageRef) => setFocus({ assignment: ref.assignment_id, day: ref.day, lift: ref.lift, nonce: Date.now() });

  const selectedClient = state?.account ? state.clients.find((person) => person.id === client) : undefined;

  // Shows sets saved from an open workout in the workout list right away, without waiting for a refresh.
  const logged = useCallback((assignment: string, day: number, sets: LoggedSet[], notes: LiftNote[], swaps: LiftSwap[]) => {
    setState((previous) => {
      if (!previous?.account) return previous;
      const current = previous.workouts.find((item) => item.assignment_id === assignment && item.day === day);
      const others = previous.workouts.filter((item) => item !== current);
      const workout = { ...current, assignment_id: assignment, day, sets, notes, swaps, completed_at: current?.completed_at ?? new Date().toISOString() };
      return { ...previous, workouts: [workout, ...others] };
    });
  }, []);

  function selectClient(id: string) {
    requestVersion.current++;
    currentClient.current = id;
    setClient(id);
    setClientPane("Training");
    setState((previous) => previous?.account
      ? { ...previous, assignments: [], workouts: [], messages: [] }
      : previous);
  }

  async function switchView(view: "coach" | "client") {
    await api("view", { view });
    await resetAfterSignOut();
  }

  async function resetAfterSignOut() {
    requestVersion.current++;
    currentClient.current = "";
    setState(undefined);
    setUnread(noUnread);
    setClient("");
    setClientPane("Training");
    setTab("");
    try {
      setState(await api<State>("state"));
      setLoadingError("");
    } catch (error) {
      setLoadingError(error instanceof Error ? error.message : "Unable to load account.");
    }
  }

  return <>
    {/* The sign-in screen shows the full logo itself, so it has no header. */}
    {state?.account !== null && <header className="site-header"><div className="header-inner">
      <div className="brand"><img src="/logo.png" alt="Barbell Therapy" width="397" height="120" /></div>
      {account && <div className="account">
        <span>{account.name}</span>
        {account.can_switch && <div className="view-switch" role="group" aria-label="View">
          {(["coach", "client"] as const).map((view) => <button type="button" key={view} disabled={action.pending}
            aria-pressed={account.view === view} onClick={() => {
              if (account.view !== view) void action.run(() => switchView(view));
            }}>{view === "coach" ? "Coach view" : "Client view"}</button>)}
        </div>}
        <button disabled={action.pending} onClick={() => void action.run(async () => {
          await api("logout", {});
          await resetAfterSignOut();
        })}>Sign out</button>
      </div>}
    </div></header>}
    <main>
      <ErrorText error={action.error || loadingError} />
      {loadingError && <button onClick={() => void action.run(refresh)}>Retry</button>}
      {!state && !loadingError && <p className="muted" role="status">Loading…</p>}
      {state?.account === null && <Auth google={state.google} refresh={refresh} />}
      {state?.account && <>
        <nav aria-label="Main" className="tabs">
          {tabs.map((item) => <button type="button" key={item} aria-current={activeTab === item ? "page" : undefined}
            onClick={() => setTab(item)}>{item}<Badge count={tabBadge(item)} label={item === "Queue" ? "to do" : "unread"} /></button>)}
        </nav>
        {activeTab === "Queue" && <Queue total={unread.messages + unread.workouts} onChanged={checkUnread} />}
        {activeTab === "Programs" && <Programs programs={state.programs} refresh={refresh} />}
        {activeTab === "Import" && <Import programs={state.programs} clients={state.clients} refresh={refresh} />}
        {/* Training stays mounted while another tab is open, so an open workout and its entries are still there on return. */}
        {!coach && <section className="stack" hidden={activeTab !== "Training"}>
          <div className="section-heading"><h1>Training</h1>
            <button disabled={action.pending} onClick={() => void action.run(refresh)}>Refresh training</button>
          </div>
          <CoachConnection coach={state.coach} coaches={state.coaches} refresh={refresh} />
          <Training assignments={state.assignments} workouts={state.workouts} refresh={refresh} onLogged={logged}
            messages={state.messages} focus={focus} onFocused={clearFocus} />
        </section>}
        {activeTab === "Calculator" && <Calculator />}
        {activeTab === "History" && <Library showHistory={!coach || Boolean(client)} client={client || undefined} />}
        {activeTab === "Check-ins" && (state.coach
          ? <CheckIns account={state.account} messages={state.messages} unread={unread.messages} refresh={refresh}
            onOpenRef={(ref) => { focusOn(ref); setTab("Training"); }} />
          : <section className="stack"><h1>Check-ins</h1>
            <CoachConnection coach={state.coach} coaches={state.coaches} refresh={refresh} />
          </section>)}
        {activeTab === "Clients" && <section className="stack">
          <div className="section-heading"><h1>Clients</h1>
            <button onClick={() => void action.run(refresh)} disabled={action.pending}>Refresh clients</button>
          </div>
          {state.clients.length + (state.invites ?? []).length > 0 ? <div className="section-heading">
            <label className="client-picker">Client
              <select value={client} onChange={(event) => selectClient(event.target.value)}>
                <option value="">Select a client</option>
                {state.clients.map((person) => {
                  const counts = unread.clients[person.id];
                  const fresh = counts ? counts.messages + counts.workouts : 0;
                  return <option key={person.id} value={person.id}>
                    {fresh ? "● " : ""}{person.name} ({person.email}){person.email === account?.email ? " · you" : ""}{fresh ? ` · ${fresh} new` : ""}
                  </option>;
                })}
                {(state.invites ?? []).map((invite) => <option key={`invite:${invite.email}`} value={`invite:${invite.email}`} disabled>
                  {invite.name} ({invite.email}) · waiting to sign in
                </option>)}
              </select>
            </label>
          </div> : null}
          {!selectedClient && unread.messages + unread.workouts > 0 && <ul className="panel new-list">
            {state.clients.filter((person) => unread.clients[person.id]).map((person) => {
              const counts = unread.clients[person.id];
              const parts = [counts.messages && `${counts.messages} message${counts.messages === 1 ? "" : "s"}`,
                counts.workouts && `${counts.workouts} workout${counts.workouts === 1 ? "" : "s"} to review`].filter(Boolean);
              return <li key={person.id}><span><strong>{person.name}</strong> <small>{parts.join(" · ")}</small></span>
                <button type="button" onClick={() => {
                  selectClient(person.id);
                  setClientPane(counts.workouts || !counts.messages ? "Training" : "Check-ins");
                }}>Open</button></li>;
            })}
          </ul>}
          {(state.invites ?? []).length > 0 && !selectedClient && <p className="muted">
            {(state.invites ?? []).map((invite) => invite.name).join(", ")} {(state.invites ?? []).length === 1 ? "hasn’t" : "haven’t"} signed in yet. Clients show up here once they sign in with Google using the exact email you added. See Waiting to sign in below to resend the invite.
          </p>}
          {state.clients.length === 0 && <p className="panel muted">No clients yet. Add one below. Clients who sign up on their own can also choose you under Connect with a coach.</p>}
          {selectedClient && <div className="stack client-detail" key={client}>
            <h2>{selectedClient.name}</h2>
            <nav className="tabs secondary" aria-label="Client">
              {["Training", "Check-ins"].map((item) => <button type="button" key={item}
                aria-current={clientPane === item ? "page" : undefined} onClick={() => setClientPane(item)}>{item}
                <Badge count={item === "Training" ? clientCounts.workouts : clientCounts.messages}
                  label={item === "Training" ? "to review" : "unread"} /></button>)}
            </nav>
            {clientPane === "Training" ? <>
              <Assign client={client} programs={state.programs} refresh={refresh} />
              <button disabled={action.pending} onClick={() => void action.run(refresh)}>Refresh training</button>
              <Training assignments={state.assignments} workouts={state.workouts} refresh={refresh} readOnly client={client}
                messages={state.messages} focus={focus} onFocused={clearFocus} />
            </> : <CheckIns account={state.account} messages={state.messages} client={client} unread={clientCounts.messages} refresh={refresh}
              onOpenRef={(ref) => { focusOn(ref); setClientPane("Training"); }} />}
          </div>}
          {selectedClient && selectedClient.email !== account?.email && <RemoveClient person={selectedClient}
            onRemoved={async () => { selectClient(""); }} />}
          {!selectedClient && <AddClient invites={state.invites ?? []} programs={state.programs ?? []} refresh={refresh} />}
        </section>}
      </>}
      {/* Which deploy this phone is running, so a stale tab or home-screen app can be spotted. */}
      {appVersion && <p className="app-version">Version {appVersion}</p>}
    </main>
  </>;
}
