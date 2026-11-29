import { useEffect, useRef, useState } from "react";
const locations: Record<string, [number, number]> = {
  "Europe/Stockholm": [59.3293, 18.0686],
  "Asia/Tokyo": [35.6762, 139.6503],
  "Asia/Riyadh": [21.3891, 39.8579],
  "America/New_York": [40.7128, -74.006],
  "Europe/London": [51.5072, -0.1276],
};
type Kind = "clear" | "cloud" | "rain" | "snow" | "fog";
const cache = new Map<string, { kind: Kind; time: number }>();
function classify(c: number): Kind {
  return [71, 73, 75, 77, 85, 86].includes(c)
    ? "snow"
    : c >= 51
      ? "rain"
      : c === 45 || c === 48
        ? "fog"
        : c >= 2
          ? "cloud"
          : "clear";
}
export default function Weather({
  zone,
  onCondition,
}: {
  zone: string;
  onCondition: (clear: boolean) => void;
}) {
  const [kind, setKind] = useState<Kind | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    setKind(null);
    const loc = locations[zone];
    if (!loc) return;
    let active = true;
    const controller = new AbortController();
    async function refresh() {
      const old = cache.get(zone);
      if (old && Date.now() - old.time < 900000) {
        if (active) setKind(old.kind);
        return;
      }
      try {
        const r = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=" +
            loc![0] +
            "&longitude=" +
            loc![1] +
            "&current=weather_code",
          { signal: controller.signal },
        );
        if (!r.ok) throw Error();
        const d = await r.json();
        if (!Number.isFinite(d.current?.weather_code)) throw Error();
        const k = classify(d.current.weather_code);
        cache.set(zone, { kind: k, time: Date.now() });
        if (active) setKind(k);
      } catch {
        if (active)
          setKind(old && Date.now() - old.time < 3600000 ? old.kind : null);
      }
    }
    refresh();
    const timer = setInterval(refresh, 900000);
    return () => {
      active = false;
      controller.abort();
      clearInterval(timer);
    };
  }, [zone]);
  useEffect(() => {
    onCondition(kind === null || kind === "clear");
  }, [kind, onCondition]);
  useEffect(() => {
    const el = canvas.current;
    if (!el || !(kind === "rain" || kind === "snow")) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let w = 0,
      h = 0,
      frame = 0,
      last = 0;
    const snow = kind === "snow";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drops = Array.from({ length: snow ? 95 : 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      v: 0.5 + Math.random(),
      s: Math.random(),
    }));
    function resize() {
      const d = Math.min(devicePixelRatio, 2);
      w = el!.clientWidth;
      h = el!.clientHeight;
      el!.width = w * d;
      el!.height = h * d;
      ctx!.setTransform(d, 0, 0, d, 0, 0);
    }
    function draw(t: number) {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      ctx!.clearRect(0, 0, w, h);
      for (const p of drops) {
        if (!reduced) {
          p.y = (p.y + dt * p.v * (snow ? 0.035 : 0.65)) % 1;
          p.x = (p.x + dt * (snow ? 0.008 : -0.025) + 1) % 1;
        }
        const x = p.x * w,
          y = p.y * h;
        ctx!.beginPath();
        if (snow) {
          ctx!.fillStyle = "rgba(230,240,255," + (0.15 + p.s * 0.4) + ")";
          ctx!.arc(x, y, 1 + p.s * 2, 0, Math.PI * 2);
          ctx!.fill();
        } else {
          ctx!.strokeStyle = "rgba(180,210,240," + (0.08 + p.s * 0.2) + ")";
          ctx!.lineWidth = 0.7;
          ctx!.moveTo(x, y);
          ctx!.lineTo(x - 3, y + 10 + p.s * 14);
          ctx!.stroke();
        }
      }
      if (!reduced) frame = requestAnimationFrame(draw);
    }
    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [kind]);
  if (!kind) return null;
  return (
    <div className={"weather-layer weather-" + kind} aria-hidden="true">
      {(kind === "rain" || kind === "snow") && <canvas ref={canvas} />}
    </div>
  );
}
