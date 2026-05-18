import React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import MathSketchRenderer  from "./MathSketchRenderer";
import BottomPanelRenderer from "./BottomPanelRenderer";
import Whiteboard          from "../whiteboard/Whiteboard";
import { validateMathSketchBlock } from "./validation";
import "./math-sketch.css";
import "./math-equation.css";

function renderEq(eq) {
  try { return katex.renderToString(eq, { throwOnError: false, displayMode: false }); }
  catch { return eq; }
}

export default function MathSketchSlide({ block, baseBlock, triggerContinue, triggerAvatarCorrect, triggerAvatarIncorrect, triggerAvatarRevealAnswer }) {
  const layout = block?.layout || "persistentTop";

  // Frozen base layer rendered underneath the current sketch on overlay slides
  const frozenBase = baseBlock ? (
    <div className="math-sketch-base-layer">
      <MathSketchRenderer block={{ ...baseBlock, animation: { ...(baseBlock.animation || {}), enabled: false } }} />
    </div>
  ) : null;

  // Relax validation for fullDiagram (no bottomPanel required)
  const { valid, error } = validateMathSketchBlock(block);
  if (!valid) {
    console.error("[MathSketchSlide] Validation failed:", error, block);
    return <Whiteboard highlightedSentence={block?.text || "Diagram unavailable. Let us solve it step by step."} />;
  }

  const panelProps = {
    panel: block.bottomPanel,
    onContinue: triggerContinue,
    onCorrect: triggerAvatarCorrect,
    onIncorrect: triggerAvatarIncorrect,
    onRevealAnswer: triggerAvatarRevealAnswer,
  };

  if (layout === "fullDiagram") {
    return (
      <div className="math-slide full-diagram">
        <div className="math-slide-diagram full-diagram-area">
          {frozenBase}
          <MathSketchRenderer block={block} />
        </div>
        {block.bottomPanel && (
          <div className="math-slide-caption">
            <p className="panel-text">{block.bottomPanel.text}</p>
          </div>
        )}
      </div>
    );
  }

  if (layout === "split") {
    return (
      <div className="math-slide split-layout">
        <div className="math-slide-split-left">
          {frozenBase}
          <MathSketchRenderer block={block} />
        </div>
        <div className="math-slide-split-right">
          <BottomPanelRenderer {...panelProps} />
        </div>
      </div>
    );
  }

  // equationTop: KaTeX strip → diagram → panel
  if (layout === "equationTop") {
    const eqs = block.equations || [];
    return (
      <div className="math-slide equation-top">
        {eqs.length > 0 && (
          <div className="math-eq-strip">
            {eqs.map((eq, i) => (
              <span key={i} className="math-eq-strip-item"
                dangerouslySetInnerHTML={{ __html: renderEq(eq) }} />
            ))}
          </div>
        )}
        <div className="math-slide-diagram">
          {frozenBase}
          <MathSketchRenderer block={block} />
        </div>
        <div className="math-slide-bottom">
          <BottomPanelRenderer {...panelProps} />
        </div>
      </div>
    );
  }

  // Default: persistentTop
  return (
    <div className="math-slide persistent-top">
      <div className="math-slide-diagram">
        {frozenBase}
        <MathSketchRenderer block={block} />
      </div>
      <div className="math-slide-bottom">
        <BottomPanelRenderer {...panelProps} />
      </div>
    </div>
  );
}
