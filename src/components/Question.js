import { useDispatch, useSelector } from "react-redux";
import { answerQuestion } from "../features/questionnaire/questionnaireSlice";

const Question = ({ question }) => {
  const dispatch = useDispatch();
  const selected = useSelector(
    (state) =>
      state.questionnaire.questions.find((q) => q.id === question.id)?.answer
  );

  return (
    <div style={{ marginBottom: "20px" }}>
      <p>{question.text}</p>
      <label style={{ marginRight: "15px" }}>
        <input
          type="radio"
          value="Yes"
          checked={selected === "Yes"}
          onChange={() =>
            dispatch(answerQuestion({ questionId: question.id, answer: "Yes" }))
          }
          style={{ accentColor: "#1976d2" }}
        />
        Yes
      </label>
      <label>
        <input
          type="radio"
          value="No"
          checked={selected === "No"}
          onChange={() =>
            dispatch(answerQuestion({ questionId: question.id, answer: "No" }))
          }
          style={{ accentColor: "#1976d2" }}
        />
        No
      </label>
    </div>
  );
};

export default Question;
