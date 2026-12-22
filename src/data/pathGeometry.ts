/**
 * Pure geometry engine for an unpredictable, organic 30° isometric zig-zag course path
 * that guarantees EVERY pedestal tile, connecting rail elbow, and floating text pill
 * stays strictly within the visible stage width on desktop, tablet, and mobile viewports.
 */

export interface BoundedNodeLayout {
  x: number;
  y: number;
  /** Horizontal offset (px) applied to the floating text pill relative to x so text never clips */
  plaqueShiftX: number;
  /** Safe max-width (px) for the floating pill */
  plaqueMaxWidth: number;
  /** Estimated pill width (px) used for boundary verification */
  estimatedPlaqueWidth: number;
}

export interface BoundedIsoPathResult {
  stageWidth: number;
  stageHeight: number;
  nodes: BoundedNodeLayout[];
  pathD: string;
  /** All polyline vertices (including elbows & lead-in/out) for geometric verification */
  trackPoints: Array<{ x: number; y: number }>;
}

const TAN30 = Math.tan(Math.PI / 6); // 0.57735
const COS30 = Math.cos(Math.PI / 6); // 0.86603
const SIN30 = 0.5;
const CORNER_R = 20;

export function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function createPrng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(val: number, min: number, max: number): number {
  if (max <= min) return (min + max) / 2;
  return Math.max(min, Math.min(max, val));
}

export function estimatePlaqueWidth(title: string, stageWidth: number): number {
  const maxAllowed = Math.max(140, Math.min(316, stageWidth - 24));
  // Dot (10px) + gap (8px) + horizontal padding (32px) + ~7.8px per character
  const raw = 58 + Math.ceil(title.length * 7.8);
  return Math.min(maxAllowed, Math.max(128, raw));
}

/**
 * Generates an unpredictable zig-zag isometric layout where every pedestal,
 * connecting rail elbow, and floating text plaque stays strictly inside [0, stageWidth].
 */
export function buildBoundedIsoLayout(
  unitKey: string,
  titles: readonly string[],
  rawStageWidth: number,
  sessionSeed = 0
): BoundedIsoPathResult {
  const stageWidth = Math.max(300, Math.round(rawStageWidth));
  const isCompact = stageWidth < 460;
  const count = titles.length;

  const topPad = isCompact ? 68 : 78;
  const bottomPad = isCompact ? 88 : 96;
  const rowH = isCompact ? 138 : 154;
  const tileHalf = isCompact ? 48 : 64;
  const railMargin = isCompact ? 18 : 22;
  const plaqueMargin = 12;

  if (count === 0) {
    return {
      stageWidth,
      stageHeight: topPad + bottomPad,
      nodes: [],
      pathD: '',
      trackPoints: [],
    };
  }

  const rng = createPrng(hashSeed(`${unitKey}::${sessionSeed}`));
  const minX = Math.max(tileHalf + 14, Math.round(stageWidth * 0.18));
  const maxX = Math.min(stageWidth - tileHalf - 14, Math.round(stageWidth * 0.82));
  const spanX = Math.max(0, maxX - minX);
  const minSwing = Math.min(isCompact ? 56 : 86, spanX * 0.44);

  const nodes: BoundedNodeLayout[] = [];
  let prevX = minX + spanX * (0.22 + rng() * 0.56);
  let lastDir = rng() < 0.5 ? 1 : -1;
  let sameDirStreak = 0;

  for (let i = 0; i < count; i++) {
    let x: number;
    if (i === 0) {
      x = clamp(Math.round(prevX), minX, maxX);
    } else {
      // Unpredictable zig-zag: usually switches direction, occasionally takes a second step if room exists
      const canContinueSameDir =
        sameDirStreak < 1 &&
        ((lastDir > 0 && maxX - prevX >= minSwing) ||
          (lastDir < 0 && prevX - minX >= minSwing));

      const switchDir = !canContinueSameDir || rng() < 0.72;
      const dir = switchDir ? -lastDir : lastDir;

      const available = dir > 0 ? maxX - prevX : prevX - minX;
      if (available >= minSwing) {
        const step = minSwing + rng() * (available - minSwing);
        x = clamp(Math.round(prevX + dir * step), minX, maxX);
        sameDirStreak = dir === lastDir ? sameDirStreak + 1 : 0;
        lastDir = dir;
      } else {
        // Fallback: jump to the freer side with a randomized offset
        const altDir = -dir;
        const altAvail = altDir > 0 ? maxX - prevX : prevX - minX;
        const step = Math.min(altAvail, minSwing * (0.75 + rng() * 0.55));
        x = clamp(Math.round(prevX + altDir * step), minX, maxX);
        sameDirStreak = 0;
        lastDir = altDir;
      }
      prevX = x;
    }

    // Subtle vertical rhythm variation on interior nodes so layout doesn't feel grid-mechanical
    const yJitter =
      i === 0 || i === count - 1 ? 0 : Math.round((rng() - 0.5) * 16);
    const y = topPad + i * rowH + yJitter;

    // Independently clamp floating pill plaque so BOTH pedestal and text stay 100% inside stageWidth
    const plaqueMaxWidth = Math.max(140, Math.min(316, stageWidth - plaqueMargin * 2));
    const estW = estimatePlaqueWidth(titles[i] ?? '', stageWidth);
    const halfW = estW / 2;

    let plaqueShiftX = 0;
    const rawLeft = x - halfW;
    const rawRight = x + halfW;
    if (rawLeft < plaqueMargin) {
      plaqueShiftX = Math.ceil(plaqueMargin - rawLeft);
    } else if (rawRight > stageWidth - plaqueMargin) {
      plaqueShiftX = Math.floor(stageWidth - plaqueMargin - rawRight);
    }

    nodes.push({
      x,
      y,
      plaqueShiftX,
      plaqueMaxWidth,
      estimatedPlaqueWidth: estW,
    });
  }

  const lastNode = nodes[nodes.length - 1];
  const stageHeight = Math.max(topPad + bottomPad, lastNode.y + bottomPad);

  // Build continuous isometric path where every elbow stays strictly inside [railMargin, stageWidth - railMargin]
  const points: Array<{ x: number; y: number }> = [];
  const first = nodes[0];
  const entryFromLeft = first.x >= stageWidth * 0.45;
  const maxEntryHoriz = entryFromLeft
    ? first.x - railMargin
    : stageWidth - railMargin - first.x;
  const entryLen = Math.min(isCompact ? 62 : 98, maxEntryHoriz / COS30);
  points.push({
    x: clamp(
      first.x + (entryFromLeft ? -1 : 1) * entryLen * COS30,
      railMargin,
      stageWidth - railMargin
    ),
    y: Math.max(14, first.y - entryLen * SIN30),
  });
  points.push({ x: first.x, y: first.y });

  let lastElbowSide = 0;
  let elbowStreak = 0;

  for (let i = 0; i < nodes.length - 1; i++) {
    const p1 = nodes[i];
    const p2 = nodes[i + 1];
    const dy = p2.y - p1.y;

    const xeRight = (p1.x + p2.x) / 2 + dy / (2 * TAN30);
    const yeRight = (p1.y + p2.y) / 2 + (TAN30 * (p2.x - p1.x)) / 2;

    const xeLeft = (p1.x + p2.x) / 2 - dy / (2 * TAN30);
    const yeLeft = (p1.y + p2.y) / 2 + (TAN30 * (p1.x - p2.x)) / 2;

    const rightFits = xeRight <= stageWidth - railMargin && xeRight >= railMargin;
    const leftFits = xeLeft >= railMargin && xeLeft <= stageWidth - railMargin;

    let chooseRight: boolean;
    if (rightFits && leftFits) {
      if (elbowStreak >= 2) {
        chooseRight = lastElbowSide < 0;
      } else {
        chooseRight = rng() < 0.5;
      }
    } else if (rightFits) {
      chooseRight = true;
    } else if (leftFits) {
      chooseRight = false;
    } else {
      // Tight mobile viewport: choose whichever side has more breathing room and clamp inside safe bounds
      const rightOvershoot = Math.max(0, xeRight - (stageWidth - railMargin));
      const leftOvershoot = Math.max(0, railMargin - xeLeft);
      chooseRight = rightOvershoot <= leftOvershoot;
    }

    const side = chooseRight ? 1 : -1;
    elbowStreak = side === lastElbowSide ? elbowStreak + 1 : 1;
    lastElbowSide = side;

    const rawXe = chooseRight ? xeRight : xeLeft;
    const rawYe = chooseRight ? yeRight : yeLeft;
    const safeXe = clamp(rawXe, railMargin, stageWidth - railMargin);
    const safeYe = clamp(rawYe, p1.y + 18, p2.y - 18);

    points.push({ x: safeXe, y: safeYe });
    points.push({ x: p2.x, y: p2.y });
  }

  // Bounded exit tail below last pedestal
  const exitRight = lastNode.x <= stageWidth * 0.55;
  const maxExitHoriz = exitRight
    ? stageWidth - railMargin - lastNode.x
    : lastNode.x - railMargin;
  const exitLen = Math.min(isCompact ? 54 : 74, maxExitHoriz / COS30);
  points.push({
    x: clamp(
      lastNode.x + (exitRight ? 1 : -1) * exitLen * COS30,
      railMargin,
      stageWidth - railMargin
    ),
    y: Math.min(stageHeight - 16, lastNode.y + exitLen * SIN30),
  });

  // Convert polyline into smooth SVG path with rounded Q corners
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];

    const v1x = curr.x - prev.x;
    const v1y = curr.y - prev.y;
    const len1 = Math.hypot(v1x, v1y);

    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len2 = Math.hypot(v2x, v2y);

    const cross = Math.abs(v1x * v2y - v1y * v2x) / (len1 * len2 + 1e-6);
    if (cross < 0.04 || len1 < 8 || len2 < 8) {
      d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
      continue;
    }

    const r = Math.min(CORNER_R, len1 * 0.35, len2 * 0.35);
    const sx = curr.x - (v1x / len1) * r;
    const sy = curr.y - (v1y / len1) * r;
    const ex = curr.x + (v2x / len2) * r;
    const ey = curr.y + (v2y / len2) * r;

    d += ` L ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }

  const end = points[points.length - 1];
  d += ` L ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;

  return {
    stageWidth,
    stageHeight,
    nodes,
    pathD: d,
    trackPoints: points,
  };
}
