import React from "react";
import { motion } from "framer-motion";

const BAR_COLOR = "#3b82f6";
const POLY_COLOR = "#ef4444";

export default function HistogramSketch({ block }) {
  const { data, animation } = block;
  const {
    intervals = [],
    showFrequencyPolygon = false,
    xlabel = "",
    ylabel = "Frequency",
    title = null,
  } = data;
  const { enabled = true } = animation || {};

  const W = 400, H = 270, PAD_L = 52, PAD_B = 52, PAD_T = title ? 36 : 20, PAD_R = 16;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  if (intervals.length === 0) return null;

  const freqs = intervals.map(iv => iv.frequency ?? 0);
  const yMax = Math.ceil(Math.max(...freqs, 1) * 1.15);
  const xMin = intervals[0].from;
  const xMax = intervals[intervals.length - 1].to;
  const xSpan = xMax - xMin || 1;

  const toX = (v) => PAD_L + ((v - xMin) / xSpan) * plotW;
  const toY = (f) => PAD_T + plotH - (f / yMax) * plotH;

  // Y ticks (≤ 6)
  const yStep = Math.ceil(yMax / 5);
  const yTicks = [];
  for (let v = 0; v <= yMax; v += yStep) yTicks.push(v);

  // Frequency polygon points: midpoints of bar tops + open to x-axis
  const polyMids = intervals.map(iv => ({
    x: toX((iv.from + iv.to) / 2),
    y: toY(iv.frequency ?? 0),
  }));
  const polyPoints = polyMids.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Title */}
      {title && (
        <text x={W / 2} y={16} textAnchor="middle" fontSize="13"
          fontWeight="700" fill="#1e293b" fontFamily="sans-serif">{title}</text>
      )}

      {/* Y axis */}
      <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + plotH} stroke="#94a3b8" strokeWidth="1.5" />
      {/* Y label */}
      {ylabel && (
        <text x={14} y={PAD_T + plotH / 2} textAnchor="middle" fontSize="11"
          fill="#64748b" fontFamily="sans-serif"
          transform={`rotate(-90, 14, ${PAD_T + plotH / 2})`}>{ylabel}</text>
      )}
      {/* Y ticks */}
      {yTicks.map(v => {
        const y = toY(v);
        return (
          <g key={`yt${v}`}>
            <line x1={PAD_L - 4} y1={y} x2={W - PAD_R} y2={y}
              stroke={v === 0 ? "#94a3b8" : "#f1f5f9"} strokeWidth={v === 0 ? 1.5 : 1} />
            <text x={PAD_L - 7} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="sans-serif">{v}</text>
          </g>
        );
      })}

      {/* X axis */}
      <line x1={PAD_L} y1={PAD_T + plotH} x2={W - PAD_R} y2={PAD_T + plotH} stroke="#94a3b8" strokeWidth="1.5" />
      {/* X label */}
      {xlabel && (
        <text x={PAD_L + plotW / 2} y={H - 4} textAnchor="middle" fontSize="11"
          fill="#64748b" fontFamily="sans-serif">{xlabel}</text>
      )}

      {/* Bars (touching — no gap) */}
      {intervals.map((iv, i) => {
        const x1 = toX(iv.from);
        const x2 = toX(iv.to);
        const bW = x2 - x1;
        const bH = ((iv.frequency ?? 0) / yMax) * plotH;
        const bY = toY(iv.frequency ?? 0);
        return (
          <motion.g key={i}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.15, delay: enabled ? i * 0.1 : 0 }}>
            <motion.rect x={x1} y={bY} width={bW} height={bH}
              fill={BAR_COLOR} fillOpacity={0.75}
              stroke={BAR_COLOR} strokeWidth={1.5}
              initial={{ scaleY: enabled ? 0 : 1 }} animate={{ scaleY: 1 }}
              style={{ transformOrigin: `${x1}px ${PAD_T + plotH}px` }}
              transition={{ duration: 0.45, delay: enabled ? i * 0.1 : 0 }} />
            {/* X tick label at bar boundaries */}
            <text x={x1} y={PAD_T + plotH + 16} textAnchor="middle" fontSize="10"
              fill="#334155" fontFamily="sans-serif">{iv.from}</text>
          </motion.g>
        );
      })}
      {/* Last boundary label */}
      <text x={toX(xMax)} y={PAD_T + plotH + 16} textAnchor="middle" fontSize="10"
        fill="#334155" fontFamily="sans-serif">{xMax}</text>

      {/* Frequency polygon */}
      {showFrequencyPolygon && intervals.length > 1 && (
        <motion.polyline
          points={polyPoints}
          fill="none" stroke={POLY_COLOR} strokeWidth={2} strokeLinejoin="round"
          initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: enabled ? intervals.length * 0.1 + 0.3 : 0 }} />
      )}
      {showFrequencyPolygon && polyMids.map((p, i) => (
        <motion.circle key={`pm${i}`} cx={p.x} cy={p.y} r={3.5}
          fill={POLY_COLOR}
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: enabled ? intervals.length * 0.1 + 0.9 : 0 }} />
      ))}
    </svg>
  );
}
