
"use client";

import { useState } from "react";

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function StudyHoursPage() {
  const [dailyGoal, setDailyGoal] = useState(3);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [studyDays, setStudyDays] = useState([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ]);
  const [saved, setSaved] = useState(false);

  const weeklyGoal = dailyGoal * studyDays.length;

  function toggleDay(day: string) {
    setStudyDays((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
    setSaved(false);
  }

  function saveSettings() {
    setSaved(true);
  }

  return (
    <main className="study-hours-page">
      <a href="/" className="back-link">
        ← Back to Lumi
      </a>

      <header className="study-hours-heading">
        <p>CREATE YOUR OWN ROUTINE ✿</p>
        <h1>My Study Hours</h1>
        <span>Build a routine that works for you.</span>
      </header>

      <section className="study-settings-card">
        <div className="study-card-title">
          <span>🌷</span>
          <div>
            <h2>Let's plan your study time</h2>
            <p>Small consistent steps make a difference.</p>
          </div>
        </div>

        <div className="setting-section">
          <label htmlFor="daily-goal">Daily study goal</label>

          <div className="goal-control">
            <button
              type="button"
              onClick={() => {
                setDailyGoal((goal) => Math.max(1, goal - 1));
                setSaved(false);
              }}
            >
              −
            </button>

            <div className="goal-number">
              <strong>{dailyGoal}</strong>
              <span>hours / day</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setDailyGoal((goal) => Math.min(12, goal + 1));
                setSaved(false);
              }}
            >
              +
            </button>
          </div>
        </div>

        <div className="setting-section">
          <h3>Preferred study hours</h3>
          <p className="setting-description">
            Choose when you prefer to study.
          </p>

          <div className="time-inputs">
            <div>
              <label htmlFor="start-time">Start time</label>
              <input
                id="start-time"
                type="time"
                value={startTime}
                onChange={(e) => {
                  setStartTime(e.target.value);
                  setSaved(false);
                }}
              />
            </div>

            <div>
              <label htmlFor="end-time">End time</label>
              <input
                id="end-time"
                type="time"
                value={endTime}
                onChange={(e) => {
                  setEndTime(e.target.value);
                  setSaved(false);
                }}
              />
            </div>
          </div>
        </div>

        <div className="setting-section">
          <h3>Which days do you study?</h3>
          <p className="setting-description">
            Select the days you want to include in your routine.
          </p>

          <div className="weekday-options">
            {weekdays.map((day) => (
              <button
                type="button"
                key={day}
                className={
                  studyDays.includes(day)
                    ? "weekday-option selected-day"
                    : "weekday-option"
                }
                onClick={() => toggleDay(day)}
                aria-pressed={studyDays.includes(day)}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        <div className="weekly-summary">
          <span>✨</span>
          <div>
            <p>Your weekly study goal</p>
            <strong>{weeklyGoal} hours per week</strong>
            <small>
              {dailyGoal} hours × {studyDays.length} study days
            </small>
          </div>
        </div>

        <button
          className="save-settings-button"
          type="button"
          onClick={saveSettings}
        >
          Save my routine ♡
        </button>

        {saved && (
          <p className="saved-message">
            Your routine has been saved for this session! 🌸
          </p>
        )}
      </section>

      <p className="study-hours-footer">
        Your routine, your pace. You've got this! ♡
      </p>
    </main>
  );
}
