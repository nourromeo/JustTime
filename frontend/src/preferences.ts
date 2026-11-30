import { storageKeys } from "./appConfig";
export type Preferences = { zone: string; scene: string; art: string; face: string; clock: string; stars: boolean; pulse: boolean };
export function readPreferences(): Partial<Preferences> | null {
  try {
    const raw = localStorage.getItem(storageKeys.preferences);
    const value = raw ? JSON.parse(raw) : null;
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch { return null; }
}
export function savePreferences(value: Preferences | null) {
  try {
    if (value) localStorage.setItem(storageKeys.preferences, JSON.stringify(value));
    else localStorage.removeItem(storageKeys.preferences);
    localStorage.removeItem(storageKeys.clock);
    localStorage.removeItem(storageKeys.pulse);
  } catch {}
}
