import React, { useState } from "react";

export default function QuestionPanel({ panel, onContinue, onCorrect, onIncorrect }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const correct = submitted && selected === panel.correctAnswer;
  const wrong   = submitted && selected !== panel.correctAnswer;

  const handleCheck = () => {
    if (!selected) return;
    setSubmitted(true);
    if (selected === panel.correctAnswer) onCorrect?.();
    else onIncorrect?.();
  };

  const handleRetry = () => { setSelected(null); setSubmitted(false); };

  return (
    <div className="math-panel">
      <p className="panel-text">{panel.text}</p>
      <div className="math-options">
        {(panel.options || []).map((opt) => (
          <label
            key={opt}
            className={[
              "math-option-label",
              selected === opt ? "selected" : "",
              submitted && opt === panel.correctAnswer ? "correct" : "",
              submitted && selected === opt && opt !== panel.correctAnswer ? "wrong" : "",
            ].filter(Boolean).join(" ")}
          >
            <input
              type="radio"
              name="math-opt"
              value={opt}
              disabled={submitted}
              onChange={() => !submitted && setSelected(opt)}
            />
            {` ${opt}`}
          </label>
        ))}
      </div>
      {!submitted && (
        <button className="math-continue-btn" onClick={handleCheck} disabled={!selected}>
          Check
        </button>
      )}
      {wrong && (
        <div className="math-feedback wrong">
          Not quite — the correct answer is <strong>{panel.correctAnswer}</strong>
          <button className="math-retry-btn" onClick={handleRetry}>Retry</button>
        </div>
      )}
      {correct && <div className="math-feedback correct">Correct!</div>}
      {submitted && (
        <button className="math-continue-btn" onClick={onContinue} style={{ marginTop: 8 }}>
          Continue
        </button>
      )}
    </div>
  );
}
