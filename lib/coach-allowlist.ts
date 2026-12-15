import "server-only";
import { createHash } from "node:crypto";

const emailKey = (email: string) => createHash("sha256").update(email.trim().toLowerCase()).digest("hex");

// Coaches added in code, stored as SHA-256 of the lowercased email so addresses stay out of this public repo.
// Coaches listed in the BBT_COACH_EMAILS environment variable are added to these.
const builtInCoachKeys = [
  "9c11053b784005ff40f3770a19fc5088589752a2dacd3a4e84b7de49de718fda", // Josh Parker, added 2026-12-04
  "9da47b10e1f55f6341cc78f5ab9ce897b2d9e565211c2567402c3ed98dfcff89", // Britt Loose, added 2026-12-15
];

/** Email-index keys (sha256 of the lowercased email) of every allowed coach. */
export function coachEmailKeys() {
  const fromEnv = (process.env.BBT_COACH_EMAILS ?? "").split(",").map((email) => email.trim()).filter(Boolean).map(emailKey);
  return [...new Set([...fromEnv, ...builtInCoachKeys])];
}

export function isCoachEmail(email: string) {
  return coachEmailKeys().includes(emailKey(email));
}
