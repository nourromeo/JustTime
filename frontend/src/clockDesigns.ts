export const clockDesigns = [
  ["classic", "Classic"],
  ["modern-glow", "Modern Glow"],
  ["roman", "Roman"],
  ["slim", "Slim"],
  ["skeuomorphic", "Skeuomorphic"],
  ["aurora", "Aurora"],
  ["premium", "Premium"],
  ["futuristic", "Futuristic"],
] as const;

// Clock also supports legacy URL values that are intentionally not shown in Studio.
export type ClockDesign = string;

export function isClockDesign(value: string | null): value is ClockDesign {
  return clockDesigns.some(([id]) => id === value);
}
