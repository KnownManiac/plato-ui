import React from "react";
import { motion } from "framer-motion";

const BAR_COLORS = ["#3b82f6","#22c55e","#f59e0b","#ef4444","#8b5cf6","#ec4899"];

export default function BarChartSketch({ block }) {
  const { data, animation } = block;
  const {
    categories = [], values = [], yMax: yMaxProp, label = "",
    groups = [],          // [{label, values: [N, N, ...]}, ...] for grouped bar chart
    seriesLabels = [],    // ["Series A", "Series B"]
    seriesColors = [],    // optional color overrides
  } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  // ── Grouped bar chart ────────────────────────────────────────────────────
  if (groups.length > 0) {
    const nGroups  = groups.length;
    const nSeries  = Math.max(...groups.map(g => (g.values || []).length), 1);
    const allVals  = groups.flatMap(g => g.values || []);
    const yMaxG    = yMaxProp || Math.ceil(Math.max(...allVals, 1) * 1.2);

    const W = 400, H = 260, PAD_L = 50, PAD_B = 55, PAD_T = 30, PAD_R = 20;
    const plotW = W - PAD_L - PAD_R;
    const plotH = H - PAD_T - PAD_B;

    const groupW = plotW / nGroups;
    const barW   = (groupW * 0.75) / nSeries;
    const barGap = groupW * 0.25 / (nSeries + 1);

    const toY = (v) => PAD_T + plotH - (v / yMaxG) * plotH;

    const yStep  = Math.ceil(yMaxG / 5);
    const yTicks = [];
    for (let v = 0; v <= yMaxG; v += yStep) yTicks.push(v);

    const colors = Array.from({ length: nSeries }, (_, i) =>
      (seriesColors[i] || BAR_COLORS[i % BAR_COLORS.length]));

    return (
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + plotH} stroke="#94a3b8" strokeWidth="1.5" />
        {yTicks.map(v => {
          const y = toY(v);
          return (
            <g key={v}>
              <line x1={PAD_L - 4} y1={y} x2={W - PAD_R} y2={y} stroke={v === 0 ? "#94a3b8" : "#f1f5f9"} strokeWidth={v === 0 ? 1.5 : 1} />
              <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="sans-serif">{v}</text>
            </g>
          );
        })}
        <line x1={PAD_L} y1={PAD_T + plotH} x2={W - PAD_R} y2={PAD_T + plotH} stroke="#94a3b8" strokeWidth="1.5" />

        {groups.map((grp, gi) => {
          const groupX = PAD_L + gi * groupW;
          return (
            <g key={`grp${gi}`}>
              {(grp.values || []).map((v, si) => {
                const x = groupX + barGap * (si + 1) + barW * si;
                const barH = (v / yMaxG) * plotH;
                const y = toY(v);
                return (
                  <motion.g key={si}
                    initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: enabled ? gi * 0.15 + si * 0.08 : 0 }}>
                    <motion.rect x={x} y={y} width={barW} height={barH}
                      rx="3" fill={colors[si]}
                      initial={{ scaleY: enabled ? 0 : 1 }} animate={{ scaleY: 1 }}
                      style={{ transformOrigin: `${x}px ${PAD_T + plotH}px` }}
                      transition={{ duration: 0.5, delay: enabled ? gi * 0.15 + si * 0.08 : 0 }} />
                    <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize="10"
                      fontWeight="bold" fill={colors[si]} fontFamily="sans-serif">{v}</text>
                  </motion.g>
                );
              })}
              {/* Group label */}
              <text x={groupX + groupW / 2} y={PAD_T + plotH + 18} textAnchor="middle"
                fontSize="10" fill="#334155" fontFamily="sans-serif">{grp.label || ""}</text>
            </g>
          );
        })}

        {/* Legend */}
        {seriesLabels.length > 0 && seriesLabels.map((sl, si) => (
          <g key={`leg${si}`}>
            <rect x={W - PAD_R - 90} y={PAD_T + si * 16} width={10} height={10} rx="2" fill={colors[si]} />
            <text x={W - PAD_R - 76} y={PAD_T + si * 16 + 9} fontSize="10" fill="#334155" fontFamily="sans-serif">{sl}</text>
          </g>
        ))}

        {label && <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="#64748b" fontFamily="sans-serif">{label}</text>}
      </svg>
    );
  }

  // ── Simple bar chart (original) ───────────────────────────────────────────

  const W = 400, H = 240, PAD_L = 50, PAD_B = 50, PAD_T = 30, PAD_R = 20;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const yMax = yMaxProp || Math.ceil(Math.max(...values, 1) * 1.2);

  const n = categories.length;
  const barW = (plotW / n) * 0.6;
  const barGap = plotW / n;

  const toY = (v) => PAD_T + plotH - (v / yMax) * plotH;

  // Y axis ticks (5 steps)
  const yTicks = [];
  const step = Math.ceil(yMax / 5);
  for (let v = 0; v <= yMax; v += step) yTicks.push(v);

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Y axis */}
      <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + plotH} stroke="#94a3b8" strokeWidth="1.5" />
      {yTicks.map(v => {
        const y = toY(v);
        return (
          <g key={v}>
            <line x1={PAD_L - 4} y1={y} x2={PAD_L} y2={y} stroke="#94a3b8" strokeWidth="1.5" />
            <line x1={PAD_L} y1={y} x2={W - PAD_R} y2={y} stroke="#f1f5f9" strokeWidth="1" />
            <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize="11"
              fill="#64748b" fontFamily="sans-serif">{v}</text>
          </g>
        );
      })}

      {/* X axis */}
      <line x1={PAD_L} y1={PAD_T + plotH} x2={W - PAD_R} y2={PAD_T + plotH} stroke="#94a3b8" strokeWidth="1.5" />

      {/* Bars */}
      {values.map((v, i) => {
        const barH = (v / yMax) * plotH;
        const x = PAD_L + i * barGap + (barGap - barW) / 2;
        const y = toY(v);
        return (
          <motion.g key={i}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: enabled ? delay("bars") + i * 0.12 : 0 }}>
            <motion.rect x={x} y={y} width={barW} height={barH}
              rx="3" fill={BAR_COLORS[i % BAR_COLORS.length]}
              initial={{ scaleY: enabled ? 0 : 1 }}
              animate={{ scaleY: 1 }}
              style={{ transformOrigin: `${x}px ${PAD_T + plotH}px` }}
              transition={{ duration: 0.5, delay: enabled ? delay("bars") + i * 0.12 : 0 }} />
            {/* Value label on top */}
            <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11"
              fontWeight="bold" fill={BAR_COLORS[i % BAR_COLORS.length]} fontFamily="sans-serif">
              {v}
            </text>
            {/* Category label below x axis */}
            <text x={x + barW / 2} y={PAD_T + plotH + 18} textAnchor="middle" fontSize="11"
              fill="#334155" fontFamily="sans-serif">
              {categories[i] || ""}
            </text>
          </motion.g>
        );
      })}

      {/* Chart label */}
      {label && (
        <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="12"
          fill="#64748b" fontFamily="sans-serif">{label}</text>
      )}
    </svg>
  );
}
