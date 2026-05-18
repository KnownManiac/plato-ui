import React from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./math-equation.css";

function renderEq(eq) {
  try {
    return katex.renderToString(eq, { throwOnError: false, displayMode: true });
  } catch {
    return `<span>${eq}</span>`;
  }
}

export default function MathEquationSlide({ block, onContinue }) {
  const { equations = [], explanation = null } = block;

  return (
    <div className="math-eq-slide">
      <div className="math-eq-body">
        <div className="math-eq-list">
          {equations.map((eq, i) => (
            <div
              key={i}
              className="math-eq-line"
              dangerouslySetInnerHTML={{ __html: renderEq(eq) }}
            />
          ))}
        </div>
        {explanation && (
          <p className="math-eq-explanation">{explanation}</p>
        )}
      </div>
      <button className="math-continue-btn math-eq-btn" onClick={onContinue}>
        Continue
      </button>
    </div>
  );
}
