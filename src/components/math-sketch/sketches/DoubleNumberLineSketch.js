import React from "react";
import { motion } from "framer-motion";

export default function DoubleNumberLineSketch({ block }) {
  const { data, animation } = block;
  const {
    topLabel = "", bottomLabel = "",
    topTicks = [], bottomTicks = [],
    highlightPair = null
  } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const W = 460, PAD = 60, AXIS_GAP = 70;
  const topY = 90, bottomY = topY + AXIS_GAP;
  const axisW = W - PAD * 2;
  const ticks = Math.max(topTicks.length, bottomTicks.length);
  const tickSpacing = ticks > 1 ? axisW / (ticks - 1) : axisW;

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  const lineAnim = (d) => ({
    initial: { pathLength: enabled ? 0 : 1 },
    animate: { pathLength: 1 },
    transition: { duration: 0.5, delay: d }
  });

  return (
    <svg viewBox={`0 0 ${W} ${topY + AXIS_GAP + 60}`} width="100%" height="100%">
      {/* Axis labels */}
      <motion.text x={PAD} y={topY - 18} fontSize="13" fontWeight="600"
        fill="#1e293b" fontFamily="sans-serif"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ delay: delay("axisTop") }}>
        {topLabel}
      </motion.text>
      <motion.text x={PAD} y={bottomY + 30} fontSize="13" fontWeight="600"
        fill="#1e293b" fontFamily="sans-serif"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ delay: delay("axisBottom") }}>
        {bottomLabel}
      </motion.text>

      {/* Top axis */}
      <motion.line x1={PAD} y1={topY} x2={W - PAD} y2={topY}
        stroke="#1e293b" strokeWidth="2" {...lineAnim(delay("axisTop"))} />
      {/* Bottom axis */}
      <motion.line x1={PAD} y1={bottomY} x2={W - PAD} y2={bottomY}
        stroke="#1e293b" strokeWidth="2" {...lineAnim(delay("axisBottom") + 0.2)} />

      {/* Tick pairs */}
      {topTicks.map((tv, i) => {
        const x = PAD + i * tickSpacing;
        const bv = bottomTicks[i] ?? "";
        const isHl = highlightPair && (highlightPair[0] === i || highlightPair[1] === i);
        const color = isHl ? "#ef4444" : "#1e293b";
        const tickDelay = enabled ? delay("tickPairs") + i * 0.12 : 0;
        return (
          <motion.g key={i}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: tickDelay }}>
            {/* Connector line between axes */}
            <line x1={x} y1={topY} x2={x} y2={bottomY}
              stroke={color} strokeWidth={isHl ? 2 : 1} strokeDasharray={isHl ? "" : "4 3"} opacity="0.6" />
            {/* Top tick + label */}
            <line x1={x} y1={topY - 6} x2={x} y2={topY + 6} stroke={color} strokeWidth="2" />
            <text x={x} y={topY - 12} textAnchor="middle" fontSize="12"
              fill={color} fontFamily="sans-serif" fontWeight={isHl ? "bold" : "normal"}>{tv}</text>
            {/* Bottom tick + label */}
            <line x1={x} y1={bottomY - 6} x2={x} y2={bottomY + 6} stroke={color} strokeWidth="2" />
            <text x={x} y={bottomY + 20} textAnchor="middle" fontSize="12"
              fill={color} fontFamily="sans-serif" fontWeight={isHl ? "bold" : "normal"}>{bv}</text>
          </motion.g>
        );
      })}

      {/* Highlight pair emphasis */}
      {highlightPair && topTicks[highlightPair[0]] !== undefined && (
        <motion.g
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: enabled ? delay("highlightPair") || 1.2 : 0 }}>
          <circle cx={PAD + highlightPair[0] * tickSpacing} cy={topY} r="6" fill="#ef4444" />
          <circle cx={PAD + (highlightPair[1] ?? highlightPair[0]) * tickSpacing} cy={bottomY} r="6" fill="#ef4444" />
        </motion.g>
      )}
    </svg>
  );
}
