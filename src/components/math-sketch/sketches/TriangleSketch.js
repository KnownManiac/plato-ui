import React from "react";
import { motion } from "framer-motion";

function mid(p1, p2) { return [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2]; }

function unit(from, to) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  return [dx / len, dy / len];
}

function dot(v1, v2) { return v1[0] * v2[0] + v1[1] * v2[1]; }

function footOfAltitude(v, p1, p2) {
  const d = [p2[0] - p1[0], p2[1] - p1[1]];
  const t = dot([v[0] - p1[0], v[1] - p1[1]], d) / (dot(d, d) || 1);
  return [p1[0] + t * d[0], p1[1] + t * d[1]];
}

/** SVG arc path for the angle at `v` between neighbours `a` and `b`. */
function arcPath(v, a, b, r = 22) {
  const [ux1, uy1] = unit(v, a);
  const [ux2, uy2] = unit(v, b);
  const px = v[0] + ux1 * r, py = v[1] + uy1 * r;
  const qx = v[0] + ux2 * r, qy = v[1] + uy2 * r;
  // cross product z to decide sweep direction
  const cross = (a[0] - v[0]) * (b[1] - v[1]) - (a[1] - v[1]) * (b[0] - v[0]);
  const sweep = cross > 0 ? 0 : 1;
  return `M ${px} ${py} A ${r} ${r} 0 0 ${sweep} ${qx} ${qy}`;
}

/** Small square for right-angle marker at vertex `v`, sides toward `a` and `b`. */
function rightAnglePath(v, a, b, size = 14) {
  const [ux1, uy1] = unit(v, a);
  const [ux2, uy2] = unit(v, b);
  const p1 = [v[0] + ux1 * size, v[1] + uy1 * size];
  const p2 = [v[0] + ux1 * size + ux2 * size, v[1] + uy1 * size + uy2 * size];
  const p3 = [v[0] + ux2 * size, v[1] + uy2 * size];
  return `M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]}`;
}

/** Offset a label slightly outward from the vertex relative to the centroid. */
function labelOffset(v, centroid, dist = 22) {
  const [ux, uy] = unit(centroid, v);
  return [v[0] + ux * dist, v[1] + uy * dist];
}

export default function TriangleSketch({ block }) {
  const { data, animation } = block;
  const {
    points = {},
    labels = {},      // { AB, BC, CA } — side labels
    angles = {},      // { A, B, C }    — angle value labels (e.g. "60°")
    rightAngleAt = null,   // "A" | "B" | "C" | null
    showArcAt = [],        // ["A","B","C"] — draw arc at these vertices
    highlight = null,      // "AB" | "BC" | "CA" | "A" | "B" | "C"
    triangleType = null,   // decorative: "equilateral" | "isosceles" | "scalene"
    hideSides = false,     // true on overlay slides — base layer already shows the triangle
    constructions = [],    // [{ type:"altitude"|"median", from:"A"|"B"|"C", label?, color? }]
  } = data;
  const { enabled = true, revealOrder = [], highlight: animHighlight } = animation || {};
  const hl = highlight || animHighlight;

  const rawA = points.A || [100, 240];
  const rawB = points.B || [240, 60];
  const rawC = points.C || [380, 240];

  // Auto-scale: if the LLM gave real-world units (e.g. cm) instead of SVG pixels,
  // the bounding box will be tiny. Detect and rescale to fill the viewBox.
  const VW = 480, VH = 310, VPAD = 55;
  const allRaw = [rawA, rawB, rawC];
  const xMin = Math.min(...allRaw.map(p => p[0]));
  const xMax = Math.max(...allRaw.map(p => p[0]));
  const yMin = Math.min(...allRaw.map(p => p[1]));
  const yMax = Math.max(...allRaw.map(p => p[1]));
  const rawW = xMax - xMin || 1;
  const rawH = yMax - yMin || 1;
  const needsScale = xMax < 60 || yMax < 60; // coordinates are in unit/cm space

  function normalise([x, y]) {
    if (!needsScale) return [x, y];
    const targetW = VW - VPAD * 2;
    const targetH = VH - VPAD * 2;
    const scale = Math.min(targetW / rawW, targetH / rawH);
    const offX = VPAD + (targetW - rawW * scale) / 2;
    const offY = VPAD + (targetH - rawH * scale) / 2;
    return [offX + (x - xMin) * scale, offY + (y - yMin) * scale];
  }

  const A = normalise(rawA);
  const B = normalise(rawB);
  const C = normalise(rawC);

  const centroid = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  const sideColor  = (key) => hl === key ? "#ef4444" : "#1e293b";
  const sideWidth  = (key) => hl === key ? 3.5 : 2;
  const labelColor = (key) => hl === key ? "#ef4444" : "#1e293b";

  const lineAnim = (key) => ({
    initial: { pathLength: enabled ? 0 : 1 },
    animate: { pathLength: 1 },
    transition: { duration: 0.55, delay: delay(key), ease: "easeInOut" },
  });
  const fadeAnim = (key, extra = 0) => ({
    initial: { opacity: enabled ? 0 : 1 },
    animate: { opacity: 1 },
    transition: { duration: 0.35, delay: delay(key) + extra },
  });

  const [mAB, mBC, mCA] = [mid(A, B), mid(B, C), mid(C, A)];

  // Perpendicular nudge for side labels so they sit off the line
  const nudge = (from, to, d = 14) => {
    const [ux, uy] = unit(from, to);
    // Perpendicular: rotate 90°, then pick direction toward centroid
    let nx = -uy, ny = ux;
    const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2;
    if ((mx + nx * d - centroid[0]) ** 2 + (my + ny * d - centroid[1]) ** 2
      < (mx - nx * d - centroid[0]) ** 2 + (my - ny * d - centroid[1]) ** 2) {
      nx = -nx; ny = -ny;
    }
    return [mx + nx * d, my + ny * d];
  };

  const [lAB_x, lAB_y] = nudge(A, B);
  const [lBC_x, lBC_y] = nudge(B, C);
  const [lCA_x, lCA_y] = nudge(C, A);

  const [aLabelA, aLabelB, aLabelC] = [
    labelOffset(A, centroid, 28),
    labelOffset(B, centroid, 28),
    labelOffset(C, centroid, 28),
  ];

  // Vertex neighbours for arcs / right-angle markers
  const neighbours = { A: [B, C], B: [A, C], C: [A, B] };
  const pts = { A, B, C };

  return (
    <svg viewBox="0 0 480 310" width="100%" height="100%">
      {/* Sides — suppressed on overlay slides where base layer already shows them */}
      {!hideSides && <>
        <motion.line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]}
          stroke={sideColor("AB")} strokeWidth={sideWidth("AB")} fill="none" {...lineAnim("AB")} />
        <motion.line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]}
          stroke={sideColor("BC")} strokeWidth={sideWidth("BC")} fill="none" {...lineAnim("BC")} />
        <motion.line x1={C[0]} y1={C[1]} x2={A[0]} y2={A[1]}
          stroke={sideColor("CA")} strokeWidth={sideWidth("CA")} fill="none" {...lineAnim("CA")} />
      </>}

      {/* Right-angle marker */}
      {rightAngleAt && pts[rightAngleAt] && (
        <motion.path
          d={rightAnglePath(pts[rightAngleAt], neighbours[rightAngleAt][0], neighbours[rightAngleAt][1])}
          fill="none" stroke={sideColor(`angle${rightAngleAt}`)} strokeWidth="1.8"
          {...fadeAnim(rightAngleAt, 0.3)} />
      )}

      {/* Angle arcs */}
      {showArcAt.filter(v => v !== rightAngleAt).map(v => (
        <motion.path key={v}
          d={arcPath(pts[v], neighbours[v][0], neighbours[v][1])}
          fill="none"
          stroke={hl === v ? "#ef4444" : "#3b82f6"}
          strokeWidth={hl === v ? 2.5 : 1.8}
          {...fadeAnim(v, 0.4)} />
      ))}

      {/* Side labels */}
      {labels.AB && (
        <motion.text x={lAB_x} y={lAB_y} textAnchor="middle" fontSize="13"
          fill={labelColor("AB")} fontFamily="sans-serif"
          fontWeight={hl === "AB" ? "bold" : "normal"} {...fadeAnim("AB", 0.3)}>
          {labels.AB}
        </motion.text>
      )}
      {labels.BC && (
        <motion.text x={lBC_x} y={lBC_y} textAnchor="middle" fontSize="13"
          fill={labelColor("BC")} fontFamily="sans-serif"
          fontWeight={hl === "BC" ? "bold" : "normal"} {...fadeAnim("BC", 0.3)}>
          {labels.BC}
        </motion.text>
      )}
      {labels.CA && (
        <motion.text x={lCA_x} y={lCA_y} textAnchor="middle" fontSize="13"
          fill={labelColor("CA")} fontFamily="sans-serif"
          fontWeight={hl === "CA" ? "bold" : "normal"} {...fadeAnim("CA", 0.3)}>
          {labels.CA}
        </motion.text>
      )}

      {/* Angle value labels near vertices */}
      {["A","B","C"].map(v => angles[v] && (
        <motion.text key={v}
          x={aLabelA === labelOffset(A, centroid, 28) && v === "A" ? aLabelA[0]
            : v === "B" ? aLabelB[0] : aLabelC[0]}
          y={v === "A" ? aLabelA[1] : v === "B" ? aLabelB[1] : aLabelC[1]}
          textAnchor="middle" fontSize="12"
          fill={hl === v ? "#ef4444" : "#3b82f6"} fontFamily="sans-serif"
          fontWeight={hl === v ? "bold" : "normal"} {...fadeAnim(v, 0.5)}>
          {angles[v]}
        </motion.text>
      ))}

      {/* Vertex labels (A, B, C) */}
      {["A","B","C"].map(v => {
        const [lx, ly] = labelOffset(pts[v], centroid, 20);
        return (
          <motion.text key={`vl${v}`} x={lx} y={ly + 4}
            textAnchor="middle" fontSize="14" fontWeight="bold"
            fill="#475569" fontFamily="sans-serif" {...fadeAnim(v, 0.1)}>
            {v}
          </motion.text>
        );
      })}

      {/* Triangle type annotation */}
      {triangleType && (
        <motion.text x={centroid[0]} y={centroid[1] + 6}
          textAnchor="middle" fontSize="11" fill="#94a3b8"
          fontFamily="sans-serif" fontStyle="italic"
          {...fadeAnim("type", 0.8)}>
          {triangleType}
        </motion.text>
      )}

      {/* Construction lines — altitudes and medians */}
      {constructions.map((c, i) => {
        const vertex = pts[c.from];
        if (!vertex) return null;
        const color = c.color || (c.type === "median" ? "#a855f7" : "#22c55e");
        const oppSide = { A: [B, C], B: [A, C], C: [A, B] }[c.from];
        const [p1, p2] = oppSide;
        const foot = c.type === "altitude" ? footOfAltitude(vertex, p1, p2) : mid(p1, p2);
        const lineDelay = enabled ? 0.3 + i * 0.45 : 0;
        const [pu, pv] = unit(vertex, foot);
        const lx = (vertex[0] + foot[0]) / 2 - pv * 14;
        const ly = (vertex[1] + foot[1]) / 2 + pu * 14;
        return (
          <g key={`con${i}`}>
            <motion.line
              x1={vertex[0]} y1={vertex[1]} x2={foot[0]} y2={foot[1]}
              stroke={color} strokeWidth={1.8} strokeDasharray="5 3"
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: lineDelay, ease: "easeInOut" }} />
            {c.type === "altitude" && (
              <motion.path
                d={rightAnglePath(foot, vertex, p2)}
                fill="none" stroke={color} strokeWidth={1.5}
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: lineDelay + 0.45 }} />
            )}
            {c.type === "median" && (
              <motion.circle cx={foot[0]} cy={foot[1]} r={4} fill={color}
                initial={{ opacity: enabled ? 0 : 1, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                style={{ transformOrigin: `${foot[0]}px ${foot[1]}px` }}
                transition={{ duration: 0.25, delay: lineDelay + 0.45 }} />
            )}
            {c.label && (
              <motion.text x={lx} y={ly + 4} textAnchor="middle" fontSize="12"
                fontFamily="sans-serif" fill={color} fontStyle="italic"
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: lineDelay + 0.35 }}>
                {c.label}
              </motion.text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
