export const exercises = [
  "Back Squat", "Bench Press", "Deadlift", "Overhead Press", "Front Squat",
  "Romanian Deadlift", "Paused Bench Press", "Barbell Row", "Lat Pulldown",
  "Dumbbell Bench Press", "Leg Press", "Split Squat", "Pull-Up", "Hip Thrust",
] as const;

export const units = ["lb", "kg"] as const;
export type Unit = typeof units[number];

export type Prescription = {
  exercise: string;
  sets: number;
  reps: number;
  rpe: number;
};

export type Day = { name: string; lifts: Prescription[] };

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

/** Unrounded e1RM from the RPE chart. A set with no RPE is treated as RPE 10. Null when off the chart. */
export function estimatedMax(weight: number, reps: number, rpe?: number | null): number | null {
  const percent = rpePercent(reps, rpe ?? 10);
  return percent == null ? null : weight / (percent / 100);
}

/** Weight for `reps` at `rpe` given an (unrounded) e1RM, rounded to `increment` (1 = whole lb). */
export function weightFor(oneRepMax: number, reps: number, rpe: number, increment = 1): number | null {
  const percent = rpePercent(reps, rpe);
  return percent == null ? null : Math.round(oneRepMax * percent / 100 / increment) * increment;
}
