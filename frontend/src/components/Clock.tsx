import { useEffect, useRef } from "react";
export default function Clock({
  zone,
  face,
  pulseEnabled = false,
  design = "classic",
}: {
  zone: string;
  face: string;
  pulseEnabled?: boolean;
  design?: string;
}) {
  const hands = useRef<SVGGElement>(null);
  const minutePulse = useRef<SVGGElement>(null);
  const hourPulse = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hourCycle: "h23",
    });
    let frame = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let previousMinute: number | null = null;
    let sweepStart = -Infinity;
    const tick = () => {
      const d = new Date();
      const p = Object.fromEntries(
        fmt.formatToParts(d).map((x) => [x.type, x.value]),
      );
      const minuteKey = Number(p.hour) * 60 + Number(p.minute);
      if (
        previousMinute !== null &&
        minuteKey !== previousMinute &&
        Number(p.second) <= 1 &&
        pulseEnabled &&
        !reduced &&
        !document.hidden
      ) {
        sweepStart = performance.now();
        if (Number(p.minute) === 0)
          hourPulse.current?.animate(
            [
              { transform: "scale(0.03)", opacity: 0.85 },
              { transform: "scale(9)", opacity: 0 },
            ],
            { duration: 5000, easing: "ease-out" },
          );
      }
      previousMinute = minuteKey;
      const progress = (performance.now() - sweepStart) / 4000;
      const head = progress * 120;
      const group = minutePulse.current;
      if (group) {
        for (let i = 0; i < group.children.length; i++) {
          const age = head - i;
          const opacity =
            progress >= 0 && progress < 1.35 && age >= 0 && age < 42
              ? Math.pow(1 - age / 42, 1.7)
              : 0;
          group.children[i].setAttribute("opacity", String(opacity));
        }
      }
      const s = Number(p.second) + (reduced ? 0 : d.getMilliseconds() / 1000),
        m = Number(p.minute) + s / 60,
        h = (Number(p.hour) % 12) + m / 60;
      [h * 30, m * 6, s * 6].forEach((a, i) =>
        hands.current?.children[i]?.setAttribute(
          "transform",
          "rotate(" + a + " 160 160)",
        ),
      );
    };
    const loop = () => {
      tick();
      frame = requestAnimationFrame(loop);
    };
    tick();
    const timer = reduced ? window.setInterval(tick, 1000) : 0;
    if (!reduced) loop();
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, [zone, pulseEnabled]);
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
  const ink = slim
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
  const accent = slim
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
      aria-label="Analog clock"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="clock-metal" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset=".25" stopColor="#727b88" />
          <stop offset=".55" stopColor="#f5f7fa" />
          <stop offset="1" stopColor="#8b929e" />
        </linearGradient>
        <linearGradient id="clock-gold" x2="1" y2="1">
          <stop stopColor="#fff0b8" />
          <stop offset=".45" stopColor="#a96b25" />
          <stop offset=".7" stopColor="#ffe2a0" />
          <stop offset="1" stopColor="#bd853c" />
        </linearGradient>
        <linearGradient id="clock-aurora" x2="1" y2="1">
          <stop stopColor="#A3E635" />
          <stop offset=".5" stopColor="#D0F76A" />
          <stop offset="1" stopColor="#F1FFAD" />
        </linearGradient>
      </defs>
      <g
        aria-hidden="true"
        pointerEvents="none"
        visibility={pulseEnabled ? "visible" : "hidden"}
      >
        <defs>
          <radialGradient id="minute-sun">
            <stop offset="0" stopColor="#fff4c9" stopOpacity=".95" />
            <stop offset=".18" stopColor="#ffd078" stopOpacity=".8" />
            <stop offset=".48" stopColor="#ffb347" stopOpacity=".25" />
            <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g ref={minutePulse}>
          {Array.from({ length: 120 }, (_, i) => {
            const a = (i * Math.PI) / 60;
            return (
              <ellipse
                key={i}
                cx={160 + 145 * Math.sin(a)}
                cy={160 - 145 * Math.cos(a)}
                rx="7"
                ry="25"
                transform={
                  "rotate(" +
                  i * 3 +
                  " " +
                  (160 + 145 * Math.sin(a)) +
                  " " +
                  (160 - 145 * Math.cos(a)) +
                  ")"
                }
                fill="url(#minute-sun)"
                opacity="0"
              />
            );
          })}
        </g>
        <circle
          ref={hourPulse}
          cx="160"
          cy="160"
          r="145"
          fill="none"
          stroke={ink}
          strokeWidth={original ? 2 : minimal ? 1.3 : gold ? 3 : 2}
          opacity="0"
          style={{
            transformOrigin: "160px 160px",
            filter: "drop-shadow(0 0 8px currentColor)",
          }}
        />
      </g>
      <circle
        cx="160"
        cy="160"
        r="145"
        stroke={
          premium || glass
            ? "url(#clock-metal)"
            : design === "roman" || design === "elegant"
              ? "url(#clock-gold)"
              : aurora
                ? "url(#clock-aurora)"
                : ink
        }
        strokeDasharray={slim ? "96 17" : undefined}
        strokeOpacity={original ? 0.15 : minimal ? 0.5 : 0.95}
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
              ? "drop-shadow(0 0 5px " + accent + ")"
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
              i % 5 === 0 ? 0.8 : neon || design === "classic-gold" ? 0 : 0.25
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
        fill={original ? "#e1c4a0" : accent}
      />
    </svg>
  );
}
