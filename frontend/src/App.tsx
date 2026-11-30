import { solarElevation, enhancedStars, atmosphereHour } from "./solarAppearance";
import { daylightAppearance, interfaceAppearance, gradientSample, contrastColor } from "./adaptiveAppearance";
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
  let visibility = 1;
  if (!classic) {
    const elevation = location ? solarElevation(now, location[0], location[1]) : 45 * Math.sin((hour - 6) * Math.PI / 12);
    const morning = location ? solarElevation(new Date(now.getTime()+60000), location[0], location[1]) >= elevation : hour < 12;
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
      "--appearance-header": interfaceAppearance("#E9E5F3", [gradientSample(colors,.06)]),
      "--appearance-footer": interfaceAppearance("#E9E5F3", [gradientSample(colors,.96)]),
      "--appearance-city": interfaceAppearance("#E9E5F3", [gradientSample(colors,.20)]),
      "--appearance-date": interfaceAppearance("#E9E5F3", [gradientSample(colors,.80)]),
      "--appearance-journey": interfaceAppearance("#E9E5F3", [.45,.6,.75,.9].map(p=>gradientSample(colors,p))),
      "--appearance-journey-accent": contrastColor("#d5b482", [.45,.6,.75,.9].map(p=>gradientSample(colors,p)),4.5,"#775019"),
    } : {}),
    "--glow": colors[0],
    "--mid": colors[1],
    "--dark": colors[2],
    "--star-opacity": String(classic ? 1 : visibility),
    color: classic ? mix(from.ink, to.ink) : interfaceAppearance("#E9E5F3", [colors[1]]),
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
  const [studioTab, setStudioTab] = useState<"clock" | "scene" | "settings">("clock");
  const [stars, setStars] = useState(() =>
    q.has("stars") ? q.get("stars") !== "0" : typeof saved?.stars === "boolean" ? saved.stars : defaults.stars,
  );
  const now = useTime();
  const [previewTime] = useState(() => new Date());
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
      {art !== "off" && <LivingArt scene={art} />} {stars && <div className="stars-layer" ><Particles visibility={scene === "auto" ? Number((skyStyle as Record<string, unknown> | undefined)?.["--star-opacity"] ?? 1) : 1} /></div>}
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
          backgrounds={scene === "auto" && skyStyle ? [.23,.36,.5,.64,.77].map(p => gradientSample(["--glow","--mid","--dark"].map(k => String((skyStyle as Record<string, unknown>)[k])),p)) : undefined}
          adaptation={scene === "auto" ? Number((skyStyle as Record<string, unknown> | undefined)?.["--appearance-daylight"] ?? 0) : 0}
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
            <div className="studio-tabs" role="group" aria-label="Studio categories">
              {(["clock", "scene", "settings"] as const).map(tab => (
                <button key={tab} aria-pressed={studioTab === tab} onClick={() => setStudioTab(tab)}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    {tab === "clock" ? <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></> : tab === "scene" ? <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="2"/><path d="m3 17 6-5 4 4 4-6 4 5"/></> : <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="#171a27"/><circle cx="16" cy="12" r="2" fill="#171a27"/><circle cx="10" cy="18" r="2" fill="#171a27"/></>}
                  </svg>
                  {tab}
                </button>
              ))}
            </div>
            <div className="studio-panel" key={studioTab}>
              {studioTab === "clock" && <>
                <h3>Clock face</h3>
                <div className="studio-clock-grid">
                  {clockDesigns.map(([id, name]) => <button key={id} aria-pressed={clockDesign === id} onClick={() => setClockDesign(id)}>
                    <Clock zone={zone} face={face} design={id} pulseEnabled={false} now={previewTime} />
                    <span>{name}</span>
                  </button>)}
                </div>
                <div className="effect-divider"/>
                <h3>Numbers</h3>
                <div className="studio-faces">{faces.map(f => <button key={f} aria-pressed={face === f} onClick={() => setFace(f)}>{f}</button>)}</div>
                <label className="studio-check"><input type="checkbox" checked={pulseEnabled} onChange={e => setPulseEnabled(e.target.checked)}/> Time Pulse</label>
              </>}
              {studioTab === "scene" && <>
                <h3>Background</h3>
                <div className="studio-subheading"><span>Dynamic</span><small>Changes with time</small></div>
                <div className="scene-grid dynamic-grid">
                  {atmosphereScenes.filter(s => s === "auto" || s === "classic").map(s => <button key={s} aria-pressed={scene === s} onClick={() => setScene(s)}><span className={"scene-preview preview-" + s}>{scene === s && <span className="preview-check">✓</span>}</span>{s === "auto" ? "Day & Night" : "Classic"}</button>)}
                </div>
                <div className="studio-subheading"><span>Static</span><small>Fixed colors</small></div>
                <div className="scene-grid static-grid">
                  {atmosphereScenes.filter(s => s !== "auto" && s !== "classic").map(s => <button key={s} aria-pressed={scene === s} onClick={() => setScene(s)}><span className={"scene-preview preview-" + s}>{scene === s && <span className="preview-check">✓</span>}</span>{s}</button>)}
                </div>
                <div className="effect-divider"/>
                <h3>Living Art</h3>
                <p className="studio-preference-note">Animated layers over your background</p>
                <div className="scene-grid effect-art-grid">
                  {(["off", ...artScenes]).map(s => <button key={s} aria-pressed={art === s} onClick={() => setArt(s)}><span className={"scene-preview preview-" + s}>{s === "off" ? "⊘" : ""}</span>{s}</button>)}
                </div>
                <label className="studio-check"><input type="checkbox" checked={stars} onChange={e => setStars(e.target.checked)}/> Moving Stars</label>
              </>}
              {studioTab === "settings" && <>
                <h3>Time &amp; Location</h3>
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
                <div className="effect-divider"/>
                <label className="studio-check"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/> Remember preferences</label>
                <p className="studio-preference-note">Saved on this device until disabled or browser data is cleared.</p>
              </>}
            </div>
            <div className="studio-actions">
              <button onClick={openWallpaper}>Wallpaper</button>
              <button onClick={() => share()}>Copy link</button>
              <div role="status">{status}</div>
            </div>
          </aside>
        </>
      )}
      {!wallpaper && <footer>THE ART OF TIME</footer>}
    </main>
  );
}
