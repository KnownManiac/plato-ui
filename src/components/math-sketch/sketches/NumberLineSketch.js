import React from "react";
import { motion } from "framer-motion";

export default function NumberLineSketch({ block }) {
  const { data, animation } = block;
  const { min = -5, max = 5, tickStep = 1, points = [], arrows = [] } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const W = 480, H = 140, axY = 70, pad = 50;
  const toX = (v) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  const ticks = [];
  for (let v = min; v <= max; v += tickStep) ticks.push(v);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <motion.line x1={pad} y1={axY} x2={W - pad} y2={axY}
        stroke="#1e293b" strokeWidth="2" fill="none"
        initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: delay("axis") }} />
      <motion.polygon
        points={`${W - pad},${axY} ${W - pad - 8},${axY - 4} ${W - pad - 8},${axY + 4}`}
        fill="#1e293b"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ delay: delay("axis") + 0.5 }} />

      {ticks.map((v) => (
        <motion.g key={v}
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: delay("ticks") }}>
          <line x1={toX(v)} y1={axY - 6} x2={toX(v)} y2={axY + 6} stroke="#1e293b" strokeWidth="1.5" />
          <text x={toX(v)} y={axY + 20} textAnchor="middle" fontSize="12" fill="#1e293b" fontFamily="sans-serif">{v}</text>
        </motion.g>
      ))}

      {points.map((pt) => (
        <motion.g key={pt.value}
          initial={{ opacity: enabled ? 0 : 1, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: `${toX(pt.value)}px ${axY}px` }}
          transition={{ duration: 0.4, delay: delay(`point_${pt.value}`) }}>
          <circle cx={toX(pt.value)} cy={axY} r="7" fill="#3b82f6" />
          <text x={toX(pt.value)} y={axY - 14} textAnchor="middle" fontSize="13"
            fill="#3b82f6" fontFamily="sans-serif" fontWeight="bold">{pt.label}</text>
        </motion.g>
      ))}

      {arrows.map((arr, i) => {
        const x1 = toX(arr.from), x2 = toX(arr.to);
        const dir = x2 > x1 ? 1 : -1;
        const arrY = axY - 22;
        return (
          <motion.g key={i}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: delay(`arrow_${arr.label}`) }}>
            <line x1={x1} y1={arrY} x2={x2 - dir * 8} y2={arrY} stroke="#ef4444" strokeWidth="2" />
            <polygon
              points={`${x2},${arrY} ${x2 - dir * 8},${arrY - 4} ${x2 - dir * 8},${arrY + 4}`}
              fill="#ef4444" />
            {arr.label && (
              <text x={(x1 + x2) / 2} y={arrY - 8} textAnchor="middle" fontSize="12"
                fill="#ef4444" fontFamily="sans-serif" fontWeight="bold">{arr.label}</text>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}
