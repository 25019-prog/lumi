
"use client";

import { useState } from "react";

type Exam = {
  id: number;
  subject: string;
  date: string;
  time: string;
  location: string;
};

export default function ExamsPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");

  function addExam(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!subject.trim() || !date || !time) return;

    const newExam: Exam = {
      id: Date.now(),
      subject: subject.trim(),
      date,
      time,
      location: location.trim(),
    };

    setExams((previous) =>
      [...previous, newExam].sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
      )
    );

    setSubject("");
    setDate("");
    setTime("");
    setLocation("");
  }

  function deleteExam(id: number) {
    setExams((previous) => previous.filter((exam) => exam.id !== id));
  }

  function formatDate(dateString: string) {
    return new Date(`${dateString}T12:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function getDaysRemaining(dateString: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const examDate = new Date(`${dateString}T00:00:00`);
    return Math.ceil(
      (examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
  }

  const upcomingExams = exams.filter(
    (exam) => getDaysRemaining(exam.date) >= 0
  );

  const pastExams = exams.filter(
    (exam) => getDaysRemaining(exam.date) < 0
  );

  return (
    <main className="exam-page">
      <header className="exam-header">
        <a href="/" className="exam-back-link">
          ← Back to dashboard
        </a>

        <p className="exam-eyebrow">YOUR ACADEMIC PLANNER</p>
        <h1>Exam Dates <span>✿</span></h1>
        <p className="exam-subtitle">
          Stay prepared, one exam at a time.
        </p>
      </header>

      <section className="exam-stats">
        <div className="exam-stat-card">
          <span className="exam-stat-icon">📚</span>
          <div>
            <p>Total exams</p>
            <h2>{exams.length}</h2>
          </div>
        </div>

        <div className="exam-stat-card">
          <span className="exam-stat-icon">🌸</span>
          <div>
            <p>Upcoming exams</p>
            <h2>{upcomingExams.length}</h2>
          </div>
        </div>

        <div className="exam-stat-card">
          <span className="exam-stat-icon">✓</span>
          <div>
            <p>Past exams</p>
            <h2>{pastExams.length}</h2>
          </div>
        </div>
      </section>

      <section className="exam-content-grid">
        <div className="exam-form-card">
          <div className="exam-card-heading">
            <span>✨</span>
            <div>
              <h2>Add an exam</h2>
              <p>Keep track of your important dates.</p>
            </div>
          </div>

          <form onSubmit={addExam} className="exam-form">
            <label>
              Subject
              <input
                type="text"
                placeholder="e.g. Mathematics"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </label>

            <label>
              Exam date
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>

            <label>
              Exam time
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </label>

            <label>
              Location <span className="exam-optional">(optional)</span>
              <input
                type="text"
                placeholder="e.g. Room 204"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>

            <button type="submit" className="exam-add-button">
              + Add exam
            </button>
          </form>
        </div>

        <div className="exam-list-card">
          <div className="exam-list-heading">
            <div>
              <h2>Upcoming exams</h2>
              <p>Your next academic milestones.</p>
            </div>
            <span className="exam-count">{upcomingExams.length}</span>
          </div>

          {upcomingExams.length === 0 ? (
            <div className="exam-empty-state">
              <span>🌷</span>
              <h3>No exams yet</h3>
              <p>Add your first exam to start planning.</p>
            </div>
          ) : (
            <div className="exam-list">
              {upcomingExams.map((exam) => {
                const days = getDaysRemaining(exam.date);
                const examDate = new Date(`${exam.date}T12:00:00`);

                return (
                  <article key={exam.id} className="exam-item">
                    <div className="exam-date-box">
                      <strong>{examDate.getDate()}</strong>
                      <span>
                        {examDate.toLocaleDateString("en-US", {
                          month: "short",
                        })}
                      </span>
                    </div>

                    <div className="exam-info">
                      <h3>{exam.subject}</h3>
                      <p>{formatDate(exam.date)} · {exam.time}</p>
                      {exam.location && <p>📍 {exam.location}</p>}
                    </div>

                    <div className="exam-actions">
                      <span className="exam-days-badge">
                        {days === 0
                          ? "Today!"
                          : days === 1
                          ? "Tomorrow"
                          : `${days} days`}
                      </span>

                      <button
                        type="button"
                        onClick={() => deleteExam(exam.id)}
                        className="exam-delete-button"
                        aria-label={`Delete ${exam.subject}`}
                      >
                        ×
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {pastExams.length > 0 && (
            <div className="exam-past-section">
              <h3>Past exams</h3>
              {pastExams.map((exam) => (
                <div key={exam.id} className="exam-past-item">
                  <span>{exam.subject}</span>
                  <span>{formatDate(exam.date)}</span>
                  <button
                    type="button"
                    onClick={() => deleteExam(exam.id)}
                    aria-label={`Delete ${exam.subject}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
