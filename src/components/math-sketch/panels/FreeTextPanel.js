import React, { useState } from "react";

export default function FreeTextPanel({ panel, onContinue, onCorrect, onIncorrect, onRevealAnswer }) {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [checking, setChecking] = useState(false);
  const [feedbackType, setFeedbackType] = useState(null); // "correct" | "reveal"
  const [explanation, setExplanation] = useState("");

  const handleSubmit = async () => {
    if (!input.trim() || submitted || checking) return;
    setChecking(true);
    let isCorrect = false;
    let expl = "";
    try {
      const token = localStorage.getItem("google_token");
      const resp = await fetch(
        `http://localhost:5001/Transcript/CheckAnswerWithExplanation?userAnswer=${encodeURIComponent(input.trim())}&correctAnswer=${encodeURIComponent((panel.correctAnswer || "").trim())}&question=${encodeURIComponent((panel.text || "").trim())}&topic=${encodeURIComponent((panel.topic || "").trim())}`,
        { method: "GET", headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await resp.json();
      isCorrect = data.isCorrect;
      expl = data.explanation || "";
    } catch {
      isCorrect = input.trim().toLowerCase() === (panel.correctAnswer || "").trim().toLowerCase();
    } finally {
      setChecking(false);
    }

    setExplanation(expl);
    setSubmitted(true);

    if (isCorrect) {
      setFeedbackType("correct");
      onCorrect(expl);
    } else {
      setFeedbackType("reveal");
      if (onRevealAnswer) onRevealAnswer(panel.correctAnswer, expl);
      else if (onIncorrect) onIncorrect();
    }
  };

  const handleRetry = () => {
    setInput("");
    setSubmitted(false);
    setFeedbackType(null);
    setExplanation("");
  };

  return (
    <div className="math-panel">
      <p className="panel-text">{panel.text}</p>
      <input
        className="math-freetext-input"
        type="text"
        placeholder="Type your answer…"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") handleSubmit(); }}
        disabled={submitted || checking}
      />
      {!submitted && (
        <button className="math-continue-btn" onClick={handleSubmit} disabled={checking || !input.trim()}>
          {checking ? "Checking…" : "Submit"}
        </button>
      )}
      {feedbackType === "correct" && (
        <div className="math-feedback correct">Correct! Well done.</div>
      )}
      {feedbackType === "reveal" && (
        <div className="math-feedback wrong">
          Not quite — the answer is <strong>{panel.correctAnswer}</strong>
          <button className="math-retry-btn" onClick={handleRetry}>Retry</button>
        </div>
      )}
      {explanation && feedbackType && (
        <div className="math-answer-expl">{explanation}</div>
      )}
      {submitted && (
        <button className="math-continue-btn" onClick={onContinue} style={{ marginTop: 8 }}>
          Continue
        </button>
      )}
    </div>
  );
}
