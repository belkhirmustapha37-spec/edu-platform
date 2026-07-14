import { useState } from "react";

export default function Quiz({ questions, onComplete }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectAnswer = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: optionIndex });
  };

  const submit = () => {
    setSubmitted(true);
    const score = questions.filter(
      (q, i) => answers[i] === q.correctIndex
    ).length;
    onComplete(score, questions.length);
  };

  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  return (
    <div className="quiz">
      <h3>اختبار سريع</h3>
      {questions.map((q, qIndex) => (
        <div key={qIndex} className="quiz-question">
          <p>{q.question}</p>
          <div className="quiz-options">
            {q.options.map((option, oIndex) => {
              const isSelected = answers[qIndex] === oIndex;
              const isCorrect = oIndex === q.correctIndex;
              let stateClass = "";
              if (submitted && isSelected) {
                stateClass = isCorrect ? "correct" : "wrong";
              } else if (submitted && isCorrect) {
                stateClass = "correct-reveal";
              }
              return (
                <button
                  key={oIndex}
                  className={`quiz-option ${isSelected ? "selected" : ""} ${stateClass}`}
                  onClick={() => selectAnswer(qIndex, oIndex)}
                  disabled={submitted}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!submitted && (
        <button className="btn-primary" disabled={!allAnswered} onClick={submit}>
          تحقق من الإجابات
        </button>
      )}
    </div>
  );
}
