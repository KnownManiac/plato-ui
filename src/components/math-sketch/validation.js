const VALID_SKETCH_TYPES = [
  // Classes 1-5 core
  "countingObjects", "tenFrame", "numberLine",
  "fractionBar", "arrayGrid", "placeValueBlocks", "shapeSet",
  // Algebra and ratio
  "balanceScale", "ratioBar", "doubleNumberLine",
  // Geometry
  "rightTriangle", "triangle", "polygonDiagram",
  "angleDiagram", "parallelLines",
  // Coordinate and graphing
  "coordinatePlane",
  // Statistics and data
  "barChart", "pieChart", "histogram",
  // Circle
  "circleSketch",
  // Classes 6-10 advanced
  "threeDShape", "heightsDistance", "dualTriangle",
  "algebraicTiles", "vennDiagram", "treeDiagram",
];

const VALID_PANEL_TYPES  = ["explanation", "question", "equation", "feedback", "freeText"];
const VALID_LAYOUTS      = ["persistentTop", "fullDiagram", "split", "equationTop"];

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
