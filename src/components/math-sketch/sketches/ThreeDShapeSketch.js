import React from "react";
import { motion } from "framer-motion";

const FILL   = "#bfdbfe";
const STROKE = "#3b82f6";
const DARK   = "#1e40af";
const DASHED = "6 4";

export default function ThreeDShapeSketch({ block }) {
  const { data, animation } = block;
  const { shape = "cylinder", labels = {}, showFormula = false } = data;
  const { enabled = true } = animation || {};

  const W = 340, H = 300;
  const cx = W / 2, cy = H / 2 - 10;

  const fade = (delay) => ({
    initial: { opacity: enabled ? 0 : 1 },
    animate: { opacity: 1 },
    transition: { duration: 0.4, delay: enabled ? delay : 0 },
  });

  const draw = (delay) => ({
    initial: { pathLength: enabled ? 0 : 1 },
    animate: { pathLength: 1 },
    transition: { duration: 0.55, delay: enabled ? delay : 0, ease: "easeInOut" },
  });

  // ── Cylinder ──────────────────────────────────────────────────────────────
  if (shape === "cylinder") {
    const rX = 65, rY = 20, h = 110;
    const topCy = cy - h / 2, botCy = cy + h / 2;
    const formula = "V = πr²h   |   SA = 2πr² + 2πrh";
    return (
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* Body */}
        <motion.rect x={cx - rX} y={topCy} width={rX * 2} height={h}
          fill={FILL} fillOpacity={0.5} stroke={STROKE} strokeWidth={2}
          {...draw(0)} />
        {/* Bottom ellipse (solid) */}
        <motion.ellipse cx={cx} cy={botCy} rx={rX} ry={rY}
          fill={FILL} stroke={STROKE} strokeWidth={2} {...draw(0.3)} />
        {/* Top ellipse */}
        <motion.ellipse cx={cx} cy={topCy} rx={rX} ry={rY}
          fill={FILL} fillOpacity={0.9} stroke={STROKE} strokeWidth={2} {...draw(0.5)} />
        {/* Height line */}
        <motion.line x1={cx + rX + 14} y1={topCy} x2={cx + rX + 14} y2={botCy}
          stroke={DARK} strokeWidth={1.5} strokeDasharray={DASHED} {...draw(0.7)} />
        {/* Labels */}
        {labels.height && <motion.text x={cx + rX + 24} y={cy + 4} textAnchor="start"
          fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(1.0)}>{labels.height}</motion.text>}
        {labels.radius && (
          <>
            <motion.line x1={cx} y1={topCy} x2={cx + rX} y2={topCy}
              stroke={DARK} strokeWidth={1.5} strokeDasharray={DASHED} {...draw(0.8)} />
            <motion.text x={cx + rX / 2} y={topCy - 8} textAnchor="middle"
              fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(1.1)}>{labels.radius}</motion.text>
          </>
        )}
        {showFormula && <motion.text x={W / 2} y={H - 8} textAnchor="middle"
          fontSize="11" fill="#475569" fontFamily="sans-serif" {...fade(1.3)}>{formula}</motion.text>}
      </svg>
    );
  }

  // ── Cone ──────────────────────────────────────────────────────────────────
  if (shape === "cone") {
    const rX = 65, rY = 20, h = 115;
    const tipY = cy - h / 2, baseY = cy + h / 2;
    const formula = "V = ⅓πr²h   |   SA = πr² + πrl";
    return (
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <motion.path d={`M ${cx} ${tipY} L ${cx - rX} ${baseY} L ${cx + rX} ${baseY} Z`}
          fill={FILL} fillOpacity={0.5} stroke={STROKE} strokeWidth={2} {...draw(0)} />
        <motion.ellipse cx={cx} cy={baseY} rx={rX} ry={rY}
          fill={FILL} stroke={STROKE} strokeWidth={2} {...draw(0.4)} />
        {/* Height */}
        <motion.line x1={cx} y1={tipY} x2={cx} y2={baseY}
          stroke={DARK} strokeWidth={1.5} strokeDasharray={DASHED} {...draw(0.6)} />
        {labels.height && <motion.text x={cx + 8} y={cy + 4} textAnchor="start"
          fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(0.9)}>{labels.height}</motion.text>}
        {labels.radius && (
          <>
            <motion.line x1={cx} y1={baseY} x2={cx + rX} y2={baseY}
              stroke={DARK} strokeWidth={1.5} strokeDasharray={DASHED} {...draw(0.7)} />
            <motion.text x={cx + rX / 2} y={baseY + 18} textAnchor="middle"
              fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(1.0)}>{labels.radius}</motion.text>
          </>
        )}
        {labels.slantHeight && (
          <motion.text x={cx - rX / 2 - 12} y={cy + 10} textAnchor="end"
            fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(1.1)}>{labels.slantHeight}</motion.text>
        )}
        {showFormula && <motion.text x={W / 2} y={H - 8} textAnchor="middle"
          fontSize="11" fill="#475569" fontFamily="sans-serif" {...fade(1.3)}>{formula}</motion.text>}
      </svg>
    );
  }

  // ── Sphere ────────────────────────────────────────────────────────────────
  if (shape === "sphere") {
    const r = 90;
    const formula = "V = (4/3)πr³   |   SA = 4πr²";
    return (
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <motion.circle cx={cx} cy={cy} r={r}
          fill={FILL} fillOpacity={0.45} stroke={STROKE} strokeWidth={2.5}
          initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0, ease: "easeInOut" }} />
        {/* Equator ellipse */}
        <motion.ellipse cx={cx} cy={cy} rx={r} ry={r * 0.28}
          fill="none" stroke={STROKE} strokeWidth={1.5} strokeDasharray={DASHED} {...draw(0.7)} />
        {/* Radius */}
        {labels.radius && (
          <>
            <motion.line x1={cx} y1={cy} x2={cx + r} y2={cy}
              stroke={DARK} strokeWidth={1.5} strokeDasharray={DASHED} {...draw(0.85)} />
            <motion.text x={cx + r / 2} y={cy - 8} textAnchor="middle"
              fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(1.1)}>{labels.radius}</motion.text>
          </>
        )}
        {showFormula && <motion.text x={W / 2} y={H - 8} textAnchor="middle"
          fontSize="11" fill="#475569" fontFamily="sans-serif" {...fade(1.3)}>{formula}</motion.text>}
      </svg>
    );
  }

  // ── Cuboid ────────────────────────────────────────────────────────────────
  if (shape === "cuboid") {
    const w = 120, h = 80, d = 40; // depth offset
    const x0 = cx - w / 2, y0 = cy - h / 2;
    const formula = "V = l × w × h   |   SA = 2(lw + wh + lh)";
    return (
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* Front face */}
        <motion.rect x={x0} y={y0} width={w} height={h}
          fill={FILL} fillOpacity={0.5} stroke={STROKE} strokeWidth={2} {...draw(0)} />
        {/* Top face */}
        <motion.polygon points={`${x0},${y0} ${x0+d},${y0-d} ${x0+w+d},${y0-d} ${x0+w},${y0}`}
          fill={FILL} fillOpacity={0.75} stroke={STROKE} strokeWidth={2} {...draw(0.3)} />
        {/* Right face */}
        <motion.polygon points={`${x0+w},${y0} ${x0+w+d},${y0-d} ${x0+w+d},${y0+h-d} ${x0+w},${y0+h}`}
          fill={FILL} fillOpacity={0.6} stroke={STROKE} strokeWidth={2} {...draw(0.5)} />
        {/* Hidden back edges */}
        <line x1={x0} y1={y0+h} x2={x0+d} y2={y0+h-d} stroke={STROKE} strokeWidth={1} strokeDasharray={DASHED} />
        <line x1={x0+d} y1={y0-d} x2={x0+d} y2={y0+h-d} stroke={STROKE} strokeWidth={1} strokeDasharray={DASHED} />
        <line x1={x0+d} y1={y0+h-d} x2={x0+w+d} y2={y0+h-d} stroke={STROKE} strokeWidth={1} strokeDasharray={DASHED} />
        {/* Labels */}
        {labels.length && <motion.text x={cx} y={y0+h+18} textAnchor="middle"
          fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(0.8)}>{labels.length}</motion.text>}
        {labels.width && <motion.text x={x0+w+d/2+8} y={y0-d/2+4} textAnchor="start"
          fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(0.9)}>{labels.width}</motion.text>}
        {labels.height && <motion.text x={x0-8} y={cy+4} textAnchor="end"
          fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(1.0)}>{labels.height}</motion.text>}
        {showFormula && <motion.text x={W / 2} y={H - 8} textAnchor="middle"
          fontSize="11" fill="#475569" fontFamily="sans-serif" {...fade(1.3)}>{formula}</motion.text>}
      </svg>
    );
  }

  // ── Triangular Prism ──────────────────────────────────────────────────────
  const w = 110, h = 80, d = 36;
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const tipX = cx, tipY = cy - h / 2 - 35;
  const formula = "V = ½ × b × h × l";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Front triangular face */}
      <motion.polygon points={`${x0},${y0+h} ${x0+w},${y0+h} ${tipX},${tipY}`}
        fill={FILL} fillOpacity={0.5} stroke={STROKE} strokeWidth={2} {...draw(0)} />
      {/* Back triangular face (offset) */}
      <line x1={x0+d} y1={y0+h-d} x2={x0+w+d} y2={y0+h-d} stroke={STROKE} strokeWidth={1.5} strokeDasharray={DASHED} />
      <line x1={x0+d} y1={y0+h-d} x2={tipX+d} y2={tipY-d} stroke={STROKE} strokeWidth={1.5} strokeDasharray={DASHED} />
      <line x1={x0+w+d} y1={y0+h-d} x2={tipX+d} y2={tipY-d} stroke={STROKE} strokeWidth={1.5} strokeDasharray={DASHED} />
      {/* Connecting edges */}
      <motion.line x1={x0} y1={y0+h} x2={x0+d} y2={y0+h-d} stroke={STROKE} strokeWidth={2} {...draw(0.3)} />
      <motion.line x1={x0+w} y1={y0+h} x2={x0+w+d} y2={y0+h-d} stroke={STROKE} strokeWidth={2} {...draw(0.35)} />
      <motion.line x1={tipX} y1={tipY} x2={tipX+d} y2={tipY-d} stroke={STROKE} strokeWidth={2} {...draw(0.4)} />
      {labels.length && <motion.text x={cx + d / 2 + w / 2 + 8} y={y0 + h / 2 - d / 2}
        textAnchor="start" fontSize="13" fontStyle="italic" fontWeight="bold" fill={DARK} fontFamily="sans-serif" {...fade(0.9)}>{labels.length}</motion.text>}
      {showFormula && <motion.text x={W / 2} y={H - 8} textAnchor="middle"
        fontSize="11" fill="#475569" fontFamily="sans-serif" {...fade(1.3)}>{formula}</motion.text>}
    </svg>
  );
}
