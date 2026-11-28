
"use client";

import { useEffect, useState } from "react";

type TimerMode = "Focus" | "Short Break" | "Long Break";

const durations: Record<TimerMode, number> = {
  Focus: 25 * 60,
  "Short Break": 5 * 60,
  "Long Break": 15 * 60,
};

export default function PomodoroPage() {
  const [mode, setMode] = useState<TimerMode>("Focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((previous) => {
        if (previous <= 1) {
          setIsRunning(false);

          if (mode === "Focus") {
            setSessions((count) => count + 1);
          }

          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode]);

  function changeMode(newMode: TimerMode) {
    setMode(newMode);
    setSeconds(durations[newMode]);
    setIsRunning(false);
  }

  function resetTimer() {
    setSeconds(durations[mode]);
    setIsRunning(false);
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <main className="pomodoro-page">
      <a className="back-link" href="/">← Back to Lumi</a>

      <header className="pomodoro-heading">
        <p>YOUR LITTLE PRODUCTIVITY CORNER ✿</p>
        <h1>Time to focus!</h1>
        <span>Small steps, beautiful progress.</span>
      </header>

      <section className="timer-card">
        <div className="mode-buttons">
          {(["Focus", "Short Break", "Long Break"] as TimerMode[]).map(
            (item) => (
              <button
                key={item}
                className={mode === item ? "mode active-mode" : "mode"}
                onClick={() => changeMode(item)}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="timer-circle">
          <div>
            <span className="timer-time">
              {String(minutes).padStart(2, "0")}:
              {String(remainingSeconds).padStart(2, "0")}
            </span>
            <p>{mode === "Focus" ? "Stay focused ♡" : "Take a breath 🌷"}</p>
          </div>
        </div>

        <div className="timer-controls">
          <button
            className="start-button"
            onClick={() => {
              if (seconds > 0) setIsRunning(!isRunning);
            }}
          >
            {isRunning ? "Pause" : "Start"} {isRunning ? "Ⅱ" : "▶"}
          </button>

          <button className="reset-button" onClick={resetTimer}>
            ↻ Reset
          </button>
        </div>

        <div className="session-count">
          <span>🌸</span>
          <p>Completed focus sessions: <strong>{sessions}</strong></p>
        </div>
      </section>

      <p className="pomodoro-footer">
        Remember to celebrate every little achievement. ♡
      </p>
    </main>
  );
}
