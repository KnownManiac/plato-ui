import React from "react";
import { motion } from "framer-motion";

const GROUP_COLORS = ["#3b82f6","#22c55e","#f59e0b","#ef4444","#8b5cf6"];

export default function CountingObjectsSketch({ block }) {
  const { data, animation } = block;
  const { objects = 6, groups = [], highlightObjectIds = [] } = data;
  const { enabled = true } = animation || {};

  const COLS = 5;
  const R = 16, GAP = 10, PAD = 24;
  const cellW = R * 2 + GAP;
  const rows = Math.ceil(objects / COLS);
  const W = Math.min(objects, COLS) * cellW + PAD * 2 - GAP;
  const H = rows * cellW + PAD * 2 - GAP + 36;

  // Map each object index (1-based) to a group color
  const objColor = [];
  let cursor = 0;
  if (groups.length > 0) {
    groups.forEach((g, gi) => {
      const count = typeof g === "object" ? (g.count || 0) : g;
      for (let i = 0; i < count; i++) objColor[cursor++] = GROUP_COLORS[gi % GROUP_COLORS.length];
    });
  }

  const dots = Array.from({ length: objects }, (_, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const cx = PAD + col * cellW + R;
    const cy = PAD + row * cellW + R;
    const color = objColor[i] || "#3b82f6";
    const isHl = highlightObjectIds.includes(i + 1);
    return { cx, cy, color, isHl, delay: i * 0.08 };
  });

  // Group labels below each cluster
  const groupLabels = [];
  if (groups.length > 0) {
    let start = 0;
    groups.forEach((g, gi) => {
      const count = typeof g === "object" ? (g.count || 0) : g;
      const label = typeof g === "object" ? g.label : null;
      if (label) {
        const endIdx = start + count - 1;
        const startCol = (start % COLS);
        const endCol = (endIdx % COLS);
        const row = Math.floor(start / COLS);
        const midX = PAD + ((startCol + endCol) / 2) * cellW + R;
        const labelY = PAD + row * cellW + R * 2 + 18;
        groupLabels.push({ label, midX, labelY, color: GROUP_COLORS[gi % GROUP_COLORS.length] });
      }
      start += count;
    });
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {dots.map((d, i) => (
        <motion.g key={i}
          initial={{ opacity: enabled ? 0 : 1, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: `${d.cx}px ${d.cy}px` }}
          transition={{ duration: 0.3, delay: enabled ? d.delay : 0 }}>
          <circle cx={d.cx} cy={d.cy} r={R} fill={d.color}
            stroke={d.isHl ? "#facc15" : "transparent"} strokeWidth={d.isHl ? 3 : 0} />
          <text x={d.cx} y={d.cy + 5} textAnchor="middle" fontSize="13"
            fill="white" fontFamily="sans-serif" fontWeight="bold">{i + 1}</text>
        </motion.g>
      ))}
      {groupLabels.map((gl, i) => (
        <motion.text key={i} x={gl.midX} y={gl.labelY}
          textAnchor="middle" fontSize="12" fill={gl.color} fontFamily="sans-serif" fontWeight="600"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: enabled ? objects * 0.08 + 0.2 : 0 }}>
          {gl.label}
        </motion.text>
      ))}
    </svg>
  );
}
