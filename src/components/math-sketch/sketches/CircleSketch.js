import React from "react";
import { motion } from "framer-motion";

const DEG = Math.PI / 180;

// Convert data-space angle (degrees, counter-clockwise from right) to SVG point
function pt(cx, cy, r, angleDeg) {
  return [
    cx + r * Math.cos(angleDeg * DEG),
    cy - r * Math.sin(angleDeg * DEG), // SVG y is flipped
  ];
}

// SVG arc string from startDeg to endDeg (counter-clockwise, math convention)
function arcD(cx, cy, r, startDeg, endDeg) {
  const [x1, y1] = pt(cx, cy, r, startDeg);
  const [x2, y2] = pt(cx, cy, r, endDeg);
  const span = ((endDeg - startDeg) % 360 + 360) % 360;
  const large = span > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}`;
}

// Closed sector path: centre → arc → back to centre
function sectorD(cx, cy, r, startDeg, endDeg) {
  const [x1, y1] = pt(cx, cy, r, startDeg);
  const [x2, y2] = pt(cx, cy, r, endDeg);
  const span = ((endDeg - startDeg) % 360 + 360) % 360;
  const large = span > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2} Z`;
}

export default function CircleSketch({ block }) {
  const { data, animation } = block;
  const {
    radius       = 90,
    fillColor    = "#bfdbfe",
    strokeColor  = "#3b82f6",
    // Everything below is OPT-IN — omit the field and it won't render
    showCenter   = false,
    centerLabel  = null,
    radii        = [],      // [{ angle, label }]  — zero or more radius lines
    sector       = null,    // { startAngle, endAngle, fillColor, showAngleArc, angleLabel }
    showDiameter = false,
    diameterLabel = null,
    arc          = null,    // { startAngle, endAngle, color, label }
    chords       = [],      // [{ startAngle, endAngle, label? }]
    tangents     = [],      // [{ angle, label? }] — tangent line at that point on circle
    label        = null,
  } = data;
  const { enabled = true, revealOrder = [] } = animation || {};

  const W = 340, H = 300;
  const cx = W / 2, cy = H / 2 - 8;
  const r = Math.min(radius, 120);

  // Delay helper: use revealOrder position if key present, else use provided fallback
  const d = (key, fallback = 0) => {
    if (!enabled) return 0;
    const idx = revealOrder.indexOf(key);
    return idx >= 0 ? idx * 0.45 : fallback;
  };

  const circleDelay = d("circle", 0);
  const radiiDelay  = d("radii",  circleDelay + 0.65);
  const sectorDelay = d("sector", radiiDelay  + 0.25);
  const arcDelay    = d("arc",    circleDelay + 0.65);
  const labelDelay  = d("label",  Math.max(sectorDelay, arcDelay) + 0.4);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">

      {/* ── Sector fill (rendered first so circle stroke sits on top) ── */}
      {sector && (
        <motion.path
          d={sectorD(cx, cy, r, sector.startAngle ?? 0, sector.endAngle ?? 90)}
          fill={sector.fillColor || "#fde68a"} opacity={0}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.45, delay: sectorDelay }} />
      )}

      {/* ── Main circle ── */}
      <motion.circle
        cx={cx} cy={cy} r={r}
        fill={fillColor} fillOpacity={sector ? 0 : 0.25}
        stroke={strokeColor} strokeWidth={2.5}
        initial={{ pathLength: enabled ? 0 : 1 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.0, delay: circleDelay, ease: "easeInOut" }} />

      {/* ── Diameter ── */}
      {showDiameter && (
        <g>
          <motion.line
            x1={cx - r} y1={cy} x2={cx + r} y2={cy}
            stroke={strokeColor} strokeWidth={2}
            initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: radiiDelay, ease: "easeInOut" }} />
          {diameterLabel && (
            <motion.text x={cx} y={cy - 10}
              textAnchor="middle" fontSize="13" fontFamily="sans-serif"
              fontStyle="italic" fontWeight="bold" fill={strokeColor}
              initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: radiiDelay + 0.45 }}>
              {diameterLabel}
            </motion.text>
          )}
        </g>
      )}

      {/* ── Radius lines ── */}
      {radii.map((rad, i) => {
        const angle = rad.angle ?? 0;
        const [rx, ry] = pt(cx, cy, r, angle);
        // Label nudged perpendicular to the radius at its midpoint
        const [mlx, mly] = pt(cx, cy, r * 0.52, angle);
        const perpX =  Math.sin(angle * DEG) * 13;
        const perpY =  Math.cos(angle * DEG) * 13;
        return (
          <g key={`rad${i}`}>
            <motion.line x1={cx} y1={cy} x2={rx} y2={ry}
              stroke={strokeColor} strokeWidth={2}
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: radiiDelay + i * 0.2, ease: "easeInOut" }} />
            {rad.label && (
              <motion.text
                x={mlx + perpX} y={mly - perpY + 4}
                textAnchor="middle" fontSize="13" fontFamily="sans-serif"
                fontStyle="italic" fontWeight="bold" fill={strokeColor}
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: radiiDelay + i * 0.2 + 0.3 }}>
                {rad.label}
              </motion.text>
            )}
          </g>
        );
      })}

      {/* ── Sector angle arc + label ── */}
      {sector?.showAngleArc && (() => {
        const arcR = Math.min(r * 0.28, 28);
        const midAngle = ((sector.startAngle ?? 0) + (sector.endAngle ?? 90)) / 2;
        const [lx, ly] = pt(cx, cy, Math.min(r * 0.44, 42), midAngle);
        return (
          <g>
            <motion.path
              d={arcD(cx, cy, arcR, sector.startAngle ?? 0, sector.endAngle ?? 90)}
              fill="none" stroke="#f59e0b" strokeWidth={1.8}
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: sectorDelay + 0.35 }} />
            {sector.angleLabel && (
              <motion.text x={lx} y={ly + 4}
                textAnchor="middle" fontSize="12" fontFamily="sans-serif"
                fontWeight="bold" fill="#f59e0b"
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: sectorDelay + 0.6 }}>
                {sector.angleLabel}
              </motion.text>
            )}
          </g>
        );
      })()}

      {/* ── Arc highlight (portion of circumference) ── */}
      {arc && (() => {
        const midAngle = ((arc.startAngle ?? 0) + (arc.endAngle ?? 90)) / 2;
        const [lx, ly] = pt(cx, cy, r + 20, midAngle);
        return (
          <g>
            <motion.path
              d={arcD(cx, cy, r, arc.startAngle ?? 0, arc.endAngle ?? 90)}
              fill="none" stroke={arc.color || "#ef4444"}
              strokeWidth={4} strokeLinecap="round"
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: arcDelay, ease: "easeInOut" }} />
            {arc.label && (
              <motion.text x={lx} y={ly + 4}
                textAnchor="middle" fontSize="12" fontFamily="sans-serif"
                fontWeight="bold" fill={arc.color || "#ef4444"}
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: arcDelay + 0.55 }}>
                {arc.label}
              </motion.text>
            )}
          </g>
        );
      })()}

      {/* ── Chords ── */}
      {chords.map((chord, i) => {
        const [cx1, cy1] = pt(cx, cy, r, chord.startAngle ?? 0);
        const [cx2, cy2] = pt(cx, cy, r, chord.endAngle ?? 90);
        const midAngle = ((chord.startAngle ?? 0) + (chord.endAngle ?? 90)) / 2;
        const [lx, ly] = pt(cx, cy, r * 0.5, midAngle);
        return (
          <g key={`chord${i}`}>
            <motion.line x1={cx1} y1={cy1} x2={cx2} y2={cy2}
              stroke="#8b5cf6" strokeWidth={2}
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: radiiDelay + i * 0.2, ease: "easeInOut" }} />
            {chord.label && (
              <motion.text x={lx} y={ly + 4} textAnchor="middle" fontSize="12"
                fontFamily="sans-serif" fontWeight="bold" fill="#8b5cf6"
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: radiiDelay + i * 0.2 + 0.35 }}>
                {chord.label}
              </motion.text>
            )}
          </g>
        );
      })}

      {/* ── Tangents ── */}
      {tangents.map((tan, i) => {
        // Tangent at angle θ: touches circle at pt(θ), direction = perpendicular to radius
        const θRad = (tan.angle ?? 0) * DEG;
        const [tx, ty] = pt(cx, cy, r, tan.angle ?? 0);
        // Tangent direction (perpendicular to radius in SVG: rotate radius 90°)
        const dirX = Math.sin(θRad);   // perpendicular to (cos θ, -sin θ) in SVG
        const dirY = Math.cos(θRad);
        const len = r * 0.8;
        const t1x = tx - dirX * len, t1y = ty - dirY * len;
        const t2x = tx + dirX * len, t2y = ty + dirY * len;
        return (
          <g key={`tan${i}`}>
            <motion.line x1={t1x} y1={t1y} x2={t2x} y2={t2y}
              stroke="#22c55e" strokeWidth={2}
              initial={{ pathLength: enabled ? 0 : 1 }} animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: radiiDelay + i * 0.2, ease: "easeInOut" }} />
            {tan.label && (
              <motion.text x={t2x + 8} y={t2y + 4} textAnchor="start" fontSize="12"
                fontFamily="sans-serif" fontWeight="bold" fill="#22c55e"
                initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: radiiDelay + i * 0.2 + 0.35 }}>
                {tan.label}
              </motion.text>
            )}
          </g>
        );
      })}

      {/* ── Center dot ── */}
      {showCenter && (
        <motion.circle cx={cx} cy={cy} r={4} fill={strokeColor}
          initial={{ opacity: enabled ? 0 : 1, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          transition={{ duration: 0.25, delay: radiiDelay }} />
      )}

      {/* ── Center label ── */}
      {showCenter && centerLabel && (
        <motion.text x={cx - 14} y={cy + 16}
          textAnchor="middle" fontSize="13" fontFamily="sans-serif"
          fontWeight="bold" fill="#1e293b"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: radiiDelay + 0.2 }}>
          {centerLabel}
        </motion.text>
      )}

      {/* ── Bottom caption ── */}
      {label && (
        <motion.text x={W / 2} y={H - 6}
          textAnchor="middle" fontSize="13" fontFamily="sans-serif"
          fontWeight="600" fill="#475569"
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: labelDelay }}>
          {label}
        </motion.text>
      )}
    </svg>
  );
}
