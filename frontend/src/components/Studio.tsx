import type { Dispatch, RefObject, SetStateAction } from "react";
import { useEffect, useRef } from "react";
import Clock from "./Clock";
import { clockDesigns, type ClockDesign } from "../clockDesigns";
import { artScenes, atmosphereScenes, cities, faces } from "../appConfig";
type StudioTab = "clock" | "scene" | "settings";
type Props = {
  studioCloseRef: RefObject<HTMLButtonElement | null>;
  studioTab: StudioTab; setStudioTab: Dispatch<SetStateAction<StudioTab>>;
  clockDesign: ClockDesign; setClockDesign: Dispatch<SetStateAction<ClockDesign>>;
  face: string; setFace: Dispatch<SetStateAction<string>>;
  pulseEnabled: boolean; setPulseEnabled: Dispatch<SetStateAction<boolean>>;
  scene: string; setScene: Dispatch<SetStateAction<string>>;
  art: string; setArt: Dispatch<SetStateAction<string>>;
  stars: boolean; setStars: Dispatch<SetStateAction<boolean>>;
  zone: string; setZone: Dispatch<SetStateAction<string>>;
  remember: boolean; setRemember: Dispatch<SetStateAction<boolean>>;
  previewTime: Date; status: string;
  onClose: () => void; onWallpaper: () => void; onShare: () => void;
};

export default function Studio({studioCloseRef,studioTab,setStudioTab,clockDesign,setClockDesign,face,setFace,pulseEnabled,setPulseEnabled,scene,setScene,art,setArt,stars,setStars,zone,setZone,remember,setRemember,previewTime,status,onClose,onWallpaper,onShare}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => { panelRef.current?.scrollTo(0, 0); }, [studioTab]);
  return (<aside className="studio-drawer" role="dialog" aria-modal="true" aria-labelledby="studio-title" tabIndex={-1}>
            <div className="studio-heading">
              <div>
                <h2 id="studio-title">Studio</h2>
                <p>Make time your own.</p>
              </div>
              <button
                ref={studioCloseRef}
                aria-label="Close Studio"
                onClick={onClose}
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
              <button onClick={onWallpaper}>Wallpaper</button>
              <button onClick={onShare}>Copy link</button>
              <div role="status">{status}</div>
            </div>
          </aside
  );
}
