import { gradientSample } from "./adaptiveAppearance";
import { atmosphere } from "./appearance/atmosphere";
import { useAppPreferences } from "./hooks/useAppPreferences";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  defaults, timing, designsEndpoint, dateLabel, clockContrastSamples,
  artScenes,
  atmosphereScenes,
  cities,
  faces,
  validZone,
} from "./appConfig";
import Navigation from "./components/Navigation";
import Studio from "./components/Studio";
import { copyShareLink } from "./services/shareLink";
import Journey from "./components/Journey";
import Clock from "./components/Clock";
const Particles = lazy(() => import("./components/Particles"));
const LivingArt = lazy(() => import("./components/LivingArt"));
import { useTime } from "./hooks/useTime";
export default function App() {
  const q = new URLSearchParams(location.search);
  const { remember, setRemember, zone, setZone, scene, setScene, art, setArt, face, setFace, clockDesign, setClockDesign, stars, setStars, pulseEnabled, setPulseEnabled } = useAppPreferences();
  const [wallpaper, setWallpaper] = useState(q.get("mode") === "wallpaper");
  const [page, setPage] = useState<"clock" | "journey">(
    q.get("view") === "journey" ? "journey" : "clock",
  );
  const [studio, setStudio] = useState(false);
  const studioToggleRef = useRef<HTMLButtonElement>(null);
  const studioCloseRef = useRef<HTMLButtonElement>(null);
  const [studioTab, setStudioTab] = useState<"clock" | "scene" | "settings">("clock");
  const now = useTime();
  const [previewTime] = useState(() => new Date());
  const [status, setStatus] = useState("");
  const [silent, setSilent] = useState(false);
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
  const skyStyle = scene === "classic" ? atmosphere(now, zone, true) : scene === "auto" ? atmosphere(now, zone) : undefined;
  async function share() {
    try {
      await copyShareLink({ scene, art, face, zone, clock: clockDesign, pulse: pulseEnabled, stars });
      setStatus("Link copied.");
    } catch {
      setStatus("Could not copy link. Check clipboard permissions.");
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
        scene +
        (wallpaper ? " wallpaper-stage" : page === "journey" ? " journey-stage" : "") +
        (silent && !studio ? " silent" : "")
      }
      style={wallpaper ? { ...skyStyle, padding: 0 } : skyStyle}
    >
      <h1 className="visually-hidden">JustTime — Live Online Analog Clock</h1>
      <Suspense fallback={null}>
        {art !== "off" && <LivingArt scene={art} />}
        {stars && <div className="stars-layer">
          <Particles visibility={scene === "auto" ? Number((skyStyle as Record<string, unknown> | undefined)?.["--star-opacity"] ?? 1) : 1} />
        </div>}
      </Suspense>
      {wallpaper && <button type="button" className="wallpaper-exit" aria-label="Exit wallpaper mode" onClick={exitWallpaper}>×</button>}
      {!wallpaper && <Navigation page={page} studio={studio} studioToggleRef={studioToggleRef} onPage={next => { setPage(next); setStudio(false); }} onStudio={() => setStudio(!studio)} />}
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
          backgrounds={scene === "auto" && skyStyle ? clockContrastSamples.map(p => gradientSample(["--glow","--mid","--dark"].map(k => String((skyStyle as Record<string, unknown>)[k])),p)) : undefined}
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
          <button className="studio-backdrop" aria-label="Close Studio" onClick={() => setStudio(false)} />
          <Studio studioCloseRef={studioCloseRef} studioTab={studioTab} setStudioTab={setStudioTab} clockDesign={clockDesign} setClockDesign={setClockDesign} face={face} setFace={setFace} pulseEnabled={pulseEnabled} setPulseEnabled={setPulseEnabled} scene={scene} setScene={setScene} art={art} setArt={setArt} stars={stars} setStars={setStars} zone={zone} setZone={setZone} remember={remember} setRemember={setRemember} previewTime={previewTime} status={status} onClose={() => setStudio(false)} onWallpaper={openWallpaper} onShare={() => { void share(); }} />
        </>
      )}
      {!wallpaper && <footer>THE ART OF TIME</footer>}
    </main>
  );
}
