import { useDispatch, useSelector } from "react-redux";
import Question from "./components/Question";
import Result from "./components/Result";
import { submitAnswers } from "./features/questionnaire/questionnaireSlice";

function App() {
  const dispatch = useDispatch();
  const { questions, submitted } = useSelector((state) => state.questionnaire);

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        marginTop: "40px",
      }}
    >
      <h1>Questionnaire</h1>
      <div style={{ display: "inline-block", textAlign: "left" }}>
        {questions.map((q) => (
          <Question key={q.id} question={q} />
        ))}

        {!submitted && (
          <button
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              fontSize: "16px",
              border: "none",
              backgroundColor: "#1976d2",
              color: "white",
              cursor: "pointer",
            }}
            onClick={() => dispatch(submitAnswers())}
          >
            Submit
          </button>
        )}

        <Result />
      </div>
    </div>
  );
}

export default App;
