"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Cover for the Bachelor thesis card: a tracked face (landmark dots inside
 * detection brackets) with a scan line and the voice track under it, then an
 * arrow to the model's prediction, which switches between REAL and FAKE after
 * each scan. Colours come from the site's theme; the animation pauses off
 * screen and when motion is reduced.
 */

// Face landmarks (drawn around 62,73 and scaled up below).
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

// Heights of the voice bars, left to right.
const BARS = [5, 9, 15, 8, 19, 12, 6, 17, 10, 21, 7, 13, 9, 5, 3];

function Dots({ points }: { points: [number, number][] }) {
  return (
    <>
      {points.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={0.95} />
      ))}
    </>
  );
}

function Line({ points }: { points: [number, number][] }) {
  return <polyline points={points.map(([x, y]) => `${x},${y}`).join(" ")} />;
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
        aria-label="Face and voice go into the detector, which predicts real or fake"
      >
        <defs>
          <clipPath id="btp-face-clip">
            <rect x={56} y={30} width={112} height={104} />
          </clipPath>
          <linearGradient id="btp-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="0.85" stopColor="var(--primary)" stopOpacity="0.25" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <g transform="translate(112 82) scale(2.4) translate(-62 -73)" className="btp-face">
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
          <Dots points={EYES} />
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
          d="M56 44 V30 H70 M154 30 H168 V44 M168 120 V134 H154 M70 134 H56 V120"
        />

        <g clipPath="url(#btp-face-clip)">
          <g className="btp-scan">
            <rect x={56} y={10} width={112} height={20} fill="url(#btp-scan)" />
          </g>
        </g>

        <g className="btp-wave">
          {BARS.map((h, i) => (
            <rect
              key={i}
              x={54 + i * 8}
              y={162 - h / 2}
              width={4}
              height={h}
              rx={2}
              style={{ animationDelay: `${-(i * 137) % 900}ms` }}
            />
          ))}
        </g>

        {/* Face and voice join into one arrow to the prediction */}
        <path
          className="btp-arrow"
          d="M178 82 C 194 82, 190 122, 206 122 M178 162 C 194 162, 190 122, 206 122 H226 M220 116 L226 122 L220 128"
        />

        <g className="btp-verdict btp-real">
          <rect x={234} y={109} width={64} height={26} rx={13} />
          <text x={266} y={126} textAnchor="middle">
            REAL
          </text>
        </g>
        <g className="btp-verdict btp-fake">
          <rect x={234} y={109} width={64} height={26} rx={13} />
          <text x={266} y={126} textAnchor="middle">
            FAKE
          </text>
        </g>
      </svg>
    </div>
  );
}
