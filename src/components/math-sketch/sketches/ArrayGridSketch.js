import React from "react";
import { motion } from "framer-motion";

export default function ArrayGridSketch({ block }) {
  const { data, animation } = block;
  const { rows = 3, columns = 4, rowLabel = "", columnLabel = "", cellLabelMode = "none" } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const DOT_R = 10, GAP = 14, PAD = 48;
  const cellW = DOT_R * 2 + GAP;
  const W = columns * cellW + PAD * 2;
  const H = rows * cellW + PAD * 2 + 30;

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const cx = PAD + c * cellW + DOT_R;
      const cy = PAD + r * cellW + DOT_R;
      const d = enabled
        ? delay("cells") + r * (columns * 0.06) + c * 0.06
        : 0;
      dots.push({ cx, cy, r, c, delay: d });
    }
  }

  const total = rows * columns;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Column label */}
      {columnLabel && (
        <motion.text x={PAD + (columns * cellW) / 2} y={26}
          textAnchor="middle" fontSize="13" fill="#475569" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: delay("columns") }}>
          {columnLabel}
        </motion.text>
      )}

      {/* Row label */}
      {rowLabel && (
        <motion.text
          x={14} y={PAD + (rows * cellW) / 2}
          textAnchor="middle" fontSize="13" fill="#475569" fontFamily="sans-serif"
          transform={`rotate(-90, 14, ${PAD + (rows * cellW) / 2})`}
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: delay("rows") }}>
          {rowLabel}
        </motion.text>
      )}

      {/* Row highlight strips (reveal row by row) */}
      {Array.from({ length: rows }, (_, r) => (
        <motion.rect key={r}
          x={PAD - DOT_R - 4} y={PAD + r * cellW - DOT_R - 4}
          width={columns * cellW + 8} height={DOT_R * 2 + 8}
          rx="6" fill={`hsl(${210 + r * 25},80%,94%)`}
          initial={{ scaleX: enabled ? 0 : 1 }}
          animate={{ scaleX: 1 }}
          style={{ transformOrigin: `${PAD - DOT_R - 4}px 0px` }}
          transition={{ duration: 0.35, delay: enabled ? delay("rows") + r * 0.2 : 0 }} />
      ))}

      {/* Dots */}
      {dots.map((d, i) => (
        <motion.circle key={i} cx={d.cx} cy={d.cy} r={DOT_R}
          fill="#3b82f6"
          initial={{ opacity: enabled ? 0 : 1, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: `${d.cx}px ${d.cy}px` }}
          transition={{ duration: 0.25, delay: d.delay }} />
      ))}

      {/* Total label */}
      {cellLabelMode !== "none" && (
        <motion.text x={W / 2} y={H - 8}
          textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: delay("cells") + rows * columns * 0.06 + 0.3 }}>
          Total = {total}
        </motion.text>
      )}
    </svg>
  );
}
