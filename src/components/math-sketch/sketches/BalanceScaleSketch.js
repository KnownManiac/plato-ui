import React from "react";
import { motion } from "framer-motion";

export default function BalanceScaleSketch({ block }) {
  const { data, animation } = block;
  const { left = [], right = [] } = data;
  const { enabled = true, highlight = null } = animation || {};

  const cx = 240, beamY = 110, panY = beamY + 40, panW = 110;
  const lx = cx - 145, rx = cx + 35;

  const renderItems = (items, startX) =>
    items.map((item, i) => {
      const x = startX + (i % 3) * 34;
      const y = panY - 36 - Math.floor(i / 3) * 34;
      const isHl = highlight === item.label;
      return (
        <motion.g key={i}
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: i * 0.15 }}>
          <rect x={x} y={y} width={30} height={28} rx="4"
            fill={item.type === "variable" ? "#3b82f6" : "#64748b"}
            stroke={isHl ? "#facc15" : "transparent"} strokeWidth={isHl ? 2 : 0} />
          <text x={x + 15} y={y + 18} textAnchor="middle" fontSize="12" fill="white"
            fontFamily="sans-serif" fontWeight={isHl ? "bold" : "normal"}>{item.label}</text>
        </motion.g>
      );
    });

  return (
    <svg viewBox="0 0 480 240" width="100%" height="100%">
      <line x1={cx} y1={beamY} x2={cx} y2={beamY + 55} stroke="#475569" strokeWidth="4" />
      <line x1={cx - 18} y1={beamY + 55} x2={cx + 18} y2={beamY + 55} stroke="#475569" strokeWidth="4" />
      <polygon points={`${cx},${beamY} ${cx - 10},${beamY + 20} ${cx + 10},${beamY + 20}`} fill="#94a3b8" />

      <motion.line x1={cx - 145} y1={beamY} x2={cx + 145} y2={beamY}
        stroke="#475569" strokeWidth="4"
        initial={{ scaleX: enabled ? 0 : 1 }} animate={{ scaleX: 1 }}
        style={{ transformOrigin: `${cx}px ${beamY}px` }}
        transition={{ duration: 0.5 }} />

      <line x1={lx} y1={beamY} x2={lx} y2={panY} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={lx + panW} y1={beamY} x2={lx + panW} y2={panY} stroke="#94a3b8" strokeWidth="1.5" />
      <rect x={lx} y={panY} width={panW} height={8} rx="2" fill="#94a3b8" />

      <line x1={rx} y1={beamY} x2={rx} y2={panY} stroke="#94a3b8" strokeWidth="1.5" />
      <line x1={rx + panW} y1={beamY} x2={rx + panW} y2={panY} stroke="#94a3b8" strokeWidth="1.5" />
      <rect x={rx} y={panY} width={panW} height={8} rx="2" fill="#94a3b8" />

      {renderItems(left, lx + 4)}
      {renderItems(right, rx + 4)}

      <text x={cx} y={panY + 38} textAnchor="middle" fontSize="22"
        fill="#1e293b" fontFamily="sans-serif" fontWeight="bold">=</text>
    </svg>
  );
}
