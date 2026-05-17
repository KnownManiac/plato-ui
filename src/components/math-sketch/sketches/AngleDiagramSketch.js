import React from "react";
import { motion } from "framer-motion";

const DEG = Math.PI / 180;
const RAY_LEN = 110;

function polarToXY(cx, cy, angleDeg, len) {
  const rad = -angleDeg * DEG; // SVG y-axis is inverted
  return [cx + Math.cos(rad) * len, cy + Math.sin(rad) * len];
}

export default function AngleDiagramSketch({ block }) {
  const { data, animation } = block;
  const { vertex = "O", rays = [], angles = [] } = data;
  const { enabled = true, revealOrder = [], highlight = null } = animation || {};

  const cx = 230, cy = 160;
  const W = 460, H = 280;

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  // Build arc path for an angle between two rays
  const arcPath = (fromAngle, toAngle, r = 32) => {
    const [x1, y1] = polarToXY(cx, cy, fromAngle, r);
    const [x2, y2] = polarToXY(cx, cy, toAngle, r);
    const largeArc = Math.abs(toAngle - fromAngle) > 180 ? 1 : 0;
    const sweep = toAngle > fromAngle ? 0 : 1; // SVG sweep direction
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2}`;
  };

  const rayAngleMap = {};
  rays.forEach(r => { rayAngleMap[r.id] = r.angle; });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Vertex */}
      <circle cx={cx} cy={cy} r="5" fill="#1e293b" />
      <text x={cx - 14} y={cy + 6} fontSize="14" fill="#1e293b" fontFamily="sans-serif" fontWeight="bold">{vertex}</text>

      {/* Rays */}
      {rays.map((ray, i) => {
        const [ex, ey] = polarToXY(cx, cy, ray.angle, RAY_LEN);
        const [lx, ly] = polarToXY(cx, cy, ray.angle, RAY_LEN + 16);
        const isHl = highlight === ray.id;
        return (
          <motion.g key={ray.id}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: delay("rays") + i * 0.25 }}>
            <motion.line x1={cx} y1={cy} x2={ex} y2={ey}
              stroke={isHl ? "#ef4444" : "#1e293b"} strokeWidth={isHl ? 3 : 2}
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: delay("rays") + i * 0.25 }} />
            {ray.label && (
              <text x={lx} y={ly + 5} fontSize="14" fontWeight="bold"
                fill={isHl ? "#ef4444" : "#1e293b"} fontFamily="sans-serif" textAnchor="middle">
                {ray.label}
              </text>
            )}
          </motion.g>
        );
      })}

      {/* Angle arcs and labels */}
      {angles.map((angle, i) => {
        const fromAngle = rayAngleMap[angle.from] ?? 0;
        const toAngle = rayAngleMap[angle.to] ?? 60;
        const midAngle = (fromAngle + toAngle) / 2;
        const [lx, ly] = polarToXY(cx, cy, midAngle, 52);
        const isHl = highlight === angle.id;
        return (
          <motion.g key={angle.id}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: delay(angle.id) || (delay("rays") + rays.length * 0.25 + i * 0.3) }}>
            <path d={arcPath(fromAngle, toAngle, 32)}
              fill="none" stroke={isHl ? "#ef4444" : "#3b82f6"} strokeWidth={isHl ? 2.5 : 2} />
            {angle.label && (
              <text x={lx} y={ly + 5} textAnchor="middle" fontSize="13" fontWeight="bold"
                fill={isHl ? "#ef4444" : "#3b82f6"} fontFamily="sans-serif">
                {angle.label}
              </text>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}
