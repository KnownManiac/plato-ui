import React from "react";
import { motion } from "framer-motion";

function wrapItems(items, maxPer = 4) {
  return items.slice(0, maxPer).join(", ");
}

export default function VennDiagramSketch({ block }) {
  const { data, animation } = block;
  const {
    setA    = "Set A",
    setB    = "Set B",
    onlyA   = [],
    onlyB   = [],
    both    = [],
    neither = [],
    title   = null,
  } = data;
  const { enabled = true } = animation || {};

  const W = 400, H = 280;
  const cx = W / 2, cy = H / 2 + (title ? 8 : 0);
  const r = 90;
  const offset = 52;  // how much circles overlap

  const cxA = cx - offset;
  const cxB = cx + offset;

  const fade = (d) => ({
    initial: { opacity: enabled ? 0 : 1 },
    animate: { opacity: 1 },
    transition: { duration: 0.4, delay: enabled ? d : 0 },
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Title */}
      {title && (
        <text x={cx} y={18} textAnchor="middle" fontSize="13"
          fontWeight="700" fill="#1e293b" fontFamily="sans-serif">{title}</text>
      )}

      {/* Circle A */}
      <motion.circle cx={cxA} cy={cy} r={r}
        fill="#bfdbfe" fillOpacity={0.4} stroke="#3b82f6" strokeWidth={2.5}
        initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: 0, ease: "easeInOut" }} />

      {/* Circle B */}
      <motion.circle cx={cxB} cy={cy} r={r}
        fill="#bbf7d0" fillOpacity={0.4} stroke="#22c55e" strokeWidth={2.5}
        initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: enabled ? 0.2 : 0, ease: "easeInOut" }} />

      {/* Set labels */}
      <motion.text x={cxA - r + 14} y={cy - r - 10}
        textAnchor="start" fontSize="13" fontWeight="700" fill="#3b82f6" fontFamily="sans-serif"
        {...fade(0.5)}>{setA}</motion.text>
      <motion.text x={cxB + r - 14} y={cy - r - 10}
        textAnchor="end" fontSize="13" fontWeight="700" fill="#22c55e" fontFamily="sans-serif"
        {...fade(0.6)}>{setB}</motion.text>

      {/* Only A items */}
      {onlyA.length > 0 && (
        <motion.text x={cxA - offset / 2 - 10} y={cy + 4}
          textAnchor="middle" fontSize="11" fill="#1e40af" fontFamily="sans-serif"
          {...fade(0.8)}>
          {wrapItems(onlyA)}
        </motion.text>
      )}

      {/* Both items (intersection) */}
      {both.length > 0 && (
        <motion.text x={cx} y={cy + 4}
          textAnchor="middle" fontSize="11" fill="#374151" fontWeight="bold" fontFamily="sans-serif"
          {...fade(0.9)}>
          {wrapItems(both)}
        </motion.text>
      )}

      {/* Only B items */}
      {onlyB.length > 0 && (
        <motion.text x={cxB + offset / 2 + 10} y={cy + 4}
          textAnchor="middle" fontSize="11" fill="#166534" fontFamily="sans-serif"
          {...fade(1.0)}>
          {wrapItems(onlyB)}
        </motion.text>
      )}

      {/* Neither items (outside both circles) */}
      {neither.length > 0 && (
        <motion.text x={cx} y={H - 14}
          textAnchor="middle" fontSize="10" fill="#94a3b8" fontFamily="sans-serif"
          {...fade(1.1)}>
          Neither: {wrapItems(neither)}
        </motion.text>
      )}
    </svg>
  );
}
