export const colors = {
  background: "#0d0d10",
  surface: "#1a1a1f",
  surfaceAlt: "#232329",
  border: "#2c2c33",
  primary: "#d64536",
  primaryDark: "#a8362a",
  accent: "#8b5cf6",
  coin: "#e0b83c",
  text: "#f5f5f7",
  textMuted: "#9a9aa2",
  success: "#4caf6d",
  danger: "#e0392c",
};

export const spacing = (n: number) => n * 8;

export const radius = {
  sm: 8,
  md: 14,
  lg: 24,
  full: 999,
};

export const rarityColors: Record<string, string> = {
  starter: colors.textMuted,
  common: "#8fa3b0",
  rare: "#4a9fe0",
  legendary: colors.coin,
};
