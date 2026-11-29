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
    <div className="timepiece-image"><img src={item.imageUrl} alt={item.title} loading="lazy" onError={() => setFailed(ids => [...ids, item.id])} /></div>
    <div className="timepiece-clock"><Clock now={now} zone={zone} face="minimal" design="classic" /></div>
    <div className="timepiece-meta"><h1>{item.title}</h1><p>{item.date}{item.region && item.region !== "unknown" ? ` · ${item.region}` : ""}{item.maker ? ` · ${item.maker}` : ""}</p><a href={item.sourceUrl} target="_blank" rel="noreferrer">Source · {item.imageRights}</a></div>
    <nav className="timepiece-nav" aria-label="Timepiece navigation"><button onClick={() => move(-1)} aria-label="Previous timepiece">‹</button><span>{index % items.length + 1} / {items.length}</span><button onClick={() => move(1)} aria-label="Next timepiece">›</button>{manual && <button className="timepiece-resume" onClick={() => setManual(false)}>Resume</button>}</nav>
  </section>;
}
