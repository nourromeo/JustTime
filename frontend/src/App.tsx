import { useEffect, useState, type CSSProperties } from "react";
import { clockDesigns, isClockDesign, type ClockDesign } from "./clockDesigns";
import Journey from "./components/Journey";
import Timepieces from "./components/Timepieces";
import Clock from "./components/Clock";
import Particles from "./components/Particles";
import Weather from "./components/Weather";
import LivingArt from "./components/LivingArt";
import { useTime } from "./hooks/useTime";
const atmosphereScenes = [
  "auto",
  "dusk",
  "ocean",
  "dawn",
  "space",
  "mono",
] as const;
const artScenes = ["silk", "aurora", "fluid"] as const;
const scenes = [...atmosphereScenes, ...artScenes];
const faces = ["classic", "full", "minimal"] as const;
const cities = [
  ["Local time", Intl.DateTimeFormat().resolvedOptions().timeZone],
  ["Stockholm", "Europe/Stockholm"],
  ["Tokyo", "Asia/Tokyo"],
  ["Mecca", "Asia/Riyadh"],
  ["New York", "America/New_York"],
  ["London", "Europe/London"],
];
const ignoreWeather = () => {};
const api = import.meta.env.VITE_API_URL || "http://localhost:5080";
function validZone(z: string) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: z });
    return true;
  } catch {
    return false;
  }
}
const atmosphereStops = [
  { h: 0, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
  { h: 4, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
  { h: 7, c: ["#e8b18b", "#986d88", "#393b61", "#fff1db"] },
  { h: 11, c: ["#315f78", "#163445", "#0a1a2a", "#cbe3ec"] },
  { h: 16, c: ["#315f78", "#163445", "#0a1a2a", "#cbe3ec"] },
  { h: 19, c: ["#92603d", "#332a35", "#0b111c", "#e9dfcf"] },
  { h: 23, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
  { h: 24, c: ["#47346c", "#1c193e", "#0b0c1e", "#e1d9f9"] },
];
const solarLocations: Record<string, [number, number]> = {
  "Europe/Stockholm": [59.3293, 18.0686],
  "Asia/Tokyo": [35.6762, 139.6503],
  "Asia/Riyadh": [21.3891, 39.8579],
  "America/New_York": [40.7128, -74.006],
  "Europe/London": [51.5072, -0.1276],
};
function atmosphere(now: Date, zone: string): CSSProperties {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const n = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value || 0);
  let h = n("hour") + n("minute") / 60 + n("second") / 3600;
  const loc = solarLocations[zone];
  if (loc) {
    const date = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const v = (k: string) => Number(date.find((p) => p.type === k)?.value);
    const day = Date.UTC(v("year"), v("month") - 1, v("day"));
    const doy = (day - Date.UTC(v("year"), 0, 1)) / 86400000 + 1;
    const g = ((2 * Math.PI) / 365) * (doy - 1);
    const eq =
      229.18 *
      (0.000075 +
        0.001868 * Math.cos(g) -
        0.032077 * Math.sin(g) -
        0.014615 * Math.cos(2 * g) -
        0.040849 * Math.sin(2 * g));
    const dec =
      0.006918 -
      0.399912 * Math.cos(g) +
      0.070257 * Math.sin(g) -
      0.006758 * Math.cos(2 * g) +
      0.000907 * Math.sin(2 * g) -
      0.002697 * Math.cos(3 * g) +
      0.00148 * Math.sin(3 * g);
    const lat = (loc[0] * Math.PI) / 180;
    const cosH =
      (Math.cos((90.833 * Math.PI) / 180) - Math.sin(lat) * Math.sin(dec)) /
      (Math.cos(lat) * Math.cos(dec));
    if (cosH >= -1 && cosH <= 1) {
      const noon = 720 - 4 * loc[1] - eq;
      const delta = (4 * Math.acos(cosH) * 180) / Math.PI;
      const utcHour =
        now.getUTCHours() +
        now.getUTCMinutes() / 60 +
        now.getUTCSeconds() / 3600;
      const offset = ((h - utcHour + 36) % 24) - 12;
      const rise = (noon - delta) / 60 + offset,
        set = (noon + delta) / 60 + offset;
      const anchors = [
        0,
        Math.max(0, rise - 1.5),
        rise,
        Math.min(rise + 2, (rise + set) / 2),
        Math.max(set - 2, (rise + set) / 2),
        set,
        Math.min(24, set + 1.5),
        24,
      ];
      const j = anchors.findIndex((x) => x > h);
      if (j > 0) {
        const f = (h - anchors[j - 1]) / (anchors[j] - anchors[j - 1]);
        h =
          atmosphereStops[j - 1].h +
          f * (atmosphereStops[j].h - atmosphereStops[j - 1].h);
      }
    }
  }
  const i = atmosphereStops.findIndex((s) => s.h > h);
  const a = atmosphereStops[Math.max(0, i - 1)],
    b = atmosphereStops[i < 0 ? atmosphereStops.length - 1 : i];
  const t = a === b ? 0 : (h - a.h) / (b.h - a.h);
  const mix = (x: string, y: string) =>
    "rgb(" +
    [1, 3, 5]
      .map((k) =>
        Math.round(
          parseInt(x.slice(k, k + 2), 16) * (1 - t) +
            parseInt(y.slice(k, k + 2), 16) * t,
        ),
      )
      .join(",") +
    ")";
  const colors = a.c.map((x, j) => mix(x, b.c[j]));
  return {
    "--glow": colors[0],
    "--mid": colors[1],
    "--dark": colors[2],
    color: colors[3],
  } as CSSProperties;
}
export default function App() {
  const q = new URLSearchParams(location.search);
  const [zone, setZone] = useState(
    validZone(q.get("zone") || "") ? q.get("zone")! : cities[0][1],
  );
  const [scene, setScene] = useState<string>(
    scenes.find((x) => x === q.get("scene")) || "auto",
  );
  const [face, setFace] = useState<string>(
    faces.find((x) => x === q.get("face")) || "classic",
  );
  const [clockDesign, setClockDesign] = useState<ClockDesign>(() => {
    let v = q.get("clock");
    if (!v)
      try {
        v = localStorage.getItem("justtime.clock");
      } catch {}
    return isClockDesign(v) ? v : "classic";
  });
  const wallpaper = q.get("mode") === "wallpaper";
  const [page, setPage] = useState<"clock" | "journey" | "timepieces">(
    q.get("view") === "journey" ? "journey" : q.get("view") === "timepieces" ? "timepieces" : "clock",
  );
  const [studio, setStudio] = useState(false);
  const [stars, setStars] = useState(() =>
    q.has("stars") ? q.get("stars") !== "0" : true,
  );
  const now = useTime();
  const [status, setStatus] = useState("");
  const [silent, setSilent] = useState(false);
  const [pulseEnabled, setPulseEnabled] = useState(() =>
    q.has("pulse")
      ? q.get("pulse") === "1"
      : (() => {
          try {
            return localStorage.getItem("justtime.pulse") === "1";
          } catch {
            return false;
          }
        })(),
  );
  useEffect(() => {
    try {
      localStorage.setItem("justtime.clock", clockDesign);
    } catch {}
  }, [clockDesign]);
  useEffect(() => {
    try {
      localStorage.setItem("justtime.pulse", pulseEnabled ? "1" : "0");
    } catch {}
  }, [pulseEnabled]);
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
      }, 5000);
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
    fetch(api + "/api/designs/" + encodeURIComponent(id))
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d) => {
        if (scenes.includes(d.scene)) setScene(d.scene);
        if (faces.includes(d.face)) setFace(d.face);
        if (validZone(d.zone)) setZone(d.zone);
      })
      .catch(() => setStatus("Saved design unavailable."));
  }, []);
  const isArt = artScenes.some((s) => s === scene);
  const theme = scene === "auto" || isArt ? "auto" : scene;
  const skyStyle =
    scene === "auto" || isArt ? atmosphere(now, zone) : undefined;
  async function share(persist = false) {
    try {
      const url = new URL(location.href);
      url.search = "";
      if (persist) {
        const r = await fetch(api + "/api/designs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ scene, face, zone }),
        });
        if (!r.ok) throw Error();
        url.searchParams.set("design", (await r.json()).id);
        url.searchParams.set("clock", clockDesign);
      } else {
        for (const [k, v] of Object.entries({
          scene,
          face,
          zone,
          clock: clockDesign,
          pulse: pulseEnabled ? "1" : "0",
          stars: stars ? "1" : "0",
        }))
          url.searchParams.set(k, v);
      }
      await navigator.clipboard.writeText(url.href);
      setStatus("Link copied.");
    } catch {
      setStatus("Could not share. Check API or clipboard permissions.");
    }
  }
  function exitWallpaper() {
    const url = new URL(location.href);
    url.searchParams.delete("mode");
    location.replace(url.href);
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
    const url = new URL(location.href);
    url.search = "";
    for (const [k, v] of Object.entries({
      mode: "wallpaper",
      scene,
      face,
      zone,
      clock: clockDesign,
      pulse: pulseEnabled ? "1" : "0",
      stars: stars ? "1" : "0",
    }))
      url.searchParams.set(k, v);
    window.open(url.href, "_blank", "noopener,noreferrer");
  }
  useEffect(() => {
    if (!studio) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStudio(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [studio]);
  if (wallpaper)
    return (
      <main
        className={"stage " + theme + (silent ? " silent" : "")}
        style={{ ...skyStyle, padding: 0 }}
      >
        {isArt && <LivingArt scene={scene} />}
        {stars && <Particles />}
        {scene === "auto" && (
          <Weather zone={zone} onCondition={ignoreWeather} />
        )}
        <button
          type="button"
          className="wallpaper-exit"
          aria-label="Exit wallpaper mode"
          onClick={exitWallpaper}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 2,
            background: "transparent",
            border: 0,
            color: "inherit",
            fontSize: 26,
            fontWeight: 300,
            lineHeight: 1,
            padding: 8,
          }}
        >
          ×
        </button>
        <section className="center">
          <Clock
            zone={zone}
            face={face}
            design={clockDesign}
            pulseEnabled={pulseEnabled}
            now={now}
          />
          <div className="date">
            {now.toLocaleDateString("en-GB", {
              timeZone: zone,
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </div>
        </section>
      </main>
    );

  return (
    <main
      className={
        "stage " +
        theme +
        (page === "journey" ? " journey-stage" : "") +
        (silent && !studio ? " silent" : "")
      }
      style={skyStyle}
    >
      {isArt && <LivingArt scene={scene} />} {stars && <Particles />}
      {scene === "auto" && <Weather zone={zone} onCondition={ignoreWeather} />}
      <header>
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
          <button aria-pressed={page === "timepieces"} onClick={() => { setPage("timepieces"); setStudio(false); }}>Timepieces</button>
          <button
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
      </header>
      {page !== "timepieces" && <section className="center">
        <div className="city">
          {cities.find((c) => c[1] === zone && c[0] !== "Local time")?.[0] ||
            zone.replaceAll("_", " ").split("/").pop()}
        </div>
        <Clock
          zone={zone}
          face={face}
          design={clockDesign}
          pulseEnabled={pulseEnabled}
          now={now}
        />
        <div className="date">
          {now.toLocaleDateString("en-GB", {
            timeZone: zone,
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </div>
      </section>}
      {page === "journey" && (
        <Journey now={now} zone={zone} silent={silent && !studio} />
      )}
      {page === "timepieces" && <Timepieces now={now} zone={zone} silent={silent && !studio} />}
      {studio && (
        <>
          <button
            className="studio-backdrop"
            aria-label="Close Studio"
            onClick={() => setStudio(false)}
          />
          <aside className="studio-drawer" aria-label="Studio">
            <div className="studio-heading">
              <div>
                <h2>Studio</h2>
                <p>Make time your own.</p>
              </div>
              <button
                aria-label="Close Studio"
                onClick={() => setStudio(false)}
              >
                ×
              </button>
            </div>
            <section>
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
            </section>
            <section>
              <h3>Appearance</h3>
              <label>Clock Design</label>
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
              <label>Atmosphere</label>
              <div className="scene-grid">
                {atmosphereScenes.map((s) => (
                  <button
                    key={s}
                    aria-pressed={scene === s}
                    onClick={() => setScene(s)}
                  >
                    <span className={"scene-preview preview-" + s} />
                    {s}
                  </button>
                ))}
              </div>
              <label>Living Art</label>
              <div className="scene-grid">
                {artScenes.map((s) => (
                  <button
                    key={s}
                    aria-pressed={scene === s}
                    onClick={() => setScene(s)}
                  >
                    <span className={"scene-preview preview-" + s} />
                    {s}
                  </button>
                ))}
              </div>
            </section>
            <section>
              <h3>Effects</h3>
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
            </section>
            <section>
              <h3>Display &amp; Sharing</h3>
              <button onClick={openWallpaper}>Wallpaper Mode</button>
              <button onClick={() => share()}>Copy link</button>
              <button onClick={() => share(true)}>Save &amp; share</button>
              <div role="status">{status}</div>
            </section>
          </aside>
        </>
      )}
      <footer>THE ART OF TIME</footer>
    </main>
  );
}
