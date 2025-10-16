import React from "react";
import AnswerButton from "./AnswerButton";

export default function QuestionCard({
  question,
  questionIndex,
  selectedIndex,
  onSelectAnswer,
  buttonsDisabled,
}) {
  return (
    <div className="question-card">
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((opt, idx) => (
          <AnswerButton
            key={idx}
            index={idx}
            text={opt}
            onClick={(i) => onSelectAnswer(questionIndex, i)}
            disabled={buttonsDisabled}
            isSelected={selectedIndex === idx}
          />
        ))}
      </div>
    </div>
  );
}
