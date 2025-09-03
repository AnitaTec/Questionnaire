import { useSelector } from "react-redux";

const Result = () => {
  const { submitted, result } = useSelector((state) => state.questionnaire);

  if (!submitted) return null;

  return <div style={{ marginTop: "20px", fontWeight: "bold" }}>{result}</div>;
};

export default Result;
