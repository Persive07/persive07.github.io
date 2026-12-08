/*
 * Cover for the Hanyang research project: a still picture of image
 * segmentation. A thin line splits one scene in two. On the left is the
 * scene as a photo would show it, with many shades in the sky, trees, grass
 * and road. On the right is the same scene segmented into three flat
 * regions: sky, forest and road (the regions of the paper's natural scene
 * experiments). The picture looks the same in dark and light mode.
 */

export const SEGMENTATION_COVER_ASPECT = 260 / 192;

const W = 260;
const H = 192;
// The line splits the scene exactly in half. The road sits a little left of
// centre, so its dashed line stays on the photo side and the road still
// crosses over to the segmented side.
const SPLIT = W / 2;

const HILLS = "M0 92 C 40 76, 80 80, 120 90 C 160 78, 210 72, 260 88 V104 H0 Z";
const ROAD = "108,98 124,98 180,192 40,192";

// Pines as [x, base, height, half-width], left and right of the road.
const TREES: [number, number, number, number][] = [
  [8, 104, 34, 11], [24, 102, 26, 9], [38, 104, 38, 12], [54, 101, 24, 8],
  [68, 103, 30, 10], [84, 100, 20, 7], [98, 99, 14, 5],
  [252, 104, 34, 11], [236, 102, 28, 9], [221, 104, 36, 12], [206, 101, 24, 8],
  [192, 103, 28, 10], [178, 100, 20, 7], [164, 99, 14, 5],
];

// Darker and lighter greens, so the photo side has real variation.
const TREE_SHADES = ["#3f7d4f", "#4e9160", "#467f55", "#5a9a68"];

// Lighter and darker grass patches on the photo side.
const GRASS_PATCHES: [number, number, number, number, string][] = [
  [20, 128, 26, 5, "#78b56f"],
  [44, 160, 34, 6, "#5f9c5b"],
  [12, 178, 22, 4, "#78b56f"],
  [214, 132, 28, 5, "#78b56f"],
  [228, 168, 30, 6, "#5f9c5b"],
  [176, 150, 16, 4, "#5f9c5b"],
];

function pine([x, base, h, w]: [number, number, number, number]) {
  return `${x},${base - h} ${x - w},${base} ${x + w},${base}`;
}

/** The scene as a photo would show it. */
function Photo() {
  return (
    <>
      <rect width={W} height={104} fill="url(#seg-sky)" />
      <circle cx={200} cy={34} r={13} fill="#fbe3a6" />
      <g fill="#ffffff" opacity={0.9}>
        <circle cx={52} cy={34} r={8} />
        <circle cx={63} cy={29} r={10} />
        <circle cx={75} cy={34} r={7} />
        <rect x={52} y={34} width={23} height={7} rx={3.5} />
      </g>
      <g fill="#ffffff" opacity={0.7}>
        <circle cx={104} cy={20} r={5} />
        <circle cx={111} cy={17} r={6.5} />
        <circle cx={119} cy={20} r={4.5} />
        <rect x={104} y={20} width={15} height={4.5} rx={2.25} />
      </g>
      <path d={HILLS} fill="#8cc0a4" />
      <rect y={100} width={W} height={H - 100} fill="url(#seg-grass)" />
      {GRASS_PATCHES.map(([cx, cy, rx, ry, fill]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} opacity={0.45} />
      ))}
      {TREES.map((tree, i) => (
        <polygon key={tree.join("-")} points={pine(tree)} fill={TREE_SHADES[i % TREE_SHADES.length]} />
      ))}
      <polygon points={ROAD} fill="url(#seg-road)" />
      <line
        x1={116}
        y1={104}
        x2={110}
        y2={H}
        stroke="#f2f2f2"
        strokeWidth={2}
        strokeDasharray="7 9"
      />
    </>
  );
}

/** The same scene segmented into three flat regions. */
function Segmented() {
  const forest = "#94e2d5";
  return (
    <>
      <rect width={W} height={104} fill="#89b4fa" />
      <path d={HILLS} fill={forest} />
      <rect y={100} width={W} height={H - 100} fill={forest} />
      {TREES.map((tree) => (
        <polygon key={tree.join("-")} points={pine(tree)} fill={forest} />
      ))}
      <polygon points={ROAD} fill="#cba6f7" />
    </>
  );
}

export function SegmentationCover() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-full w-full"
      role="img"
      aria-label="A road through a forest, split in two: the photo on the left, and on the right the same scene segmented into sky, forest and road"
    >
      <defs>
        <linearGradient id="seg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd0ec" />
          <stop offset="1" stopColor="#e6f4f8" />
        </linearGradient>
        <linearGradient id="seg-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6aa865" />
          <stop offset="1" stopColor="#5b9657" />
        </linearGradient>
        <linearGradient id="seg-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a3a7b0" />
          <stop offset="1" stopColor="#7f838d" />
        </linearGradient>
        <clipPath id="seg-right">
          <rect x={SPLIT} y={0} width={W - SPLIT} height={H} />
        </clipPath>
      </defs>

      <Photo />
      <g clipPath="url(#seg-right)">
        <Segmented />
      </g>
      <line
        x1={SPLIT}
        y1={0}
        x2={SPLIT}
        y2={H}
        stroke="#ffffff"
        strokeWidth={1.5}
        style={{ filter: "drop-shadow(0 0 2px rgba(0,0,0,0.25))" }}
      />
    </svg>
  );
}
