import React from "react";
import { motion } from "framer-motion";

const STROKE = "#3b82f6";
const DARK   = "#1e293b";
const ARC_COLOR = "#f59e0b";

export default function HeightsDistancesSketch({ block }) {
  const { data, animation } = block;
  const {
    type           = "elevation",  // "elevation" | "depression"
    angle          = 45,
    baseLabel      = "d",
    heightLabel    = "h",
    hypotLabel     = "",
    objectLabel    = "Tower",
    observerLabel  = "A",
    showTrigRatio  = false,
    angleLabel     = "θ",
  } = data;
  const { enabled = true } = animation || {};

  const W = 380, H = 300;
  const PAD_L = 50, PAD_B = 55, PAD_T = 40;

  // Right-angle vertex is bottom-right for elevation, top-right for depression
  const isElev = type === "elevation";

  // Ground level = bottom of diagram
  const groundY = H - PAD_B;
  const baseLen = 200;
  const bX = PAD_L;           // observer position x
  const cX = bX + baseLen;    // base of object
  const heightPx = Math.round(baseLen * Math.tan((angle * Math.PI) / 180));
  const clampedH = Math.min(heightPx, groundY - PAD_T - 20);

  // Three vertices
  // Elevation: A (observer, ground left) — B (foot of object, ground right) — top of object
  // Depression: observer at top-left — object at ground right — right-angle at ground directly below observer
  let A, B, C; // A = observer, B = right-angle vertex, C = object top/bottom
  if (isElev) {
    A = { x: bX, y: groundY };
    B = { x: cX, y: groundY };
    C = { x: cX, y: groundY - clampedH };
  } else {
    // Depression: observer at top-left, looking DOWN at object on ground
    A = { x: bX, y: groundY - clampedH };
    B = { x: bX, y: groundY };
    C = { x: cX, y: groundY };
  }

  const fade = (d) => ({
    initial: { opacity: enabled ? 0 : 1 },
    animate: { opacity: 1 },
    transition: { duration: 0.35, delay: enabled ? d : 0 },
  });
  const drawLine = (d) => ({
    initial: { pathLength: enabled ? 0 : 1 },
    animate: { pathLength: 1 },
    transition: { duration: 0.55, delay: enabled ? d : 0, ease: "easeInOut" },
  });

  // Angle arc at A
  const arcAngleDeg = isElev ? angle : angle;
  const arcR = 32;
  // In SVG: A.x,A.y is the vertex. The base goes right (0°), hypot goes at +angle (elevation) or -angle (depression) from horizontal.
  const baseAngleSVG = 0; // horizontal right
  const hypotAngleSVG = isElev ? -arcAngleDeg : arcAngleDeg; // SVG y-down
  const arcStartDeg = isElev ? hypotAngleSVG : 0;
  const arcEndDeg   = isElev ? 0 : hypotAngleSVG;
  const arcSpan = Math.abs(arcEndDeg - arcStartDeg);
  const arcLarge = arcSpan > 180 ? 1 : 0;
  const arcSweep = isElev ? 0 : 1; // clockwise for depression
  const arcX1 = A.x + arcR * Math.cos(arcStartDeg * Math.PI / 180);
  const arcY1 = A.y + arcR * Math.sin(arcStartDeg * Math.PI / 180);
  const arcX2 = A.x + arcR * Math.cos(arcEndDeg * Math.PI / 180);
  const arcY2 = A.y + arcR * Math.sin(arcEndDeg * Math.PI / 180);

  // Trig ratio label
  const trigLabels = {
    sin: `sin ${angleLabel} = ${heightLabel}/${hypotLabel || "hyp"}`,
    cos: `cos ${angleLabel} = ${baseLabel}/${hypotLabel || "hyp"}`,
    tan: `tan ${angleLabel} = ${heightLabel}/${baseLabel}`,
  };

  // Right-angle box at B
  const boxSize = 10;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Ground line */}
      <line x1={PAD_L - 20} y1={groundY} x2={W - 20} y2={groundY}
        stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4 3" />

      {/* Horizontal dashed line from observer (for depression) */}
      {!isElev && (
        <motion.line x1={A.x} y1={A.y} x2={A.x + baseLen + 40} y2={A.y}
          stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 3" {...drawLine(0)} />
      )}

      {/* Base (horizontal) */}
      <motion.line x1={A.x} y1={isElev ? A.y : B.y} x2={B.x} y2={isElev ? A.y : B.y}
        stroke={STROKE} strokeWidth={2.5} {...drawLine(0)} />

      {/* Vertical side */}
      <motion.line x1={B.x} y1={B.y} x2={C.x} y2={C.y}
        stroke={STROKE} strokeWidth={2.5} {...drawLine(0.3)} />

      {/* Hypotenuse (line of sight) */}
      <motion.line x1={A.x} y1={A.y} x2={C.x} y2={C.y}
        stroke="#ef4444" strokeWidth={2.5} {...drawLine(0.6)} />

      {/* Right angle box at B */}
      <rect x={B.x - boxSize} y={B.y - boxSize} width={boxSize} height={boxSize}
        fill="none" stroke={DARK} strokeWidth={1.5} />

      {/* Angle arc at A */}
      <motion.path
        d={`M ${arcX1} ${arcY1} A ${arcR} ${arcR} 0 ${arcLarge} ${arcSweep} ${arcX2} ${arcY2}`}
        fill="none" stroke={ARC_COLOR} strokeWidth={1.8}
        {...drawLine(0.9)} />

      {/* Labels */}
      {/* Base label */}
      {baseLabel && (
        <motion.text
          x={(A.x + (isElev ? A.x + baseLen : C.x)) / 2}
          y={groundY + (isElev ? 20 : 20)}
          textAnchor="middle" fontSize="13" fontStyle="italic" fontWeight="bold"
          fill={DARK} fontFamily="sans-serif" {...fade(0.15)}>
          {baseLabel}
        </motion.text>
      )}
      {/* Height label */}
      {heightLabel && (
        <motion.text
          x={B.x + (isElev ? 16 : -16)}
          y={(B.y + C.y) / 2 + 4}
          textAnchor={isElev ? "start" : "end"} fontSize="13"
          fontStyle="italic" fontWeight="bold"
          fill={DARK} fontFamily="sans-serif" {...fade(0.4)}>
          {heightLabel}
        </motion.text>
      )}
      {/* Hypotenuse label */}
      {hypotLabel && (
        <motion.text
          x={(A.x + C.x) / 2 - 14}
          y={(A.y + C.y) / 2}
          textAnchor="end" fontSize="13" fontStyle="italic" fontWeight="bold"
          fill="#ef4444" fontFamily="sans-serif" {...fade(0.75)}>
          {hypotLabel}
        </motion.text>
      )}
      {/* Angle label */}
      {angleLabel && (
        <motion.text
          x={A.x + arcR + 10}
          y={isElev ? A.y - arcR / 2 - 4 : A.y + arcR / 2 + 14}
          textAnchor="start" fontSize="13" fontWeight="bold"
          fill={ARC_COLOR} fontFamily="sans-serif" {...fade(1.0)}>
          {angleLabel}
        </motion.text>
      )}
      {/* Observer label */}
      {observerLabel && (
        <motion.text x={A.x - 12} y={A.y + (isElev ? 18 : -8)}
          textAnchor="end" fontSize="13" fontWeight="bold"
          fill={DARK} fontFamily="sans-serif" {...fade(0)}>
          {observerLabel}
        </motion.text>
      )}
      {/* Object label */}
      {objectLabel && (
        <motion.text x={C.x + (isElev ? 10 : 10)} y={C.y + (isElev ? -6 : 18)}
          textAnchor="start" fontSize="12" fontWeight="bold"
          fill={DARK} fontFamily="sans-serif" {...fade(0.35)}>
          {objectLabel}
        </motion.text>
      )}

      {/* Trig ratio */}
      {showTrigRatio && (
        <motion.text x={W / 2} y={H - 8} textAnchor="middle"
          fontSize="11" fill="#475569" fontFamily="sans-serif" {...fade(1.3)}>
          {trigLabels.tan}
        </motion.text>
      )}
    </svg>
  );
}
