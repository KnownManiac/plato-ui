import React from "react";
import { motion } from "framer-motion";

const BRANCH_COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
const NODE_R = 20;

function layoutTree(branches, rootX, rootY, rootLabel, leafSpacing) {
  const nodes = [];
  const edges = [];

  const totalLeaves = branches.reduce((s, b) => s + Math.max(1, (b.children || []).length), 0);
  nodes.push({ id: "root", x: rootX, y: rootY, label: rootLabel, depth: 0 });

  let leafIdx = 0;
  branches.forEach((b, bi) => {
    const children = b.children || [];
    const nChild = Math.max(1, children.length);
    // Centre this branch over its children's leaf slots
    const branchMidLeaf = leafIdx + (nChild - 1) / 2;
    const l1Y = rootY + (branchMidLeaf - (totalLeaves - 1) / 2) * leafSpacing;
    const l1X = rootX + 130;

    nodes.push({ id: `b${bi}`, x: l1X, y: l1Y, label: b.label, probability: b.probability, depth: 1, color: BRANCH_COLORS[bi % BRANCH_COLORS.length] });
    edges.push({ from: "root", to: `b${bi}`, probability: b.probability, color: BRANCH_COLORS[bi % BRANCH_COLORS.length] });

    children.forEach((c, ci) => {
      const l2X = l1X + 130;
      const l2Y = rootY + (leafIdx + ci - (totalLeaves - 1) / 2) * leafSpacing;
      const id = `b${bi}c${ci}`;
      nodes.push({ id, x: l2X, y: l2Y, label: c.label, probability: c.probability, depth: 2, color: BRANCH_COLORS[bi % BRANCH_COLORS.length] });
      edges.push({ from: `b${bi}`, to: id, probability: c.probability, color: BRANCH_COLORS[bi % BRANCH_COLORS.length] });
    });

    leafIdx += nChild;
  });

  return { nodes, edges };
}

export default function TreeDiagramSketch({ block }) {
  const { data, animation } = block;
  const { root = "Start", branches = [] } = data;
  const { enabled = true } = animation || {};

  const W = 420;
  const totalLeaves = branches.reduce((s, b) => s + Math.max(1, (b.children || []).length), 0);
  const leafSpacing = Math.max(44, Math.min(66, 240 / Math.max(totalLeaves, 1)));
  const H = Math.max(280, totalLeaves * leafSpacing + 80);

  const rootX = 40, rootY = H / 2;
  const { nodes, edges } = layoutTree(branches, rootX, rootY, root, leafSpacing);

  const nodeMap = {};
  nodes.forEach(n => { nodeMap[n.id] = n; });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {/* Edges */}
      {edges.map((e, i) => {
        const from = nodeMap[e.from];
        const to   = nodeMap[e.to];
        if (!from || !to) return null;
        const midX = (from.x + to.x) / 2;
        return (
          <motion.g key={`e${i}`}
            initial={{ opacity: enabled ? 0 : 1 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: enabled ? i * 0.1 : 0 }}>
            <line x1={from.x + NODE_R} y1={from.y} x2={to.x - NODE_R} y2={to.y}
              stroke={e.color || "#94a3b8"} strokeWidth={1.8} />
            {e.probability && (
              <text x={midX} y={(from.y + to.y) / 2 - 6}
                textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="sans-serif">
                {e.probability}
              </text>
            )}
          </motion.g>
        );
      })}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <motion.g key={n.id}
          initial={{ opacity: enabled ? 0 : 1, scale: enabled ? 0 : 1 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          transition={{ duration: 0.35, delay: enabled ? i * 0.12 : 0 }}>
          <circle cx={n.x} cy={n.y} r={NODE_R}
            fill={n.color || "#e2e8f0"} fillOpacity={0.3}
            stroke={n.color || "#94a3b8"} strokeWidth={2} />
          <text x={n.x} y={n.y + 5}
            textAnchor="middle" fontSize="12" fontWeight="bold"
            fill={n.color || "#1e293b"} fontFamily="sans-serif">
            {n.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
