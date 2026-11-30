import { clockAppearance } from "../adaptiveAppearance";
import { useEffect, useRef, useId } from "react";
import type { ClockDesign } from "../clockDesigns";
import { defaults, timing, reducedMotionQuery } from "../appConfig";
import { pulseDuration, type PulseKind } from "../pulseConfig";
export default function Clock({
  zone,
  face,
  pulseEnabled = defaults.pulse,
  design = defaults.clock,
  now,
  adaptation = 0,
  backgrounds,
}: {
  zone: string;
  face: string;
  pulseEnabled?: boolean;
  design?: ClockDesign;
  now?: Date;
  adaptation?: number;
  backgrounds?: string[];
}) {
  const gradientId = useId();
  const hands = useRef<SVGGElement>(null);
  const sweep = useRef<SVGCircleElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const halo = useRef<SVGCircleElement>(null);
  const previous = useRef<{ zone: string; minute: number } | null>(null);
  const animations = useRef<Animation[]>([]);

  function play(kind: PulseKind) {
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
    if (matchMedia(reducedMotionQuery).matches || document.hidden) return;
    const run = (element: SVGCircleElement | null, frames: Keyframe[], duration: number) => {
      if (element) animations.current.push(element.animate(frames, { duration, easing: "linear" }));
    };
    if (kind === "minute") {
      const strength = wave.opacity;
      const length = wave.length;
      // Grow from twelve, travel without wrapping, then shrink into twelve.
      run(sweep.current, [
        { opacity: 0, strokeDasharray: "0 1", strokeDashoffset: 0 },
        { opacity: strength, strokeDasharray: `${length} ${1 - length}`, strokeDashoffset: 0, offset: length },
        { opacity: strength, strokeDasharray: `${length} ${1 - length}`, strokeDashoffset: -(1 - length), offset: 1 - length },
        { opacity: 0, strokeDasharray: "0 1", strokeDashoffset: -1 },
      ], pulseDuration(kind));
      return;
    }
    const midnight = kind === "midnight";
    const frames: Keyframe[] = midnight
      ? [{ opacity: 0 }, { opacity: 0.9, offset: 0.16 }, { opacity: 0, offset: 0.45 }, { opacity: 0.95, offset: 0.62 }, { opacity: 0 }]
      : [{ opacity: 0 }, { opacity: 0.95, offset: 0.2 }, { opacity: 0.95, offset: 0.4 }, { opacity: 0 }];
    run(ring.current, frames, pulseDuration(kind));
    run(halo.current, frames.map(frame => ({ ...frame, opacity: Number(frame.opacity) * 0.25 })), pulseDuration(kind));
  }

  useEffect(() => {
    const d = now ?? new Date();
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23",
    });
    const p = Object.fromEntries(fmt.formatToParts(d).map(x => [x.type, x.value]));
    const s = Number(p.second), minute = Number(p.minute), hour = Number(p.hour);
    const m = minute + s / 60, h = hour % 12 + m / 60;
    [h * 30, m * 6, s * 6].forEach((angle, i) =>
      hands.current?.children[i]?.setAttribute("transform", "rotate(" + angle + " 160 160)"),
    );
    const key = Math.floor(d.getTime() / timing.minuteMs);
    const last = previous.current;
    previous.current = { zone, minute: key };
    if (pulseEnabled && last?.zone === zone && key === last.minute + 1 && s <= 1) {
      play(minute === 0 ? (hour === 0 ? "midnight" : "hour") : "minute");
    }
  }, [zone, pulseEnabled, now]);

  useEffect(() => {
    if (!pulseEnabled) animations.current.forEach(animation => animation.cancel());
  }, [pulseEnabled]);

  useEffect(() => {
    const motion = matchMedia(reducedMotionQuery);
    const stop = () => {
      if (motion.matches || document.hidden) {
        animations.current.forEach(animation => animation.cancel());
        animations.current = [];
      }
      // Resuming a tab must never replay a minute/hour pulse that elapsed while hidden.
      if (!document.hidden) previous.current = { zone, minute: Math.floor(Date.now() / timing.minuteMs) };
    };
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      motion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
      animations.current.forEach(animation => animation.cancel());
      animations.current = [];
    };
  }, [zone]);
  const garden = design === "garden",
    constellation = design === "constellation",
    slim = design === "slim",
    glass = design === "glass",
    premium = design === "premium",
    aurora = design === "aurora",
    skeuo = design === "skeuomorphic";
  const gold =
    design === "classic-gold" || design === "roman" || design === "elegant";
  const neon = design === "futuristic";
  const blue = design === "modern-glow";
  const minimal = design === "minimal";
  const original = design === "classic";
  const baseInk = slim
    ? "#F3AECF"
    : aurora
      ? "#F1FFAD"
      : glass || premium
        ? "#e7edf5"
        : garden
          ? "#ffd3c4"
          : constellation
            ? "#ffe3a2"
            : aurora
              ? "#b8eaff"
              : gold
                ? "#f4ce88"
                : neon
                  ? "#c78aff"
                  : blue
                    ? "#cceeff"
                    : minimal
                      ? "#ffffff"
                      : "currentColor";
  const baseAccent = slim
    ? "#F3AECF"
    : aurora
      ? "#A3E635"
      : skeuo
        ? "#ef5555"
        : garden
          ? "#f5a1b5"
          : aurora
            ? "#b98aff"
            : neon
              ? "#62dfff"
              : blue
                ? "#56caff"
                : gold
                  ? "#e7a74f"
                  : "#dcac78";
  // Match the visible frame, keeping the hourly glow unchanged.
  const baseWave = slim
    ? { radius: 145, width: 3.2, opacity: 0.88, length: 0.16, glow: 3, color: "#FFD1E6", cap: "round" as const }
    : aurora
      ? { radius: 145, width: 4, opacity: 0.95, length: 0.20, glow: 7, color: "#D0F76A", cap: "round" as const }
      : neon || blue
        ? { radius: 145, width: 3.5, opacity: 0.95, length: 0.18, glow: 6, color: baseAccent, cap: "butt" as const }
        : gold || premium || glass
          ? { radius: 145, width: 6, opacity: 0.92, length: 0.19, glow: 4, color: gold ? "#FFF0B8" : "#FFFFFF", cap: "round" as const }
          : { radius: 145, width: 2.5, opacity: 0.85, length: 0.17, glow: 3, color: original || minimal ? baseInk : baseAccent, cap: "round" as const };
  const appearance = clockAppearance(design, adaptation, baseInk, baseAccent, baseWave.color, backgrounds);
  const { ink, accent } = appearance;
  const wave = { ...baseWave, color: appearance.wave, glow: baseWave.glow * appearance.glow };
  const period = Number(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "numeric", hourCycle: "h23" }).format(now ?? new Date())) < 12 ? "AM" : "PM";
  const roman = [
    "XII",
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
  ];
  return (
    <svg
      className="clock"
      viewBox="0 0 320 320"
      role="img"
      aria-label={"Analog clock, " + period}
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={gradientId + "-metal"} x2="1" y2="1">
          <stop stopColor={appearance.adapt("#ffffff")} />
          <stop offset=".25" stopColor={appearance.adapt("#727b88")} />
          <stop offset=".55" stopColor={appearance.adapt("#f5f7fa")} />
          <stop offset="1" stopColor={appearance.adapt("#8b929e")} />
        </linearGradient>
        <linearGradient id={gradientId + "-gold"} x2="1" y2="1">
          <stop stopColor={appearance.adapt("#fff0b8")} />
          <stop offset=".45" stopColor={appearance.adapt("#a96b25")} />
          <stop offset=".7" stopColor={appearance.adapt("#ffe2a0")} />
          <stop offset="1" stopColor={appearance.adapt("#bd853c")} />
        </linearGradient>
        <linearGradient id={gradientId + "-aurora"} x2="1" y2="1">
          <stop stopColor={appearance.adapt("#A3E635")} />
          <stop offset=".5" stopColor={appearance.adapt("#D0F76A")} />
          <stop offset="1" stopColor={appearance.adapt("#F1FFAD")} />
        </linearGradient>
      </defs>
      <g aria-hidden="true" pointerEvents="none" fill="none" stroke={accent}>
        <circle ref={halo} cx="160" cy="160" r="145" strokeWidth="18" opacity="0" style={{ filter: "blur(" + 9 * appearance.glow + "px)" }} />
        <circle ref={ring} cx="160" cy="160" r="145" strokeWidth="4" opacity="0" style={{ filter: "drop-shadow(0 0 " + 6 * appearance.glow + "px " + accent + ")" }} />
      </g>
      <circle
        cx="160"
        cy="160"
        r="145"
        stroke={
          premium || glass
            ? "url(#" + gradientId + "-metal)"
            : design === "roman" || design === "elegant"
              ? "url(#" + gradientId + "-gold)"
              : aurora
                ? "url(#" + gradientId + "-aurora)"
                : ink
        }
        strokeDasharray={slim ? "96 17" : undefined}
        strokeOpacity={backgrounds ? 1 : original ? 0.15 : minimal ? 0.5 : 0.95}
        strokeWidth={
          original || minimal
            ? 1
            : design === "roman"
              ? 6
              : premium || design === "elegant"
                ? 7
                : glass
                  ? 5
                  : slim || aurora
                    ? 3
                    : 2
        }
        fill="none"
        style={{
          filter:
            neon || blue || aurora || glass
              ? "drop-shadow(0 0 " + 5 * appearance.glow + "px " + accent + ")"
              : undefined,
        }}
      />
      {(design === "roman" || design === "elegant" || neon) && (
        <circle
          cx="160"
          cy="160"
          r={design === "elegant" ? 88 : 139}
          stroke={ink}
          strokeOpacity=".45"
          fill="none"
        />
      )}
      {garden &&
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const a = i < 5 ? -0.85 + i * 0.16 : 2.5 + (i - 5) * 0.19;
          return (
            <g
              key={i}
              transform={
                "translate(" +
                (160 + 143 * Math.sin(a)) +
                " " +
                (160 - 143 * Math.cos(a)) +
                ") rotate(" +
                (a * 180) / Math.PI +
                ")"
              }
            >
              <ellipse
                cx="-8"
                cy="7"
                rx="9"
                ry="3"
                fill="#8ca66d"
                transform="rotate(-35)"
              />
              {Array.from({ length: 5 }, (_, j) => (
                <ellipse
                  key={j}
                  cy="-5"
                  rx="3.8"
                  ry="6"
                  fill={i % 2 ? "#f7b6c4" : "#ffe1cf"}
                  transform={"rotate(" + j * 72 + ")"}
                />
              ))}
              <circle r="2.5" fill="#dca35d" />
            </g>
          );
        })}
      {constellation && (
        <g stroke="#eac88a" fill="none" strokeOpacity=".55">
          <path d="M47 100L77 62 110 78 145 38M218 58L252 85 275 128M58 226L90 260 125 280M214 265L253 232 275 191" />
          {[
            [47, 100],
            [77, 62],
            [110, 78],
            [145, 38],
            [218, 58],
            [252, 85],
            [275, 128],
            [58, 226],
            [90, 260],
            [125, 280],
            [214, 265],
            [253, 232],
            [275, 191],
          ].map(([x, y], i) => (
            <path
              key={i}
              d={"M" + (x - 4) + " " + y + "h8 M" + x + " " + (y - 4) + "v8"}
              strokeWidth="1.5"
            />
          ))}
        </g>
      )}
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * Math.PI) / 30,
          r = i % 5 === 0 ? (original ? 135 : gold || neon ? 128 : 134) : 141;
        return (
          <line
            key={i}
            x1={160 + r * Math.sin(a)}
            y1={160 - r * Math.cos(a)}
            x2={160 + 145 * Math.sin(a)}
            y2={160 - 145 * Math.cos(a)}
            stroke={neon && i % 10 === 0 ? accent : ink}
            strokeOpacity={
              i % 5 === 0 ? (backgrounds ? 1 : 0.8) : neon || design === "classic-gold" ? 0 : 0.25
            }
            strokeWidth={
              i % 5 === 0 ? (original ? 1.5 : gold || neon ? 3 : 2) : 0.6
            }
          />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return face !== "minimal" && (face === "full" || i % 3 === 0) ? (
          <text
            key={i}
            x={160 + 118 * Math.sin(a)}
            y={160 - 118 * Math.cos(a)}
            textAnchor="middle"
            dominantBaseline="central"
            fill={ink}
            fontFamily={
              design === "roman"
                ? "Cinzel, Trajan Pro, Times New Roman, serif"
                : blue || neon || minimal || skeuo
                  ? "system-ui"
                  : "Georgia"
            }
            fontWeight={design === "roman" ? 700 : 400}
            fontSize={design === "roman" ? 22 : design === "elegant" ? 24 : 18}
          >
            {design === "roman" ? roman[i] : skeuo ? (i || 12) * 5 : i || 12}
          </text>
        ) : null;
      })}
      <text x="160" y={160 + 118 * 0.7} textAnchor="middle" dominantBaseline="central" fill={ink}
        fontFamily={design === "roman" ? "Cinzel, Trajan Pro, Times New Roman, serif" : blue || neon || minimal || skeuo ? "system-ui" : "Georgia"}
        fontWeight={design === "roman" ? 700 : 400} fontSize={neon ? 10 : 11} letterSpacing="1.5">{period}</text>
      <circle ref={sweep} aria-hidden="true" pointerEvents="none" fill="none"
        cx="160" cy="160" r={wave.radius} pathLength="1" transform="rotate(-90 160 160)"
        stroke={wave.color} strokeWidth={wave.width} strokeLinecap={wave.cap}
        strokeDasharray={`${wave.length} ${1 - wave.length}`} opacity="0"
        style={{ filter: "drop-shadow(0 0 " + wave.glow + "px " + wave.color + ")" }} />
      <g ref={hands}>
        <line
          x1="160"
          y1="172"
          x2="160"
          y2="90"
          stroke={ink}
          strokeWidth={original ? 4 : minimal ? 2 : gold ? 5 : 3}
          strokeLinecap="round"
        />
        <line
          x1="160"
          y1="174"
          x2="160"
          y2="43"
          stroke={ink}
          strokeWidth={premium || design === "elegant" ? 3 : 2}
          strokeLinecap="round"
        />
        <line
          x1="160"
          y1="186"
          x2="160"
          y2="27"
          stroke={accent}
          strokeWidth="1.2"
        />
      </g>
      <circle
        cx="160"
        cy="160"
        r={original ? 4 : 5}
        fill={original ? appearance.adapt("#e1c4a0") : accent}
      />
    </svg>
  );
}
