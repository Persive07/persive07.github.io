"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Illustrated cover for the Bachelor thesis card: a small live diagram of the
 * detector. A face (landmark dots inside a detection box) and an audio track
 * go through frozen CLIP, DINOv3 and WavLM encoders; their scores are fused
 * into one decision, REAL or FAKE. Colours come from the site's theme, and
 * the animation pauses when the card is off screen or motion is reduced.
 */

// Jawline, brows, eyes, nose and mouth, as face-landmark dots.
const JAW: [number, number][] = [
  [43, 64], [44.4, 73.9], [48.6, 82.4], [54.7, 88], [62, 90],
  [69.3, 88], [75.4, 82.4], [79.6, 73.9], [81, 64],
];
const BROWS: [number, number][] = [
  [49, 57.5], [53, 55.5], [57.5, 56.5], [66.5, 56.5], [71, 55.5], [75, 57.5],
];
const EYES: [number, number][] = [[51.5, 62.5], [56, 62.5], [68, 62.5], [72.5, 62.5]];
const NOSE: [number, number][] = [[62, 63.5], [62, 68.5], [58.5, 74], [62, 75], [65.5, 74]];
const UPPER_LIP: [number, number][] = [[55.5, 81], [59, 80], [62, 80.5], [65, 80], [68.5, 81]];
const LOWER_LIP: [number, number][] = [[59, 83.5], [62, 84.5], [65, 83.5]];

// Heights of the audio bars, left to right.
const BARS = [5, 9, 15, 8, 19, 12, 6, 17, 10, 21, 7, 13, 9, 5, 3];

const FLOW_PATHS = [
  "M108 64 C 122 64, 122 54, 136 54",
  "M108 80 C 122 80, 122 84, 136 84",
  "M108 128 L 136 128",
  "M202 54 C 216 54, 212 92, 221 92",
  "M202 84 C 212 84, 212 92, 221 92",
  "M202 128 C 216 128, 212 92, 221 92",
  "M239 92 C 246 92, 245 77, 252 77",
  "M239 92 C 246 92, 245 107, 252 107",
];

const ENCODERS = [
  { name: "CLIP", y: 44 },
  { name: "DINOv3", y: 74 },
  { name: "WavLM", y: 118 },
];

function Dots({ points, r = 1.15 }: { points: [number, number][]; r?: number }) {
  return (
    <>
      {points.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
    </>
  );
}

function Line({ points }: { points: [number, number][] }) {
  return <polyline points={points.map(([x, y]) => `${x},${y}`).join(" ")} />;
}

/** Six-spoke snowflake: the encoders are frozen (not trained). */
function Frozen({ x, y }: { x: number; y: number }) {
  const spokes = [0, 60, 120].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const dx = 3.4 * Math.cos(a);
    const dy = 3.4 * Math.sin(a);
    return `M${x - dx} ${y - dy} L${x + dx} ${y + dy}`;
  });
  return <path d={spokes.join(" ")} className="btp-frozen" />;
}

function Verdict({ label, y, lit }: { label: string; y: number; lit?: "real" | "fake" }) {
  return (
    <g className={lit ? `btp-lit btp-lit-${lit}` : "btp-pill"}>
      <rect x={252} y={y} width={54} height={18} rx={9} />
      <text x={279} y={y + 12.2} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

export function DeepfakeCover() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "80px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-active={active ? "" : undefined}
      className="btp-cover relative h-48 w-full overflow-hidden"
    >
      <svg
        viewBox="0 0 320 192"
        className="h-full w-full font-mono"
        role="img"
        aria-label="Diagram of the detector: face frames and the audio track go through frozen CLIP, DINOv3 and WavLM encoders, and their fused score decides real or fake."
      >
        <defs>
          <clipPath id="btp-frame-clip">
            <rect x={16} y={36} width={92} height={72} rx={8} />
          </clipPath>
          <linearGradient id="btp-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="0.85" stopColor="var(--primary)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <text x={16} y={24} className="btp-label">
          DEEPFAKE DETECTOR
        </text>

        {/* Video frame with a detected face */}
        <rect x={16} y={36} width={92} height={72} rx={8} className="btp-box" />
        <g clipPath="url(#btp-frame-clip)">
          <g className="btp-face" transform="translate(62 73) scale(1.22) translate(-62 -73)">
            <g className="btp-mesh">
              <Line points={JAW} />
              <Line points={BROWS.slice(0, 3)} />
              <Line points={BROWS.slice(3)} />
              <Line points={EYES.slice(0, 2)} />
              <Line points={EYES.slice(2)} />
              <Line points={[NOSE[0], NOSE[1], NOSE[3]]} />
              <Line points={[NOSE[2], NOSE[3], NOSE[4]]} />
              <Line points={UPPER_LIP} />
            </g>
            <Dots points={JAW} />
            <Dots points={BROWS} />
            <Dots points={EYES} r={1.4} />
            <Dots points={NOSE} />
            <Dots points={UPPER_LIP} />
            <g className="btp-mouth">
              <g className="btp-mesh">
                <Line points={LOWER_LIP} />
              </g>
              <Dots points={LOWER_LIP} />
            </g>
          </g>
          <path
            className="btp-bracket"
            d="M33 52 V44 H41 M83 44 H91 V52 M91 92 V100 H83 M41 100 H33 V92"
          />
          <g className="btp-scan">
            <rect x={16} y={22} width={92} height={14} fill="url(#btp-scan)" />
          </g>
        </g>

        {/* Audio track */}
        <g className="btp-wave">
          {BARS.map((h, i) => (
            <rect
              key={i}
              x={19 + i * 6}
              y={128 - h / 2}
              width={3}
              height={h}
              rx={1.5}
              style={{ animationDelay: `${-(i * 137) % 900}ms` }}
            />
          ))}
        </g>

        {/* Data flowing between the stages */}
        <g className="btp-flow">
          {FLOW_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>

        <text x={136} y={36} className="btp-caption">
          FROZEN
        </text>
        {ENCODERS.map(({ name, y }) => (
          <g key={name}>
            <rect x={136} y={y} width={66} height={20} rx={6} className="btp-box" />
            <Frozen x={146} y={y + 10} />
            <text x={155} y={y + 13.2} className="btp-chip">
              {name}
            </text>
          </g>
        ))}

        {/* Weighted fusion of the three scores */}
        <circle cx={230} cy={92} r={9} className="btp-fuse" />
        {/* Sigma, drawn as a path so it never depends on font coverage */}
        <path d="M233.5 87.5 H226.5 L230.6 92 L226.5 96.5 H233.5" className="btp-sigma" />

        <Verdict label="REAL" y={68} />
        <Verdict label="FAKE" y={98} />
        <Verdict label="REAL" y={68} lit="real" />
        <Verdict label="FAKE" y={98} lit="fake" />

        {/* DM Mono has no arrow character, so the arrow is drawn */}
        <text x={16} y={174} className="btp-label">
          FACE + VOICE
        </text>
        <path d="M84 171.4 H94 M91 168.6 L94 171.4 L91 174.2" className="btp-arrow" />
        <text x={99} y={174} className="btp-label">
          REAL OR FAKE
        </text>
      </svg>
    </div>
  );
}
