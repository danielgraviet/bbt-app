// Coach data import: a copy-paste prompt the coach gives their own AI, the CSV format it returns,
// and strict, row-by-row checking of that CSV before anything is saved. No AI runs on our side.
import { exerciseGroupLabel, exerciseGroups, exercises, noteLimit, renamedExercises, supersetColors, type Day, type Prescription, type SupersetColor } from "./training";

export const importColumns = [
  "program", "week", "day", "exercise", "original_name", "sets", "reps", "reps_max", "rpe", "rpe_max",
  "weight", "weight_max", "cap", "tempo", "video", "superset", "note",
] as const;
type Column = typeof importColumns[number];
const requiredColumns: Column[] = ["program", "day", "exercise", "sets", "reps", "rpe"];

export const unknownExercise = "UNKNOWN";

export const importTemplate = `${importColumns.join(",")}\n`;

export function libraryText() {
  return exerciseGroups.map((group) => `${exerciseGroupLabel(group)}: ${group.exercises.join("; ")}`).join("\n");
}

export function coachPrompt() {
  return `You are converting a strength coach's training notes into a CSV file for the Barbell Therapy app.

Output ONLY the CSV, inside a single \`\`\`csv code block. No other text before or after it.

The first line must be exactly this header:
${importColumns.join(",")}

Write one row per prescription line, in the order the notes list them.

COLUMNS
- program: the program or block name (e.g. "Summer Build 8"). If the notes give none, write "Imported program".
- week: the week number if the notes give one, else blank.
- day: the workout's name as the coach wrote it, e.g. "Day 1". Leave out the week; it has its own column.
- exercise: the EXACT name from the exercise library below for the same movement. Copy it character for character. If no library name is clearly the same movement, write ${unknownExercise}. Never invent, shorten or reword a library name.
  Variations of a library lift use the base lift with the variation in tempo or note: "2 count pause squat" -> Squat (tempo "2 count pause"); "low bar squat" -> Low Bar Squat; "deficit sumo deadlift" -> Sumo Deadlift (note "2in deficit"); "deadlift" with no style -> Conventional Deadlift. "Of choice" exercises use the "(Any)" name when the library has one, e.g. "Biceps of choice" -> Biceps (Any).
- original_name: the exercise exactly as the coach wrote it, without sets, reps or load.
- sets: whole number of working sets. Required.
- reps: whole number. "3x10" -> 10. For a range "8-10" put 8 here and 10 in reps_max. If the coach gives only a rep cap ("cap 6 reps"), put the cap here too. If the notes give no reps at all (e.g. "3 sets to RPE 8"), leave blank.
- reps_max: top of a rep range, else blank.
- rpe: target RPE, 1 to 10 (halves allowed, e.g. 7.5). For a range "8-9" put 8 here and 9 in rpe_max. "Cap RPE 7" with no other RPE target -> 7. Blank if none.
- rpe_max: top of an RPE range, else blank.
- weight: a load in lb ONLY when the coach prescribes one. Numbers only, no "lb". "Bar" = 45. For a range "35-45 lb" put 35 here and 45 in weight_max. Bodyweight, plates, bands or kg go in note instead.
- weight_max: top of a weight range, else blank.
- cap: a rep or RPE cap as short text, e.g. "6 reps", "RPE 7", "RPE 7 or 10 reps". Else blank.
- tempo: a tempo or pause as short text, e.g. "4-2-0", "2 count pause". Else blank.
- video: yes when the coach asks the client to send a video (e.g. "Send one set"), else blank.
- superset: a short label (A, B, C) shared by exercises done back to back as a superset or circuit in the same day. Blank otherwise.
- note: other short coaching cues: setup, equipment, grip, angle, "move them fast". Under 60 characters. Don't repeat what other columns already say.

RULES
- A number after @ that is greater than 10 is a weight, not an RPE: "1x6@187" -> sets 1, reps 6, weight 187, rpe blank. "3 sets at 209" -> sets 3, weight 209.
- Per-set RPE lists become one row per group of equal values, in order: "3x4@6,7,8" -> three rows: 1x4@6, 1x4@7, 1x4@8. "4x5@6,7,7,8" -> 1x5@6, 2x5@7, 1x5@8. "2x12@8,7" -> 1x12@8, 1x12@7.
- Different set groups of the same exercise are separate rows: "1x6@8" then "2x4@6" -> two rows.
- Leave out warm-up sets.
- Leave out weights the client already lifted (a training log, e.g. "Sets: 292 lb, 308 lb, 264"). Only the plan goes in.
- Leave out things that are not lifts: cardio, check-in forms, general reminders.
- Never make up a number that is not in the notes. If something is unclear, leave the cell blank and say why in note.
- Wrap any cell that contains a comma in double quotes.

EXERCISE LIBRARY (group: names separated by semicolons)
${libraryText()}

MY NOTES
[Paste your notes for one client here]`;
}

// ---------- CSV parsing ----------

/** Splits CSV text into rows of cells (RFC 4180 quotes). Removes a BOM and a surrounding ``` code fence. */
export function parseCsv(text: string): string[][] {
  let source = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const fenced = source.match(/```[a-zA-Z]*\n([\s\S]*?)```/);
  if (fenced) source = fenced[1];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"' && cell.trim() === "") { quoted = true; cell = ""; }
    else if (char === ",") { row.push(cell); cell = ""; }
    else if (char === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += char;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.map((cells) => cells.map((value) => value.trim()));
}

// ---------- Checking ----------

export type ImportIssue = { row: number; message: string };

export type ImportRow = {
  /** Line number in the file (the header is line 1). */
  row: number;
  program: string;
  dayName: string;
  /** Library name, or null when the coach's AI marked it unknown or wrote a name not in the library. */
  exercise: string | null;
  /** What the CSV put in the exercise column. */
  given: string;
  originalName: string;
  sets: number;
  /** Null when the notes gave no reps. The program needs reps, so the coach fills them in before saving. */
  reps: number | null;
  repsMax?: number;
  rpe: number | null;
  rpeMax?: number;
  weight?: number;
  weightMax?: number;
  cap?: string;
  tempo?: string;
  video: boolean;
  superset?: string;
  note?: string;
};

export type ImportCheck = { rows: ImportRow[]; errors: ImportIssue[]; warnings: ImportIssue[] };

// Old library names (e.g. "Deadlift") still import, as their current name.
const libraryByLower = new Map([
  ...Object.entries(renamedExercises).map(([old, name]) => [old.toLowerCase(), name] as const),
  ...(exercises as readonly string[]).map((name) => [name.toLowerCase(), name] as const),
]);

/** Checks parsed CSV rows. Errors block the import; warnings are shown in review. */
export function checkImport(text: string): ImportCheck {
  const errors: ImportIssue[] = [];
  const warnings: ImportIssue[] = [];
  const table = parseCsv(text).map((cells, index) => ({ cells, line: index + 1 }))
    .filter(({ cells }) => cells.some((cell) => cell !== ""));
  if (!table.length) return { rows: [], errors: [{ row: 0, message: "The file is empty." }], warnings };

  const header = table[0].cells.map((cell) => cell.toLowerCase().replace(/\s+/g, "_"));
  const position = new Map<string, number>();
  header.forEach((name, i) => { if (!position.has(name)) position.set(name, i); });
  const missing = requiredColumns.filter((column) => !position.has(column));
  if (missing.length) {
    errors.push({ row: table[0].line, message: `The header is missing ${missing.join(", ")}. The first line must be: ${importColumns.join(",")}` });
    return { rows: [], errors, warnings };
  }
  const extra = header.filter((name) => name && !(importColumns as readonly string[]).includes(name));
  if (extra.length) warnings.push({ row: table[0].line, message: `Ignored unknown column${extra.length === 1 ? "" : "s"}: ${extra.join(", ")}.` });
  if (table.length === 1) errors.push({ row: 0, message: "The file has a header but no rows." });

  const rows: ImportRow[] = [];
  for (const { cells, line } of table.slice(1)) {
    const get = (column: Column) => { const i = position.get(column); return i == null ? "" : cells[i] ?? ""; };
    const problems: string[] = [];
    if (cells.length > header.length) problems.push(`the row has ${cells.length} cells but the header has ${header.length}. Wrap any cell with a comma in double quotes`);

    const text = (column: Column, max: number, required = false) => {
      const value = get(column);
      if (required && !value) problems.push(`${column} is required`);
      if (value.length > max) problems.push(`${column} is over ${max} characters`);
      return value || undefined;
    };
    const number = (column: Column, min: number, max: number, { integer = false, required = false } = {}) => {
      const value = get(column).replace(/\s*(lbs?|reps?)$/i, "").replace(/^rpe\s*/i, "");
      if (!value) { if (required) problems.push(`${column} is required`); return undefined; }
      const parsed = Number(value);
      if (!/^\d+(\.\d+)?$/.test(value) || (integer && !Number.isInteger(parsed)) || parsed < min || parsed > max) {
        problems.push(`${column} must be ${integer ? "a whole number" : "a number"} from ${min} to ${max} (got "${get(column)}")`);
        return undefined;
      }
      return parsed;
    };

    const program = text("program", 80, true) ?? "";
    const week = number("week", 1, 99, { integer: true });
    const day = text("day", 80, true) ?? "";
    const given = get("exercise");
    if (!given) problems.push(`exercise is required (write ${unknownExercise} if it isn't in the library)`);
    const originalName = text("original_name", 80) ?? "";
    const sets = number("sets", 1, 12, { integer: true, required: true });
    const reps = number("reps", 1, 100, { integer: true });
    const repsMax = number("reps_max", 1, 100, { integer: true });
    const rpe = number("rpe", 1, 10);
    const rpeMax = number("rpe_max", 1, 10);
    const weight = number("weight", 0, 2000);
    const weightMax = number("weight_max", 0, 2000);
    const cap = text("cap", 40);
    const tempo = text("tempo", 40);
    const videoText = get("video").toLowerCase();
    if (videoText && !["yes", "y", "true", "1", "no", "n", "false", "0"].includes(videoText)) problems.push(`video must be yes or blank (got "${get("video")}")`);
    const superset = text("superset", 12);
    const note = text("note", noteLimit);

    if (repsMax != null && reps == null) problems.push("reps_max is set but reps is blank");
    else if (repsMax != null && reps != null && repsMax < reps) problems.push("reps_max is lower than reps");
    if (rpeMax != null && rpe == null) problems.push("rpe_max is set but rpe is blank");
    else if (rpeMax != null && rpe != null && rpeMax < rpe) problems.push("rpe_max is lower than rpe");
    if (rpe != null && rpe * 2 !== Math.round(rpe * 2)) problems.push(`rpe must be a whole or half number (got "${get("rpe")}")`);
    if (weightMax != null && weight == null) problems.push("weight_max is set but weight is blank");
    else if (weightMax != null && weight != null && weightMax < weight) problems.push("weight_max is lower than weight");

    const dayName = week != null && !/week/i.test(day) ? `Week ${week} · ${day}` : day;
    if (dayName.length > 80) problems.push("week and day together together are over 80 characters");

    if (problems.length) {
      for (const message of problems) errors.push({ row: line, message: `${message}.` });
      continue;
    }
    const exercise = given.toUpperCase() === unknownExercise ? null : libraryByLower.get(given.toLowerCase()) ?? null;
    if (reps == null) warnings.push({ row: line, message: "No reps given. Add reps before creating the program." });
    rows.push({
      row: line, program, dayName, exercise, given, originalName: originalName || given, sets: sets!, reps: reps ?? null,
      ...(repsMax != null && reps != null && repsMax > reps ? { repsMax } : {}),
      rpe: rpe ?? null,
      ...(rpeMax != null && rpe != null && rpeMax > rpe ? { rpeMax } : {}),
      ...(weight != null ? { weight } : {}),
      ...(weightMax != null && weight != null && weightMax > weight ? { weightMax } : {}),
      ...(cap ? { cap } : {}), ...(tempo ? { tempo } : {}),
      video: ["yes", "y", "true", "1"].includes(videoText),
      ...(superset ? { superset } : {}), ...(note ? { note } : {}),
    });
  }
  return { rows, errors, warnings };
}

/** Numbers in the coach's original notes, for checking that the CSV made none up. */
export function sourceNumbers(source: string) {
  return new Set((source.match(/\d+(?:\.\d+)?/g) ?? []).map(Number));
}

/** Values in a row that don't appear anywhere in the original notes. 1 is skipped: split per-set RPEs create 1-set rows. */
export function unsupportedNumbers(row: ImportRow, numbers: Set<number>) {
  const values: [string, number | null | undefined][] = [
    ["sets", row.sets], ["reps", row.reps], ["reps_max", row.repsMax], ["rpe", row.rpe], ["rpe_max", row.rpeMax],
    ["weight", row.weight === 45 && !numbers.has(45) ? undefined : row.weight], ["weight_max", row.weightMax],
  ];
  return values.filter(([, value]) => value != null && value !== 1 && !numbers.has(value))
    .map(([column, value]) => `${column} ${value}`);
}

/** Weight, cap, tempo, note and video folded into the prescription note, since the program model has no fields for them yet. */
export function importNote(row: ImportRow) {
  const weight = row.weight == null ? undefined : row.weightMax != null ? `${row.weight}–${row.weightMax} lb` : `${row.weight} lb`;
  return [weight, row.cap && `Cap ${row.cap.replace(/^cap\s*/i, "")}`, row.tempo && (/^\d/.test(row.tempo) ? `Tempo ${row.tempo}` : row.tempo),
    row.note, row.video && "Send video"].filter(Boolean).join(" · ");
}

export type ImportedProgram = { name: string; days: Day[]; rows: ImportRow[][] };

/**
 * Groups checked rows into programs and days, in the order they appear. `mapping` gives the library name
 * picked for each unknown exercise (keyed by `unknownKey`); rows whose key maps to null are skipped.
 * Lifts with no reps get reps 0, which the program editor asks the coach to fill in.
 */
export function buildPrograms(rows: ImportRow[], mapping: Record<string, string | null>): { programs: ImportedProgram[]; errors: ImportIssue[] } {
  const errors: ImportIssue[] = [];
  const programs: ImportedProgram[] = [];
  for (const row of rows) {
    const exercise = row.exercise ?? mapping[unknownKey(row)];
    if (!exercise) continue;
    let program = programs.find((item) => item.name === row.program);
    if (!program) programs.push(program = { name: row.program, days: [], rows: [] });
    let dayIndex = program.days.findIndex((day) => day.name === row.dayName);
    if (dayIndex < 0) { dayIndex = program.days.push({ name: row.dayName, lifts: [] }) - 1; program.rows.push([]); }
    // A mapped unknown keeps the coach's own name in the note, e.g. "Cable push downs" on Triceps (Any).
    const note = [row.exercise ? "" : row.originalName, importNote(row)].filter(Boolean).join(" · ");
    const lift: Prescription = {
      exercise, sets: row.sets, reps: row.reps ?? 0, ...(row.repsMax ? { repsMax: row.repsMax } : {}),
      rpe: row.rpe, ...(row.rpeMax ? { rpeMax: row.rpeMax } : {}), ...(note ? { note } : {}),
    };
    program.days[dayIndex].lifts.push(lift);
    program.rows[dayIndex].push(row);
  }
  for (const program of programs) {
    if (program.days.length > 36) errors.push({ row: 0, message: `${program.name} has ${program.days.length} workouts. A program holds up to 36; split it into more programs.` });
    program.days.forEach((day, d) => {
      if (day.lifts.length > 20) errors.push({ row: program.rows[d][20].row, message: `${program.name} · ${day.name} has ${day.lifts.length} exercises. A workout holds up to 20.` });
      // Superset labels become colors, in the order they first appear in the day.
      const labels = [...new Set(program.rows[d].map((row) => row.superset?.toLowerCase()).filter((label): label is string => Boolean(label)))];
      const colorFor = (label: string): SupersetColor | undefined =>
        (supersetColors as readonly string[]).includes(label) ? label as SupersetColor : supersetColors.filter((color) => !labels.includes(color))[labels.filter((item) => !(supersetColors as readonly string[]).includes(item)).indexOf(label)];
      if (labels.length > supersetColors.length) errors.push({ row: program.rows[d][0].row, message: `${program.name} · ${day.name} has ${labels.length} superset groups. A workout can have up to ${supersetColors.length}.` });
      day.lifts.forEach((lift, i) => {
        const label = program.rows[d][i].superset?.toLowerCase();
        const color = label ? colorFor(label) : undefined;
        if (color) lift.color = color;
        if ((lift.note?.length ?? 0) > noteLimit) errors.push({ row: program.rows[d][i].row, message: `The combined note is over ${noteLimit} characters: "${lift.note}". Shorten note, cap or tempo.` });
      });
    });
  }
  return { programs, errors };
}

/** Rows with the same unknown exercise share one mapping choice. */
export const unknownKey = (row: ImportRow) => `${row.given}\u0000${row.originalName}`.toLowerCase();
