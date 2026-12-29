// Jake's exercise library from the Barbell Therapy spec, grouped by muscle.
export const exerciseGroups = [
  { area: "Legs", group: "General", exercises: ["High Bar Squat", "Low Bar Squat", "Squat", "Conventional Deadlift", "Sumo Deadlift", "Trap Bar Deadlift"] },
  { area: "Legs", group: "Glutes", exercises: ["Lunges", "Bulgarian Split Squats", "Glute Bridges", "Reverse Hack Squat", "Hatfield Split Squat SSB"] },
  { area: "Legs", group: "Hamstrings", exercises: ["RDL", "Machine Hamstring Curl", "B Stance RDL", "Hack Squat Good Morning", "Reverse Hack Squat Good Morning"] },
  { area: "Legs", group: "Quads", exercises: ["Leg Extensions", "Hack Squat", "Front Squat", "Leg Press", "Sissy Squat", "SSB Squat", "Marrs Bar Squat"] },
  { area: "Upper Back", group: "Rows", exercises: [
    "Seated Cable Row", "Seated Cable Row (Unilateral)", "Dumbbell Row", "Barbell Row", "Landmine T-Bar Row",
    "Chest Supported Row", "Chest Supported Row (Unilateral)", "Single Arm Iso Row", "Row (Any)",
  ] },
  { area: "Upper Back", group: "Lats", exercises: [
    "Lat Pulldown", "Machine Lat Pulldown", "Pull-Ups (Assisted)", "Single Arm Cable Pulldown",
    "Single Arm Machine Pulldown", "Single Arm Pulldown (Any)", "Narrow Grip Cable Pulldown", "Elevated Seated Row", "Dumbbell Lat Row",
  ] },
  { area: "Upper Back", group: "Traps", exercises: ["Shrugs"] },
  { area: "Lower Back", group: null, exercises: ["Back Extensions", "Plank"] },
  { area: "Chest", group: null, exercises: [
    "Bench", "Reverse Grip Bench", "Dumbbell Bench", "Incline Barbell", "Incline Dumbbell", "Decline Barbell", "Incline Smith Machine",
    "Pec Fly Machine", "Dumbbell Fly", "Dips (Weighted or Assisted)",
  ] },
  { area: "Biceps", group: null, exercises: ["Preacher Curl Machine", "Incline DB Curl", "DB Curl Arnold Press Combo", "Biceps (Any)"] },
  { area: "Triceps", group: null, exercises: [
    "Press Downs / Rope Splits", "Overhead Extensions", "Cable Kickbacks", "Skull Crushers / DB Rollbacks", "Narrow Grip Bench",
    "Tricep Press Downs", "Triceps (Any)", "Dips (Weighted or Assisted)",
  ] },
  { area: "Shoulders", group: null, exercises: [
    "DB Arnold Press", "Smith Machine Seated Overhead Press", "Machine Press", "Standing Barbell Press",
    "Landmine Unilateral Press", "Push Press", "Shoulder Press (Any)", "DB Lateral Raise", "Cable Lateral Raise",
    "DB Curl Arnold Press Combo",
  ] },
  { area: "Abs", group: null, exercises: ["Leg Raises", "Plank", "Crunches", "Cable Crunches", "Decline Bench Sit-Ups", "Abs (Any)"] },
] as const;

// An exercise can sit in more than one group (Plank, Dips). It is still one exercise with one history.
export const exercises = [...new Set(exerciseGroups.flatMap((group) => group.exercises))];

export const exerciseGroupLabel = (group: typeof exerciseGroups[number]) =>
  group.group ? `${group.area} · ${group.group}` : group.area;

// Names from earlier versions of the library. Saved programs and logged sets may still use them,
// so they are read as the matching name on Jake's list.
export const renamedExercises: Record<string, string> = {
  "Back Squat": "Squat",
  "Bench Press": "Bench",
  "Romanian Deadlift": "RDL",
  "Dumbbell Bench Press": "Dumbbell Bench",
  "Overhead Press": "Standing Barbell Press",
  // Renamed in Jake's 2026-12-05 list.
  "Deadlift": "Conventional Deadlift",
  "Hamstring Curl": "Machine Hamstring Curl",
  "Incline Smith": "Incline Smith Machine",
};

// Old names with no match on Jake's list. Not offered for new work, but old programs
// and history that use them keep working.
export const retiredExercises = ["Paused Bench Press", "Split Squat", "Pull-Up", "Hip Thrust"];

/** Every name the API accepts: the current library, renamed names and retired names. */
export const knownExercises = [...new Set([...exercises, ...Object.keys(renamedExercises), ...retiredExercises])] as [string, ...string[]];

/** The current library name for a stored exercise name. */
export function canonicalExercise(name: string): string {
  return renamedExercises[name] ?? name;
}

/** Stored names that read as `name` (itself plus any old names renamed to it). */
export function storedNamesFor(name: string): string[] {
  return [name, ...Object.keys(renamedExercises).filter((old) => renamedExercises[old] === name)];
}

export const units = ["lb", "kg"] as const;
export type Unit = typeof units[number];

/** Superset colors, like Jake's spreadsheet highlights. Exercises in a day with the same color are done as a superset. */
export const supersetColors = ["yellow", "red", "green", "blue", "purple"] as const;
export type SupersetColor = typeof supersetColors[number];

export const supersetColorName = (color: SupersetColor) => color[0].toUpperCase() + color.slice(1);

/** Longest prescription note. Raised from 60 to 120 for imports, which fold weight, cap, tempo and video requests into it. */
export const noteLimit = 120;

export type Prescription = {
  exercise: string;
  sets: number;
  /** Reps, or the low end of a rep range when `repsMax` is set. 0 when the coach gives no rep target (blank sets). */
  reps: number;
  repsMax?: number;
  /** Target RPE, or the low end of an RPE range when `rpeMax` is set. Null when the coach gives no RPE. */
  rpe: number | null;
  rpeMax?: number;
  /** Short coach note (up to noteLimit), e.g. "BW", "SSB" or "Optional". */
  note?: string;
  /** Superset color. Exercises in the same day with the same color are a superset. */
  color?: SupersetColor;
};

const range = (low: number, high?: number) => high != null && high !== low ? `${low}–${high}` : `${low}`;

/** "3 × 8–10 @ RPE 7–8 · BW", or "4 sets" when there is no rep target. */
export function formatPrescription(lift: Prescription): string {
  const rpe = lift.rpe == null ? "" : ` @ RPE ${range(lift.rpe, lift.rpeMax)}`;
  const volume = lift.reps > 0 ? `${lift.sets} × ${range(lift.reps, lift.repsMax)}` : `${lift.sets} ${lift.sets === 1 ? "set" : "sets"}`;
  return `${volume}${rpe}${lift.note ? ` · ${lift.note}` : ""}`;
}

export type Day = { name: string; lifts: Prescription[] };

/**
 * Copies superset colors from `source` onto `days`. Days are matched by name and lifts by position,
 * and only where the exercise is the same, so nothing else in `days` changes.
 */
export function withSupersetColors(days: Day[], source: Day[]): Day[] {
  return days.map((day) => {
    const match = source.find((item) => item.name === day.name);
    if (!match) return day;
    return { ...day, lifts: day.lifts.map((lift, i) => {
      const from = match.lifts[i];
      if (!from || canonicalExercise(from.exercise) !== canonicalExercise(lift.exercise)) return lift;
      const { color: _old, ...rest } = lift;
      return from.color ? { ...rest, color: from.color } : rest;
    }) };
  });
}

/** A day's name and prescriptions as plain values, independent of key order and stored old names. */
export const dayPrescription = (day: Day) => [day.name, day.lifts.map((lift) => [canonicalExercise(lift.exercise), lift.sets,
  lift.reps, lift.repsMax ?? null, lift.rpe, lift.rpeMax ?? null, lift.note ?? null, lift.color ?? null])];

export const sameSupersetColors = (a: Day[], b: Day[]) =>
  a.length === b.length && a.every((day, d) => day.lifts.length === b[d].lifts.length &&
    day.lifts.every((lift, i) => (lift.color ?? null) === (b[d].lifts[i].color ?? null)));

/** A client's short note on one exercise in one logged session, e.g. "left knee felt off". */
export type LiftNote = { lift: number; text: string };
export const liftNoteMax = 200;

/**
 * A client's exercise change for one session: they did `exercise` in place of the prescribed lift at `lift`
 * (e.g. Seated Cable Row for "Row (Any)"). The prescription (sets, reps, RPE, note, color) stays, and the
 * sets are logged under `exercise`. Only that session changes, never the program or other days.
 */
export type LiftSwap = { lift: number; exercise: string };

/**
 * What a check-in message is about: one assigned workout, and optionally one exercise in it (lift index).
 * Names are copied when the message is sent, so the label still reads right if the program is later edited or deleted.
 */
export type MessageRef = { assignment_id: string; day: number; day_name: string; program: string; lift?: number; exercise?: string };

/** The exercise actually done at `liftIndex`: the client's swap if they made one, else the prescribed one. */
export const performedExercise = (day: Day, liftIndex: number, swaps?: LiftSwap[]) =>
  swaps?.find((swap) => swap.lift === liftIndex)?.exercise ?? day.lifts[liftIndex]?.exercise;

/**
 * Lift indexes grouped for display: back-to-back lifts of the same exercise (and superset color) are one exercise
 * with several set schemes, e.g. Bench 2 × 5 then Bench 2 × 3. Lifts the client swapped to different exercises stay apart.
 * Only the display is grouped. Sets, notes, swaps and comments are still saved per lift.
 */
export function liftGroups(day: Day, swaps?: LiftSwap[]): number[][] {
  const groups: number[][] = [];
  day.lifts.forEach((lift, index) => {
    const before = day.lifts[index - 1];
    if (before && before.exercise === lift.exercise && before.color === lift.color
      && performedExercise(day, index - 1, swaps) === performedExercise(day, index, swaps)) groups[groups.length - 1].push(index);
    else groups.push([index]);
  });
  return groups;
}

export type LoggedSet = {
  lift: number;
  set: number;
  exercise: string;
  weight: number;
  reps: number;
  rpe: number | null;
  unit: Unit;
};

// Barbell Therapy RPE chart: percent of 1RM by reps to failure (reps + reps in reserve).
// One chart for everyone. Index 0 is 1 rep to failure (RPE 10 single).
const chartPercent = [
  100, 95.5, 92.2, 89.2, 86.3, 83.7, 81.1, 78.6, 76.2, 73.9,
  70.7, 68.0, 65.3, 62.6, 59.9, 57.2, 54.5, 51.8, 49.1, 46.4,
  43.7, 41.0, 38.3, 35.6, 32.9,
];

export const chartReps = { min: 1, max: 15 } as const;
export const chartRpe = { min: 0, max: 10 } as const;

/** Percent of 1RM (e.g. 81.1) for a set of `reps` at `rpe`. Half RPEs are midpoints. Null when off the chart. */
export function rpePercent(reps: number, rpe: number): number | null {
  if (!Number.isInteger(reps) || reps < chartReps.min || reps > chartReps.max) return null;
  if (!Number.isFinite(rpe) || rpe < chartRpe.min || rpe > chartRpe.max) return null;
  const toFailure = reps + (10 - rpe);
  const low = Math.floor(toFailure);
  const fraction = toFailure - low;
  const lowPercent = chartPercent[low - 1];
  return fraction === 0 ? lowPercent : lowPercent + (chartPercent[low] - lowPercent) * fraction;
}

/** Unrounded e1RM from the RPE chart. Null when off the chart or the set has no RPE (no e1RM without an RPE). */
export function estimatedMax(weight: number, reps: number, rpe?: number | null): number | null {
  if (rpe == null) return null;
  const percent = rpePercent(reps, rpe);
  return percent == null ? null : weight / (percent / 100);
}

/** Weight for `reps` at `rpe` given an (unrounded) e1RM, rounded to `increment` (1 = whole lb). */
export function weightFor(oneRepMax: number, reps: number, rpe: number, increment = 1): number | null {
  const percent = rpePercent(reps, rpe);
  return percent == null ? null : Math.round(oneRepMax * percent / 100 / increment) * increment;
}

/**
 * Most set rows a client can log for one exercise in an assigned workout, prescribed plus added.
 * Rows past the prescription are sets the client added (e.g. an extra single to hit a target RPE).
 */
export const maxSetsPerLift = 20;

/** True when a logged set is one the client added beyond the prescribed sets. */
export const isAddedSet = (day: Day, set: Pick<LoggedSet, "lift" | "set">) =>
  set.set >= (day.lifts[set.lift]?.sets ?? 0);

/** How many prescribed sets are logged. Added sets don't count, so they never make a day look complete. */
export const prescribedSetsLogged = (day: Day, sets: Pick<LoggedSet, "lift" | "set">[]) =>
  sets.filter((set) => !isAddedSet(day, set)).length;

/** One set row in a logged workout: a prescribed slot (logged or not) or a set the client added. */
export type WorkoutSetRow = { index: number; added: boolean; logged?: LoggedSet };

/**
 * A workout laid out per exercise the way the client's tracking screen shows it: every prescribed set row,
 * plus any added rows, each with the set the client logged there (if any). Logged sets whose exercise is
 * no longer in the day are kept at the end, grouped by exercise, so nothing the client entered is hidden.
 * Kept separate from the UI so a "protocol vs actual" view can reuse it.
 */
export type WorkoutSetGroup = { lift?: Prescription; exercise: string; swappedFrom?: string; rows: WorkoutSetRow[] };

export function workoutSetRows(day: Day, sets: LoggedSet[], swaps?: LiftSwap[]): WorkoutSetGroup[] {
  const groups: WorkoutSetGroup[] = day.lifts.map((lift, liftIndex) => {
    const logged = sets.filter((set) => set.lift === liftIndex);
    const count = Math.max(lift.sets, ...logged.map((set) => set.set + 1));
    const exercise = performedExercise(day, liftIndex, swaps);
    return { lift, exercise, ...(exercise !== lift.exercise ? { swappedFrom: lift.exercise } : {}), rows: Array.from({ length: count }, (_, index) => ({
      index, added: index >= lift.sets, logged: logged.find((set) => set.set === index),
    })) };
  });
  const orphans = sets.filter((set) => !day.lifts[set.lift]);
  for (const lift of [...new Set(orphans.map((set) => set.lift))]) {
    const logged = orphans.filter((set) => set.lift === lift).sort((a, b) => a.set - b.set);
    groups.push({ exercise: logged[0].exercise,
      rows: logged.map((set, index) => ({ index, added: false, logged: set })) });
  }
  return groups;
}

const poundsPerKilogram = 2.20462;
/** A logged weight in lb (kg sets are converted, unrounded). */
export const setPounds = (set: Pick<LoggedSet, "weight" | "unit">) => set.unit === "kg" ? set.weight * poundsPerKilogram : set.weight;

/** Rep counts shown on the PR's list. */
export const prReps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export type PersonalRecord = { reps: number; weight: number; rpe: number | null; date: string };
export type PersonalRecords = { e1rm: { value: number; date: string; set: PersonalRecord } | null; byReps: (PersonalRecord | null)[] };

/**
 * A client's bests for one exercise from every logged set: the heaviest weight (lb, whole number) done for exactly
 * each rep count 1-10, and the highest e1RM (any reps on the RPE chart). Bodyweight sets (no weight) and sets
 * with no RPE don't count. Ties on weight go to the lower RPE, then to the first date it was done.
 */
export function personalRecords(rows: { completed_at: string; logged_set: LoggedSet }[]): PersonalRecords {
  const byReps: (PersonalRecord | null)[] = prReps.map(() => null);
  let e1rm: PersonalRecords["e1rm"] = null;
  for (const { completed_at, logged_set: set } of rows) {
    const pounds = setPounds(set);
    if (!(pounds > 0) || set.rpe == null || !Number.isInteger(set.reps) || set.reps < 1) continue;
    const rpe = set.rpe;
    const record: PersonalRecord = { reps: set.reps, weight: Math.round(pounds), rpe: set.rpe, date: completed_at };
    const index = set.reps - 1;
    if (index < byReps.length) {
      const best = byReps[index];
      if (!best || record.weight > best.weight || (record.weight === best.weight && (rpe < (best.rpe ?? 10)
        || (rpe === best.rpe && record.date < best.date)))) byReps[index] = record;
    }
    const max = estimatedMax(pounds, set.reps, set.rpe);
    if (max != null) {
      const value = Math.round(max);
      if (!e1rm || value > e1rm.value || (value === e1rm.value && completed_at < e1rm.date)) e1rm = { value, date: completed_at, set: record };
    }
  }
  return { e1rm, byReps };
}
