import "server-only";
import { createHash } from "node:crypto";
import { programTemplates } from "./program-templates";
import type { Store } from "./store";
import { dayPrescription, type Day } from "./training";

/** Fingerprint of a program's days, used by a template's `replaces` list. Only prescription fields count. */
export const templateFingerprint = (days: Day[]) =>
  createHash("sha256").update(JSON.stringify(days.map(dayPrescription))).digest("hex");

const uuidFrom = (value: string) => {
  const hex = createHash("sha256").update(value).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
};

/** Pick the one person whose name starts with `prefix`; a Gmail address breaks a tie. */
function matchByName<T extends { name: string; email: string }>(people: T[], prefix: string) {
  const wanted = prefix.trim().toLowerCase();
  const matches = people.filter((person) => person.name.trim().toLowerCase().startsWith(wanted));
  const gmail = matches.filter((person) => person.email.toLowerCase().endsWith("@gmail.com"));
  return matches.length === 1 ? matches[0] : gmail.length === 1 ? gmail[0] : undefined;
}

/** Adds templates marked autoAssign to the coach's programs and gives each to its client (or invite). Safe to repeat. */
export async function autoAssignTemplates(db: Store, coach: string) {
  const templates = programTemplates.filter((template) => template.autoAssign);
  const added = programTemplates.filter((template) => template.autoAdd);
  if (!templates.length && !added.length) return;
  const [programs, clients, invites] = await Promise.all([db.programs(coach), db.clients(coach), db.invites(coach)]);
  for (const template of added) {
    try {
      const claimed = await db.claimTemplateAdd(coach, uuidFrom(`added:${coach}:${template.name}`));
      if (!claimed || programs.some((item) => item.name === template.name)) continue;
      await db.createProgram(coach, { id: uuidFrom(`template:${coach}:${template.name}`), name: template.name, days: template.days });
    } catch (error) {
      console.error("Template auto-add failed", error instanceof Error ? error.message : error);
    }
  }
  for (const template of templates) {
    try {
      const { client: name, own } = template.autoAssign!;
      // `own`: only the coach's own client-view profile (same id as selfClientId in lib/firestore.ts), and only for the named coach.
      const self = clients.find((person) => person.id === uuidFrom(`self-client:${coach}`));
      const client = own ? (self && matchByName([self], name)) : matchByName(clients, name);
      const invite = client || own ? undefined : matchByName(invites, name);
      // Only the coach who has this client (or invite) gets the program; other coaches are left alone.
      if (!client && !invite) continue;
      let program = programs.find((item) => item.name === template.name);
      if (!program) {
        program = { id: uuidFrom(`template:${coach}:${template.name}`), name: template.name, days: template.days };
        // The client already got it and the coach has since deleted it from Programs: don't bring it back.
        if (client && (await db.assignedPrograms(client.id)).includes(program.id)) continue;
        try {
          await db.createProgram(coach, program);
        } catch {
          // Created by a request running at the same time.
        }
      } else if (template.replaces?.includes(templateFingerprint(program.days))) {
        const old = new Set(template.replaces);
        await db.upgradeTemplateProgram(coach, program.id, (days) => old.has(templateFingerprint(days)), template.days);
      }
      if (client) {
        if (!(await db.assignedPrograms(client.id)).includes(program.id)) {
          await db.assign(coach, client.id, program.id, uuidFrom(`auto:${program.id}:${client.id}`));
        }
        continue;
      }
      if (invite && invite.program !== program.id) await db.setInviteProgram(coach, invite.email, program.id);
    } catch (error) {
      console.error("Template auto-assign failed", error instanceof Error ? error.message : error);
    }
  }
}
