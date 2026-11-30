import { storageKeys, validZone, atmosphereScenes, artScenes, faces } from "./appConfig";
import { isClockDesign } from "./clockDesigns";

export type Preferences = {
  zone: string; scene: string; art: string; face: string; clock: string; stars: boolean; pulse: boolean;
};

/** Only accept recognized values from untrusted browser storage. */
export function readPreferences(): Partial<Preferences> | null {
  try {
    const raw = localStorage.getItem(storageKeys.preferences);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const value = parsed as Record<string, unknown>;
    const result: Partial<Preferences> = {};
    if (typeof value.zone === "string" && validZone(value.zone)) result.zone = value.zone;
    if (atmosphereScenes.some(scene => scene === value.scene)) result.scene = value.scene as string;
    if (artScenes.some(art => art === value.art) || value.art === "off") result.art = value.art as string;
    if (faces.some(face => face === value.face)) result.face = value.face as string;
    if (typeof value.clock === "string" && isClockDesign(value.clock)) result.clock = value.clock;
    if (typeof value.stars === "boolean") result.stars = value.stars;
    if (typeof value.pulse === "boolean") result.pulse = value.pulse;
    return Object.keys(result).length ? result : null;
  } catch {
    return null;
  }
}
export function savePreferences(value: Preferences | null) {
  try {
    if (value) localStorage.setItem(storageKeys.preferences, JSON.stringify(value));
    else localStorage.removeItem(storageKeys.preferences);
    // Migrate old per-feature settings.
    localStorage.removeItem(storageKeys.clock);
    localStorage.removeItem(storageKeys.pulse);
  } catch {
    // Browsers may disable storage; the current session still works.
  }
}
