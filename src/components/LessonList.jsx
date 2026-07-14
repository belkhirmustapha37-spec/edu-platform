export default function LessonList({ lessons, progress, onSelect }) {
  return (
    <div className="lesson-list">
      <h2>الدروس</h2>
      {lessons.map((lesson) => {
        const result = progress[lesson.id];
        return (
          <button
            key={lesson.id}
            className="lesson-card"
            onClick={() => onSelect(lesson.id)}
          >
            <div>
              <h3>{lesson.title}</h3>
              <span className="meta">{lesson.duration}</span>
            </div>
            {result && (
              <span className="badge">
                {result.score}/{result.total}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
