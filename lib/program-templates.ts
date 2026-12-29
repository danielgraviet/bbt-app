import type { Day } from "./training";

// Ready-made programs a coach can copy into their Programs list with one tap.
// `autoAssign` adds the program for the coach on their next visit and gives it to the client or
// invite whose name starts with `client` (a Gmail address wins if several match). Invites get it when they first sign in.
// With `own`, it goes only to the coach's own client-view profile, and only for the coach whose name starts with `client`.
// `replaces` lists fingerprints (lib/auto-assign.ts templateFingerprint) of earlier versions of the template's days.
// A coach's program still exactly equal to one of them is updated to the current days on their next visit, along with
// client copies that are also unchanged and have nothing logged on the days that differ.
// `autoAdd` puts the program in every coach's Programs once, without assigning it. If the coach deletes it, it stays deleted
// (it can still be added again from the "Ready to add" card).
export type ProgramTemplate = { name: string; days: Day[]; autoAssign?: { client: string; own?: boolean }; autoAdd?: boolean; replaces?: string[] };

export const programTemplates: ProgramTemplate[] = [
{
  "name": "Alicia \u00b7 2 Day Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Reverse Hack Squat Good Morning",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "color": "green"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "Alicia"
  }
},
{
  "name": "John Nielsen \u00b7 2 Day Basic Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "John Nielsen"
  }
},
{
  "name": "Lindsay \u00b7 2 Day Basic Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "Lindsay"
  }
},
{
  "name": "Matt \u00b7 2 Day Basic Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "Matt"
  }
},
{
  "name": "Macie \u00b7 2 Day Basic Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "Macie"
  }
},
{
  "name": "KJ \u00b7 2 Day Basic Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null,
          "color": "red"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "red"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end",
          "color": "green"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "KJ"
  },
  "replaces": [
    "20f7261b99210ad1e515e52c5e018bb7b7b4f700ddfea9243918a132d0f9b588"
  ]
},
{
  "name": "Travis \u00b7 2 Day Basic Strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Trap Bar Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    }
  ],
  "autoAssign": {
    "client": "Travis"
  },
  "replaces": ["20f7261b99210ad1e515e52c5e018bb7b7b4f700ddfea9243918a132d0f9b588", "fb25d469a9a16f06d7b9da32f0dedaeedeccaea293391c60ceb2fc3b4f2dcd94"]
},
{
  "name": "Barbell Therapy 2 Day Basic Strength",
  "autoAdd": true,
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "5\u201310 reps, hard by the end"
        }
      ]
    }
  ]
},
{
  "name": "Becky \u00b7 5-week strength",
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "green"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 3 Lower",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 6
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 2,
          "reps": 8,
          "rpe": null,
          "note": "BW"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Back Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": null,
          "note": "Optional"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 5 Full",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 4,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "green"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 3 Lower",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 6
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 2,
          "reps": 8,
          "rpe": null,
          "note": "BW"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Back Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": null,
          "note": "Optional"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 5 Full",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 4,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "green"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 3 Lower",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 6
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 8,
          "rpe": null,
          "note": "BW"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Back Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": null,
          "note": "Optional"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 5 Full",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 4,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "green"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 3 Lower",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 6
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 8,
          "rpe": null,
          "note": "SSB"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Back Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": null,
          "note": "Optional"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 5 Full",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 4,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "green"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 3 Lower",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 6
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Bulgarian Split Squats",
          "sets": 3,
          "reps": 8,
          "rpe": null,
          "note": "SSB"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Back Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": null,
          "note": "Optional"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 5 Full",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 4,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    }
  ]
},
{
  "name": "Brandy \u00b7 5-week strength",
  "autoAssign": { "client": "Brandy" },
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Hack Squat Good Morning",
          "sets": 4,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 8,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Press Downs / Rope Splits",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Hack Squat Good Morning",
          "sets": 4,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 8,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Press Downs / Rope Splits",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Hack Squat Good Morning",
          "sets": 4,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 8,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Press Downs / Rope Splits",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Hack Squat Good Morning",
          "sets": 4,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 8,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Press Downs / Rope Splits",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Hack Squat Good Morning",
          "sets": 4,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 8,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Press Downs / Rope Splits",
          "sets": 3,
          "reps": 8,
          "repsMax": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Narrow Grip Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Her choice of variation",
          "color": "red"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    }
  ]
},
{
  "name": "Josh \u00b7 6-week strength",
  "autoAssign": { "client": "Josh" },
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Incline DB Curl",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Leg Raises",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 5",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Incline DB Curl",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Leg Raises",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 5",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Incline DB Curl",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Leg Raises",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 5",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Incline DB Curl",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Leg Raises",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 5",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Incline DB Curl",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Leg Raises",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 5",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Cable Lateral Raise",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Incline DB Curl",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Squat",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Leg Raises",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "color": "red"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 5",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 3,
          "reps": 8,
          "rpe": 7,
          "repsMax": 10,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "repsMax": 10,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        }
      ]
    }
  ]
},
{
  "name": "Jhon \u00b7 5-week strength",
  "autoAssign": {
    "client": "Jhon"
  },
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1 Squat",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Pyramid up to top triple @8"
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Preacher Curl Machine",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Low incline",
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 3 Bench",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Cable Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "His choice of curl",
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 4 Squat",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 6,
          "rpe": 8,
          "repsMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 4,
          "reps": 10,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "V-bar attachment",
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 5 DL Singles",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1 Squat",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Preacher Curl Machine",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Low incline",
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 3 Bench",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Cable Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "His choice of curl",
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 4 Squat",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 6,
          "rpe": 8,
          "repsMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 4,
          "reps": 10,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "V-bar attachment",
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 5 DL Singles",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1 Squat",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Preacher Curl Machine",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Low incline",
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 3 Bench",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Cable Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "His choice of curl",
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 4 Squat",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 6,
          "rpe": 8,
          "repsMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 4,
          "reps": 10,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "V-bar attachment",
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 5 DL Singles",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1 Squat",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Preacher Curl Machine",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Low incline",
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 3 Bench",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Cable Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "His choice of curl",
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 4 Squat",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 6,
          "rpe": 8,
          "repsMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 4,
          "reps": 10,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "V-bar attachment",
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 5 DL Singles",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1 Squat",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Squat",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Preacher Curl Machine",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 7
        },
        {
          "exercise": "Incline Barbell",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "note": "Low incline",
          "color": "yellow"
        },
        {
          "exercise": "Single Arm Iso Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "green"
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 3 Bench",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 3,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 7,
          "rpeMax": 8
        },
        {
          "exercise": "Narrow Grip Cable Pulldown",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "His choice of curl",
          "color": "yellow"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 4 Squat",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 3,
          "reps": 6,
          "rpe": 8,
          "repsMax": 8
        },
        {
          "exercise": "Machine Press",
          "sets": 4,
          "reps": 10,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "note": "V-bar attachment",
          "color": "green"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 3,
          "reps": 12,
          "rpe": 7,
          "rpeMax": 8,
          "color": "green"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 5 DL Singles",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 3,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 8,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "yellow"
        }
      ]
    }
  ]
},

{
  "name": "Laura \u00b7 5-week strength",
  "autoAssign": {
    "client": "Laura"
  },
  "replaces": [
    "efa553ba18e77e53c0918d34c330c7aaf0fd60a49ba5ae35cf27645edd18bc46"
  ],
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 5,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 6,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 6,
          "repsMax": 8,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 6,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Marrs Bar Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "repsMax": 12,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Dumbbell Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 5,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 6,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 6,
          "repsMax": 8,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Marrs Bar Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "repsMax": 12,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Dumbbell Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 5,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 6,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 6,
          "repsMax": 8,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 6,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Marrs Bar Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "repsMax": 12,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Dumbbell Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 5,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 6,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 6,
          "repsMax": 8,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 3,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Marrs Bar Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "repsMax": 12,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Dumbbell Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1",
      "lifts": [
        {
          "exercise": "Squat",
          "sets": 5,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 3,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 4,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "color": "yellow"
        },
        {
          "exercise": "RDL",
          "sets": 4,
          "reps": 6,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 6,
          "repsMax": 8,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Seated Cable Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Machine Press",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2",
      "lifts": [
        {
          "exercise": "Leg Press",
          "sets": 4,
          "reps": 8,
          "rpe": 7
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 6,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Conventional Deadlift",
          "sets": 1,
          "reps": 5,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8,
          "color": "yellow"
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 5,
          "rpe": 7,
          "color": "yellow"
        },
        {
          "exercise": "Chest Supported Row",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "DB Curl Arnold Press Combo",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        },
        {
          "exercise": "Tricep Press Downs",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9,
          "color": "red"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 3",
      "lifts": [
        {
          "exercise": "Marrs Bar Squat",
          "sets": 4,
          "reps": 5,
          "rpe": 7,
          "rpeMax": 8,
          "color": "yellow"
        },
        {
          "exercise": "Incline Smith Machine",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9,
          "note": "Narrow grip",
          "color": "yellow"
        },
        {
          "exercise": "Leg Extensions",
          "sets": 3,
          "reps": 10,
          "repsMax": 12,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "DB Lateral Raise",
          "sets": 3,
          "reps": 10,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Lat Pulldown",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "rpeMax": 9
        },
        {
          "exercise": "Dumbbell Row",
          "sets": 3,
          "reps": 8,
          "rpe": 8,
          "rpeMax": 9
        }
      ]
    }
  ]
},

{
  "name": "Jake \u00b7 6-week split",
  "autoAssign": {
    "client": "Jake",
    "own": true
  },
  "days": [
    {
      "name": "Week 1 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "repsMax": 7,
          "rpeMax": 9
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 10,
          "rpe": null
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Close to failure"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 2 Lower",
      "lifts": [
        {
          "exercise": "Glute Bridges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Single leg"
        },
        {
          "exercise": "Lunges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Walking"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Sissy Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hack sissy squat"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 3 Back/Core",
      "lifts": [
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Abs (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Shrugs",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 4 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Sumo Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "note": "Deficit, touch and go"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 5 Upper 2",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Decline Barbell",
          "sets": 2,
          "reps": 8,
          "rpe": 8,
          "note": "Camber bar"
        },
        {
          "exercise": "Dips (Weighted or Assisted)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Weighted, hard sets"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        }
      ]
    },
    {
      "name": "Week 1 \u00b7 Day 6 Legs 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Banded"
        },
        {
          "exercise": "RDL",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Leg Extensions",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "repsMax": 7,
          "rpeMax": 9
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 10,
          "rpe": null
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Close to failure"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 2 Lower",
      "lifts": [
        {
          "exercise": "Glute Bridges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Single leg"
        },
        {
          "exercise": "Lunges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Walking"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Sissy Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hack sissy squat"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 3 Back/Core",
      "lifts": [
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Abs (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Shrugs",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 4 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Sumo Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "note": "Deficit, touch and go"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 5 Upper 2",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Decline Barbell",
          "sets": 2,
          "reps": 8,
          "rpe": 8,
          "note": "Camber bar"
        },
        {
          "exercise": "Dips (Weighted or Assisted)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Weighted, hard sets"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        }
      ]
    },
    {
      "name": "Week 2 \u00b7 Day 6 Legs 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Banded"
        },
        {
          "exercise": "RDL",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Leg Extensions",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "repsMax": 7,
          "rpeMax": 9
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 10,
          "rpe": null
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Close to failure"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 2 Lower",
      "lifts": [
        {
          "exercise": "Glute Bridges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Single leg"
        },
        {
          "exercise": "Lunges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Walking"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Sissy Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hack sissy squat"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 3 Back/Core",
      "lifts": [
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Abs (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Shrugs",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 4 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Sumo Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "note": "Deficit, touch and go"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 5 Upper 2",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Decline Barbell",
          "sets": 2,
          "reps": 8,
          "rpe": 8,
          "note": "Camber bar"
        },
        {
          "exercise": "Dips (Weighted or Assisted)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Weighted, hard sets"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        }
      ]
    },
    {
      "name": "Week 3 \u00b7 Day 6 Legs 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Banded"
        },
        {
          "exercise": "RDL",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Leg Extensions",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "repsMax": 7,
          "rpeMax": 9
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 10,
          "rpe": null
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Close to failure"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 2 Lower",
      "lifts": [
        {
          "exercise": "Glute Bridges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Single leg"
        },
        {
          "exercise": "Lunges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Walking"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Sissy Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hack sissy squat"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 3 Back/Core",
      "lifts": [
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Abs (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Shrugs",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 4 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Sumo Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "note": "Deficit, touch and go"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 5 Upper 2",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Decline Barbell",
          "sets": 2,
          "reps": 8,
          "rpe": 8,
          "note": "Camber bar"
        },
        {
          "exercise": "Dips (Weighted or Assisted)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Weighted, hard sets"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        }
      ]
    },
    {
      "name": "Week 4 \u00b7 Day 6 Legs 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Banded"
        },
        {
          "exercise": "RDL",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Leg Extensions",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "repsMax": 7,
          "rpeMax": 9
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 10,
          "rpe": null
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Close to failure"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 2 Lower",
      "lifts": [
        {
          "exercise": "Glute Bridges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Single leg"
        },
        {
          "exercise": "Lunges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Walking"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Sissy Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hack sissy squat"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 3 Back/Core",
      "lifts": [
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Abs (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Shrugs",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 4 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Sumo Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "note": "Deficit, touch and go"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 5 Upper 2",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Decline Barbell",
          "sets": 2,
          "reps": 8,
          "rpe": 8,
          "note": "Camber bar"
        },
        {
          "exercise": "Dips (Weighted or Assisted)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Weighted, hard sets"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        }
      ]
    },
    {
      "name": "Week 5 \u00b7 Day 6 Legs 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Banded"
        },
        {
          "exercise": "RDL",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Leg Extensions",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 1 Upper",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 1,
          "reps": 1,
          "rpe": 8
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Shoulder Press (Any)",
          "sets": 3,
          "reps": 5,
          "rpe": 8,
          "repsMax": 7,
          "rpeMax": 9
        },
        {
          "exercise": "Pec Fly Machine",
          "sets": 3,
          "reps": 10,
          "rpe": null
        },
        {
          "exercise": "Skull Crushers / DB Rollbacks",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Close to failure"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 2 Lower",
      "lifts": [
        {
          "exercise": "Glute Bridges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Single leg"
        },
        {
          "exercise": "Lunges",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Walking"
        },
        {
          "exercise": "Machine Hamstring Curl",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Sissy Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hack sissy squat"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 3 Back/Core",
      "lifts": [
        {
          "exercise": "Single Arm Pulldown (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Row (Any)",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Bench",
          "sets": 3,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Abs (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Shrugs",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 4 Deadlift",
      "lifts": [
        {
          "exercise": "Conventional Deadlift",
          "sets": 2,
          "reps": 8,
          "rpe": 6,
          "rpeMax": 7
        },
        {
          "exercise": "Sumo Deadlift",
          "sets": 2,
          "reps": 5,
          "rpe": 6,
          "rpeMax": 7,
          "note": "Deficit, touch and go"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 5 Upper 2",
      "lifts": [
        {
          "exercise": "Bench",
          "sets": 2,
          "reps": 5,
          "rpe": 8
        },
        {
          "exercise": "Decline Barbell",
          "sets": 2,
          "reps": 8,
          "rpe": 8,
          "note": "Camber bar"
        },
        {
          "exercise": "Dips (Weighted or Assisted)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Weighted, hard sets"
        },
        {
          "exercise": "Biceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        },
        {
          "exercise": "Triceps (Any)",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Hard sets"
        }
      ]
    },
    {
      "name": "Week 6 \u00b7 Day 6 Legs 2",
      "lifts": [
        {
          "exercise": "Hack Squat",
          "sets": 2,
          "reps": 0,
          "rpe": null,
          "note": "Banded"
        },
        {
          "exercise": "RDL",
          "sets": 2,
          "reps": 0,
          "rpe": null
        },
        {
          "exercise": "Leg Extensions",
          "sets": 2,
          "reps": 0,
          "rpe": null
        }
      ]
    }
  ]
},

];
