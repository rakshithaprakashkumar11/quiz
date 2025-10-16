export const initialState = {
  currentQuestionIndex: 0,
  selectedAnswers: [],
  score: 0,
  quizOver: false,
};

export const ACTIONS = {
  ANSWER_SELECTED: "ANSWER_SELECTED",
  NEXT_QUESTION: "NEXT_QUESTION",
  RESET: "RESET",
};

export function quizReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ANSWER_SELECTED: {
      const { questionIndex, selectedIndex, isCorrect } = action.payload;
      if (state.selectedAnswers[questionIndex] !== undefined) return state;
      const newSelected = [...state.selectedAnswers];
      newSelected[questionIndex] = selectedIndex;
      return {
        ...state,
        selectedAnswers: newSelected,
        score: isCorrect ? state.score + 1 : state.score,
      };
    }
    case ACTIONS.NEXT_QUESTION: {
      const nextIndex = state.currentQuestionIndex + 1;
      const quizOver = nextIndex >= action.payload.totalQuestions;
      return { ...state, currentQuestionIndex: nextIndex, quizOver };
    }
    case ACTIONS.RESET:
      return { ...initialState };
    default:
      return state;
  }
}
