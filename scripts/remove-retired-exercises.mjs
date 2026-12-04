// One-off cleanup: removes the retired starter exercises from Firestore.
// Dry run by default (lists what would change). Pass --apply to write.
//
//   FIREBASE_PROJECT_ID=... FIREBASE_SERVICE_ACCOUNT_JSON='{...}' node scripts/remove-retired-exercises.mjs
//   ... node scripts/remove-retired-exercises.mjs --apply
//
// Rules:
// - Programs: drop lifts that use a retired exercise; drop days left empty; delete programs left empty.
// - Assignments (incl. personal workouts): drop those lifts and the logged sets for them, renumbering
//   the remaining sets' lift index. If any day would be left empty, the whole assignment and its
//   logged workouts are deleted (renumbering days would break the logged workout ids).
import { applicationDefault, cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Leg Press was taken off this list on 2026-12-04: it is back in the library for Brandy's program.
export const RETIRED = new Set(["Paused Bench Press", "Split Squat", "Pull-Up", "Hip Thrust"]);

export function planProgram(program) {
  const days = program.days
    .map((day) => ({ ...day, lifts: day.lifts.filter((lift) => !RETIRED.has(lift.exercise)) }))
    .filter((day) => day.lifts.length);
  const removed = program.days.flatMap((day) => day.lifts).filter((lift) => RETIRED.has(lift.exercise));
  if (!removed.length) return null;
  return days.length ? { action: "update", days, removed } : { action: "delete", removed };
}

export function planAssignment(assignment, workouts) {
  const removed = assignment.days.flatMap((day) => day.lifts).filter((lift) => RETIRED.has(lift.exercise));
  const strayWorkouts = workouts.filter((w) => w.sets.some((set) => RETIRED.has(set.exercise)));
  if (!removed.length && !strayWorkouts.length) return null;
  const keptByDay = assignment.days.map((day) => day.lifts.map((lift, i) => [lift, i]).filter(([lift]) => !RETIRED.has(lift.exercise)));
  if (keptByDay.some((kept) => !kept.length)) {
    return { action: "delete", removed, workouts: workouts.map((w) => ({ id: w.id, action: "delete" })) };
  }
  const days = assignment.days.map((day, d) => ({ ...day, lifts: keptByDay[d].map(([lift]) => lift) }));
  const workoutPlans = workouts.flatMap((w) => {
    const indexMap = new Map((keptByDay[w.day] ?? []).map(([, oldIndex], newIndex) => [oldIndex, newIndex]));
    const sets = w.sets.filter((set) => !RETIRED.has(set.exercise) && indexMap.has(set.lift))
      .map((set) => ({ ...set, lift: indexMap.get(set.lift) }));
    if (sets.length === w.sets.length && sets.every((s, i) => s.lift === w.sets[i].lift)) return [];
    if (!sets.length) return [{ id: w.id, action: "delete" }];
    return [{ id: w.id, action: "update", sets, exercises: [...new Set(sets.map((s) => s.exercise))] }];
  });
  return { action: "update", days, removed, workouts: workoutPlans };
}

async function main() {
  const apply = process.argv.includes("--apply");
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Set FIREBASE_PROJECT_ID.");
  const credentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const app = initializeApp({ projectId, credential: credentials ? cert(JSON.parse(credentials)) : applicationDefault() });
  const db = getFirestore(app);
  const [programs, assignments, workouts] = await Promise.all(["programs", "assignments", "workouts"].map((c) => db.collection(c).get()));
  const workoutsByAssignment = new Map();
  for (const doc of workouts.docs) {
    const w = { id: doc.id, ...doc.data() };
    workoutsByAssignment.set(w.assignment_id, [...(workoutsByAssignment.get(w.assignment_id) ?? []), w]);
  }
  const batch = db.batch();
  let changes = 0;
  const names = (lifts) => lifts.map((l) => l.exercise).join(", ");
  for (const doc of programs.docs) {
    const plan = planProgram(doc.data());
    if (!plan) continue;
    changes++;
    console.log(`program "${doc.data().name}" (${doc.id}): ${plan.action}, removing ${names(plan.removed)}`);
    plan.action === "delete" ? batch.delete(doc.ref) : batch.update(doc.ref, { days: plan.days });
  }
  for (const doc of assignments.docs) {
    const plan = planAssignment(doc.data(), workoutsByAssignment.get(doc.id) ?? []);
    if (!plan) continue;
    changes++;
    console.log(`assignment "${doc.data().name}" (${doc.id}, client ${doc.data().client}): ${plan.action}, removing ${names(plan.removed) || "logged sets only"}`);
    plan.action === "delete" ? batch.delete(doc.ref) : batch.update(doc.ref, { days: plan.days });
    for (const w of plan.workouts) {
      const ref = db.collection("workouts").doc(w.id);
      console.log(`  workout ${w.id}: ${w.action}`);
      w.action === "delete" ? batch.delete(ref) : batch.update(ref, { sets: w.sets, exercises: w.exercises });
    }
  }
  if (!changes) return console.log("Nothing uses a retired exercise.");
  if (!apply) return console.log("\nDry run. Re-run with --apply to make these changes.");
  await batch.commit();
  console.log("\nDone.");
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((error) => { console.error(error.message); process.exit(1); });
