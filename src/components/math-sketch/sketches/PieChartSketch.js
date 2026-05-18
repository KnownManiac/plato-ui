import React from "react";
import { motion } from "framer-motion";

const DEFAULT_COLORS = ["#3b82f6","#22c55e","#f59e0b","#ef4444","#8b5cf6","#ec4899","#14b8a6","#f97316"];
const DEG = Math.PI / 180;

function polarToXY(cx, cy, r, angleDeg) {
  const a = angleDeg * DEG;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function segmentPath(cx, cy, r, startDeg, endDeg, donut = false, innerR = 0) {
  const span = ((endDeg - startDeg) % 360 + 360) % 360;
  const large = span > 180 ? 1 : 0;
  const [x1, y1] = polarToXY(cx, cy, r, startDeg);
  const [x2, y2] = polarToXY(cx, cy, r, endDeg);

  if (donut && innerR > 0) {
    const [ix1, iy1] = polarToXY(cx, cy, innerR, startDeg);
    const [ix2, iy2] = polarToXY(cx, cy, innerR, endDeg);
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerR} ${innerR} 0 ${large} 0 ${ix1} ${iy1} Z`;
  }
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

export default function PieChartSketch({ block }) {
  const { data, animation } = block;
  const {
    segments = [],
    showPercentages = true,
    showLegend = true,
    donut = false,
    title = null,
  } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const delay = (key, fallback = 0) => {
    if (!enabled) return 0;
    const idx = revealOrder.indexOf(key);
    return idx >= 0 ? idx * 0.5 : fallback;
  };

  const W = 380, H = 300;
  const legendW = showLegend ? 110 : 0;
  const cx = (W - legendW) / 2, cy = H / 2 - (title ? 12 : 0);
  const r = Math.min(cx - 20, cy - (title ? 28 : 16));
  const innerR = donut ? r * 0.45 : 0;

  const total = segments.reduce((s, seg) => s + (seg.value || 0), 0) || 1;

  let cumAngle = -90; // start from top (12 o'clock)
  const built = segments.map((seg, i) => {
    const frac = (seg.value || 0) / total;
    const sweep = frac * 360;
    const startDeg = cumAngle;
    cumAngle += sweep;
    const midDeg = startDeg + sweep / 2;
    const color = seg.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length];
    return { ...seg, frac, startDeg, endDeg: cumAngle, midDeg, color };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Title */}
      {title && (
        <text x={(W - legendW) / 2} y={18} textAnchor="middle"
          fontSize="13" fontWeight="700" fill="#1e293b" fontFamily="sans-serif">
          {title}
        </text>
      )}

      {/* Segments */}
      {built.map((seg, i) => (
        <motion.path key={i}
          d={segmentPath(cx, cy, r, seg.startDeg, seg.endDeg, donut, innerR)}
          fill={seg.color} stroke="white" strokeWidth={2}
          initial={{ opacity: enabled ? 0 : 1, scale: enabled ? 0 : 1 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          transition={{ duration: 0.45, delay: delay("segments") + i * 0.12 }} />
      ))}

      {/* Percentage / value labels inside segments */}
      {showPercentages && built.map((seg, i) => {
        if (seg.frac < 0.06) return null;
        const labelR = donut ? (r + innerR) / 2 : r * 0.62;
        const [lx, ly] = polarToXY(cx, cy, labelR, seg.midDeg);
        return (
          <motion.text key={`pct${i}`} x={lx} y={ly + 4}
            textAnchor="middle" fontSize="11" fontFamily="sans-serif"
            fontWeight="bold" fill="white"
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay("labels", delay("segments") + built.length * 0.12 + 0.2) }}>
            {Math.round(seg.frac * 100)}%
          </motion.text>
        );
      })}

      {/* Segment name labels (outside, for larger slices) */}
      {built.map((seg, i) => {
        if (seg.frac < 0.12 || showLegend) return null;
        const [lx, ly] = polarToXY(cx, cy, r + 18, seg.midDeg);
        return (
          <motion.text key={`lbl${i}`} x={lx} y={ly + 4}
            textAnchor={lx < cx ? "end" : lx > cx ? "start" : "middle"}
            fontSize="11" fontFamily="sans-serif" fill={seg.color} fontWeight="600"
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay("labels") + 0.3 }}>
            {seg.label}
          </motion.text>
        );
      })}

      {/* Legend */}
      {showLegend && built.map((seg, i) => {
        const lx = W - legendW + 8;
        const ly = (H / 2) - (built.length * 18) / 2 + i * 20;
        return (
          <motion.g key={`leg${i}`}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay("legend", 0.8) + i * 0.08 }}>
            <rect x={lx} y={ly} width={12} height={12} rx="2" fill={seg.color} />
            <text x={lx + 16} y={ly + 10} fontSize="11" fontFamily="sans-serif" fill="#334155">
              {seg.label}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
