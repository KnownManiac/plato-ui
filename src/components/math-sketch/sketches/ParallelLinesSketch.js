import React from "react";
import { motion } from "framer-motion";

const DEG = Math.PI / 180;

function normalize(x, y) {
  const len = Math.sqrt(x * x + y * y) || 1;
  return [x / len, y / len];
}

// Bisector direction for each of the 4 angle sectors at an intersection,
// given transversal direction (tx, ty) going upper-right (ty < 0 in SVG).
function sectorDirs(tx, ty) {
  const [utx, uty] = normalize(tx, ty);   // up-right
  const [dtx, dty] = [-utx, -uty];        // down-left
  return {
    a: normalize(-1 + utx, uty),          // upper-left sector
    b: normalize(1  + utx, uty),          // upper-right sector
    c: normalize(1  + dtx, dty),          // lower-right sector
    d: normalize(-1 + dtx, dty),          // lower-left sector
  };
}

const HIGHLIGHT_COLORS = {
  "alternate":         "#ef4444",
  "corresponding":     "#22c55e",
  "co-interior":       "#f59e0b",
  "vertically-opposite": "#8b5cf6",
};

const HIGHLIGHT_GROUPS = {
  "alternate":          ["d", "f", "c", "e"],
  "corresponding":      ["a", "e", "b", "f", "c", "g", "d", "h"],
  "co-interior":        ["c", "f", "d", "e"],
  "vertically-opposite": ["a", "c", "b", "d", "e", "g", "f", "h"],
};

export default function ParallelLinesSketch({ block }) {
  const { data, animation } = block;
  const {
    transversalAngle = 55,
    line1Label = "ℓ₁",
    line2Label = "ℓ₂",
    angleLabels = {},
    highlightGroup = null,
    label = null,
  } = data;
  const { enabled = true } = animation || {};

  const W = 420, H = 320, PAD = 40;
  const cy = H / 2;
  const line1Y = cy - 72;
  const line2Y = cy + 72;

  // Transversal: passes through the two intersections
  const θ = transversalAngle * DEG;
  const cosT = Math.cos(θ), sinT = Math.sin(θ);
  // tx, ty: transversal direction going UP-RIGHT in SVG (ty < 0)
  const tx = cosT, ty = -sinT;

  // Intersection x positions: place them roughly centered
  const gap = (line2Y - line1Y);
  const ix1 = W / 2 + (gap / 2) * cosT;  // upper intersection (on line1)
  const ix2 = W / 2 - (gap / 2) * cosT;  // lower intersection (on line2)

  const i1 = { x: ix1, y: line1Y };
  const i2 = { x: ix2, y: line2Y };

  const dirs1 = sectorDirs(tx, ty);
  const dirs2 = sectorDirs(tx, ty);

  // Positions for the 8 labels
  const DIST = 26;
  const labelPos = {
    a: [i1.x + dirs1.a[0] * DIST, i1.y + dirs1.a[1] * DIST],
    b: [i1.x + dirs1.b[0] * DIST, i1.y + dirs1.b[1] * DIST],
    c: [i1.x + dirs1.c[0] * DIST, i1.y + dirs1.c[1] * DIST],
    d: [i1.x + dirs1.d[0] * DIST, i1.y + dirs1.d[1] * DIST],
    e: [i2.x + dirs2.a[0] * DIST, i2.y + dirs2.a[1] * DIST],
    f: [i2.x + dirs2.b[0] * DIST, i2.y + dirs2.b[1] * DIST],
    g: [i2.x + dirs2.c[0] * DIST, i2.y + dirs2.c[1] * DIST],
    h: [i2.x + dirs2.d[0] * DIST, i2.y + dirs2.d[1] * DIST],
  };

  const highlighted = highlightGroup ? (HIGHLIGHT_GROUPS[highlightGroup] || []) : [];
  const hlColor = highlightGroup ? (HIGHLIGHT_COLORS[highlightGroup] || "#3b82f6") : "#3b82f6";

  const allKeys = ["a","b","c","d","e","f","g","h"];
  const lineLen = W - PAD * 2;

  // Transversal extent: extend beyond both parallel lines
  const tExtent = 90;
  const tv1 = { x: ix1 - tx * tExtent, y: line1Y + sinT * tExtent };
  const tv2 = { x: ix2 + tx * tExtent, y: line2Y - sinT * tExtent };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Parallel line 1 */}
      <motion.line x1={PAD} y1={line1Y} x2={W - PAD} y2={line1Y}
        stroke="#1e293b" strokeWidth={2.5}
        initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0 }} />

      {/* Parallel line 2 */}
      <motion.line x1={PAD} y1={line2Y} x2={W - PAD} y2={line2Y}
        stroke="#1e293b" strokeWidth={2.5}
        initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: enabled ? 0.2 : 0 }} />

      {/* Parallel arrows (tick marks) */}
      {[line1Y, line2Y].map((ly, idx) => (
        <g key={`tick${idx}`}>
          <line x1={W / 2 - 8} y1={ly - 6} x2={W / 2} y2={ly} stroke="#94a3b8" strokeWidth={1.5} />
          <line x1={W / 2} y1={ly} x2={W / 2 + 8} y2={ly - 6} stroke="#94a3b8" strokeWidth={1.5} />
        </g>
      ))}

      {/* Line labels */}
      {line1Label && <text x={PAD - 4} y={line1Y - 6} fontSize="13" fontFamily="sans-serif"
        fontWeight="bold" fill="#475569" textAnchor="end">{line1Label}</text>}
      {line2Label && <text x={PAD - 4} y={line2Y - 6} fontSize="13" fontFamily="sans-serif"
        fontWeight="bold" fill="#475569" textAnchor="end">{line2Label}</text>}

      {/* Transversal */}
      <motion.line
        x1={tv1.x} y1={tv1.y} x2={tv2.x} y2={tv2.y}
        stroke="#3b82f6" strokeWidth={2.5}
        initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: enabled ? 0.5 : 0 }} />

      {/* Angle labels */}
      {allKeys.map((k) => {
        const lbl = angleLabels[k];
        if (!lbl) return null;
        const [lx, ly] = labelPos[k];
        const isHl = highlighted.includes(k);
        return (
          <motion.text key={k} x={lx} y={ly + 4}
            textAnchor="middle" fontSize="12" fontFamily="sans-serif"
            fontWeight={isHl ? "bold" : "normal"}
            fill={isHl ? hlColor : "#334155"}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: enabled ? 0.9 : 0 }}>
            {lbl}
          </motion.text>
        );
      })}

      {/* Caption */}
      {label && (
        <motion.text x={W / 2} y={H - 8}
          textAnchor="middle" fontSize="13" fontFamily="sans-serif"
          fontWeight="600" fill="#475569"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: enabled ? 1.1 : 0 }}>
          {label}
        </motion.text>
      )}
    </svg>
  );
}
