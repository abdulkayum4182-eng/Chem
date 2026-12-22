/**
 * Pure Geometry, Auto-Layout & Anchored Curved-Arrow Router for the 2D Mechanism Engine.
 *
 * Zero React/DOM dependencies — 100% deterministic and unit-tested with `node:test`.
 */

import { buildOpenArrowheadPath, type Point } from '../data/wolffKishnerGeometry';
import {
  CANVAS_VIEWBOX_WIDTH,
  CAPTION_MAX_CHARS,
  COMPACT_CANVAS_WIDTH,
  MIN_MOBILE_EFFECTIVE_ATOM_PX,
  MOBILE_PLATE_CSS_WIDTH,
  WIDE_CANVAS_WIDTH,
  type ChemVisualSpec,
  type CurvedArrowSpec,
  type DipoleIndicatorSpec,
  type MechanismRowSpec,
  type MechanismSceneSpec,
  type SpeciesNode,
  type ViewportMode,
} from './mechanismTypes';

export interface AnchorMap {
  [anchorName: string]: Point;
}

export interface NodeMeasure {
  width: number;
  height: number;
  /** Baseline offset from vertical center of node (0 = vertically centered) */
  baselineY: number;
}

export interface PlacedItem {
  index: number;
  node: SpeciesNode;
  /** Center X in canvas coordinates */
  cx: number;
  /** Center Y in canvas coordinates */
  cy: number;
  /** Bounding box in canvas coordinates */
  x: number;
  y: number;
  width: number;
  height: number;
  /** All semantic anchor points in canvas coordinates */
  anchors: AnchorMap;
}

export interface ComputedCurvedArrow {
  spec: CurvedArrowSpec;
  d: string;
  tipX: number;
  tipY: number;
  tipAngleDeg: number;
  arrowheadPath: string;
  labelPos?: Point;
}

export interface ComputedRowLayout {
  row: MechanismRowSpec;
  rowIndex: number;
  yTop: number;
  yCenter: number;
  yBottom: number;
  height: number;
  scale: number;
  items: PlacedItem[];
  curvedArrows: ComputedCurvedArrow[];
  bounds: { x: number; y: number; width: number; height: number };
}

export interface ComputedSummaryLayout {
  items: PlacedItem[];
  wellBounds: { x: number; y: number; width: number; height: number };
  scale: number;
}

export interface ComputedSceneLayout {
  width: number;
  height: number;
  hasHeader: boolean;
  summary: ComputedSummaryLayout | null;
  rows: ComputedRowLayout[];
}

export interface SceneValidationIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
}

/* ============================================================================
   1. DETERMINISTIC NODE MEASUREMENT
   ============================================================================ */

export function estimateTextWidth(text: string, fontSize = 18): number {
  let units = 0;
  for (const ch of text) {
    if ('ilI1|.,:;!'.includes(ch)) units += 0.38;
    else if ('—–-+='.includes(ch)) units += 0.64;
    else if ('₀₁₂₃₄₅₆₇₈₉⁺⁻⊕⊖ᵟ'.includes(ch)) units += 0.5;
    else if ('WMm@'.includes(ch)) units += 0.88;
    else if ('OCGQHNRBDP'.includes(ch)) units += 0.74;
    else if (ch >= 'A' && ch <= 'Z') units += 0.68;
    else if (ch === ' ') units += 0.3;
    else units += 0.62;
  }
  return Math.max(fontSize * 0.68, units * fontSize);
}

export function measureSpeciesNode(node: SpeciesNode): NodeMeasure {
  switch (node.kind) {
    case 'linear': {
      const fs = node.fontSize ?? 19;
      let totalW = 8;
      for (let i = 0; i < node.segments.length; i++) {
        const seg = node.segments[i];
        totalW += estimateTextWidth(seg.text, fs);
        if (seg.gasUp) totalW += 16;
        if (seg.bondAfter) totalW += 26;
      }
      const subW = node.subLabel ? estimateTextWidth(node.subLabel, 11.5) + 8 : 0;
      const hasVerticalMarks = node.segments.some(
        (s) => s.charge || s.lonePair || s.bondAfter === 'cleave'
      );
      return {
        width: Math.max(totalW, subW, 32),
        height: (hasVerticalMarks ? 66 : 52) + (node.subLabel ? 18 : 0),
        baselineY: 0,
      };
    }

    case 'carbonyl': {
      const leftW = estimateTextWidth(node.left.text, 19);
      const rightW = estimateTextWidth(node.right.text, 19);
      const width = Math.max(114, leftW + rightW + 78);
      return {
        width,
        height: 92 + (node.subLabel ? 18 : 0),
        baselineY: 6,
      };
    }

    case 'tetrahedral': {
      const leftW = node.left ? estimateTextWidth(node.left.text, 18) : 14;
      const rightW = node.right ? estimateTextWidth(node.right.text, 18) : 14;
      const width = Math.max(116, leftW + rightW + 78);
      return {
        width,
        height: 112 + (node.subLabel ? 16 : 0),
        baselineY: 0,
      };
    }

    case 'vCenter': {
      const extW = node.extAtom ? estimateTextWidth(node.extAtom, 19) + 36 : 0;
      const leftW = estimateTextWidth(node.leftR ?? 'R', 19);
      const rightW = estimateTextWidth(node.rightR ?? 'R', 19);
      const width = Math.max(96, 62 + leftW / 2 + Math.max(rightW / 2, extW));
      return {
        width,
        height: 96 + (node.subLabel ? 16 : 0),
        baselineY: 4,
      };
    }

    case 'alkene': {
      const leftExtra = Math.max(
        node.tl ? estimateTextWidth(node.tl.text, 17) : 12,
        node.bl ? estimateTextWidth(node.bl.text, 17) : 12
      );
      const rightExtra = Math.max(
        node.tr ? estimateTextWidth(node.tr.text, 17) : 12,
        node.br ? estimateTextWidth(node.br.text, 17) : 12
      );
      return {
        width: Math.max(108, 66 + leftExtra + rightExtra),
        height: 92 + (node.subLabel ? 16 : 0),
        baselineY: 0,
      };
    }

    case 'ring': {
      const radius = node.size === 3 ? 23 : node.size === 4 ? 25 : 27;
      let maxLeft = radius + 8;
      let maxRight = radius + 8;
      let maxTop = radius + 8;
      let maxBottom = radius + 8;
      for (const sub of node.substituents ?? []) {
        const angle =
          ringVertexAngleRad(node.size, sub.vertex) +
          ((sub.angleOffsetDeg ?? 0) * Math.PI) / 180;
        const dirX = Math.cos(angle);
        const dirY = Math.sin(angle);
        const tipDist = radius + 24;
        const lblW = estimateTextWidth(sub.label, 14.5);
        const px = dirX * tipDist;
        const py = dirY * tipDist;
        if (px < 0) maxLeft = Math.max(maxLeft, Math.abs(px) + lblW + 6);
        else if (px > 0) maxRight = Math.max(maxRight, px + lblW + 6);
        else {
          maxLeft = Math.max(maxLeft, lblW / 2 + 6);
          maxRight = Math.max(maxRight, lblW / 2 + 6);
        }
        if (py < 0) maxTop = Math.max(maxTop, Math.abs(py) + 24);
        else maxBottom = Math.max(maxBottom, py + 24);
      }
      const hasBottomSub = (node.substituents ?? []).some((sub) => {
        const a =
          ringVertexAngleRad(node.size, sub.vertex) +
          ((sub.angleOffsetDeg ?? 0) * Math.PI) / 180;
        return Math.sin(a) > 0.35;
      });
      const subW = node.subLabel ? estimateTextWidth(node.subLabel, 11.5) + 8 : 0;
      const halfW = Math.max(maxLeft, maxRight);
      const subH = node.subLabel ? (hasBottomSub ? 28 : 18) : 0;
      const ringHeight =
        hasBottomSub && node.subLabel
          ? Math.max(maxTop, maxBottom) * 2 + subH
          : maxTop + maxBottom + subH;
      return {
        width: Math.max(halfW * 2, subW, 74),
        height: ringHeight,
        baselineY: (maxTop - maxBottom) / 2,
      };
    }

    case 'skeletal': {
      const subW = node.subLabel ? estimateTextWidth(node.subLabel, 11.5) + 8 : 0;
      return {
        width: Math.max(node.width, subW, 56),
        height: node.height + (node.subLabel ? 18 : 0),
        baselineY: 0,
      };
    }

    case 'reagent': {
      const w =
        estimateTextWidth(node.text, 18.5) +
        (node.charge ? 16 : 0) +
        (node.gasUp ? 16 : 0) +
        (node.heat ? 18 : 0) +
        14;
      return {
        width: Math.max(w, 42),
        height: 58 + (node.subLabel ? 16 : 0),
        baselineY: 0,
      };
    }

    case 'plus':
      return { width: 22, height: 34, baselineY: 0 };

    case 'arrow': {
      const topW = node.top
        ? estimateTextWidth(node.top, 13.5) + (node.topHeat ? 18 : 0) + 18
        : 0;
      const botW = node.bottom
        ? estimateTextWidth(node.bottom, 12.5) + (node.bottomHeat ? 18 : 0) + 18
        : 0;
      const width = node.width ?? Math.max(76, Math.min(182, Math.max(topW, botW)));
      return { width, height: 64, baselineY: 0 };
    }

    case 'masked': {
      const lblW = estimateTextWidth(node.label ?? 'Product ?', 14) + 28;
      const subW = node.subLabel ? estimateTextWidth(node.subLabel, 11) + 24 : 0;
      return { width: Math.max(106, lblW, subW), height: 58, baselineY: 0 };
    }

    case 'badge': {
      const tW = estimateTextWidth(node.title, 13) + 26;
      const sW = node.subtitle ? estimateTextWidth(node.subtitle, 11) + 24 : 0;
      return { width: Math.max(96, tW, sW), height: node.subtitle ? 50 : 38, baselineY: 0 };
    }
  }
}

/* ============================================================================
   2. RING VERTEX GEOMETRY & SEMANTIC ANCHOR EXTRACTION
   ============================================================================ */

export function ringVertexAngleRad(size: 3 | 4 | 5 | 6, vertexIndex: number): number {
  // Vertex 0 is 12 o'clock (-PI/2), advancing clockwise
  const normalized = ((vertexIndex % size) + size) % size;
  return -Math.PI / 2 + (normalized * 2 * Math.PI) / size;
}

export function getRingVertices(
  cx: number,
  cy: number,
  size: 3 | 4 | 5 | 6,
  radius: number
): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < size; i++) {
    const a = ringVertexAngleRad(size, i);
    pts.push({
      x: Number((cx + radius * Math.cos(a)).toFixed(2)),
      y: Number((cy + radius * Math.sin(a)).toFixed(2)),
    });
  }
  return pts;
}

export function buildNodeAnchors(
  node: SpeciesNode,
  cx: number,
  cy: number,
  measure: NodeMeasure
): AnchorMap {
  const anchors: AnchorMap = {
    center: { x: cx, y: cy },
    top: { x: cx, y: cy - measure.height / 2 + 8 },
    bottom: { x: cx, y: cy + measure.height / 2 - 8 },
    left: { x: cx - measure.width / 2 + 6, y: cy },
    right: { x: cx + measure.width / 2 - 6, y: cy },
  };

  switch (node.kind) {
    case 'linear': {
      const fs = node.fontSize ?? 19;
      let totalW = 0;
      const segWidths: number[] = [];
      for (const seg of node.segments) {
        const w = estimateTextWidth(seg.text, fs);
        segWidths.push(w);
        totalW += w + (seg.gasUp ? 16 : 0) + (seg.bondAfter ? 26 : 0);
      }
      let cursor = cx - totalW / 2;
      for (let i = 0; i < node.segments.length; i++) {
        const seg = node.segments[i];
        const w = segWidths[i];
        const segCx = cursor + w / 2;
        const pt: Point = { x: Number(segCx.toFixed(2)), y: cy };
        anchors[`atom:${i}`] = pt;
        anchors[`atomTop:${i}`] = { x: pt.x, y: cy - 15 };
        anchors[`atomBottom:${i}`] = { x: pt.x, y: cy + 15 };
        if (seg.anchor) anchors[seg.anchor] = pt;
        cursor += w + (seg.gasUp ? 16 : 0);
        if (seg.bondAfter) {
          const bondPt: Point = { x: Number((cursor + 13).toFixed(2)), y: cy };
          anchors[`bond:${i}`] = bondPt;
          if (seg.bondAnchor) anchors[seg.bondAnchor] = bondPt;
          cursor += 26;
        }
      }
      break;
    }

    case 'carbonyl': {
      const cX = cx;
      const cY = cy + 10;
      anchors.carbonylC = { x: cX, y: cY };
      anchors.carbonylO = { x: cX, y: cY - 40 };
      anchors.piBond = { x: cX, y: cY - 21 };
      anchors.topAtom = anchors.carbonylO;
      anchors.topBond = anchors.piBond;
      anchors.leftBond = { x: cX - 24, y: cY };
      anchors.leftGroup = { x: cX - 42, y: cY };
      anchors.rightBond = { x: cX + 24, y: cY };
      anchors.rightGroup = { x: cX + 42, y: cY };
      anchors.leavingBond = anchors.rightBond;
      anchors.leavingGroup = anchors.rightGroup;
      if (node.left.anchor) anchors[node.left.anchor] = anchors.leftGroup;
      if (node.right.anchor) anchors[node.right.anchor] = anchors.rightGroup;
      if (node.top?.anchor) anchors[node.top.anchor] = anchors.carbonylO;
      break;
    }

    case 'tetrahedral': {
      anchors.centerC = { x: cx, y: cy };
      anchors.topBond = { x: cx, y: cy - 20 };
      anchors.topAtom = { x: cx, y: cy - 40 };
      anchors.bottomBond = { x: cx, y: cy + 20 };
      anchors.bottomAtom = { x: cx, y: cy + 40 };
      anchors.leftBond = { x: cx - 23, y: cy };
      anchors.leftAtom = { x: cx - 42, y: cy };
      anchors.rightBond = { x: cx + 23, y: cy };
      anchors.rightAtom = { x: cx + 42, y: cy };
      if (node.top?.anchor) anchors[node.top.anchor] = anchors.topAtom;
      if (node.bottom?.anchor) anchors[node.bottom.anchor] = anchors.bottomAtom;
      if (node.left?.anchor) anchors[node.left.anchor] = anchors.leftAtom;
      if (node.right?.anchor) anchors[node.right.anchor] = anchors.rightAtom;
      break;
    }

    case 'vCenter': {
      const vX = node.extAtom ? cx - 16 : cx;
      const vY = cy + 12;
      anchors.vertexC = { x: vX, y: vY };
      anchors.topBond = { x: vX, y: vY - 17 };
      anchors.topAtom = { x: vX, y: vY - 34 };
      anchors.leftR = { x: vX - 30, y: vY + 22 };
      anchors.rightR = { x: vX + 30, y: vY + 22 };
      if (node.extAtom) {
        anchors.extBond = { x: vX + 22, y: vY - 34 };
        anchors.extAtom = { x: vX + 46, y: vY - 34 };
      }
      break;
    }

    case 'alkene': {
      anchors.leftC = { x: cx - 18, y: cy };
      anchors.rightC = { x: cx + 18, y: cy };
      anchors.piBond = { x: cx, y: cy - 4 };
      anchors.tl = { x: cx - 38, y: cy - 24 };
      anchors.bl = { x: cx - 38, y: cy + 24 };
      anchors.tr = { x: cx + 38, y: cy - 24 };
      anchors.br = { x: cx + 38, y: cy + 24 };
      if (node.tl?.anchor) anchors[node.tl.anchor] = anchors.tl;
      if (node.bl?.anchor) anchors[node.bl.anchor] = anchors.bl;
      if (node.tr?.anchor) anchors[node.tr.anchor] = anchors.tr;
      if (node.br?.anchor) anchors[node.br.anchor] = anchors.br;
      break;
    }

    case 'ring': {
      const radius = node.size === 3 ? 23 : node.size === 4 ? 25 : 27;
      const ringCy = cy - (node.subLabel ? 7 : 0);
      const verts = getRingVertices(cx, ringCy, node.size, radius);
      anchors.center = { x: cx, y: ringCy };
      for (let i = 0; i < verts.length; i++) {
        anchors[`v${i}`] = verts[i];
        const next = verts[(i + 1) % verts.length];
        anchors[`edge${i}`] = {
          x: Number(((verts[i].x + next.x) / 2).toFixed(2)),
          y: Number(((verts[i].y + next.y) / 2).toFixed(2)),
        };
      }
      for (const sub of node.substituents ?? []) {
        const a =
          ringVertexAngleRad(node.size, sub.vertex) +
          ((sub.angleOffsetDeg ?? 0) * Math.PI) / 180;
        const dirX = Math.cos(a);
        const dirY = Math.sin(a);
        const bondMid: Point = {
          x: Number((cx + (radius + 11) * dirX).toFixed(2)),
          y: Number((ringCy + (radius + 11) * dirY).toFixed(2)),
        };
        const subPt: Point = {
          x: Number((cx + (radius + 26) * dirX).toFixed(2)),
          y: Number((ringCy + (radius + 26) * dirY).toFixed(2)),
        };
        if (!anchors[`bond${sub.vertex}`]) anchors[`bond${sub.vertex}`] = bondMid;
        if (!anchors[`sub${sub.vertex}`]) anchors[`sub${sub.vertex}`] = subPt;
        if (sub.anchor) anchors[sub.anchor] = subPt;
      }
      break;
    }

    case 'skeletal': {
      const skelCy = cy - (node.subLabel ? 7 : 0);
      anchors.center = { x: cx, y: skelCy };
      for (let i = 0; i < node.bonds.length; i++) {
        const b = node.bonds[i];
        const pt: Point = {
          x: Number((cx + (b.x1 + b.x2) / 2).toFixed(2)),
          y: Number((skelCy + (b.y1 + b.y2) / 2).toFixed(2)),
        };
        anchors[`bond:${i}`] = pt;
        if (b.anchor) anchors[b.anchor] = pt;
      }
      for (let i = 0; i < (node.atoms ?? []).length; i++) {
        const a = node.atoms![i];
        const pt: Point = {
          x: Number((cx + a.x).toFixed(2)),
          y: Number((skelCy + a.y).toFixed(2)),
        };
        anchors[`atom:${i}`] = pt;
        if (a.anchor) anchors[a.anchor] = pt;
      }
      for (const [k, pt] of Object.entries(node.anchors ?? {})) {
        anchors[k] = {
          x: Number((cx + pt.x).toFixed(2)),
          y: Number((skelCy + pt.y).toFixed(2)),
        };
      }
      break;
    }

    case 'reagent': {
      anchors.lonePair =
        node.lonePair === 'left'
          ? { x: cx - measure.width / 2 + 6, y: cy }
          : node.lonePair === 'right'
            ? { x: cx + measure.width / 2 - 6, y: cy }
            : node.lonePair === 'bottom'
              ? { x: cx, y: cy + 16 }
              : { x: cx, y: cy - 16 };
      if (node.anchor) anchors[node.anchor] = anchors.center;
      break;
    }

    case 'arrow': {
      anchors.arrowMid = { x: cx, y: cy };
      // Clear of top reagent text (baseline cy - 10, cap ~cy - 22) and bottom text (baseline cy + 19)
      anchors.topReagent = { x: cx, y: cy - 27 };
      anchors.bottomReagent = { x: cx, y: cy + 28 };
      break;
    }

    default:
      break;
  }

  return anchors;
}

/* ============================================================================
   3. ANCHORED CURVED ELECTRON-PUSHING ARROW ROUTER
   ============================================================================ */

export function buildCurvedArrowGeometry(
  spec: CurvedArrowSpec,
  fromPt: Point,
  toPt: Point,
  options?: { fromCleared?: boolean; toCleared?: boolean }
): ComputedCurvedArrow {
  const dx = toPt.x - fromPt.x;
  const dy = toPt.y - fromPt.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;

  // Automatic standoff padding; smaller when endpoint already has vertical glyph clearance
  const startPad = options?.fromCleared ? Math.min(3.5, dist * 0.08) : Math.min(9, dist * 0.14);
  const endPad = options?.toCleared ? Math.min(4.5, dist * 0.1) : Math.min(11, dist * 0.18);

  const sx = fromPt.x + ux * startPad;
  const sy = fromPt.y + uy * startPad;
  const ex = toPt.x - ux * endPad;
  const ey = toPt.y - uy * endPad;

  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;

  // Unit perpendicular vector pointing "up" (negative Y) when moving left-to-right
  let nx = uy;
  let ny = -ux;
  // Normalize perpendicular so 'up' always bows toward negative Y (screen top)
  if (spec.bend === 'up' || spec.bend === 'auto' || spec.bend === undefined) {
    if (ny > 0.05) {
      nx = -nx;
      ny = -ny;
    }
  } else if (spec.bend === 'down') {
    if (ny < -0.05) {
      nx = -nx;
      ny = -ny;
    }
  }

  const defaultBow = Math.max(16, Math.min(48, dist * 0.34));
  let signedBow = defaultBow;
  if (typeof spec.bend === 'number') {
    // Positive = bow upward/left of vector, negative = bow downward/right
    signedBow = spec.bend;
    nx = uy;
    ny = -ux;
  }

  const ctrlX = Number((mx + nx * signedBow).toFixed(2));
  const ctrlY = Number((my + ny * signedBow).toFixed(2));

  const sxf = Number(sx.toFixed(2));
  const syf = Number(sy.toFixed(2));
  const exf = Number(ex.toFixed(2));
  const eyf = Number(ey.toFixed(2));

  const d = `M ${sxf} ${syf} Q ${ctrlX} ${ctrlY} ${exf} ${eyf}`;

  // Arrival tangent of quadratic Bezier at t=1 is vector (end - control)
  const tipAngleDeg = Number(
    ((Math.atan2(eyf - ctrlY, exf - ctrlX) * 180) / Math.PI).toFixed(1)
  );

  const arrowheadPath =
    spec.style === 'fishhook'
      ? buildFishhookHeadPath(exf, eyf, tipAngleDeg, 8.5, 36)
      : buildOpenArrowheadPath(exf, eyf, tipAngleDeg, 8.5, 36);

  // Apex of quadratic Bezier at t=0.5
  const apexX = Number((0.25 * sxf + 0.5 * ctrlX + 0.25 * exf).toFixed(2));
  const apexY = Number((0.25 * syf + 0.5 * ctrlY + 0.25 * eyf).toFixed(2));
  const labelPos = spec.label
    ? {
        x: apexX,
        y: Number((apexY + (ny < 0 ? -9 : 13)).toFixed(2)),
      }
    : undefined;

  return {
    spec,
    d,
    tipX: exf,
    tipY: eyf,
    tipAngleDeg,
    arrowheadPath,
    labelPos,
  };
}

function buildFishhookHeadPath(
  tipX: number,
  tipY: number,
  angleDeg: number,
  wingLength = 8.5,
  halfSpreadDeg = 36
): string {
  const rad = ((angleDeg + 180 - halfSpreadDeg) * Math.PI) / 180;
  const x1 = Number((tipX + wingLength * Math.cos(rad)).toFixed(2));
  const y1 = Number((tipY + wingLength * Math.sin(rad)).toFixed(2));
  return `M ${x1} ${y1} L ${tipX} ${tipY}`;
}

/* ============================================================================
   4. FULL ROW & SCENE AUTO-LAYOUT
   ============================================================================ */

function layoutHorizontalStrip(
  items: readonly SpeciesNode[],
  regionX: number,
  regionWidth: number,
  yCenter: number,
  gap = 12
): { placed: PlacedItem[]; scale: number; maxHeight: number } {
  const measures = items.map(measureSpeciesNode);
  const rawTotalWidth =
    measures.reduce((sum, m) => sum + m.width, 0) +
    Math.max(0, items.length - 1) * gap;
  const maxHeight = measures.reduce((max, m) => Math.max(max, m.height), 56);

  const scale = rawTotalWidth > regionWidth ? Number((regionWidth / rawTotalWidth).toFixed(4)) : 1;
  const scaledTotalWidth = rawTotalWidth * scale;
  let cursor = regionX + Math.max(0, (regionWidth - scaledTotalWidth) / 2);

  const placed: PlacedItem[] = items.map((node, index) => {
    const m = measures[index];
    const scaledW = m.width * scale;
    const scaledH = m.height * scale;
    const cx = Number((cursor + scaledW / 2).toFixed(2));
    const cy = Number(yCenter.toFixed(2));
    const anchors = buildNodeAnchors(node, cx, cy, {
      width: scaledW,
      height: scaledH,
      baselineY: m.baselineY * scale,
    });
    cursor += scaledW + gap * scale;
    return {
      index,
      node,
      cx,
      cy,
      x: Number((cx - scaledW / 2).toFixed(2)),
      y: Number((cy - scaledH / 2).toFixed(2)),
      width: Number(scaledW.toFixed(2)),
      height: Number(scaledH.toFixed(2)),
      anchors,
    };
  });

  return { placed, scale, maxHeight };
}

export function resolveEndpoint(
  ref: CurvedArrowSpec['from'],
  items: readonly PlacedItem[]
): Point | null {
  const item = items[ref.item];
  if (!item) return null;
  const base = item.anchors[ref.anchor];
  if (!base) return null;
  return {
    x: Number((base.x + (ref.dx ?? 0)).toFixed(2)),
    y: Number((base.y + (ref.dy ?? 0)).toFixed(2)),
  };
}

/**
 * Applies automatic text-safe vertical/edge clearance to curved arrow endpoints so
 * arrows cleanly depart from or kiss atoms/reagents/bonds without crossing glyphs.
 */
function applyEndpointClearance(
  ref: CurvedArrowSpec['from'],
  otherPt: Point,
  items: readonly PlacedItem[],
  bend: CurvedArrowSpec['bend']
): { pt: Point; cleared: boolean } | null {
  const raw = resolveEndpoint(ref, items);
  if (!raw) return null;
  const item = items[ref.item];
  if (!item) return { pt: raw, cleared: false };

  // Respect explicit caller dy adjustments without double-offsetting
  if (ref.dy !== undefined && ref.dy !== 0) {
    return { pt: raw, cleared: true };
  }

  const bowsDown = bend === 'down' || (typeof bend === 'number' && bend < 0);
  const dirY = bowsDown ? 1 : -1;

  if (item.node.kind === 'arrow' && (ref.anchor === 'topReagent' || ref.anchor === 'bottomReagent')) {
    return { pt: raw, cleared: true };
  }

  if (item.node.kind === 'linear') {
    const fs = item.node.fontSize ?? 19;
    // Check if anchor points to a specific segment atom vs a bond
    let segIdx = -1;
    let isBond = false;
    if (ref.anchor.startsWith('atom:')) {
      segIdx = Number(ref.anchor.slice(5));
    } else if (ref.anchor.startsWith('bond:')) {
      isBond = true;
    } else {
      for (let i = 0; i < item.node.segments.length; i++) {
        const s = item.node.segments[i];
        if (s.anchor === ref.anchor) {
          segIdx = i;
          break;
        }
        if (s.bondAnchor === ref.anchor) {
          isBond = true;
          break;
        }
      }
    }

    if (isBond) {
      return {
        pt: { x: raw.x, y: Number((raw.y + dirY * 4).toFixed(2)) },
        cleared: true,
      };
    }

    if (segIdx >= 0 && item.node.segments[segIdx]) {
      const seg = item.node.segments[segIdx];
      const segW = estimateTextWidth(seg.text, fs);
      const hasTopDecor = Boolean(seg.charge || seg.lonePair === 'top');
      const hasBotDecor = Boolean(seg.lonePair === 'bottom');
      const yOffset =
        dirY < 0
          ? -(hasTopDecor ? 23 : 13)
          : hasBotDecor
            ? 20
            : 13;
      // For multi-char groups like OD / OEt receiving an arrow from an adjacent bond, aim at the attached atom
      let xAdj = raw.x;
      if (segW > 20 && Math.abs(raw.x - otherPt.x) < 42) {
        const edgeShift = Math.min(segW / 2 - 6, 10);
        xAdj = otherPt.x < raw.x ? raw.x - edgeShift : raw.x + edgeShift;
      }
      return {
        pt: { x: Number(xAdj.toFixed(2)), y: Number((raw.y + yOffset).toFixed(2)) },
        cleared: true,
      };
    }
  }

  if (item.node.kind === 'reagent') {
    if (ref.anchor === 'lonePair') {
      return { pt: raw, cleared: true };
    }
    const hasTopDecor = Boolean(item.node.charge || item.node.lonePair === 'top');
    const yOffset = dirY < 0 ? -(hasTopDecor ? 22 : 14) : 14;
    return {
      pt: { x: raw.x, y: Number((raw.y + yOffset).toFixed(2)) },
      cleared: true,
    };
  }

  if (item.node.kind === 'skeletal') {
    let matchedAtom = null as NonNullable<typeof item.node.atoms>[number] | null;
    if (ref.anchor.startsWith('atom:')) {
      const idx = Number(ref.anchor.slice(5));
      matchedAtom = item.node.atoms?.[idx] ?? null;
    } else {
      matchedAtom = (item.node.atoms ?? []).find((a) => a.anchor === ref.anchor) ?? null;
    }
    if (matchedAtom) {
      const hasTopDecor = Boolean(matchedAtom.charge || matchedAtom.lonePair === 'top');
      const yOffset = dirY < 0 ? -(hasTopDecor ? 19 : 11) : 11;
      return {
        pt: { x: raw.x, y: Number((raw.y + yOffset).toFixed(2)) },
        cleared: true,
      };
    }
    return { pt: raw, cleared: true };
  }

  return { pt: raw, cleared: false };
}

export function computeMechanismLayout(
  scene: MechanismSceneSpec,
  options?: {
    showHeader?: boolean;
    visibleRowCount?: number;
    headerOverrideItems?: readonly SpeciesNode[];
  }
): ComputedSceneLayout {
  const width = CANVAS_VIEWBOX_WIDTH;
  const headerItems = options?.headerOverrideItems ?? scene.overallReaction?.items;
  const hasHeader = Boolean(options?.showHeader !== false && headerItems && headerItems.length > 0);

  let summary: ComputedSummaryLayout | null = null;
  let yCursor = 20;

  if (hasHeader && headerItems) {
    const wellBounds = { x: 246, y: 14, width: 626, height: 92 };
    const strip = layoutHorizontalStrip(
      headerItems,
      wellBounds.x + 18,
      wellBounds.width - 36,
      wellBounds.y + wellBounds.height / 2,
      10
    );
    summary = {
      items: strip.placed,
      wellBounds,
      scale: strip.scale,
    };
    yCursor = 132;
  }

  const maxRows =
    options?.visibleRowCount !== undefined
      ? Math.max(0, Math.min(scene.rows.length, options.visibleRowCount))
      : scene.rows.length;

  const rows: ComputedRowLayout[] = [];

  for (let rIdx = 0; rIdx < maxRows; rIdx++) {
    const row = scene.rows[rIdx];
    const hasArrows = Boolean(row.curvedArrows && row.curvedArrows.length > 0);
    const measures = row.items.map(measureSpeciesNode);
    const maxItemH = measures.reduce((m, cur) => Math.max(m, cur.height), 60);
    const arrowHeadroom = hasArrows ? 21 : 8;
    const rowHeight = Math.max(96, Math.ceil(maxItemH + arrowHeadroom * 2));
    const yTop = yCursor;
    const yCenter = Math.round(yTop + rowHeight / 2);
    const yBottom = yTop + rowHeight;

    const strip = layoutHorizontalStrip(row.items, 92, width - 122, yCenter, 12);

    const curvedArrows: ComputedCurvedArrow[] = [];
    for (const arrowSpec of row.curvedArrows ?? []) {
      const rawFrom = resolveEndpoint(arrowSpec.from, strip.placed);
      const rawTo = resolveEndpoint(arrowSpec.to, strip.placed);
      if (rawFrom && rawTo) {
        const fromRes = applyEndpointClearance(arrowSpec.from, rawTo, strip.placed, arrowSpec.bend);
        const toRes = applyEndpointClearance(arrowSpec.to, rawFrom, strip.placed, arrowSpec.bend);
        if (fromRes && toRes) {
          curvedArrows.push(
            buildCurvedArrowGeometry(arrowSpec, fromRes.pt, toRes.pt, {
              fromCleared: fromRes.cleared,
              toCleared: toRes.cleared,
            })
          );
        }
      }
    }

    rows.push({
      row,
      rowIndex: rIdx,
      yTop,
      yCenter,
      yBottom,
      height: rowHeight,
      scale: strip.scale,
      items: strip.placed,
      curvedArrows,
      bounds: {
        x: 34,
        y: yTop + 4,
        width: width - 68,
        height: rowHeight - 8,
      },
    });

    yCursor = yBottom + 8;
  }

  const totalHeight = Math.max(hasHeader ? 148 : 120, yCursor + 12);

  return {
    width,
    height: totalHeight,
    hasHeader,
    summary,
    rows,
  };
}

/* ============================================================================
   5. DETERMINISTIC SCENE VALIDATOR (USED IN CI / NODE:TEST)
   ============================================================================ */

export function validateMechanismScene(
  scene: MechanismSceneSpec
): SceneValidationIssue[] {
  const issues: SceneValidationIssue[] = [];

  if (!scene.id || !scene.id.trim()) {
    issues.push({ severity: 'error', code: 'EMPTY_ID', message: 'Scene id is required.' });
  }
  if (!scene.rows.length) {
    issues.push({
      severity: 'error',
      code: 'NO_ROWS',
      message: `Scene "${scene.id}" must contain at least one mechanism row.`,
    });
  }

  const layout = computeMechanismLayout(scene);
  const seenRowIds = new Set<string>();

  for (let i = 0; i < scene.rows.length; i++) {
    const row = scene.rows[i];
    if (seenRowIds.has(row.id)) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_ROW_ID',
        message: `Scene "${scene.id}" has duplicate row id "${row.id}".`,
      });
    }
    seenRowIds.add(row.id);

    if (!row.items.length) {
      issues.push({
        severity: 'error',
        code: 'EMPTY_ROW',
        message: `Scene "${scene.id}" row "${row.id}" has no items.`,
      });
    }

    if (row.shortCaption.length > CAPTION_MAX_CHARS) {
      issues.push({
        severity: 'warning',
        code: 'CAPTION_TOO_LONG',
        message: `Scene "${scene.id}" row "${row.id}" shortCaption is ${row.shortCaption.length} chars (max ${CAPTION_MAX_CHARS}). Move extra prose into detailNote.`,
      });
    }

    const rowLayout = layout.rows[i];
    if (rowLayout) {
      for (const arrow of row.curvedArrows ?? []) {
        const fromPt = resolveEndpoint(arrow.from, rowLayout.items);
        const toPt = resolveEndpoint(arrow.to, rowLayout.items);
        if (!fromPt) {
          issues.push({
            severity: 'error',
            code: 'INVALID_ARROW_FROM',
            message: `Scene "${scene.id}" row "${row.id}" curved arrow "from" (${arrow.from.item}:${arrow.from.anchor}) could not be resolved.`,
          });
        }
        if (!toPt) {
          issues.push({
            severity: 'error',
            code: 'INVALID_ARROW_TO',
            message: `Scene "${scene.id}" row "${row.id}" curved arrow "to" (${arrow.to.item}:${arrow.to.anchor}) could not be resolved.`,
          });
        }
      }

      for (const item of rowLayout.items) {
        if (item.x < 16 || item.x + item.width > CANVAS_VIEWBOX_WIDTH - 16) {
          issues.push({
            severity: 'error',
            code: 'OUT_OF_BOUNDS',
            message: `Scene "${scene.id}" row "${row.id}" item ${item.index} overflows canvas bounds (${item.x}..${item.x + item.width}).`,
          });
        }
      }
    }
  }

  return issues;
}

/* ============================================================================
   6. RESPONSIVE MOBILE/DESKTOP STRIP LAYOUT (2-TIER AUTO-CASCADE FOR iOS)
   ============================================================================ */

export interface ComputedDipole {
  spec: DipoleIndicatorSpec;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
}

export interface ComputedResponsiveStripLayout {
  mode: ViewportMode;
  width: number;
  height: number;
  tiers: 1 | 2;
  /** Minimum scale applied across tiers (1.0 = full size) */
  scale: number;
  /** Effective rendered CSS px of a 19px primary atom label on a 390px iPhone */
  effectiveMobileAtomPx: number;
  placed: PlacedItem[];
  curvedArrows: ComputedCurvedArrow[];
  dipoles: ComputedDipole[];
}

/**
 * Computes effective rendered CSS px for a 19px SVG atom label on a 390px iPhone plate.
 */
export function computeEffectiveMobileAtomPx(
  viewBoxWidth: number,
  stripScale: number,
  baseFontPx = 19
): number {
  const rendered = (baseFontPx * stripScale * MOBILE_PLATE_CSS_WIDTH) / viewBoxWidth;
  return Number(rendered.toFixed(2));
}

/**
 * Finds the cleanest split index to cascade a wide horizontal strip into 2 mobile tiers.
 * Prefers splitting right before an `arrow` near the middle, so Tier 1 shows reactants
 * and Tier 2 starts cleanly with `→ Products` (or splits after the first arrow if 2 arrows exist).
 */
function findCompactSplitIndex(items: readonly SpeciesNode[]): number {
  const arrowIndices: number[] = [];
  for (let i = 0; i < items.length; i++) {
    if (items[i].kind === 'arrow') arrowIndices.push(i);
  }
  if (arrowIndices.length >= 2) {
    // 2-stage strip (A -> B -> C): put A -> B on Tier 1, -> C on Tier 2
    return arrowIndices[1];
  }
  if (arrowIndices.length === 1) {
    // 1-stage strip (A + B -> C + D): put A + B on Tier 1, -> C + D on Tier 2
    const idx = arrowIndices[0];
    if (idx > 0 && idx < items.length) return idx;
  }
  // Fallback: split cleanly near midpoint
  return Math.ceil(items.length / 2);
}

/**
 * Computes a responsive layout for any horizontal reaction strip (`transformation`,
 * single-step mobile `mechanism`, `compare` branch, or `overallReaction`).
 *
 * On `compact` (mobile/iOS 375-430px), if a single horizontal line would shrink below
 * `0.74` scale (making atoms tiny), it automatically wraps into a clean 2-tier cascade
 * inside a `440px` viewBox so atoms render at ~14–16 CSS px on iPhone!
 */
export function computeResponsiveStripLayout(
  items: readonly SpeciesNode[],
  curvedArrowsInput: readonly CurvedArrowSpec[] | undefined,
  mode: ViewportMode,
  options?: {
    maxWidth?: number;
    dipoles?: readonly DipoleIndicatorSpec[];
    padX?: number;
    padY?: number;
    gap?: number;
  }
): ComputedResponsiveStripLayout {
  const width =
    options?.maxWidth ?? (mode === 'compact' ? COMPACT_CANVAS_WIDTH : WIDE_CANVAS_WIDTH);
  const padX = options?.padX ?? (mode === 'compact' ? 14 : 24);
  const gap = options?.gap ?? (mode === 'compact' ? 8 : 12);
  const hasArrows = Boolean(curvedArrowsInput && curvedArrowsInput.length > 0);
  const hasDipoles = Boolean(options?.dipoles && options.dipoles.length > 0);
  const headroom = hasDipoles ? 36 : hasArrows ? 26 : 14;
  const padY = options?.padY ?? 16;
  const usableW = width - padX * 2;

  const measures = items.map(measureSpeciesNode);
  const rawTotalW =
    measures.reduce((s, m) => s + m.width, 0) + Math.max(0, items.length - 1) * gap;
  const singleLineScale = rawTotalW > usableW ? usableW / rawTotalW : 1;

  // Decide whether compact mode needs a 2-tier cascade to preserve iPhone legibility (>= 12px atoms)
  const shouldCascade =
    mode === 'compact' && items.length >= 3 && singleLineScale < 0.81;

  let placed: PlacedItem[] = [];
  let scale = Number(singleLineScale.toFixed(4));
  let height = 96;
  let tiers: 1 | 2 = 1;

  if (!shouldCascade) {
    const maxH = measures.reduce((m, cur) => Math.max(m, cur.height), 56);
    height = Math.max(92, Math.ceil(maxH + headroom * 2 + padY));
    const yCenter = Math.round(height / 2);
    const strip = layoutHorizontalStrip(items, padX, usableW, yCenter, gap);
    placed = strip.placed;
    scale = strip.scale;
    tiers = 1;
  } else {
    const splitIdx = findCompactSplitIndex(items);
    const tier1Items = items.slice(0, splitIdx);
    const tier2Items = items.slice(splitIdx);
    const m1 = measures.slice(0, splitIdx);
    const m2 = measures.slice(splitIdx);

    const h1 = Math.max(66, m1.reduce((m, c) => Math.max(m, c.height), 54) + headroom * 1.6);
    const h2 = Math.max(66, m2.reduce((m, c) => Math.max(m, c.height), 54) + headroom * 1.4);
    const tierGap = 12;
    const y1 = Math.round(padY + h1 / 2);
    const y2 = Math.round(padY + h1 + tierGap + h2 / 2);
    height = Math.ceil(padY * 2 + h1 + tierGap + h2);

    const s1 = layoutHorizontalStrip(tier1Items, padX, usableW, y1, gap);
    const s2 = layoutHorizontalStrip(tier2Items, padX, usableW, y2, gap);

    // Re-index Tier 2 items to preserve original array indices for curved arrow refs
    const s2Reindexed: PlacedItem[] = s2.placed.map((p, localIdx) => ({
      ...p,
      index: splitIdx + localIdx,
    }));

    placed = [...s1.placed, ...s2Reindexed];
    scale = Number(Math.min(s1.scale, s2.scale).toFixed(4));
    tiers = 2;
  }

  // Resolve curved arrows cleanly against placed items
  const curvedArrows: ComputedCurvedArrow[] = [];
  for (const arrowSpec of curvedArrowsInput ?? []) {
    const rawFrom = resolveEndpoint(arrowSpec.from, placed);
    const rawTo = resolveEndpoint(arrowSpec.to, placed);
    if (rawFrom && rawTo) {
      const fromRes = applyEndpointClearance(arrowSpec.from, rawTo, placed, arrowSpec.bend);
      const toRes = applyEndpointClearance(arrowSpec.to, rawFrom, placed, arrowSpec.bend);
      if (fromRes && toRes) {
        curvedArrows.push(
          buildCurvedArrowGeometry(arrowSpec, fromRes.pt, toRes.pt, {
            fromCleared: fromRes.cleared,
            toCleared: toRes.cleared,
          })
        );
      }
    }
  }

  // Resolve explicit dipole indicators (e.g. Rδ+ → Xδ− polarity flip)
  const dipoles: ComputedDipole[] = [];
  for (const dSpec of options?.dipoles ?? []) {
    const item = placed[dSpec.item];
    if (!item) continue;
    const a = item.anchors[dSpec.fromAnchor];
    const b = item.anchors[dSpec.toAnchor];
    if (!a || !b) continue;
    const yLine = Math.min(a.y, b.y) - 36;
    dipoles.push({
      spec: dSpec,
      x1: a.x,
      y1: yLine,
      x2: b.x,
      y2: yLine,
      labelX: Number(((a.x + b.x) / 2).toFixed(2)),
      labelY: yLine - 8,
    });
  }

  const effectiveMobileAtomPx =
    mode === 'compact'
      ? computeEffectiveMobileAtomPx(width, scale)
      : computeEffectiveMobileAtomPx(COMPACT_CANVAS_WIDTH, scale);

  return {
    mode,
    width,
    height,
    tiers,
    scale,
    effectiveMobileAtomPx,
    placed,
    curvedArrows,
    dipoles,
  };
}

/**
 * Computes a tight, centered SVG frame for an individual skeletal molecule
 * inside a `ladder` rung or `gallery` isomer card.
 */
export function computeSingleSpeciesCardLayout(
  node: SpeciesNode,
  minWidth = 120
): { width: number; height: number; placed: PlacedItem; scale: number } {
  const m = measureSpeciesNode(node);
  const padX = 16;
  const padY = 12;
  const width = Math.max(minWidth, Math.ceil(m.width + padX * 2));
  const height = Math.max(66, Math.ceil(m.height + padY * 2));
  const strip = layoutHorizontalStrip([node], padX, width - padX * 2, height / 2, 0);
  return {
    width,
    height,
    placed: strip.placed[0],
    scale: strip.scale,
  };
}

/* ============================================================================
   7. NEED-BASED 5-ARCHETYPE VALIDATOR (ARROW HONESTY + iOS LEGIBILITY AUDIT)
   ============================================================================ */

function auditStripArrowsAndMobileLegibility(
  sceneId: string,
  contextLabel: string,
  items: readonly SpeciesNode[],
  curvedArrows: readonly CurvedArrowSpec[] | undefined,
  issues: SceneValidationIssue[]
): void {
  const compact = computeResponsiveStripLayout(items, curvedArrows, 'compact');

  // 1. Mobile iOS legibility check (on 390px iPhone plate, effective atom size must stay >= 12px)
  if (compact.effectiveMobileAtomPx < MIN_MOBILE_EFFECTIVE_ATOM_PX) {
    issues.push({
      severity: 'warning',
      code: 'MOBILE_SCALE_TOO_SMALL',
      message: `Visual "${sceneId}" (${contextLabel}) shrinks to ${compact.effectiveMobileAtomPx}px effective atoms on 390px iPhone (min ${MIN_MOBILE_EFFECTIVE_ATOM_PX}px). Simplify or split into steps.`,
    });
  }

  // 2. Curved arrow anchor validity + Chemically-Honest Arrow Rule
  for (const arrow of curvedArrows ?? []) {
    const fromPt = resolveEndpoint(arrow.from, compact.placed);
    const toPt = resolveEndpoint(arrow.to, compact.placed);
    if (!fromPt) {
      issues.push({
        severity: 'error',
        code: 'INVALID_ARROW_FROM',
        message: `Visual "${sceneId}" (${contextLabel}) arrow "from" (${arrow.from.item}:${arrow.from.anchor}) could not be resolved.`,
      });
    }
    if (!toPt) {
      issues.push({
        severity: 'error',
        code: 'INVALID_ARROW_TO',
        message: `Visual "${sceneId}" (${contextLabel}) arrow "to" (${arrow.to.item}:${arrow.to.anchor}) could not be resolved.`,
      });
    }

    // Chemically-honest rule: curved arrows must NEVER launch from or land on floating arrow text!
    const fromItem = items[arrow.from.item];
    const toItem = items[arrow.to.item];
    if (
      (fromItem?.kind === 'arrow' &&
        (arrow.from.anchor === 'topReagent' || arrow.from.anchor === 'bottomReagent')) ||
      (toItem?.kind === 'arrow' &&
        (arrow.to.anchor === 'topReagent' || arrow.to.anchor === 'bottomReagent'))
    ) {
      issues.push({
        severity: 'error',
        code: 'FLOATING_REAGENT_ARROW',
        message: `Visual "${sceneId}" (${contextLabel}) attaches a curved arrow to floating reaction-arrow text. Draw the attacking reagent as a real species or omit the curved arrow.`,
      });
    }
  }
}

export function validateChemVisualSpec(spec: ChemVisualSpec): SceneValidationIssue[] {
  const issues: SceneValidationIssue[] = [];

  if (!spec.id || !spec.id.trim()) {
    issues.push({ severity: 'error', code: 'EMPTY_ID', message: 'ChemVisualSpec id is required.' });
  }

  switch (spec.kind) {
    case 'transformation': {
      if (!spec.items.length) {
        issues.push({
          severity: 'error',
          code: 'EMPTY_ITEMS',
          message: `Transformation "${spec.id}" must contain at least one species item.`,
        });
      }
      if (spec.shortCaption.length > CAPTION_MAX_CHARS) {
        issues.push({
          severity: 'warning',
          code: 'CAPTION_TOO_LONG',
          message: `Transformation "${spec.id}" shortCaption is ${spec.shortCaption.length} chars (max ${CAPTION_MAX_CHARS}).`,
        });
      }
      auditStripArrowsAndMobileLegibility(spec.id, 'transformation', spec.items, spec.curvedArrows, issues);
      break;
    }

    case 'mechanism': {
      if (!spec.rows.length) {
        issues.push({
          severity: 'error',
          code: 'NO_ROWS',
          message: `Mechanism "${spec.id}" must contain at least one row.`,
        });
      }
      const seen = new Set<string>();
      for (const row of spec.rows) {
        if (seen.has(row.id)) {
          issues.push({
            severity: 'error',
            code: 'DUPLICATE_ROW_ID',
            message: `Mechanism "${spec.id}" has duplicate row id "${row.id}".`,
          });
        }
        seen.add(row.id);
        if (row.shortCaption.length > CAPTION_MAX_CHARS) {
          issues.push({
            severity: 'warning',
            code: 'CAPTION_TOO_LONG',
            message: `Mechanism "${spec.id}" row "${row.id}" shortCaption is ${row.shortCaption.length} chars (max ${CAPTION_MAX_CHARS}).`,
          });
        }
        auditStripArrowsAndMobileLegibility(spec.id, row.id, row.items, row.curvedArrows, issues);
      }
      break;
    }

    case 'compare': {
      if (spec.branches.length < 2) {
        issues.push({
          severity: 'error',
          code: 'TOO_FEW_BRANCHES',
          message: `Compare "${spec.id}" needs at least 2 pathway branches.`,
        });
      }
      if (spec.shortCaption.length > CAPTION_MAX_CHARS) {
        issues.push({
          severity: 'warning',
          code: 'CAPTION_TOO_LONG',
          message: `Compare "${spec.id}" shortCaption is ${spec.shortCaption.length} chars (max ${CAPTION_MAX_CHARS}).`,
        });
      }
      if (spec.substrate?.items.length) {
        auditStripArrowsAndMobileLegibility(spec.id, 'substrate', spec.substrate.items, undefined, issues);
      }
      for (const branch of spec.branches) {
        auditStripArrowsAndMobileLegibility(spec.id, branch.id, branch.items, branch.curvedArrows, issues);
      }
      break;
    }

    case 'ladder': {
      if (spec.mode === 'ranked' && (!spec.rungs || spec.rungs.length < 2)) {
        issues.push({
          severity: 'error',
          code: 'TOO_FEW_RUNGS',
          message: `Ranked ladder "${spec.id}" needs at least 2 rungs.`,
        });
      }
      if (spec.mode === 'matrix' && (!spec.reagents?.length || !spec.targets?.length)) {
        issues.push({
          severity: 'error',
          code: 'EMPTY_MATRIX',
          message: `Matrix ladder "${spec.id}" requires both reagents and targets.`,
        });
      }
      if (spec.shortCaption.length > CAPTION_MAX_CHARS) {
        issues.push({
          severity: 'warning',
          code: 'CAPTION_TOO_LONG',
          message: `Ladder "${spec.id}" shortCaption is ${spec.shortCaption.length} chars (max ${CAPTION_MAX_CHARS}).`,
        });
      }
      if (spec.exampleStrip?.items.length) {
        auditStripArrowsAndMobileLegibility(spec.id, 'exampleStrip', spec.exampleStrip.items, undefined, issues);
      }
      break;
    }

    case 'gallery': {
      if (!spec.groups.length) {
        issues.push({
          severity: 'error',
          code: 'EMPTY_GALLERY',
          message: `Gallery "${spec.id}" needs at least one structural group.`,
        });
      }
      for (const g of spec.groups) {
        if (!g.cards.length) {
          issues.push({
            severity: 'error',
            code: 'EMPTY_GALLERY_GROUP',
            message: `Gallery "${spec.id}" group "${g.id}" has zero molecule cards.`,
          });
        }
      }
      if (spec.shortCaption.length > CAPTION_MAX_CHARS) {
        issues.push({
          severity: 'warning',
          code: 'CAPTION_TOO_LONG',
          message: `Gallery "${spec.id}" shortCaption is ${spec.shortCaption.length} chars (max ${CAPTION_MAX_CHARS}).`,
        });
      }
      break;
    }
  }

  return issues;
}

