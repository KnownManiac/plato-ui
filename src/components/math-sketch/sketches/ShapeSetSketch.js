import React from "react";
import { motion } from "framer-motion";

const SHAPE_COLORS = ["#3b82f6","#22c55e","#f59e0b","#ef4444","#8b5cf6","#ec4899","#0ea5e9","#14b8a6"];

/** Draw a single shape as SVG path/element centred at (cx,cy) with given size. */
function ShapeIcon({ shape, cx, cy, size, color, highlighted, delay, enabled }) {
  const r = size / 2;
  const hl = highlighted;
  const stroke = hl ? "#facc15" : color;
  const sw = hl ? 3 : 2;
  const fill = hl ? color : color + "33"; // transparent fill unless highlighted

  const pts = (n, offsetDeg = 0) =>
    Array.from({ length: n }, (_, i) => {
      const a = (offsetDeg - 90 + (i * 360) / n) * Math.PI / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }).map(p => p.join(",")).join(" ");

  const anim = {
    initial: { opacity: enabled ? 0 : 1, scale: 0.6 },
    animate: { opacity: 1, scale: 1 },
    style: { transformOrigin: `${cx}px ${cy}px` },
    transition: { duration: 0.4, delay },
  };

  switch (shape) {
    case "circle":
      return <motion.circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "square":
      return <motion.rect x={cx-r} y={cy-r} width={size} height={size} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "rectangle":
      return <motion.rect x={cx-r} y={cy-r*0.6} width={size} height={size*0.6} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "triangle":
      return <motion.polygon points={pts(3)} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "pentagon":
      return <motion.polygon points={pts(5)} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "hexagon":
      return <motion.polygon points={pts(6, 30)} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "rhombus":
      return <motion.polygon
        points={`${cx},${cy-r} ${cx+r},${cy} ${cx},${cy+r} ${cx-r},${cy}`}
        fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "trapezoid":
      return <motion.polygon
        points={`${cx-r*0.55},${cy-r*0.55} ${cx+r*0.55},${cy-r*0.55} ${cx+r},${cy+r*0.55} ${cx-r},${cy+r*0.55}`}
        fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "parallelogram":
      return <motion.polygon
        points={`${cx-r*0.5},${cy-r*0.55} ${cx+r},${cy-r*0.55} ${cx+r*0.5},${cy+r*0.55} ${cx-r},${cy+r*0.55}`}
        fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "star":
      return <motion.polygon
        points={Array.from({length:10},(_,i)=>{
          const a=(i*36-90)*Math.PI/180;
          const rad=i%2===0?r:r*0.45;
          return `${cx+rad*Math.cos(a)},${cy+rad*Math.sin(a)}`;
        }).join(" ")}
        fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    case "octagon":
      return <motion.polygon points={pts(8, 22.5)} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
    default:
      return <motion.circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={sw} {...anim} />;
  }
}

export default function ShapeSetSketch({ block }) {
  const { data, animation } = block;
  const {
    shapes = ["circle","square","triangle","rectangle"],
    labels = [],
    highlightShape = null,
    columns = null,  // override auto-layout
  } = data;
  const { enabled = true } = animation || {};

  const n = shapes.length;
  const COLS = columns || Math.min(n, 4);
  const ROWS = Math.ceil(n / COLS);
  const CELL = 90, PAD = 24, SHAPE_R = 28;
  const W = COLS * CELL + PAD * 2;
  const H = ROWS * (CELL + 24) + PAD * 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {shapes.map((shape, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const cx = PAD + col * CELL + CELL / 2;
        const cy = PAD + row * (CELL + 24) + CELL / 2 - 8;
        const color = SHAPE_COLORS[i % SHAPE_COLORS.length];
        const highlighted = highlightShape === shape || highlightShape === i;
        const lbl = labels[i] || shape.charAt(0).toUpperCase() + shape.slice(1);

        return (
          <g key={i}>
            <ShapeIcon
              shape={shape} cx={cx} cy={cy} size={SHAPE_R * 2}
              color={color} highlighted={highlighted}
              delay={enabled ? i * 0.15 : 0} enabled={enabled} />
            <motion.text x={cx} y={cy + SHAPE_R + 18}
              textAnchor="middle" fontSize="12" fontFamily="sans-serif"
              fill={highlighted ? "#ef4444" : "#334155"}
              fontWeight={highlighted ? "bold" : "normal"}
              initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: enabled ? i * 0.15 + 0.25 : 0 }}>
              {lbl}
            </motion.text>
          </g>
        );
      })}
    </svg>
  );
}
