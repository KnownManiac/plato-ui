import React from "react";
import { motion } from "framer-motion";

function mid(p1, p2) { return [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2]; }

export default function RightTriangleSketch({ block }) {
  const { data, animation } = block;
  const { points = {}, labels = {}, showRightAngle = false } = data;
  const { enabled = true, revealOrder = [], highlight = null } = animation || {};

  const rawA = points.A || [100, 240];
  const rawB = points.B || [100, 80];
  const rawC = points.C || [380, 240];

  // Auto-scale when LLM gives unit/cm coords instead of SVG pixel coords
  const VW = 480, VH = 320, VPAD = 55;
  const allRaw = [rawA, rawB, rawC];
  const xMin = Math.min(...allRaw.map(p => p[0]));
  const xMax = Math.max(...allRaw.map(p => p[0]));
  const yMin = Math.min(...allRaw.map(p => p[1]));
  const yMax = Math.max(...allRaw.map(p => p[1]));
  const needsScale = xMax < 60 || yMax < 60;

  function normalise([x, y]) {
    if (!needsScale) return [x, y];
    const rawW = xMax - xMin || 1, rawH = yMax - yMin || 1;
    const targetW = VW - VPAD * 2, targetH = VH - VPAD * 2;
    const scale = Math.min(targetW / rawW, targetH / rawH);
    const offX = VPAD + (targetW - rawW * scale) / 2;
    const offY = VPAD + (targetH - rawH * scale) / 2;
    return [offX + (x - xMin) * scale, offY + (y - yMin) * scale];
  }

  const A = normalise(rawA);
  const B = normalise(rawB);
  const C = normalise(rawC);

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;
  const hl = (key) => highlight === key;

  const lineAnim = (key) => ({
    initial: { pathLength: enabled ? 0 : 1 },
    animate: { pathLength: 1 },
    transition: { duration: 0.6, delay: delay(key), ease: "easeInOut" },
  });
  const lblAnim = (key) => ({
    initial: { opacity: enabled ? 0 : 1 },
    animate: { opacity: 1 },
    transition: { duration: 0.4, delay: delay(key) + 0.3 },
  });

  const stroke = (key) => hl(key) ? "#facc15" : "#1e293b";
  const sw = (key) => hl(key) ? 4 : 2;

  const [abM, acM, bcM] = [mid(A, B), mid(A, C), mid(B, C)];
  const box = 15;

  return (
    <svg viewBox="0 0 480 320" width="100%" height="100%">
      <motion.line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]}
        stroke={stroke("AB")} strokeWidth={sw("AB")} fill="none" {...lineAnim("AB")} />
      <motion.line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]}
        stroke={stroke("AC")} strokeWidth={sw("AC")} fill="none" {...lineAnim("AC")} />
      <motion.line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]}
        stroke={stroke("BC")} strokeWidth={sw("BC")} fill="none" {...lineAnim("BC")} />

      {showRightAngle && (
        <motion.path
          d={`M${A[0]} ${A[1] - box}L${A[0] + box} ${A[1] - box}L${A[0] + box} ${A[1]}`}
          fill="none" stroke={stroke("angleA")} strokeWidth="2"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: delay("angleA") }}
        />
      )}

      {labels.AB && (
        <motion.text x={abM[0] - 22} y={abM[1]} fontSize="14" fill={stroke("AB")}
          fontFamily="sans-serif" {...lblAnim("AB")}>{labels.AB}</motion.text>
      )}
      {labels.AC && (
        <motion.text x={acM[0]} y={acM[1] + 20} fontSize="14" fill={stroke("AC")}
          fontFamily="sans-serif" textAnchor="middle" {...lblAnim("AC")}>{labels.AC}</motion.text>
      )}
      {labels.BC && (
        <motion.text x={bcM[0] + 8} y={bcM[1] - 8} fontSize="14" fill={stroke("BC")}
          fontFamily="sans-serif" fontWeight={hl("BC") ? "bold" : "normal"} {...lblAnim("BC")}>{labels.BC}</motion.text>
      )}
      {labels.angleA && (
        <motion.text x={A[0] + 20} y={A[1] - 5} fontSize="13" fill={stroke("angleA")}
          fontFamily="sans-serif" {...lblAnim("angleA")}>{labels.angleA}</motion.text>
      )}
    </svg>
  );
}
