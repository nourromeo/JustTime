import type { CSSProperties } from "react";
import { solarElevation, enhancedStars, atmosphereHour } from "../solarAppearance";
import { daylightAppearance, interfaceAppearance, gradientSample, contrastColor } from "../adaptiveAppearance";
import { atmosphereStops, classicAtmosphereStops, solarLocations, timing, appearanceDefaults, appearanceSamples } from "../appConfig";
const sampleGradient = (colors: string[], positions: readonly number[]) => positions.map(p => gradientSample(colors, p));
export function atmosphere(now: Date, zone: string, classic = false): CSSProperties {
  const stops = classic ? classicAtmosphereStops.map(p => ({h:p.h,c:p.c.slice(0,3),ink:p.c[3],stars:1})) : atmosphereStops;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
  let hour = part("hour") + part("minute") / 60 + part("second") / 3600;
  const location = solarLocations[zone];
  let visibility = 1;
  if (!classic) {
    const elevation = location ? solarElevation(now, location[0], location[1]) : 45 * Math.sin((hour - 6) * Math.PI / 12);
    const morning = location ? solarElevation(new Date(now.getTime()+timing.minuteMs), location[0], location[1]) >= elevation : hour < 12;
    visibility = enhancedStars(elevation);
    hour = atmosphereHour(elevation, morning);
  }

  if (classic && location) {
    const dateParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(now);
    const datePart = (type: string) => Number(dateParts.find((p) => p.type === type)?.value || 0);
    const day = Date.UTC(datePart("year"), datePart("month") - 1, datePart("day"));
    const dayOfYear = (day - Date.UTC(datePart("year"), 0, 1)) / 86400000 + 1;
    const angle = (2 * Math.PI / 365) * (dayOfYear - 1);
    const equation = 229.18 * (0.000075 + 0.001868 * Math.cos(angle) - 0.032077 * Math.sin(angle) - 0.014615 * Math.cos(2 * angle) - 0.040849 * Math.sin(2 * angle));
    const declination = 0.006918 - 0.399912 * Math.cos(angle) + 0.070257 * Math.sin(angle) - 0.006758 * Math.cos(2 * angle) + 0.000907 * Math.sin(2 * angle) - 0.002697 * Math.cos(3 * angle) + 0.00148 * Math.sin(3 * angle);
    const latitude = location[0] * Math.PI / 180;
    const cosineHourAngle = (Math.cos(90.833 * Math.PI / 180) - Math.sin(latitude) * Math.sin(declination)) / (Math.cos(latitude) * Math.cos(declination));

    if (Number.isFinite(cosineHourAngle) && cosineHourAngle >= -1 && cosineHourAngle <= 1) {
      const solarNoon = 720 - 4 * location[1] - equation;
      const daylight = 4 * Math.acos(cosineHourAngle) * 180 / Math.PI;
      const utcHour = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
      const zoneOffset = ((hour - utcHour + 36) % 24) - 12;
      const sunrise = (solarNoon - daylight) / 60 + zoneOffset;
      const sunset = (solarNoon + daylight) / 60 + zoneOffset;
      const solarAnchors = [
        0,
        Math.max(0, sunrise - 1.5),
        sunrise,
        Math.min(sunrise + 2, (sunrise + sunset) / 2),
        Math.max(sunset - 2, (sunrise + sunset) / 2),
        sunset,
        Math.min(24, sunset + 1.5),
        24,
      ];
      const next = solarAnchors.findIndex((value) => value > hour);
      if (next > 0) {
        const span = solarAnchors[next] - solarAnchors[next - 1];
        const progress = span > 0 ? (hour - solarAnchors[next - 1]) / span : 0;
        hour = stops[next - 1].h + progress * (stops[next].h - stops[next - 1].h);
      }
    }
  }

  const next = stops.findIndex((stop) => stop.h > hour);
  const from = stops[Math.max(0, next - 1)];
  const to = stops[next < 0 ? stops.length - 1 : next];
  const progress = from === to ? 0 : Math.max(0, Math.min(1, (hour - from.h) / (to.h - from.h)));
  const mix = (a: string, b: string) => {
    const channels = [1, 3, 5].map((index) => Math.round(parseInt(a.slice(index, index + 2), 16) * (1 - progress) + parseInt(b.slice(index, index + 2), 16) * progress));
    return "rgb(" + channels.join(",") + ")";
  };
  const colors = from.c.map((color, index) => mix(color, to.c[index]));
  const adaptation = classic ? 0 : daylightAppearance(colors);
  return {
    "--appearance-daylight": adaptation,
    ...(!classic ? {
      "--appearance-header": interfaceAppearance(appearanceDefaults.ink, sampleGradient(colors, appearanceSamples.header)),
      "--appearance-footer": interfaceAppearance(appearanceDefaults.ink, sampleGradient(colors, appearanceSamples.footer)),
      "--appearance-city": interfaceAppearance(appearanceDefaults.ink, sampleGradient(colors, appearanceSamples.city)),
      "--appearance-date": interfaceAppearance(appearanceDefaults.ink, sampleGradient(colors, appearanceSamples.date)),
      "--appearance-journey": interfaceAppearance(appearanceDefaults.ink, sampleGradient(colors, appearanceSamples.journeyPortrait)),
      "--appearance-journey-accent": contrastColor(appearanceDefaults.accent, sampleGradient(colors, appearanceSamples.journeyPortrait), appearanceDefaults.textContrast, appearanceDefaults.darkAccent),
      "--appearance-journey-landscape": interfaceAppearance(appearanceDefaults.ink, sampleGradient(colors, appearanceSamples.journeyLandscape)),
      "--appearance-journey-accent-landscape": contrastColor(appearanceDefaults.accent, sampleGradient(colors, appearanceSamples.journeyLandscape), appearanceDefaults.textContrast, appearanceDefaults.darkAccent),
    } : {}),
    "--glow": colors[0],
    "--mid": colors[1],
    "--dark": colors[2],
    "--star-opacity": String(classic ? 1 : visibility),
    color: classic ? mix(from.ink, to.ink) : interfaceAppearance(appearanceDefaults.ink, [colors[1]]),
  } as CSSProperties;
}
