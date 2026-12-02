"use client";

import { useEffect, useRef, useState } from "react";
import { COVER_VIEWBOX } from "./deepfake-cover-shape";

/*
 * Cover for the Bachelor thesis card: a flat illustration. Two people take
 * turns in a video tile, each with their voice waveform underneath; an arrow
 * points to the prediction for that clip (Real for the first, Fake for the
 * second). Face, voice and prediction switch together. Both heads share the
 * same size and position. The animation pauses off screen and shows the
 * first clip still when motion is reduced.
 */

// Video tile and head geometry, shared by both people.
const TILE = { x: 46, y: 18, w: 104, h: 120, r: 16 };
const HEAD = { cx: 98, cy: 70, rx: 24, ry: 28 };
const SHOULDERS =
  "M56 140 C 58 114, 76 106, 98 106 C 120 106, 138 114, 140 140 Z";
const NECK = { x: 90, y: 90, width: 16, height: 20 };
// Both people share the same skin tone.
const SKIN = "#f1c27d";
const NECK_FILL = "#e3b07a";

const BARS_FIRST = [5, 9, 15, 8, 19, 12, 6, 17, 10, 21, 7, 13, 9, 5, 3];
const BARS_SECOND = [4, 7, 12, 18, 10, 6, 14, 20, 16, 8, 11, 5, 9, 6, 3];

function Wave({ bars }: { bars: number[] }) {
  return (
    <g className="btp-wave">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={40 + i * 8}
          y={160 - h / 2}
          width={4}
          height={h}
          rx={2}
          style={{ animationDelay: `${-(i * 137) % 900}ms` }}
        />
      ))}
    </g>
  );
}

function Result({ real }: { real: boolean }) {
  return (
    <text x={210} y={97.5} className={real ? "btp-result btp-real" : "btp-result btp-fake"}>
      {real ? "Real" : "Fake"}
    </text>
  );
}

/** Short curly hair and round glasses. */
function CurlyHairPerson() {
  return (
    <>
      <path d={SHOULDERS} className="btp-shirt-teal" />
      <rect {...NECK} rx={6} fill={NECK_FILL} />
      <ellipse {...HEAD} fill={SKIN} />
      <g fill="#2a2433">
        <path d="M74 66 C 72 46, 84 38, 98 38 C 112 38, 124 46, 122 66 C 118 56, 110 51, 98 51 C 86 51, 78 56, 74 66 Z" />
        <circle cx={78} cy={52} r={6.5} />
        <circle cx={87} cy={44} r={7} />
        <circle cx={98} cy={41} r={7} />
        <circle cx={109} cy={44} r={7} />
        <circle cx={118} cy={52} r={6.5} />
      </g>
      <g className="btp-glasses">
        <circle cx={89} cy={72} r={6.5} />
        <circle cx={107} cy={72} r={6.5} />
        <path d="M95.5 72 H100.5" />
      </g>
      <circle cx={89} cy={72} r={2} fill="#2a2433" />
      <circle cx={107} cy={72} r={2} fill="#2a2433" />
      <ellipse cx={98} cy={88} rx={5} ry={2.4} fill="#b4554a" className="btp-mouth" />
    </>
  );
}

/** Shoulder-length hair with a side fringe. */
function LongHairPerson() {
  return (
    <>
      <path
        d="M70 72 C 66 44, 82 36, 98 36 C 116 36, 130 46, 126 74 C 128 92, 126 104, 120 112 L 76 112 C 70 102, 68 90, 70 72 Z"
        fill="#7b4a2e"
      />
      <path d={SHOULDERS} className="btp-shirt-mauve" />
      <rect {...NECK} rx={6} fill={NECK_FILL} />
      <ellipse {...HEAD} fill={SKIN} />
      <path
        d="M74 66 C 74 46, 86 40, 100 40 C 114 40, 124 48, 122 64 C 112 62, 102 54, 98 46 C 94 56, 84 62, 74 66 Z"
        fill="#7b4a2e"
      />
      <path d="M84.5 64 Q 89 62 93.5 64" className="btp-line btp-brow" />
      <path d="M102.5 64 Q 107 62 111.5 64" className="btp-line btp-brow" />
      <circle cx={89} cy={72} r={2.2} fill="#2a2433" />
      <circle cx={107} cy={72} r={2.2} fill="#2a2433" />
      <ellipse cx={98} cy={88} rx={6} ry={2.4} fill="#c0485a" className="btp-mouth" />
    </>
  );
}

function Clip({
  className,
  person,
  bars,
  real,
}: {
  className: string;
  person: React.ReactNode;
  bars: number[];
  real: boolean;
}) {
  return (
    <g className={`btp-clip ${className}`}>
      <g clipPath="url(#btp-tile-clip)">{person}</g>
      <Wave bars={bars} />
      <Result real={real} />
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
      className="btp-cover relative h-full w-full overflow-hidden"
    >
      <svg
        viewBox={COVER_VIEWBOX}
        className="h-full w-full font-sans"
        role="img"
        aria-label="A person's face and voice go into the detector, which says whether the clip is real or fake"
      >
        <defs>
          <clipPath id="btp-tile-clip">
            <rect x={TILE.x} y={TILE.y} width={TILE.w} height={TILE.h} rx={TILE.r} />
          </clipPath>
        </defs>

        {/*
          Shift the group so it sits centred in the cover: its content spans
          x 40 (voice bars) to 251 (end of "Fake") and y 18 to 171.
        */}
        <g transform="translate(15 2)">
          <rect
            x={TILE.x}
            y={TILE.y}
            width={TILE.w}
            height={TILE.h}
            rx={TILE.r}
            className="btp-tile"
          />

          <Clip className="btp-clip-first" person={<LongHairPerson />} bars={BARS_FIRST} real />
          <Clip className="btp-clip-second" person={<CurlyHairPerson />} bars={BARS_SECOND} real={false} />

          <path className="btp-arrow" d="M166 92 H198 M192 86 L198 92 L192 98" />
        </g>
      </svg>
    </div>
  );
}
