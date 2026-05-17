import React, { useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

function renderEq(eq) {
  try { return katex.renderToString(eq, { throwOnError: false }); }
  catch { return eq; }
}

export default function EquationPanel({ panel, onContinue }) {
  const equations = panel.equations || [];
  const oneByOne = panel.revealMode === "oneByOne";
  const [revealed, setRevealed] = useState(oneByOne ? 1 : equations.length);

  const handleNext = () => {
    if (revealed < equations.length) setRevealed(revealed + 1);
    else onContinue();
  };

  return (
    <div className="math-panel">
      {panel.text && <p className="panel-text">{panel.text}</p>}
      <div className="equation-list">
        {equations.slice(0, revealed).map((eq, i) => (
          <div key={i} className="equation-line"
            dangerouslySetInnerHTML={{ __html: renderEq(eq) }} />
        ))}
      </div>
      <button className="math-continue-btn" onClick={handleNext}>
        {oneByOne && revealed < equations.length ? "Next Step" : "Continue"}
      </button>
    </div>
  );
}
