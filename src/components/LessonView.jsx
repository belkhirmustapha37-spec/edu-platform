import Quiz from "./Quiz";

export default function LessonView({ lesson, onBack, onQuizComplete }) {
  return (
    <div className="lesson-view">
      <button className="btn-link" onClick={onBack}>
        ← رجوع للدروس
      </button>
      <h2>{lesson.title}</h2>
      <pre className="lesson-content">{lesson.content}</pre>

      <Quiz
        questions={lesson.quiz}
        onComplete={(score, total) => onQuizComplete(lesson.id, score, total)}
      />
    </div>
  );
}
