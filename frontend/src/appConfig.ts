export const atmosphereScenes = ["auto", "dusk", "ocean", "dawn", "space", "mono"] as const;
export const artScenes = ["silk", "aurora", "fluid"] as const;
export const scenes = [...atmosphereScenes, ...artScenes] as const;
export const faces = ["classic", "full", "minimal"] as const;
export const cities = [
  ["Local time", Intl.DateTimeFormat().resolvedOptions().timeZone],
  ["Stockholm", "Europe/Stockholm"], ["Tokyo", "Asia/Tokyo"],
  ["Mecca", "Asia/Riyadh"], ["New York", "America/New_York"], ["London", "Europe/London"],
] as const;
export const solarLocations: Record<string, [number, number]> = {
  "Europe/Stockholm": [59.3293, 18.0686], "Asia/Tokyo": [35.6762, 139.6503],
  "Asia/Riyadh": [21.3891, 39.8579], "America/New_York": [40.7128, -74.006], "Europe/London": [51.5072, -0.1276],
};
export const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5080";
export function validZone(zone: string) { try { new Intl.DateTimeFormat("en", { timeZone: zone }); return true; } catch { return false; } }
