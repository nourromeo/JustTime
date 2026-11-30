export const pulseOptions = [
  { kind: "minute", label: "1 min", duration: 3500 },
  { kind: "hour", label: "1 hour", duration: 5000 },
  { kind: "midnight", label: "Midnight", duration: 6000 },
] as const;
export type PulseKind = typeof pulseOptions[number]["kind"];
export type PulsePreview = { kind: PulseKind; id: number };
export const pulseDuration = (kind: PulseKind) => pulseOptions.find(option => option.kind === kind)!.duration;
