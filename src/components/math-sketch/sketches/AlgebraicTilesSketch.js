import React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { motion } from "framer-motion";

const COLORS = {
  a2:  { fill: "#bfdbfe", stroke: "#3b82f6" },
  ab:  { fill: "#bbf7d0", stroke: "#22c55e" },
  b2:  { fill: "#fde68a", stroke: "#f59e0b" },
  neg: { fill: "#fecaca", stroke: "#ef4444" },
};

function khtml(latex) {
  try { return katex.renderToString(latex, { throwOnError: false, displayMode: false }); }
  catch { return latex; }
}

function Tile({ x, y, w, h, color, labelLatex, labelColor, delay, enabled }) {
  const fSize = Math.min(w, h) > 60 ? 15 : 11;
  return (
    <motion.g
      initial={{ opacity: enabled ? 0 : 1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: enabled ? delay : 0 }}>
      <rect x={x} y={y} width={w} height={h}
        fill={color.fill} stroke={color.stroke} strokeWidth={1.5} rx={2} />
      {labelLatex && (
        <foreignObject x={x + 2} y={y + h / 2 - fSize - 4} width={w - 4} height={fSize * 2 + 8}>
          <div
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              height: "100%", fontSize: `${fSize}px`,
              color: labelColor || color.stroke, fontWeight: "bold", overflow: "visible",
            }}
            dangerouslySetInnerHTML={{ __html: khtml(labelLatex) }}
          />
        </foreignObject>
      )}
    </motion.g>
  );
}

export default function AlgebraicTilesSketch({ block }) {
  const { data, animation } = block;
  const {
    identity     = "(a+b)^2",
    a            = "x",
    b            = "3",
    showExpansion = true,
  } = data;
  const { enabled = true } = animation || {};

  const W = 380, H = 300;
  const aSize = 120;
  const bSize = 50;
  const gap   = 6;

  const totalW = aSize + gap + bSize;
  const totalH = aSize + gap + bSize;
  const ox = (W - totalW) / 2;
  const oy = (H - totalH) / 2 - (showExpansion ? 16 : 0);

  let tiles = [];
  let expansionLatex = "";

  if (identity === "(a+b)^2") {
    tiles = [
      { x: ox,               y: oy,               w: aSize, h: aSize, color: COLORS.a2,  labelLatex: `${a}^{2}`,   delay: 0 },
      { x: ox + aSize + gap, y: oy,               w: bSize, h: aSize, color: COLORS.ab,  labelLatex: `${a}${b}`,   delay: 0.15 },
      { x: ox,               y: oy + aSize + gap, w: aSize, h: bSize, color: COLORS.ab,  labelLatex: `${a}${b}`,   delay: 0.3 },
      { x: ox + aSize + gap, y: oy + aSize + gap, w: bSize, h: bSize, color: COLORS.b2,  labelLatex: `${b}^{2}`,   delay: 0.45 },
    ];
    expansionLatex = `(${a}+${b})^{2} = ${a}^{2} + 2${a}${b} + ${b}^{2}`;
  } else if (identity === "(a-b)^2") {
    tiles = [
      { x: ox,               y: oy,               w: aSize, h: aSize, color: COLORS.a2,  labelLatex: `${a}^{2}`,   delay: 0 },
      { x: ox + aSize + gap, y: oy,               w: bSize, h: aSize, color: COLORS.neg, labelLatex: `-${a}${b}`,  delay: 0.15 },
      { x: ox,               y: oy + aSize + gap, w: aSize, h: bSize, color: COLORS.neg, labelLatex: `-${a}${b}`,  delay: 0.3 },
      { x: ox + aSize + gap, y: oy + aSize + gap, w: bSize, h: bSize, color: COLORS.b2,  labelLatex: `${b}^{2}`,   delay: 0.45 },
    ];
    expansionLatex = `(${a}-${b})^{2} = ${a}^{2} - 2${a}${b} + ${b}^{2}`;
  } else if (identity === "(a+b)(a-b)") {
    const fullW = aSize + bSize + gap;
    const cOx   = (W - fullW) / 2;
    tiles = [
      { x: cOx,               y: oy + bSize / 2, w: aSize, h: aSize, color: COLORS.a2,  labelLatex: `${a}^{2}`,   delay: 0 },
      { x: cOx + aSize + gap, y: oy + bSize / 2, w: bSize, h: bSize, color: COLORS.neg, labelLatex: `-${b}^{2}`,  delay: 0.3 },
    ];
    expansionLatex = `(${a}+${b})(${a}-${b}) = ${a}^{2} - ${b}^{2}`;
  }

  const edgeLabels = [];
  if (identity !== "(a+b)(a-b)") {
    edgeLabels.push(
      { x: ox + aSize / 2,           y: oy - 14, text: a,  delay: 0.6 },
      { x: ox + aSize + gap + bSize / 2, y: oy - 14, text: b,  delay: 0.65 },
      { x: ox - 18, y: oy + aSize / 2,           text: a,  delay: 0.7 },
      { x: ox - 18, y: oy + aSize + gap + bSize / 2, text: b,  delay: 0.75 },
    );
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      {tiles.map((t, i) => (
        <Tile key={i} {...t} enabled={enabled} />
      ))}

      {edgeLabels.map((el, i) => (
        <motion.g key={`el${i}`}
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: enabled ? el.delay : 0 }}>
          <foreignObject x={el.x - 22} y={el.y - 12} width={44} height={24}>
            <div
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                height: "100%", fontSize: "13px", color: "#475569",
                fontWeight: "bold", overflow: "visible",
              }}
              dangerouslySetInnerHTML={{ __html: khtml(el.text) }}
            />
          </foreignObject>
        </motion.g>
      ))}

      {showExpansion && expansionLatex && (
        <motion.g
          initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: enabled ? 1.0 : 0 }}>
          <foreignObject x={20} y={H - 32} width={W - 40} height={28}>
            <div
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                height: "100%", fontSize: "14px", color: "#1e293b",
                fontWeight: "700", overflow: "visible",
              }}
              dangerouslySetInnerHTML={{ __html: khtml(expansionLatex) }}
            />
          </foreignObject>
        </motion.g>
      )}
    </svg>
  );
}
