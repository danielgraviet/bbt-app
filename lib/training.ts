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

// Epley estimate adjusted for estimated reps in reserve when RPE is supplied.
export function estimatedMax(weight: number, reps: number, rpe?: number | null) {
  const effectiveReps = reps + (rpe == null ? 0 : 10 - rpe);
  return effectiveReps === 1 ? weight : weight * (1 + effectiveReps / 30);
}
