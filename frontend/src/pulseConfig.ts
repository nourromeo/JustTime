export type PulseKind = "minute" | "hour" | "midnight";
export const pulseDuration = (kind: PulseKind) => kind === "minute" ? 3500 : kind === "hour" ? 5000 : 6000;
