import { useEffect, useMemo, useState } from "react";
import Clock from "./Clock";
import "./Timepieces.css";

type Timepiece = { id: string; title: string; date: string; maker?: string | null; region?: string | null; type?: string | null; imageUrl: string; sourceUrl: string; imageRights: string; attribution: string };
const unsuitable = /\b(back|rear|mechanism|movement|illustration|diagram|drawing|audio|bleeps|map|human|multiple)\b|\.(ogg|svg)$/i;

function periodTheme(item: Timepiece) {
  const text = `${item.title} ${item.date}`.toLowerCase();
  if (/roman|brass|sundial|antique|18th|17th/.test(text)) return "archive";
  if (/art deco|atomic|luminescent|modern|aero/.test(text)) return "modern";
  return "atelier";
}


/** Interpretive reconstruction, calibrated to Nuremberg (49.45 N, 11.08 E).
 * Solar position uses UTC instant, not civil clock hours. */
function solarVector(now: Date) {
  const rad = Math.PI / 180;
  const d = (now.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  const g = (357.529 + 0.98560028 * d) * rad;
  const q = 280.459 + 0.98564736 * d;
  const l = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2*g)) * rad;
  const e = (23.439 - 0.00000036*d) * rad;
  const ra = Math.atan2(Math.cos(e)*Math.sin(l), Math.cos(l));
  const dec = Math.asin(Math.sin(e)*Math.sin(l));
  const h = (280.46061837 + 360.98564736629*d + 11.08)*rad - ra;
  const lat = 49.45*rad;
  return [-Math.cos(dec)*Math.sin(h), Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(h), Math.cos(lat)*Math.sin(dec)-Math.sin(lat)*Math.cos(dec)*Math.cos(h)] as const;
}

function DiptychSundial({ now }: { now: Date }) {
  const [east, up, north] = solarVector(now);
  const day = up > 0;
  // Affine projection of the horizontal dial: east right, north away.
  const project = (x:number,y:number) => [450+110*x+35*y, 520-72*y] as const;
  const foot = project(0,0);
  const height = 2.4*Math.tan(49.45*Math.PI/180);
  const tip = project(0,2.4);
  const shadow = project(-height*east/Math.max(up,.001),2.4-height*north/Math.max(up,.001));
  const top = [tip[0],tip[1]-height*85];
  return <svg viewBox="0 0 900 650" style={{width:"min(95vw,1000px)",height:"min(76vh,700px)"}} role="img" aria-label={day?"Reconstructed diptych sundial showing apparent solar time":"Reconstructed diptych sundial at night"}>
    <defs>
      <radialGradient id="dip-room"><stop stopColor={day?"#75533a":"#33333e"}/><stop offset="1" stopColor="#100e10"/></radialGradient>
      <linearGradient id="dip-ivory" x2=".8" y2="1"><stop stopColor="#f5e6bf"/><stop offset=".48" stopColor="#d6b987"/><stop offset="1" stopColor="#a08054"/></linearGradient>
      <linearGradient id="dip-edge"><stop stopColor="#88623b"/><stop offset=".5" stopColor="#d0aa72"/><stop offset="1" stopColor="#634329"/></linearGradient>
      <filter id="dip-grain"><feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves="3" seed="12"/><feColorMatrix type="saturate" values="0"/></filter>
      <filter id="dip-drop"><feGaussianBlur stdDeviation="17"/></filter>
      <clipPath id="dip-face"><polygon points="230,540 670,540 768,338 328,338"/></clipPath>
    </defs>
    <rect width="900" height="650" fill="url(#dip-room)" rx="12"/>
    <ellipse cx="470" cy="555" rx="310" ry="48" fill="#000" opacity=".65" filter="url(#dip-drop)"/>
    <g opacity={day?1:.72}>
      <path d="M328 338 L328 95 Q328 78 346 78 L750 78 Q768 78 768 95 L768 338 Z" fill="url(#dip-edge)" stroke="#65472b" strokeWidth="4"/>
      <rect x="340" y="90" width="416" height="248" rx="8" fill="url(#dip-ivory)" stroke="#795b37" strokeWidth="2"/>
      <rect x="353" y="103" width="390" height="222" rx="5" fill="none" stroke="#87633c" strokeWidth="2"/>
      <rect x="362" y="112" width="372" height="204" rx="4" fill="none" stroke="#87633c"/>
      <g fill="none" stroke="#8b623c" opacity=".8">
        {Array.from({length:5},(_,i)=><ellipse key={i} cx="548" cy="215" rx={42+i*19} ry={28+i*15}/>)}
        {Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return <line key={i} x1={548+45*Math.cos(a)} y1={215+30*Math.sin(a)} x2={548+118*Math.cos(a)} y2={215+88*Math.sin(a)}/>;})}
      </g>
      <text x="548" y="139" textAnchor="middle" fill="#62462c" fontFamily="Georgia" fontSize="13" letterSpacing="3">ANNO · 1598</text>
      <path d="M230 540 L670 540 L768 338 L768 354 L670 558 L230 558 Z" fill="url(#dip-edge)" stroke="#62452a" strokeWidth="2"/>
      <polygon points="230,540 670,540 768,338 328,338" fill="url(#dip-ivory)" stroke="#765333" strokeWidth="3"/>
      <polygon points="248,528 659,528 748,350 339,350" fill="none" stroke="#8b653c" strokeWidth="2"/>
      <g clipPath="url(#dip-face)">
        <rect x="230" y="338" width="540" height="205" filter="url(#dip-grain)" opacity=".07"/>
        {Array.from({length:13},(_,i)=>{
          const hour=i+6,h=(hour-12)*Math.PI/12;
          const a=Math.atan2(Math.sin(49.45*Math.PI/180)*Math.sin(h),Math.cos(h));
          const p=project(Math.sin(a)*.25,Math.cos(a)*.25);
          const q=project(Math.sin(a)*1.75,Math.cos(a)*1.75);
          const t=project(Math.sin(a)*1.94,Math.cos(a)*1.94);
          return <g key={hour}><line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="#755333" strokeWidth="1.5"/><text x={t[0]} y={t[1]} fill="#50361e" fontFamily="Georgia" fontSize="15" textAnchor="middle">{hour>12?hour-12:hour}</text></g>;
        })}
        {day && <line x1={foot[0]} y1={foot[1]} x2={shadow[0]} y2={shadow[1]} stroke="#35271a" strokeWidth="3" opacity={Math.min(.7,up*3)} strokeLinecap="round"/>}
      </g>
      {[380,690].map(x=><rect key={x} x={x} y="329" width="35" height="17" rx="3" fill="#a87d3d" stroke="#634721"/>)}
      <line x1={foot[0]} y1={foot[1]} x2={top[0]} y2={top[1]} stroke="#3b2b1d" strokeWidth="2.5"/>
      <circle cx={foot[0]} cy={foot[1]} r="4" fill="#72502c"/>
      <circle cx={top[0]} cy={top[1]} r="4" fill="#72502c"/>
    </g>
    <text x="450" y="611" textAnchor="middle" fill="#d5bb94" fontFamily="Georgia" fontSize="13" letterSpacing="2">{day?"APPARENT SOLAR TIME · NÜRNBERG":"NIGHT · NO SOLAR SHADOW"}</text>
  </svg>;
}

export default function Timepieces({ now, zone, silent }: { now: Date; zone: string; silent: boolean }) {
  const [all, setAll] = useState<Timepiece[]>([]);
  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  useEffect(() => { const c = new AbortController(); fetch(`${import.meta.env.BASE_URL}timepieces/timepieces.json`, { signal: c.signal }).then(r => r.ok ? r.json() : Promise.reject()).then(d => setAll(d.entries || [])).catch(() => setAll([])); return () => c.abort(); }, []);
  const items = useMemo(() => all.filter(item => !unsuitable.test(item.title) && item.imageUrl && !failed.includes(item.id)), [all, failed]);
  useEffect(() => { if (manual || items.length < 2) return; const id = window.setTimeout(() => setIndex(i => (i + 1) % items.length), 60000 - Date.now() % 60000); return () => window.clearTimeout(id); }, [manual, items.length, now.getMinutes()]);
  if (!items.length) return <section className="timepieces-loading" role="status">No verified readable timepieces are available.</section>;
  const item = items[index % items.length];
  const move = (delta: number) => { setManual(true); setIndex(i => (i + delta + items.length) % items.length); };
  return <section className={`timepieces timepieces-${periodTheme(item)}${silent ? " timepieces-silent" : ""}`} aria-label="Historical timepiece">
    {item.id === "met-188849" ? <DiptychSundial now={now} /> : <><div className="timepiece-image"><img src={item.imageUrl} alt={item.title} loading="lazy" onError={() => setFailed(ids => [...ids, item.id])} /></div>
    <div className="timepiece-clock"><Clock now={now} zone={zone} face="minimal" design="classic" /></div></>}
    <div className="timepiece-meta"><h1>{item.title}</h1><p>{item.date}{item.region && item.region !== "unknown" ? ` · ${item.region}` : ""}{item.maker ? ` · ${item.maker}` : ""}</p><a href={item.sourceUrl} target="_blank" rel="noreferrer">Source · {item.imageRights}</a></div>
    <nav className="timepiece-nav" aria-label="Timepiece navigation"><button onClick={() => move(-1)} aria-label="Previous timepiece">‹</button><span>{index % items.length + 1} / {items.length}</span><button onClick={() => move(1)} aria-label="Next timepiece">›</button>{manual && <button className="timepiece-resume" onClick={() => setManual(false)}>Resume</button>}</nav>
  </section>;
}
