import React, {
  useReducer,
  useRef,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import questions from "./QuizData";
import { quizReducer, initialState, ACTIONS } from "./reducer";
import QuestionCard from "./components/QuestionCard";
import "./index.css";

export default function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { currentQuestionIndex, selectedAnswers, quizOver } = state;

  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!quizOver && intervalRef.current === null) {
      intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    if (quizOver && intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
    };
  }, [quizOver]);

  const handleSelectAnswer = useCallback((questionIndex, selectedIndex) => {
    const question = questions[questionIndex];
    const isCorrect = selectedIndex === question.correctIndex;
    dispatch({
      type: ACTIONS.ANSWER_SELECTED,
      payload: { questionIndex, selectedIndex, isCorrect },
    });
  }, []);

  const handleNext = useCallback(() => {
    dispatch({ type: ACTIONS.NEXT_QUESTION, payload: { totalQuestions: questions.length } });
  }, []);

  const handleReset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setSeconds(0);
    dispatch({ type: ACTIONS.RESET });
  }, []);

  const finalScore = useMemo(() => {
    if (!quizOver) return null;
    return selectedAnswers.reduce((acc, ans, i) => (ans === questions[i].correctIndex ? acc + 1 : acc), 0);
  }, [quizOver, selectedAnswers]);

  const question = questions[currentQuestionIndex];
  const selectedIndexForCurrent = selectedAnswers[currentQuestionIndex];

  return (
    <div className="app-root">
      <h1>Quiz App</h1>
      {!quizOver ? (
        <>
          <div className="timer">Time: {seconds}s</div>
          <QuestionCard
            question={question}
            questionIndex={currentQuestionIndex}
            selectedIndex={selectedIndexForCurrent}
            onSelectAnswer={handleSelectAnswer}
            buttonsDisabled={selectedIndexForCurrent !== undefined}
          />
          <div className="controls">
            <button onClick={handleNext} disabled={selectedIndexForCurrent === undefined}>
              {currentQuestionIndex + 1 >= questions.length ? "Finish" : "Next"}
            </button>
            <button onClick={handleReset}>Reset</button>
          </div>
        </>
      ) : (
        <div className="results">
          <h2>Quiz Finished!</h2>
          <p>Score: {finalScore} / {questions.length}</p>
          <p>Time taken: {seconds}s</p>
          <button onClick={handleReset}>Play Again</button>
        </div>
      )}
    </div>
  );
}
