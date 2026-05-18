import React from "react";
import { motion } from "framer-motion";

// Accept both {x,y} objects and [x,y] arrays from the LLM
function getXY(p) { return Array.isArray(p) ? [p[0], p[1]] : [p.x, p.y]; }

export default function CoordinatePlaneSketch({ block }) {
  const { data, animation } = block;
  const {
    xRange = [-5, 5], yRange = [-5, 5],
    points = [], line = null,
    lines  = [],    // [{ equation, throughPoints, color? }] — multiple lines
    circle = null,  // { cx, cy, r, color? } — data-space coords
    curve  = null,  // { type: "parabola", a, h, k, color? } — y = a(x-h)² + k
  } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const W = 320, H = 320, PAD = 40;
  const [xMin, xMax] = xRange;
  const [yMin, yMax] = yRange;
  const plotW = W - PAD * 2, plotH = H - PAD * 2;

  const toSVG = (x, y) => [
    PAD + ((x - xMin) / (xMax - xMin)) * plotW,
    PAD + ((yMax - y) / (yMax - yMin)) * plotH,
  ];

  const originX = PAD + ((-xMin) / (xMax - xMin)) * plotW;
  const originY = PAD + ((yMax) / (yMax - yMin)) * plotH;

  const delay = (key) => enabled ? Math.max(0, revealOrder.indexOf(key)) * 0.4 : 0;

  // Grid lines
  const xTicks = [], yTicks = [];
  for (let v = Math.ceil(xMin); v <= Math.floor(xMax); v++) xTicks.push(v);
  for (let v = Math.ceil(yMin); v <= Math.floor(yMax); v++) yTicks.push(v);

  // Single line
  let lineEl = null;
  if (line && line.throughPoints && line.throughPoints.length >= 2) {
    const [px1, px2] = line.throughPoints;
    const [x1, y1] = toSVG(...getXY(px1));
    const [x2, y2] = toSVG(...getXY(px2));
    lineEl = { x1, y1, x2, y2, label: line.equation, color: "#22c55e" };
  }

  // Multiple lines
  const lineEls = lines
    .filter(l => l.throughPoints && l.throughPoints.length >= 2)
    .map((l) => {
      const [px1, px2] = l.throughPoints;
      const [x1, y1] = toSVG(...getXY(px1));
      const [x2, y2] = toSVG(...getXY(px2));
      return { x1, y1, x2, y2, label: l.equation, color: l.color || "#22c55e" };
    });

  // Parabola curve — sample points across xRange
  let curvePoints = null;
  if (curve && curve.type === "parabola") {
    const { a = 1, h = 0, k = 0 } = curve;
    const steps = 60;
    const xs = Array.from({ length: steps + 1 }, (_, i) => xMin + (i / steps) * (xMax - xMin));
    curvePoints = xs.map(x => toSVG(x, a * (x - h) ** 2 + k));
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {/* Grid */}
      <motion.g initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: delay("grid") }}>
        {xTicks.map(v => {
          const [sx] = toSVG(v, 0);
          return <line key={`gx${v}`} x1={sx} y1={PAD} x2={sx} y2={H - PAD}
            stroke="#e2e8f0" strokeWidth="1" />;
        })}
        {yTicks.map(v => {
          const [, sy] = toSVG(0, v);
          return <line key={`gy${v}`} x1={PAD} y1={sy} x2={W - PAD} y2={sy}
            stroke="#e2e8f0" strokeWidth="1" />;
        })}
      </motion.g>

      {/* Axes */}
      <motion.g initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delay("axes") || delay("grid") + 0.3 }}>
        {/* X axis */}
        <line x1={PAD} y1={originY} x2={W - PAD} y2={originY} stroke="#1e293b" strokeWidth="2" />
        <polygon points={`${W-PAD},${originY} ${W-PAD-8},${originY-4} ${W-PAD-8},${originY+4}`} fill="#1e293b" />
        <text x={W - PAD + 4} y={originY + 5} fontSize="12" fill="#1e293b" fontFamily="sans-serif">x</text>
        {/* Y axis */}
        <line x1={originX} y1={H - PAD} x2={originX} y2={PAD} stroke="#1e293b" strokeWidth="2" />
        <polygon points={`${originX},${PAD} ${originX-4},${PAD+8} ${originX+4},${PAD+8}`} fill="#1e293b" />
        <text x={originX + 6} y={PAD - 4} fontSize="12" fill="#1e293b" fontFamily="sans-serif">y</text>
        {/* Tick labels */}
        {xTicks.filter(v => v !== 0).map(v => {
          const [sx] = toSVG(v, 0);
          return <text key={v} x={sx} y={originY + 16} textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="sans-serif">{v}</text>;
        })}
        {yTicks.filter(v => v !== 0).map(v => {
          const [, sy] = toSVG(0, v);
          return <text key={v} x={originX - 8} y={sy + 4} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="sans-serif">{v}</text>;
        })}
        <text x={originX - 8} y={originY + 16} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="sans-serif">0</text>
      </motion.g>

      {/* Single line */}
      {lineEl && (
        <motion.line x1={lineEl.x1} y1={lineEl.y1} x2={lineEl.x2} y2={lineEl.y2}
          stroke={lineEl.color} strokeWidth="2"
          initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: delay("line") || delay("axes") + 0.6 }} />
      )}

      {/* Multiple lines */}
      {lineEls.map((l, i) => (
        <motion.line key={`ml${i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke={l.color} strokeWidth="2"
          initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: delay("lines") + i * 0.3 || delay("axes") + 0.6 + i * 0.3 }} />
      ))}
      {lineEls.map((l, i) => l.label && (
        <motion.text key={`mll${i}`} x={W - PAD - 4} y={PAD + 14 + i * 15}
          textAnchor="end" fontSize="11" fill={l.color} fontFamily="sans-serif" fontWeight="bold"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: delay("lines") + i * 0.3 + 0.5 }}>
          {l.label}
        </motion.text>
      ))}

      {/* Parabola curve */}
      {curvePoints && (() => {
        const d = curvePoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
        return (
          <motion.path d={d} fill="none"
            stroke={curve.color || "#8b5cf6"} strokeWidth="2.5"
            initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
            transition={{ duration: 1.0, delay: delay("curve") || delay("axes") + 0.8, ease: "easeInOut" }} />
        );
      })()}

      {/* Points */}
      {points.map((pt, i) => {
        const [sx, sy] = toSVG(pt.x, pt.y);
        return (
          <motion.g key={i}
            initial={{ opacity: enabled ? 0 : 1, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ transformOrigin: `${sx}px ${sy}px` }}
            transition={{ duration: 0.35, delay: delay("points") + i * 0.2 }}>
            <circle cx={sx} cy={sy} r="6" fill="#3b82f6" />
            {pt.label && (
              <text x={sx + 10} y={sy - 8} fontSize="11" fill="#3b82f6"
                fontFamily="sans-serif" fontWeight="bold">{pt.label}</text>
            )}
          </motion.g>
        );
      })}

      {/* Line equation label */}
      {lineEl?.label && (
        <motion.text x={W - PAD - 4} y={PAD + 14} textAnchor="end" fontSize="12"
          fill="#22c55e" fontFamily="sans-serif" fontWeight="bold"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ delay: delay("line") + 0.5 }}>
          {lineEl.label}
        </motion.text>
      )}

      {/* Circle — data-space coords converted to SVG pixels */}
      {circle && (() => {
        const [scx, scy] = toSVG(circle.cx ?? circle.x ?? 0, circle.cy ?? circle.y ?? 0);
        // Radius in data units → SVG pixels (use x-axis scale)
        const sr = (circle.r / ((xMax - xMin) || 1)) * plotW;
        const color = circle.color || "#3b82f6";
        return (
          <motion.circle
            cx={scx} cy={scy} r={sr}
            fill={color} fillOpacity={0.15}
            stroke={color} strokeWidth={2.5}
            initial={{ pathLength: enabled ? 0 : 1 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: delay("circle") || delay("line") + 0.4, ease: "easeInOut" }} />
        );
      })()}
    </svg>
  );
}
