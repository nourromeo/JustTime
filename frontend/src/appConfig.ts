export const atmosphereScenes = ["auto", "classic", "dusk", "ocean", "space"] as const;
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

export const atmosphereStops = [
  { h: 0, c: ["#050815", "#10182F", "#242D4D"], ink: "#E9E5F3", stars: 1 },
  { h: 5, c: ["#34476C", "#AC789A", "#F4B89A"], ink: "#F8F0EA", stars: 0.25 },
  { h: 8, c: ["#347EBA", "#78B7DF", "#D2E8F4"], ink: "#243B50", stars: 0 },
  { h: 12, c: ["#1769AC", "#479ED8", "#A4D7EF"], ink: "#18364F", stars: 0 },
  { h: 15.5, c: ["#426D9B", "#91B4CE", "#E9D1A5"], ink: "#26364A", stars: 0 },
  { h: 18, c: ["#37365F", "#B26476", "#F4A35D"], ink: "#F7E9E7", stars: 0.15 },
  { h: 20, c: ["#141C39", "#34365E", "#745675"], ink: "#EEE8F4", stars: 0.65 },
  { h: 24, c: ["#050815", "#10182F", "#242D4D"], ink: "#E9E5F3", stars: 1 },
];

export const defaults = { scene: "auto", art: "off", face: "classic", clock: "classic", stars: true, pulse: true } as const;
export const storageKeys = { preferences: "justtime.preferences", clock: "justtime.clock", pulse: "justtime.pulse" } as const;
export const timing = { secondMs: 1000, minuteMs: 60000, silentMs: 5000 } as const;
export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
export const journeyLimit = 10;
export const designsEndpoint = apiUrl + "/api/designs";
export const dateLabel = (now: Date, zone: string) => now.toLocaleDateString("en-GB", {
  timeZone: zone, weekday: "long", day: "numeric", month: "long",
});

export const classicAtmosphereStops = [
  { h: 0, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
  { h: 4, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
  { h: 7, c: ["#e8b18b", "#986d88", "#393b61", "#fff1db"] },
  { h: 11, c: ["#315f78", "#163445", "#0a1a2a", "#cbe3ec"] },
  { h: 16, c: ["#315f78", "#163445", "#0a1a2a", "#cbe3ec"] },
  { h: 19, c: ["#92603d", "#332a35", "#0b111c", "#e9dfcf"] },
  { h: 23, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
  { h: 24, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
];

/** Position samples follow the vertical atmospheric gradient. Keep layout-dependent text samples in one place. */
export const appearanceDefaults = { ink: "#E9E5F3", accent: "#d5b482", darkAccent: "#775019", textContrast: 4.5 } as const;
export const appearanceSamples = {
  header: [0.06], footer: [0.96], city: [0.20], date: [0.80],
  journeyPortrait: [0.68, 0.78, 0.88], journeyLandscape: [0.28, 0.40, 0.52],
} as const;
export const clockContrastSamples = [0.23, 0.36, 0.5, 0.64, 0.77] as const;
