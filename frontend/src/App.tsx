import StudioSection from "./components/StudioSection";
import { readPreferences, savePreferences } from "./preferences";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  atmosphereStops, classicAtmosphereStops, defaults, timing, designsEndpoint, dateLabel,
  artScenes,
  atmosphereScenes,
  cities,
  faces,
  solarLocations,
  validZone,
} from "./appConfig";
import { clockDesigns, isClockDesign, type ClockDesign } from "./clockDesigns";
import Journey from "./components/Journey";
import Clock from "./components/Clock";
import Particles from "./components/Particles";
import LivingArt from "./components/LivingArt";
import { useTime } from "./hooks/useTime";
function atmosphere(now: Date, zone: string, classic = false): CSSProperties {
  const stops = classic ? classicAtmosphereStops.map(p => ({h:p.h,c:p.c.slice(0,3),ink:p.c[3],stars:1})) : atmosphereStops;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
  let hour = part("hour") + part("minute") / 60 + part("second") / 3600;
  const location = solarLocations[zone];

  if (location) {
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
  return {
    "--glow": colors[0],
    "--mid": colors[1],
    "--dark": colors[2],
    "--star-opacity": String(from.stars + (to.stars - from.stars) * progress),
    color: mix(from.ink, to.ink),
  } as CSSProperties;
}
export default function App() {
  const q = new URLSearchParams(location.search);
  const [saved] = useState(readPreferences);
  const [remember, setRemember] = useState(saved !== null);
  const selectedZone = q.get("zone") ?? saved?.zone;
  const [zone, setZone] = useState(typeof selectedZone === "string" && validZone(selectedZone) ? selectedZone : cities[0][1]);
  const initialScene = q.get("scene") ?? saved?.scene;
  const [scene, setScene] = useState<string>(atmosphereScenes.find(x => x === initialScene) || defaults.scene);
  const initialArt = q.get("art") ?? (q.has("scene") ? initialScene : saved?.art ?? initialScene);
  const [art, setArt] = useState<string>(artScenes.find(x => x === initialArt) || defaults.art);
  const [face, setFace] = useState<string>(faces.find(x => x === (q.get("face") ?? saved?.face)) || defaults.face);
  const selectedClock = q.get("clock") ?? saved?.clock ?? null;
  const [clockDesign, setClockDesign] = useState<ClockDesign>(isClockDesign(selectedClock) ? selectedClock : defaults.clock);
  const [wallpaper, setWallpaper] = useState(q.get("mode") === "wallpaper");
  const [page, setPage] = useState<"clock" | "journey">(
    q.get("view") === "journey" ? "journey" : "clock",
  );
  const [studio, setStudio] = useState(false);
  const studioToggleRef = useRef<HTMLButtonElement>(null);
  const studioCloseRef = useRef<HTMLButtonElement>(null);
  const [activeSection, setActiveSection] = useState("clock");
  const toggleSection = (id: string) => setActiveSection(current => current === id ? "" : id);
  const [stars, setStars] = useState(() =>
    q.has("stars") ? q.get("stars") !== "0" : typeof saved?.stars === "boolean" ? saved.stars : defaults.stars,
  );
  const now = useTime();
  const [status, setStatus] = useState("");
  const [silent, setSilent] = useState(false);
  const [pulseEnabled, setPulseEnabled] = useState(() =>
    q.has("pulse") ? q.get("pulse") === "1" : typeof saved?.pulse === "boolean" ? saved.pulse : defaults.pulse,
  );
  useEffect(() => {
    savePreferences(remember ? { zone, scene, art, face, clock: clockDesign, stars, pulse: pulseEnabled } : null);
  }, [remember, zone, scene, art, face, clockDesign, stars, pulseEnabled]);
  useEffect(() => {
    let timer: number;
    const wake = () => {
      setSilent(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (
          !studio &&
          !document.activeElement?.matches(
            "button:focus-visible,select:focus-visible,a:focus-visible",
          )
        )
          setSilent(true);
      }, timing.silentMs);
    };
    const events = [
      "pointermove",
      "pointerdown",
      "keydown",
      "focusin",
      "touchstart",
    ] as const;
    events.forEach((e) => window.addEventListener(e, wake));
    wake();
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, [studio]);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("design");
    if (!id) return;
    fetch(designsEndpoint + "/" + encodeURIComponent(id))
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d) => {
        if (atmosphereScenes.includes(d.scene)) setScene(d.scene);
        else if (artScenes.includes(d.scene)) { setScene(defaults.scene); setArt(d.scene); }
        if (faces.includes(d.face)) setFace(d.face);
        if (validZone(d.zone)) setZone(d.zone);
      })
      .catch(() => setStatus("Saved design unavailable."));
  }, []);
  const theme = scene;
  const skyStyle = scene === "classic" ? atmosphere(now, zone, true) : scene === "auto" ? atmosphere(now, zone) : undefined;
  const shareSettings = () => ({ scene, art, face, zone, clock: clockDesign, pulse: pulseEnabled ? "1" : "0", stars: stars ? "1" : "0" });
  async function share(persist = false) {
    try {
      const url = new URL(location.href);
      url.search = "";
      if (persist) {
        const r = await fetch(designsEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ scene, face, zone }),
        });
        if (!r.ok) throw Error();
        url.searchParams.set("design", (await r.json()).id);
        url.searchParams.set("clock", clockDesign);
      } else {
        for (const [k, v] of Object.entries(shareSettings()))
          url.searchParams.set(k, v);
      }
      await navigator.clipboard.writeText(url.href);
      setStatus("Link copied.");
    } catch {
      setStatus("Could not share. Check API or clipboard permissions.");
    }
  }
  function exitWallpaper() {
    setWallpaper(false);
    setSilent(false);
    const url = new URL(location.href);
    if (url.searchParams.has("mode")) {
      url.searchParams.delete("mode");
      history.replaceState(history.state, "", url.href);
    }
  }
  useEffect(() => {
    if (!wallpaper) return;
    const exit = (e: KeyboardEvent) => {
      if (e.key === "Escape") exitWallpaper();
    };
    window.addEventListener("keydown", exit);
    return () => window.removeEventListener("keydown", exit);
  }, [wallpaper]);
  function openWallpaper() {
    setStudio(false);
    setSilent(false);
    setWallpaper(true);
  }
  useEffect(() => {
    if (!studio) return;
    studioCloseRef.current?.focus();
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setStudio(false);
        return;
      }
      if (event.key !== "Tab") return;
      const drawer = document.querySelector<HTMLElement>(".studio-drawer");
      if (!drawer) return;
      const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        drawer.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeys);
    return () => {
      window.removeEventListener("keydown", handleKeys);
      studioToggleRef.current?.focus();
    };
  }, [studio]);

  return (
    <main
      className={
        "stage " +
        theme +
        (wallpaper ? " wallpaper-stage" : page === "journey" ? " journey-stage" : "") +
        (silent && !studio ? " silent" : "")
      }
      style={wallpaper ? { ...skyStyle, padding: 0 } : skyStyle}
    >
      {art !== "off" && <LivingArt scene={art} />} {stars && <div className="stars-layer" ><Particles /></div>}
      {wallpaper && <button type="button" className="wallpaper-exit" aria-label="Exit wallpaper mode" onClick={exitWallpaper}>×</button>}
      {!wallpaper && <header>
        <a href={location.pathname} className="brand">
          JUSTTIME
        </a>
        <nav aria-label="Experiences">
          <button
            aria-pressed={page === "clock"}
            onClick={() => {
              setPage("clock");
              setStudio(false);
            }}
          >
            Clock
          </button>
          <button
            aria-pressed={page === "journey"}
            onClick={() => {
              setPage("journey");
              setStudio(false);
            }}
          >
            Journey
          </button>
          <button
            ref={studioToggleRef}
            className="studio-toggle"
            aria-label="Open Studio"
            aria-expanded={studio}
            onClick={() => setStudio(!studio)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
              <circle cx="8" cy="6" r="2" fill="#171a27" />
              <circle cx="16" cy="12" r="2" fill="#171a27" />
              <circle cx="10" cy="18" r="2" fill="#171a27" />
            </svg>
          </button>
        </nav>
      </header>}
      <section className="center">
        {!wallpaper && <div className="city">
          {cities.find((c) => c[1] === zone && c[0] !== "Local time")?.[0] ||
            zone.replaceAll("_", " ").split("/").pop()}
        </div>}
        <Clock
          zone={zone}
          face={face}
          design={clockDesign}
          pulseEnabled={pulseEnabled}
          now={now}
        />
        <div className="date">
          {dateLabel(now, zone)}
        </div>
      </section>
      {!wallpaper && page === "journey" && (
        <Journey now={now} zone={zone} silent={silent && !studio} />
      )}
      {!wallpaper && studio && (
        <>
          <button
            className="studio-backdrop"
            aria-label="Close Studio"
            onClick={() => setStudio(false)}
          />
          <aside className="studio-drawer" role="dialog" aria-modal="true" aria-labelledby="studio-title" tabIndex={-1}>
            <div className="studio-heading">
              <div>
                <h2 id="studio-title">Studio</h2>
                <p>Make time your own.</p>
              </div>
              <button
                ref={studioCloseRef}
                aria-label="Close Studio"
                onClick={() => setStudio(false)}
              >
                ×
              </button>
            </div>
            <StudioSection id="time" title="Time & Location" summary={cities.find(([name, z]) => z === zone && name !== "Local time")?.[0] ?? zone} active={activeSection} onToggle={toggleSection}>
              <label>
                City
                <select value={zone} onChange={(e) => setZone(e.target.value)}>
                  {cities
                    .filter(
                      ([name, z]) =>
                        name !== "Local time" ||
                        !cities.slice(1).some((c) => c[1] === z),
                    )
                    .map(([name, z]) => (
                      <option key={name} value={z}>
                        {name}
                      </option>
                    ))}
                  {!cities.some((c) => c[1] === zone) && (
                    <option value={zone}>{zone}</option>
                  )}
                </select>
              </label>
            </StudioSection>
            <StudioSection id="clock" title="Clock Design" summary={clockDesigns.find(([id]) => id === clockDesign)?.[1] ?? clockDesign} active={activeSection} onToggle={toggleSection}>
              <div className="studio-faces">
                {clockDesigns.map(([id, name]) => (
                  <button
                    key={id}
                    aria-pressed={clockDesign === id}
                    onClick={() => setClockDesign(id)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <label>Numbers</label>
              <div className="studio-faces">
                {faces.map((f) => (
                  <button
                    key={f}
                    aria-pressed={face === f}
                    onClick={() => setFace(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              </StudioSection>
            <StudioSection id="backgrounds" title="Backgrounds" summary={scene === "auto" ? "Day & Night" : scene.charAt(0).toUpperCase() + scene.slice(1)} active={activeSection} onToggle={toggleSection}>
              <button className="day-night-option" aria-pressed={scene === "auto"} onClick={() => setScene("auto")}>
                <span className="day-night-heading">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 3v2M3 12h2M5.6 5.6 7 7M12 7a5 5 0 0 0 0 10M16 3a8 8 0 1 0 5 13 8 8 0 0 1-5-13Z"/></svg>
                  <span><strong>Day &amp; Night</strong><small>Changes with your city's local time.</small></span>
                  {scene === "auto" && <span className="day-night-check" aria-hidden="true">✓</span>}
                </span>
                <span className="day-night-preview" />
              </button>
              <label>Artistic Themes</label>
              <div className="scene-grid">
                {atmosphereScenes.filter(s => s !== "auto").map(s => (
                  <button key={s} aria-pressed={scene === s} onClick={() => setScene(s)}>
                    <span className={"scene-preview preview-" + s} />
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
                
              </div>
            </StudioSection>
            <StudioSection id="effects" title="Effects" summary={[art !== "off" ? art.charAt(0).toUpperCase() + art.slice(1) : "", stars ? "Stars" : "", pulseEnabled ? "Time Pulse" : ""].filter(Boolean).join(" · ") || "Off"} active={activeSection} onToggle={toggleSection}>
              <label>Living Art</label>
              <div className="scene-grid effect-art-grid">
                {(["off", ...artScenes]).map(s => (
                  <button key={s} aria-pressed={art === s} onClick={() => setArt(s)}>
                    <span className={"scene-preview preview-" + s} />
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
              <div className="effect-divider" />
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={stars}
                  onChange={(e) => setStars(e.target.checked)}
                />{" "}
                Moving stars
              </label>
              <label className="studio-check">
                <input
                  type="checkbox"
                  checked={pulseEnabled}
                  onChange={(e) => setPulseEnabled(e.target.checked)}
                />{" "}
                Time Pulse
              </label>
            </StudioSection>
            <StudioSection id="display" title="Display & Sharing" summary={remember ? "Preferences saved" : "Wallpaper · Sharing"} active={activeSection} onToggle={toggleSection}>
              <label className="studio-check">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember preferences
              </label>
              <p className="studio-preference-note">Saved on this device until disabled or browser data is cleared.</p>
              <button onClick={openWallpaper}>Wallpaper Mode</button>
              <button onClick={() => share()}>Copy link</button>
              
              <div role="status">{status}</div>
            </StudioSection>
          </aside>
        </>
      )}
      {!wallpaper && <footer>THE ART OF TIME</footer>}
    </main>
  );
}
