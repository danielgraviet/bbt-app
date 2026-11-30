import "server-only";

export function coachEmails() {
  return [...new Set((process.env.BBT_COACH_EMAILS ?? "")
    .split(",").map((email) => email.trim().toLowerCase()).filter(Boolean))];
}

export function isCoachEmail(email: string) {
  return coachEmails().includes(email.toLowerCase());
}
