import React from "react";
import { motion } from "framer-motion";

/** Generate vertices for a regular n-gon centred at (cx,cy) with given radius, rotated by offsetDeg. */
function regularPolygon(n, cx, cy, r, offsetDeg = 0) {
  return Array.from({ length: n }, (_, i) => {
    const angle = (offsetDeg - 90 + (i * 360) / n) * (Math.PI / 180);
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  });
}

/** Build points array for a named shape centred at (cx,cy). */
function shapePoints(shape, cx, cy, width = 180, height = 100) {
  const hw = width / 2, hh = height / 2;
  switch (shape) {
    case "square":
      return [[cx-hw,cy-hw],[cx+hw,cy-hw],[cx+hw,cy+hw],[cx-hw,cy+hw]];
    case "rectangle":
      return [[cx-hw,cy-hh],[cx+hw,cy-hh],[cx+hw,cy+hh],[cx-hw,cy+hh]];
    case "triangle":
      return regularPolygon(3, cx, cy, Math.min(hw, hh) * 1.1);
    case "pentagon":
      return regularPolygon(5, cx, cy, Math.min(hw, hh));
    case "hexagon":
      return regularPolygon(6, cx, cy, Math.min(hw, hh), 0);
    case "heptagon":
      return regularPolygon(7, cx, cy, Math.min(hw, hh));
    case "octagon":
      return regularPolygon(8, cx, cy, Math.min(hw, hh), 22.5);
    case "rhombus":
      return [[cx,cy-hh],[cx+hw,cy],[cx,cy+hh],[cx-hw,cy]];
    case "parallelogram":
      return [[cx-hw+30,cy-hh],[cx+hw,cy-hh],[cx+hw-30,cy+hh],[cx-hw,cy+hh]];
    case "trapezoid":
      return [[cx-hw*0.55,cy-hh],[cx+hw*0.55,cy-hh],[cx+hw,cy+hh],[cx-hw,cy+hh]];
    default:
      return regularPolygon(4, cx, cy, Math.min(hw, hh));
  }
}

function midpoint(p1, p2) { return [(p1[0]+p2[0])/2,(p1[1]+p2[1])/2]; }

function sideNudge(p1, p2, centroid, d = 18) {
  const mx = (p1[0]+p2[0])/2, my = (p1[1]+p2[1])/2;
  const dx = p2[0]-p1[0], dy = p2[1]-p1[1];
  const len = Math.sqrt(dx*dx+dy*dy) || 1;
  let nx = -dy/len, ny = dx/len;
  // push away from centroid
  if ((mx+nx*d-centroid[0])**2+(my+ny*d-centroid[1])**2
    < (mx-nx*d-centroid[0])**2+(my-ny*d-centroid[1])**2) { nx=-nx; ny=-ny; }
  return [mx+nx*d, my+ny*d];
}

export default function PolygonDiagramSketch({ block }) {
  const { data, animation } = block;
  const {
    shape = "square",
    points: explicitPoints = null,
    width = 180, height = 100,
    labels = [],          // side labels in order (can be sparse — empty string skips)
    angleLabels = [],     // vertex angle labels in order
    showArea = false,
    fillColor = "#bfdbfe",
    highlight = null,     // index or "all"
    perimeter = null,     // show perimeter value at bottom
    diagonals = [],       // [[i, j], ...] — vertex index pairs
  } = data;
  const { enabled = true, revealOrder = [] } = animation || {};
  const hl = highlight ?? (animation?.highlight ?? null);

  const W = 400, H = 280, cx = W / 2, cy = H / 2 - 10;

  // Scale up if LLM passed real-world units (e.g. width:6 cm) instead of SVG pixels
  const maxDim = Math.max(width, height);
  const dimScale = maxDim < 60 ? 160 / maxDim : 1;
  const normW = width * dimScale;
  const normH = height * dimScale;

  const pts = explicitPoints
    ? explicitPoints.map(p => [cx + p[0] - (explicitPoints.reduce((s,q)=>s+q[0],0)/explicitPoints.length),
                               cy + p[1] - (explicitPoints.reduce((s,q)=>s+q[1],0)/explicitPoints.length)])
    : shapePoints(shape, cx, cy, normW, normH);

  const n = pts.length;
  const centroid = [pts.reduce((s,p)=>s+p[0],0)/n, pts.reduce((s,p)=>s+p[1],0)/n];

  const polygonStr = pts.map(p => p.join(",")).join(" ");

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Fill */}
      {showArea && (
        <motion.polygon points={polygonStr} fill={fillColor} opacity={0}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 0.6, delay: delay("area") || 0.8 }} />
      )}
      {!showArea && (
        <polygon points={polygonStr} fill={fillColor} opacity="0.15" />
      )}

      {/* Sides */}
      {Array.from({ length: n }, (_, i) => {
        const p1 = pts[i], p2 = pts[(i + 1) % n];
        const isHl = hl === i || hl === "all";
        return (
          <motion.line key={i}
            x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]}
            stroke={isHl ? "#ef4444" : "#1e293b"}
            strokeWidth={isHl ? 3 : 2}
            initial={{ pathLength: enabled ? 0 : 1 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: delay("sides") + i * 0.12 }} />
        );
      })}

      {/* Side labels */}
      {labels.map((lbl, i) => {
        if (!lbl) return null;
        const p1 = pts[i], p2 = pts[(i + 1) % n];
        const [lx, ly] = sideNudge(p1, p2, centroid);
        const isHl = hl === i || hl === "all";
        return (
          <motion.text key={`sl${i}`} x={lx} y={ly + 4}
            textAnchor="middle" fontSize="13" fontFamily="sans-serif"
            fill={isHl ? "#ef4444" : "#1e293b"}
            fontWeight={isHl ? "bold" : "normal"}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay("labels") + i * 0.1 }}>
            {lbl}
          </motion.text>
        );
      })}

      {/* Vertex angle labels */}
      {angleLabels.map((lbl, i) => {
        if (!lbl) return null;
        const p = pts[i];
        const [ux, uy] = [centroid[0]-p[0], centroid[1]-p[1]];
        const len = Math.sqrt(ux*ux+uy*uy)||1;
        const lx = p[0] - (ux/len)*22, ly = p[1] - (uy/len)*22;
        return (
          <motion.text key={`al${i}`} x={lx} y={ly + 4}
            textAnchor="middle" fontSize="12" fontFamily="sans-serif"
            fill="#3b82f6"
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay("angles") + i * 0.1 }}>
            {lbl}
          </motion.text>
        );
      })}

      {/* Diagonals */}
      {diagonals.map(([i, j], idx) => {
        if (i >= pts.length || j >= pts.length) return null;
        const p1 = pts[i], p2 = pts[j];
        return (
          <motion.line key={`diag${idx}`}
            x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]}
            stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="6 4"
            initial={{ pathLength: enabled ? 0 : 1 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: delay("diagonals") + idx * 0.15 }} />
        );
      })}

      {/* Shape name label */}
      {!explicitPoints && (
        <motion.text x={W / 2} y={H - 14}
          textAnchor="middle" fontSize="13" fontWeight="600"
          fill="#475569" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}>
          {shape.charAt(0).toUpperCase() + shape.slice(1)}
          {perimeter ? `  — Perimeter: ${perimeter}` : ""}
        </motion.text>
      )}
    </svg>
  );
}
