export type FocusArea = "SHOOTING" | "BALLHANDLING" | "CONDITIONING" | "DEFENSE" | "ATHLETICISM";

export interface DrillTemplate {
  name: string;
  description: string;
  sets: number;
  reps: number;
  durationSeconds?: number;
  coinReward: number;
}

// Stand-in for a real film-analysis model: a curated bank of drills per focus
// area. `generateWorkout` below is the seam where a real vision/video model
// would plug in (e.g. sampling frames from the uploaded film and asking an
// LLM to pick + tune drills instead of choosing from this static bank).
const DRILL_BANK: Record<FocusArea, DrillTemplate[]> = {
  SHOOTING: [
    { name: "Form Shooting", description: "Close-range one-hand form shots focusing on follow-through.", sets: 3, reps: 15, coinReward: 15 },
    { name: "Catch-and-Shoot Spots", description: "Five-spot catch-and-shoot around the arc.", sets: 4, reps: 10, coinReward: 20 },
    { name: "Free Throws", description: "Free throw reps, rest 10s between sets.", sets: 5, reps: 10, coinReward: 15 },
    { name: "Off-the-Dribble Pull-ups", description: "One-dribble pull-up jumpers, both directions.", sets: 3, reps: 12, coinReward: 20 },
  ],
  BALLHANDLING: [
    { name: "Stationary Dribble Series", description: "Crossover, between-the-legs, behind-the-back combo.", sets: 3, reps: 20, coinReward: 15 },
    { name: "Two-Ball Dribbling", description: "Simultaneous two-ball dribbling for control.", sets: 3, durationSeconds: 45, reps: 1, coinReward: 20 },
    { name: "Cone Weave", description: "Weave through 6 cones full speed, both hands.", sets: 4, reps: 1, coinReward: 20 },
    { name: "Full-Speed Change of Direction", description: "Sprint-dribble with hard stops and direction changes.", sets: 4, reps: 6, coinReward: 15 },
  ],
  CONDITIONING: [
    { name: "Suicides", description: "Full-court suicides for wind and lower-body endurance.", sets: 4, reps: 1, coinReward: 25 },
    { name: "Defensive Slides", description: "Lateral defensive slide intervals.", sets: 5, durationSeconds: 30, reps: 1, coinReward: 15 },
    { name: "Jump Rope Intervals", description: "High-tempo jump rope intervals.", sets: 4, durationSeconds: 60, reps: 1, coinReward: 15 },
    { name: "Suicide + Layup Finish", description: "Sprint the line then finish a full-speed layup.", sets: 3, reps: 4, coinReward: 20 },
  ],
  DEFENSE: [
    { name: "Closeout Drill", description: "Sprint closeouts to a shooter, hand up, balanced stance.", sets: 4, reps: 8, coinReward: 20 },
    { name: "Mirror Slides", description: "Mirror a partner's lateral movement for reaction time.", sets: 3, durationSeconds: 40, reps: 1, coinReward: 15 },
    { name: "Box-Out Reps", description: "Box-out and rebound reps against a bag or partner.", sets: 4, reps: 10, coinReward: 20 },
    { name: "1-on-1 Containment", description: "Live 1-on-1 focused purely on staying in front.", sets: 5, reps: 1, coinReward: 25 },
  ],
  ATHLETICISM: [
    { name: "Depth Jumps", description: "Box depth jumps for explosive first step.", sets: 4, reps: 6, coinReward: 20 },
    { name: "Lateral Bounds", description: "Bounding side to side for hip explosiveness.", sets: 3, reps: 10, coinReward: 15 },
    { name: "Sprint Starts", description: "10-yard sprint starts from a defensive stance.", sets: 5, reps: 1, coinReward: 20 },
    { name: "Vertical Jump Reps", description: "Max-effort vertical jumps with full recovery.", sets: 4, reps: 5, coinReward: 20 },
  ],
};

const FOCUS_SUMMARY: Record<FocusArea, string> = {
  SHOOTING: "Your film shows an inconsistent release point and a tendency to drift on the follow-through. This workout locks in shooting form and repeatable mechanics.",
  BALLHANDLING: "Your film shows the ball getting loose under pressure and a dominant-hand bias. This workout builds two-hand control and change-of-direction handles.",
  CONDITIONING: "Your film shows a drop-off in movement quality in the second half. This workout targets game-speed conditioning so your legs hold up late.",
  DEFENSE: "Your film shows late closeouts and high recovery steps. This workout sharpens stance, reaction, and closeout discipline.",
  ATHLETICISM: "Your film shows room to add explosiveness off the floor and out of cuts. This workout builds first-step burst and vertical power.",
};

export function generateWorkout(focusArea: FocusArea) {
  const pool = DRILL_BANK[focusArea];
  const drills = pool.map((d, i) => ({ ...d, order: i }));
  return {
    title: `${focusArea[0]}${focusArea.slice(1).toLowerCase()} Builder`,
    aiSummary: FOCUS_SUMMARY[focusArea],
    drills,
  };
}
