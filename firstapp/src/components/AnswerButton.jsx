import React from "react";

const AnswerButton = React.memo(function AnswerButton({
  index,
  text,
  onClick,
  disabled,
  isSelected,
}) {
  return (
    <button
      onClick={() => onClick(index)}
      disabled={disabled}
      className={`answer-btn ${isSelected ? "selected" : ""}`}
    >
      {text}
    </button>
  );
});

export default AnswerButton;
