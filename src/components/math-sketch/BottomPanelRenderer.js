import React from "react";
import ExplanationPanel from "./panels/ExplanationPanel";
import QuestionPanel    from "./panels/QuestionPanel";
import EquationPanel    from "./panels/EquationPanel";
import FeedbackPanel    from "./panels/FeedbackPanel";
import FreeTextPanel    from "./panels/FreeTextPanel";

export default function BottomPanelRenderer({ panel, onContinue, onCorrect, onIncorrect, onRevealAnswer }) {
  if (!panel) return null;
  switch (panel.type) {
    case "explanation": return <ExplanationPanel panel={panel} onContinue={onContinue} />;
    case "question":    return <QuestionPanel panel={panel} onContinue={onContinue} onCorrect={onCorrect} onIncorrect={onIncorrect} />;
    case "equation":    return <EquationPanel panel={panel} onContinue={onContinue} />;
    case "feedback":    return <FeedbackPanel panel={panel} onContinue={onContinue} />;
    case "freeText":    return <FreeTextPanel panel={panel} onContinue={onContinue} onCorrect={onCorrect} onIncorrect={onIncorrect} onRevealAnswer={onRevealAnswer} />;
    default:            return <ExplanationPanel panel={{ text: panel.text || "" }} onContinue={onContinue} />;
  }
}
