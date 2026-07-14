import { useState, useEffect } from "react";
import { lessons } from "./data/lessons";
import LessonList from "./components/LessonList";
import LessonView from "./components/LessonView";
import "./App.css";

const STORAGE_KEY = "edu-platform-progress";

export default function App() {
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [progress, setProgress] = useState({});

  // تحميل التقدم المحفوظ عند فتح الموقع
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const handleQuizComplete = (lessonId, score, total) => {
    const updated = { ...progress, [lessonId]: { score, total } };
    setProgress(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const activeLesson = lessons.find((l) => l.id === activeLessonId);
  const completedCount = Object.keys(progress).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>منصتي التعليمية</h1>
        <span className="progress-text">
          {completedCount}/{lessons.length} دروس مكتملة
        </span>
      </header>

      <main>
        {activeLesson ? (
          <LessonView
            lesson={activeLesson}
            onBack={() => setActiveLessonId(null)}
            onQuizComplete={handleQuizComplete}
          />
        ) : (
          <LessonList
            lessons={lessons}
            progress={progress}
            onSelect={setActiveLessonId}
          />
        )}
      </main>
    </div>
  );
}
