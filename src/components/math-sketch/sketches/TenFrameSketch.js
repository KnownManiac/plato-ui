import React from "react";
import { motion } from "framer-motion";

export default function TenFrameSketch({ block }) {
  const { data, animation } = block;
  const { totalCells = 10, filledCells = 0, highlightCells = [], label = "" } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const COLS = 5, ROWS = 2;
  const CW = 56, CH = 56, PAD = 24, GAP = 4;
  const frameW = COLS * CW + (COLS - 1) * GAP + PAD * 2;
  const frameH = ROWS * CH + (ROWS - 1) * GAP + PAD * 2 + (label ? 36 : 0);

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.5 : 0;

  const cells = Array.from({ length: totalCells }, (_, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = PAD + col * (CW + GAP);
    const y = PAD + row * (CH + GAP);
    const idx = i + 1;
    const filled = idx <= filledCells;
    const highlighted = highlightCells.includes(idx);
    return { x, y, filled, highlighted, idx };
  });

  return (
    <svg viewBox={`0 0 ${frameW} ${frameH}`} width="100%" height="100%">
      {/* Frame border */}
      <motion.rect x={PAD - 4} y={PAD - 4}
        width={COLS * CW + (COLS - 1) * GAP + 8} height={ROWS * CH + (ROWS - 1) * GAP + 8}
        rx="6" fill="none" stroke="#94a3b8" strokeWidth="2"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: delay("frame") }} />

      {cells.map((cell) => (
        <motion.g key={cell.idx}>
          {/* Cell background */}
          <motion.rect x={cell.x} y={cell.y} width={CW} height={CH} rx="4"
            fill={cell.highlighted ? "#fef9c3" : "#f1f5f9"}
            stroke={cell.highlighted ? "#facc15" : "#cbd5e1"} strokeWidth={cell.highlighted ? 2 : 1}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay("frame") + 0.1 }} />
          {/* Filled dot */}
          {cell.filled && (
            <motion.circle
              cx={cell.x + CW / 2} cy={cell.y + CH / 2} r={CW * 0.33}
              fill={cell.highlighted ? "#fbbf24" : "#ef4444"}
              initial={{ opacity: enabled ? 0 : 1, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ transformOrigin: `${cell.x + CW / 2}px ${cell.y + CH / 2}px` }}
              transition={{ duration: 0.3, delay: delay("filledCells") + (cell.idx - 1) * 0.07 }} />
          )}
          {/* Highlight ring on empty highlighted cells */}
          {!cell.filled && cell.highlighted && (
            <motion.circle
              cx={cell.x + CW / 2} cy={cell.y + CH / 2} r={CW * 0.33}
              fill="none" stroke="#facc15" strokeWidth="2.5" strokeDasharray="4 3"
              initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: delay("highlightCells") }} />
          )}
        </motion.g>
      ))}

      {label && (
        <motion.text x={frameW / 2} y={frameH - 8}
          textAnchor="middle" fontSize="15" fontWeight="bold"
          fill="#1e293b" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: delay("label") || 1.0 }}>
          {label}
        </motion.text>
      )}
    </svg>
  );
}
