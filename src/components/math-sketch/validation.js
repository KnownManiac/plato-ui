const VALID_SKETCH_TYPES = [
  // Phase 1 — Classes 1-8 core
  "countingObjects", "tenFrame", "numberLine",
  "fractionBar", "arrayGrid",
  "balanceScale", "rightTriangle",
  // Phase 2 — word problems, rates, geometry, graphs
  "placeValueBlocks", "ratioBar", "doubleNumberLine",
  "angleDiagram", "coordinatePlane", "barChart",
  // Shapes and triangles
  "triangle", "polygonDiagram", "shapeSet",
  // Circles
  "circleSketch",
];

const VALID_PANEL_TYPES  = ["explanation", "question", "equation", "feedback", "freeText"];
const VALID_LAYOUTS      = ["persistentTop", "fullDiagram", "split"];

export function validateMathSketchBlock(block) {
  if (!block || block.module !== "mathSketch")
    return { valid: false, error: "Not a mathSketch block" };
  if (!VALID_SKETCH_TYPES.includes(block.sketchType))
    return { valid: false, error: `Invalid sketchType: ${block.sketchType}` };
  const layout = block.layout || "persistentTop";
  if (!VALID_LAYOUTS.includes(layout))
    return { valid: false, error: `Invalid layout: ${layout}` };
  if (!block.data || typeof block.data !== "object")
    return { valid: false, error: "Missing or invalid data field" };
  // fullDiagram layout allows no bottomPanel (caption in text field only)
  if (layout !== "fullDiagram") {
    if (!block.bottomPanel?.type)
      return { valid: false, error: "Missing bottomPanel.type" };
    if (!VALID_PANEL_TYPES.includes(block.bottomPanel.type))
      return { valid: false, error: `Invalid bottomPanel.type: ${block.bottomPanel.type}` };
  }
  return { valid: true };
}
