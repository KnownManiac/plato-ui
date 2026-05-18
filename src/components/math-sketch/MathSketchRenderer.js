import React from "react";
import RightTriangleSketch    from "./sketches/RightTriangleSketch";
import NumberLineSketch       from "./sketches/NumberLineSketch";
import BalanceScaleSketch     from "./sketches/BalanceScaleSketch";
import CountingObjectsSketch  from "./sketches/CountingObjectsSketch";
import TenFrameSketch         from "./sketches/TenFrameSketch";
import FractionBarSketch      from "./sketches/FractionBarSketch";
import ArrayGridSketch        from "./sketches/ArrayGridSketch";
import PlaceValueBlocksSketch from "./sketches/PlaceValueBlocksSketch";
import DoubleNumberLineSketch from "./sketches/DoubleNumberLineSketch";
import AngleDiagramSketch     from "./sketches/AngleDiagramSketch";
import CoordinatePlaneSketch  from "./sketches/CoordinatePlaneSketch";
import BarChartSketch         from "./sketches/BarChartSketch";
import RatioBarSketch         from "./sketches/RatioBarSketch";
import TriangleSketch         from "./sketches/TriangleSketch";
import PolygonDiagramSketch   from "./sketches/PolygonDiagramSketch";
import ShapeSetSketch         from "./sketches/ShapeSetSketch";
import CircleSketch           from "./sketches/CircleSketch";
import ParallelLinesSketch    from "./sketches/ParallelLinesSketch";
import PieChartSketch         from "./sketches/PieChartSketch";
import HistogramSketch        from "./sketches/HistogramSketch";
import ThreeDShapeSketch      from "./sketches/ThreeDShapeSketch";
import HeightsDistancesSketch from "./sketches/HeightsDistancesSketch";
import DualTriangleSketch     from "./sketches/DualTriangleSketch";
import AlgebraicTilesSketch   from "./sketches/AlgebraicTilesSketch";
import VennDiagramSketch      from "./sketches/VennDiagramSketch";
import TreeDiagramSketch      from "./sketches/TreeDiagramSketch";

function UnsupportedSketch({ block }) {
  return (
    <div style={{ padding: 20, color: "#64748b", textAlign: "center" }}>
      Unsupported sketch type: {block.sketchType}
    </div>
  );
}

export default function MathSketchRenderer({ block }) {
  switch (block.sketchType) {
    case "rightTriangle":    return <RightTriangleSketch block={block} />;
    case "triangle":         return <TriangleSketch block={block} />;
    case "numberLine":       return <NumberLineSketch block={block} />;
    case "balanceScale":     return <BalanceScaleSketch block={block} />;
    case "countingObjects":  return <CountingObjectsSketch block={block} />;
    case "tenFrame":         return <TenFrameSketch block={block} />;
    case "fractionBar":      return <FractionBarSketch block={block} />;
    case "arrayGrid":        return <ArrayGridSketch block={block} />;
    case "placeValueBlocks": return <PlaceValueBlocksSketch block={block} />;
    case "doubleNumberLine": return <DoubleNumberLineSketch block={block} />;
    case "angleDiagram":     return <AngleDiagramSketch block={block} />;
    case "coordinatePlane":  return <CoordinatePlaneSketch block={block} />;
    case "barChart":         return <BarChartSketch block={block} />;
    case "ratioBar":         return <RatioBarSketch block={block} />;
    case "polygonDiagram":   return <PolygonDiagramSketch block={block} />;
    case "shapeSet":         return <ShapeSetSketch block={block} />;
    case "circleSketch":     return <CircleSketch block={block} />;
    case "parallelLines":    return <ParallelLinesSketch block={block} />;
    case "pieChart":         return <PieChartSketch block={block} />;
    case "histogram":        return <HistogramSketch block={block} />;
    case "threeDShape":      return <ThreeDShapeSketch block={block} />;
    case "heightsDistance":  return <HeightsDistancesSketch block={block} />;
    case "dualTriangle":     return <DualTriangleSketch block={block} />;
    case "algebraicTiles":   return <AlgebraicTilesSketch block={block} />;
    case "vennDiagram":      return <VennDiagramSketch block={block} />;
    case "treeDiagram":      return <TreeDiagramSketch block={block} />;
    default:                 return <UnsupportedSketch block={block} />;
  }
}
