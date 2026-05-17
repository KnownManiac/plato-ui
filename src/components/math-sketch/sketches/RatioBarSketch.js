import React from "react";
import { motion } from "framer-motion";

export default function RatioBarSketch({ block }) {
  const { data, animation } = block;
  const {
    leftLabel = "A", rightLabel = "B",
    leftValue = 1, rightValue = 2,
    unit = ""
  } = data;
  const { enabled = true } = animation || {};

  const W = 480, PAD = 24, BAR_H = 44, GAP = 24;
  const labelW = 90, valAreaW = 110;
  const maxVal = Math.max(leftValue, rightValue);
  // Reserve valAreaW on the right so value+unit text never overflows
  const maxBarW = W - PAD * 2 - labelW - valAreaW;

  const leftBarW = (leftValue / maxVal) * maxBarW;
  const rightBarW = (rightValue / maxVal) * maxBarW;

  const topY = 60, bottomY = topY + BAR_H + GAP;
  const svgH = bottomY + BAR_H + 50;

  return (
    <svg viewBox={`0 0 ${W} ${svgH}`} width="100%" height="100%">
      {/* Labels */}
      <text x={PAD + labelW / 2} y={topY + BAR_H / 2 + 5}
        textAnchor="middle" fontSize="14" fontWeight="bold"
        fill="#3b82f6" fontFamily="sans-serif">{leftLabel}</text>
      <text x={PAD + labelW / 2} y={bottomY + BAR_H / 2 + 5}
        textAnchor="middle" fontSize="14" fontWeight="bold"
        fill="#22c55e" fontFamily="sans-serif">{rightLabel}</text>

      {/* Bars */}
      <motion.rect x={PAD + labelW} y={topY} width={leftBarW} height={BAR_H}
        rx="6" fill="#3b82f6"
        initial={{ scaleX: enabled ? 0 : 1 }}
        animate={{ scaleX: 1 }}
        style={{ transformOrigin: `${PAD + labelW}px 0px` }}
        transition={{ duration: 0.6 }} />
      <motion.rect x={PAD + labelW} y={bottomY} width={rightBarW} height={BAR_H}
        rx="6" fill="#22c55e"
        initial={{ scaleX: enabled ? 0 : 1 }}
        animate={{ scaleX: 1 }}
        style={{ transformOrigin: `${PAD + labelW}px 0px` }}
        transition={{ duration: 0.6, delay: enabled ? 0.3 : 0 }} />

      {/* Value labels — placed after bar end, capped so they never overflow */}
      <motion.text x={PAD + labelW + leftBarW + 10} y={topY + BAR_H / 2 + 1}
        fontSize="13" fontWeight="bold" fill="#3b82f6" fontFamily="sans-serif"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}>
        {leftValue}
      </motion.text>
      {unit && (
        <motion.text x={PAD + labelW + leftBarW + 10} y={topY + BAR_H / 2 + 14}
          fontSize="10" fill="#3b82f6" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}>
          {unit}
        </motion.text>
      )}
      <motion.text x={PAD + labelW + rightBarW + 10} y={bottomY + BAR_H / 2 + 1}
        fontSize="13" fontWeight="bold" fill="#22c55e" fontFamily="sans-serif"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ delay: enabled ? 1.0 : 0 }}>
        {rightValue}
      </motion.text>
      {unit && (
        <motion.text x={PAD + labelW + rightBarW + 10} y={bottomY + BAR_H / 2 + 14}
          fontSize="10" fill="#22c55e" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: enabled ? 1.0 : 0 }}>
          {unit}
        </motion.text>
      )}

      {/* Ratio label */}
      <motion.text x={W / 2} y={svgH - 10}
        textAnchor="middle" fontSize="13" fill="#475569" fontFamily="sans-serif"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ delay: enabled ? 1.2 : 0 }}>
        {leftLabel} : {rightLabel} = {leftValue} : {rightValue}
      </motion.text>

      {/* Tick marks at matching value */}
      {leftValue === rightValue && (
        <line x1={PAD + labelW + leftBarW} y1={topY - 4}
          x2={PAD + labelW + leftBarW} y2={bottomY + BAR_H + 4}
          stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
      )}
    </svg>
  );
}
