import type { Preferences } from "../preferences";
type SharePreferences = Omit<Preferences, "remember">;
export function buildShareUrl(settings: SharePreferences, currentUrl: string) {
  const url = new URL(currentUrl);
  url.search = "";
  const values = {
    scene: settings.scene, art: settings.art, face: settings.face, zone: settings.zone,
    clock: settings.clock, pulse: settings.pulse ? "1" : "0", stars: settings.stars ? "1" : "0"
  };
  Object.entries(values).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.href;
}
export async function copyShareLink(settings: SharePreferences) {
  await navigator.clipboard.writeText(buildShareUrl(settings, location.href));
}
