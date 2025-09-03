import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [
    { id: 1, text: "Do you like React?", answer: null },
    { id: 2, text: "Have you used Redux before?", answer: null },
    { id: 3, text: "Do you enjoy coding?", answer: null },
    { id: 4, text: "Would you like to learn TypeScript?", answer: null },
    {
      id: 5,
      text: "Do you want to become a frontend developer?",
      answer: null,
    },
  ],
  submitted: false,
  result: "",
};

const questionnaireSlice = createSlice({
  name: "questionnaire",
  initialState,
  reducers: {
    answerQuestion: (state, action) => {
      const { questionId, answer } = action.payload;
      const question = state.questions.find((q) => q.id === questionId);
      if (question) question.answer = answer;
    },
    submitAnswers: (state) => {
      state.submitted = true;
      const positive = state.questions.filter((q) => q.answer === "Yes").length;
      state.result = `You answered "Yes" ${positive} times out of ${state.questions.length}`;
    },
  },
});

export const { answerQuestion, submitAnswers } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;
