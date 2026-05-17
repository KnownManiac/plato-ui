import React from "react";
import { motion } from "framer-motion";

const BLOCK_SIZE = 36; // size of one unit square inside a hundred block
const UNIT_SIZE = 10;
const BAR_W = 10, BAR_H = BLOCK_SIZE;

export default function PlaceValueBlocksSketch({ block }) {
  const { data, animation } = block;
  const { hundreds = 0, tens = 0, ones = 0, label = "" } = data;
  const { enabled = true } = animation || {};

  const PAD = 24;
  const colGap = 30;

  // Hundreds column: 10×10 grid of small squares
  const HBLOCK = BLOCK_SIZE;           // each hundred is 36×36 with a 5×5 internal grid
  const hundredW = HBLOCK + 4;
  const hundredsX = PAD;

  // Tens column: tall bar 10px wide × 36px tall
  const TEN_W = 14, TEN_H = 44;
  const tensX = PAD + (hundreds > 0 ? hundreds * (hundredW + 6) + colGap : 0);

  // Ones column: small squares 10×10
  const ONE_W = 14;
  const onesX = tensX + (tens > 0 ? tens * (TEN_W + 4) + colGap : 0);

  const svgW = onesX + Math.max(1, ones) * (ONE_W + 4) + PAD;
  const svgH = 120 + (label ? 28 : 0);

  const baseY = 60;

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} width="100%" height="100%">
      {/* Column headers */}
      {hundreds > 0 && (
        <text x={PAD + (hundreds * (hundredW + 6)) / 2} y={20}
          textAnchor="middle" fontSize="12" fill="#475569" fontFamily="sans-serif">Hundreds</text>
      )}
      {tens > 0 && (
        <text x={tensX + (tens * (TEN_W + 4)) / 2} y={20}
          textAnchor="middle" fontSize="12" fill="#475569" fontFamily="sans-serif">Tens</text>
      )}
      {ones > 0 && (
        <text x={onesX + (ones * (ONE_W + 4)) / 2} y={20}
          textAnchor="middle" fontSize="12" fill="#475569" fontFamily="sans-serif">Ones</text>
      )}

      {/* Hundreds */}
      {Array.from({ length: hundreds }, (_, hi) => {
        const x = hundredsX + hi * (hundredW + 6);
        return (
          <motion.g key={hi}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: enabled ? hi * 0.15 : 0 }}>
            <rect x={x} y={baseY - HBLOCK} width={HBLOCK} height={HBLOCK}
              fill="#bfdbfe" stroke="#3b82f6" strokeWidth="1.5" rx="2" />
            {/* Internal 5×5 grid dots */}
            {Array.from({ length: 25 }, (_, di) => {
              const dc = di % 5, dr = Math.floor(di / 5);
              const dotR = 2;
              const dotX = x + 4 + dc * ((HBLOCK - 8) / 4);
              const dotY = baseY - HBLOCK + 4 + dr * ((HBLOCK - 8) / 4);
              return <circle key={di} cx={dotX} cy={dotY} r={dotR} fill="#3b82f6" opacity="0.6" />;
            })}
          </motion.g>
        );
      })}

      {/* Tens */}
      {Array.from({ length: tens }, (_, ti) => {
        const x = tensX + ti * (TEN_W + 4);
        return (
          <motion.g key={ti}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: enabled ? (hundreds * 0.15 + ti * 0.1) : 0 }}>
            <rect x={x} y={baseY - TEN_H} width={TEN_W} height={TEN_H}
              fill="#bbf7d0" stroke="#22c55e" strokeWidth="1.5" rx="2" />
            {Array.from({ length: 10 }, (_, di) => (
              <line key={di} x1={x + 2} y1={baseY - TEN_H + 2 + di * (TEN_H - 4) / 9}
                x2={x + TEN_W - 2} y2={baseY - TEN_H + 2 + di * (TEN_H - 4) / 9}
                stroke="#22c55e" strokeWidth="0.8" opacity="0.6" />
            ))}
          </motion.g>
        );
      })}

      {/* Ones */}
      {Array.from({ length: ones }, (_, oi) => {
        const x = onesX + oi * (ONE_W + 4);
        return (
          <motion.rect key={oi}
            x={x} y={baseY - ONE_W} width={ONE_W} height={ONE_W}
            fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" rx="2"
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: enabled ? (hundreds * 0.15 + tens * 0.1 + oi * 0.08) : 0 }} />
        );
      })}

      {/* Baseline */}
      <line x1={PAD - 4} y1={baseY + 2} x2={svgW - PAD + 4} y2={baseY + 2}
        stroke="#94a3b8" strokeWidth="1.5" />

      {/* Value labels */}
      {hundreds > 0 && (
        <text x={hundredsX + hundreds * (hundredW + 6) / 2} y={baseY + 18}
          textAnchor="middle" fontSize="13" fontWeight="bold" fill="#3b82f6" fontFamily="sans-serif">
          {hundreds * 100}
        </text>
      )}
      {tens > 0 && (
        <text x={tensX + tens * (TEN_W + 4) / 2} y={baseY + 18}
          textAnchor="middle" fontSize="13" fontWeight="bold" fill="#22c55e" fontFamily="sans-serif">
          {tens * 10}
        </text>
      )}
      {ones > 0 && (
        <text x={onesX + ones * (ONE_W + 4) / 2} y={baseY + 18}
          textAnchor="middle" fontSize="13" fontWeight="bold" fill="#f59e0b" fontFamily="sans-serif">
          {ones}
        </text>
      )}

      {label && (
        <text x={svgW / 2} y={svgH - 6}
          textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e293b" fontFamily="sans-serif">
          {label}
        </text>
      )}
    </svg>
  );
}
