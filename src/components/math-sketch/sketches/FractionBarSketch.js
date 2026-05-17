import React from "react";
import { motion } from "framer-motion";

function Bar({ x, y, numerator, denominator, label, enabled, delayBase }) {
  const W = 360, H = 52, PAD = 0;
  const partW = W / denominator;

  return (
    <g>
      {/* Outline */}
      <motion.rect x={x} y={y} width={W} height={H} rx="4"
        fill="none" stroke="#64748b" strokeWidth="2"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: delayBase }} />
      {/* Shaded parts */}
      {Array.from({ length: numerator }, (_, i) => (
        <motion.rect key={i}
          x={x + i * partW + 1} y={y + 1} width={partW - 2} height={H - 2}
          rx="3" fill="#3b82f6"
          initial={{ scaleX: enabled ? 0 : 1 }}
          animate={{ scaleX: 1 }}
          style={{ transformOrigin: `${x + i * partW + 1}px ${y}px` }}
          transition={{ duration: 0.35, delay: delayBase + 0.3 + i * 0.08 }} />
      ))}
      {/* Divider lines */}
      {Array.from({ length: denominator - 1 }, (_, i) => (
        <motion.line key={i}
          x1={x + (i + 1) * partW} y1={y} x2={x + (i + 1) * partW} y2={y + H}
          stroke="#94a3b8" strokeWidth="1.5"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: delayBase + 0.2 }} />
      ))}
      {/* Label */}
      {label && (
        <motion.text x={x + W + 14} y={y + H / 2 + 5}
          fontSize="16" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: delayBase + 0.6 }}>
          {label}
        </motion.text>
      )}
      {/* Numerator / denominator fraction annotation */}
      <motion.text x={x - 36} y={y + H / 2 - 2}
        fontSize="13" fill="#1e293b" fontFamily="sans-serif" textAnchor="middle"
        initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: delayBase + 0.5 }}>
        {numerator}/{denominator}
      </motion.text>
    </g>
  );
}

export default function FractionBarSketch({ block }) {
  const { data, animation } = block;
  const { numerator = 1, denominator = 4, label = "", compareBar } = data;
  const { enabled = true } = animation || {};

  const hasCompare = !!compareBar;
  const svgH = hasCompare ? 200 : 130;

  return (
    <svg viewBox={`0 0 460 ${svgH}`} width="100%" height="100%">
      <text x="50" y="28" fontSize="14" fill="#64748b" fontFamily="sans-serif">Main bar</text>
      <Bar x={50} y={40} numerator={numerator} denominator={denominator}
        label={label} enabled={enabled} delayBase={0} />

      {hasCompare && (
        <>
          <text x="50" y={130} fontSize="14" fill="#64748b" fontFamily="sans-serif">Compare</text>
          <Bar x={50} y={142} numerator={compareBar.numerator} denominator={compareBar.denominator}
            label={compareBar.label || ""} enabled={enabled} delayBase={0.8} />
        </>
      )}
    </svg>
  );
}
