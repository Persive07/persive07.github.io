"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Cover for the Bachelor thesis card. Two clips take turns: each shows a
 * tracked face (landmark dots inside detection brackets) and its voice track.
 * A scan line passes over the face while the prediction shows "thinking",
 * then the prediction appears: REAL for one clip, FAKE for the other.
 * Colours come from the site's theme; the animation pauses off screen and
 * shows a still frame when motion is reduced.
 */

type Point = [number, number];

interface Clip {
  jaw: Point[];
  brows: Point[];
  eyes: Point[];
  nose: Point[];
  upperLip: Point[];
  lowerLip: Point[];
  /** Heights of the voice bars, left to right. */
  bars: number[];
}

// Faces are drawn around (62, 73) and scaled up in the cover.
const REAL_CLIP: Clip = {
  jaw: [
    [43, 64], [44.4, 73.9], [48.6, 82.4], [54.7, 88], [62, 90],
    [69.3, 88], [75.4, 82.4], [79.6, 73.9], [81, 64],
  ],
  brows: [[49, 57.5], [53, 55.5], [57.5, 56.5], [66.5, 56.5], [71, 55.5], [75, 57.5]],
  eyes: [[51.5, 62.5], [56, 62.5], [68, 62.5], [72.5, 62.5]],
  nose: [[62, 63.5], [62, 68.5], [58.5, 74], [62, 75], [65.5, 74]],
  upperLip: [[55.5, 81], [59, 80], [62, 80.5], [65, 80], [68.5, 81]],
  lowerLip: [[59, 83.5], [62, 84.5], [65, 83.5]],
  bars: [5, 9, 15, 8, 19, 12, 6, 17, 10, 21, 7, 13, 9, 5, 3],
};

// A different person: rounder face, head turned slightly to the side.
const FAKE_CLIP: Clip = {
  jaw: [
    [42.5, 62], [44.1, 74.8], [48.7, 82.3], [55.5, 87.2], [63.5, 89],
    [71.5, 87.2], [78.3, 82.3], [82.9, 74.8], [84.5, 62],
  ],
  brows: [[51, 56.5], [55, 55], [59.5, 56], [68.5, 55.5], [73, 54.5], [77.5, 56]],
  eyes: [[53.5, 62], [58, 62], [70, 61.5], [74.5, 61.5]],
  nose: [[64.5, 63], [65, 68], [61.5, 73.5], [65, 74.5], [68.5, 73.5]],
  upperLip: [[58.5, 80], [62, 79.5], [65, 80], [68, 79.5], [71.5, 80]],
  lowerLip: [[62, 82.5], [65, 83.5], [68, 82.5]],
  bars: [4, 7, 12, 18, 10, 6, 14, 20, 16, 8, 11, 5, 9, 6, 3],
};

// Face centre and size in the cover.
const FACE_X = 98;
const FACE_Y = 82;
const FACE_SCALE = 2.4;

function Dots({ points }: { points: Point[] }) {
  return (
    <>
      {points.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={0.95} />
      ))}
    </>
  );
}

function Line({ points }: { points: Point[] }) {
  return <polyline points={points.map(([x, y]) => `${x},${y}`).join(" ")} />;
}

function ClipArt({ clip, className }: { clip: Clip; className: string }) {
  const { jaw, brows, eyes, nose, upperLip, lowerLip, bars } = clip;
  return (
    <g className={`btp-clip ${className}`}>
      <g
        className="btp-face"
        transform={`translate(${FACE_X} ${FACE_Y}) scale(${FACE_SCALE}) translate(-62 -73)`}
      >
        <g className="btp-mesh">
          <Line points={jaw} />
          <Line points={brows.slice(0, 3)} />
          <Line points={brows.slice(3)} />
          <Line points={eyes.slice(0, 2)} />
          <Line points={eyes.slice(2)} />
          <Line points={[nose[0], nose[1], nose[3]]} />
          <Line points={[nose[2], nose[3], nose[4]]} />
          <Line points={upperLip} />
        </g>
        <Dots points={jaw} />
        <Dots points={brows} />
        <Dots points={eyes} />
        <Dots points={nose} />
        <Dots points={upperLip} />
        <g className="btp-mouth">
          <g className="btp-mesh">
            <Line points={lowerLip} />
          </g>
          <Dots points={lowerLip} />
        </g>
      </g>
      <g className="btp-wave">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={FACE_X - 58 + i * 8}
            y={162 - h / 2}
            width={4}
            height={h}
            rx={2}
            style={{ animationDelay: `${-(i * 137) % 900}ms` }}
          />
        ))}
      </g>
    </g>
  );
}

function Verdict({ label, className }: { label: string; className: string }) {
  return (
    <g className={`btp-verdict ${className}`}>
      <rect x={222} y={88} width={64} height={26} rx={13} />
      <text x={254} y={105} textAnchor="middle">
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

  const left = FACE_X - 56;
  const right = FACE_X + 56;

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
        aria-label="Face and voice go into the detector, which predicts real or fake"
      >
        <defs>
          <clipPath id="btp-face-clip">
            <rect x={left} y={30} width={112} height={104} />
          </clipPath>
          <linearGradient id="btp-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="0.85" stopColor="var(--primary)" stopOpacity="0.25" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <ClipArt clip={REAL_CLIP} className="btp-clip-real" />
        <ClipArt clip={FAKE_CLIP} className="btp-clip-fake" />

        <path
          className="btp-bracket"
          d={`M${left} 44 V30 H${left + 14} M${right - 14} 30 H${right} V44 M${right} 120 V134 H${right - 14} M${left + 14} 134 H${left} V120`}
        />

        <g clipPath="url(#btp-face-clip)">
          <g className="btp-scan">
            <rect x={left} y={10} width={112} height={20} fill="url(#btp-scan)" />
          </g>
        </g>

        {/* One arrow from the face and voice to the prediction */}
        <path className="btp-arrow" d="M176 101 H210 M204 95 L210 101 L204 107" />

        <g className="btp-verdict btp-pending">
          <rect x={222} y={88} width={64} height={26} rx={13} />
          <circle cx={245} cy={101} r={1.8} />
          <circle cx={254} cy={101} r={1.8} />
          <circle cx={263} cy={101} r={1.8} />
        </g>
        <Verdict label="REAL" className="btp-real" />
        <Verdict label="FAKE" className="btp-fake" />
      </svg>
    </div>
  );
}
