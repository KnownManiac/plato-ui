import React from "react";
import { motion } from "framer-motion";

const DEG = Math.PI / 180;
const ARC_R = 18;

function centroid(pts) {
  const keys = Object.keys(pts);
  const sum = keys.reduce((s, k) => [s[0] + pts[k][0], s[1] + pts[k][1]], [0, 0]);
  return [sum[0] / keys.length, sum[1] / keys.length];
}

function arcPath(px, py, cx, cy, r) {
  const dx = px - cx, dy = py - cy;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const ux = dx / len, uy = dy / len;
  const sweep = Math.atan2(uy, ux);
  const startA = sweep - 0.35, endA = sweep + 0.35;
  const x1 = cx + r * Math.cos(startA), y1 = cy + r * Math.sin(startA);
  const x2 = cx + r * Math.cos(endA),   y2 = cy + r * Math.sin(endA);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
}

function TriangleSide({ pts, label, delay, enabled, offset = [0, 0] }) {
  const keys = Object.keys(pts);
  const n = keys.length;
  const fill = "#bfdbfe";
  const stroke = "#3b82f6";
  const svgPoints = keys.map(k => `${pts[k][0] + offset[0]},${pts[k][1] + offset[1]}`).join(" ");
  const [gcx, gcy] = centroid(pts);

  return (
    <g transform={`translate(${offset[0]},${offset[1]})`}>
      <polygon points={svgPoints} fill={fill} fillOpacity={0.25} />
      {keys.map((k, i) => {
        const p1 = pts[k], p2 = pts[keys[(i + 1) % n]];
        return (
          <motion.line key={k} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]}
            stroke={stroke} strokeWidth={2.5}
            initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: enabled ? delay + i * 0.15 : 0, ease: "easeInOut" }} />
        );
      })}
    </g>
  );
}

function TriangleLabels({ pts, sideLabels = {}, angleLabels = {}, delay, enabled, offset = [0, 0] }) {
  const [gcx, gcy] = centroid(pts);
  const keys = Object.keys(pts);
  const n = keys.length;
  const ox = offset[0], oy = offset[1];

  return (
    <g>
      {/* Side labels */}
      {keys.map((k, i) => {
        const k2 = keys[(i + 1) % n];
        const lbl = sideLabels[`${k}${k2}`] || sideLabels[`${k2}${k}`];
        if (!lbl) return null;
        const p1 = pts[k], p2 = pts[k2];
        const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
        const dx = my - gcy, dy = gcx - mx;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const nx = dx / d * 16, ny = dy / d * 16;
        return (
          <motion.text key={`sl${k}`} x={mx + nx + ox} y={my + ny + oy + 4}
            textAnchor="middle" fontSize="12" fontStyle="italic" fontWeight="bold"
            fill="#1e40af" fontFamily="sans-serif"
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: enabled ? delay + 0.4 : 0 }}>
            {lbl}
          </motion.text>
        );
      })}
      {/* Angle labels */}
      {keys.map((k) => {
        const lbl = angleLabels[k];
        if (!lbl) return null;
        const p = pts[k];
        const dx = gcx - p[0], dy = gcy - p[1];
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const nx = -(dx / d) * 22, ny = -(dy / d) * 22;
        return (
          <motion.text key={`al${k}`} x={p[0] + nx + ox} y={p[1] + ny + oy + 4}
            textAnchor="middle" fontSize="11" fill="#f59e0b" fontWeight="bold" fontFamily="sans-serif"
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: enabled ? delay + 0.6 : 0 }}>
            {lbl}
          </motion.text>
        );
      })}
    </g>
  );
}

// Always fits {A,B,C} points into target bounding box [x0,y0,x1,y1].
// No early-return — dual triangles must always be confined to their designated half.
function fitToBox(pts, x0, y0, x1, y1, pad = 28) {
  const xs = Object.values(pts).map(p => p[0]);
  const ys = Object.values(pts).map(p => p[1]);
  const rawW = Math.max(...xs) - Math.min(...xs) || 1;
  const rawH = Math.max(...ys) - Math.min(...ys) || 1;
  const targetW = (x1 - x0) - pad * 2;
  const targetH = (y1 - y0) - pad * 2;
  const scale = Math.min(targetW / rawW, targetH / rawH);
  const scaledW = rawW * scale, scaledH = rawH * scale;
  const offX = x0 + pad + (targetW - scaledW) / 2 - Math.min(...xs) * scale;
  const offY = y0 + pad + (targetH - scaledH) / 2 - Math.min(...ys) * scale;
  return Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, [p[0] * scale + offX, p[1] * scale + offY]]));
}

export default function DualTriangleSketch({ block }) {
  const { data, animation } = block;
  const {
    left       = { points: { A: [80, 200], B: [80, 60], C: [200, 200] }, labels: {} },
    right      = { points: { A: [240, 200], B: [240, 60], C: [360, 200] }, labels: {} },
    relationship = null,  // "congruent" | "similar"
    criteria   = null,    // "SSS" | "SAS" | "ASA" | "AAS" | "RHS"
  } = data;
  const { enabled = true } = animation || {};

  const W = 440, H = 290;

  const leftPts  = normalisePoints(left.points,  10,  10, 210, H - 10);
  const rightPts = normalisePoints(right.points, 230,  10, W - 10, H - 10);

  const leftOffset  = [0, 0];
  const rightOffset = [0, 0];

  const relSymbol = relationship === "congruent" ? "≅" : relationship === "similar" ? "~" : null;
  const criteriaText = criteria ? `(${criteria})` : "";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Left triangle */}
      <TriangleSide pts={leftPts} delay={0} enabled={enabled} offset={leftOffset} />
      <TriangleLabels pts={leftPts} sideLabels={left.labels || {}} angleLabels={left.angles || {}}
        delay={0} enabled={enabled} offset={leftOffset} />

      {/* Right triangle */}
      <TriangleSide pts={rightPts} delay={enabled ? 0.35 : 0} enabled={enabled} offset={rightOffset} />
      <TriangleLabels pts={rightPts} sideLabels={right.labels || {}} angleLabels={right.angles || {}}
        delay={enabled ? 0.35 : 0} enabled={enabled} offset={rightOffset} />

      {/* Relationship symbol between */}
      {relSymbol && (
        <motion.text x={W / 2} y={H / 2 + 8}
          textAnchor="middle" fontSize="26" fontWeight="bold" fill="#22c55e" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: enabled ? 0.9 : 0 }}>
          {relSymbol}
        </motion.text>
      )}

      {/* Criteria label */}
      {criteriaText && (
        <motion.text x={W / 2} y={H - 10}
          textAnchor="middle" fontSize="13" fontWeight="700" fill="#3b82f6" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: enabled ? 1.1 : 0 }}>
          {criteriaText}
        </motion.text>
      )}
    </svg>
  );
}
