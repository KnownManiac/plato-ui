import React from "react";

export default function ExplanationPanel({ panel, onContinue }) {
  return (
    <div className="math-panel">
      <p className="panel-text">{panel.text}</p>
      <button className="math-continue-btn" onClick={onContinue}>Continue</button>
    </div>
  );
}
