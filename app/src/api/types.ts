export type FocusArea = "SHOOTING" | "BALLHANDLING" | "CONDITIONING" | "DEFENSE" | "ATHLETICISM";
export type EquipSlot = "SHIRT" | "SHORTS" | "SHOES" | "HAT";

export interface User {
  id: string;
  email: string;
  displayName: string;
  coins: number;
}

export interface Drill {
  id: string;
  workoutId: string;
  name: string;
  description: string;
  sets: number;
  reps: number;
  durationSeconds: number | null;
  coinReward: number;
  completed: boolean;
  completedAt: string | null;
  order: number;
}

export interface Workout {
  id: string;
  userId: string;
  filmSubmissionId: string;
  title: string;
  aiSummary: string;
  createdAt: string;
  drills: Drill[];
}

export interface FilmSubmission {
  id: string;
  userId: string;
  title: string;
  focusArea: FocusArea;
  notes: string | null;
  videoUri: string | null;
  status: string;
  createdAt: string;
  workout?: Workout | null;
}

export interface ShopItem {
  id: string;
  slug: string;
  name: string;
  slot: EquipSlot;
  price: number;
  assetKey: string;
  rarity: string;
  owned: boolean;
}

export interface AvatarEquip {
  id: string;
  userId: string;
  shirtSlug: string | null;
  shortsSlug: string | null;
  shoesSlug: string | null;
  hatSlug: string | null;
}
