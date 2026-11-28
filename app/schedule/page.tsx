
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

import { getSubjects, type Subject } from "../subjectsStorage";

import {
  getSessions,
  addSession,
  updateSession,
  deleteSession,
  type StudySession,
} from "../scheduleStorage";

const WEEK_DAYS = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDateText(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );
}

export default function SchedulePage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [sessions, setSessions] = useState<StudySession[]>([]);

  const [loaded, setLoaded] = useState(false);

  const [currentMonth, setCurrentMonth] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [todayDate, setTodayDate] = useState("");

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [duration, setDuration] = useState("60");
  const [subjectId, setSubjectId] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date();
    const todayString = formatDate(today);

    setSubjects(getSubjects());
    setSessions(getSessions());

    setCurrentMonth(today);
    setSelectedDate(todayString);
    setTodayDate(todayString);
    setDate(todayString);

    setLoaded(true);
  }, []);

  if (!loaded || !currentMonth) {
    return (
      <main className="calendar-page">
        <p>Loading your calendar... ♡</p>
      </main>
    );
  }

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startingDay = (firstDayOfMonth.getDay() + 6) % 7;
  const daysInMonth = lastDayOfMonth.getDate();

  const calendarDays: {
    date: Date;
    isCurrentMonth: boolean;
  }[] = [];

  // Previous month's days
  for (let i = 0; i < startingDay; i++) {
    calendarDays.push({
      date: new Date(year, month, -startingDay + i + 1),
      isCurrentMonth: false,
    });
  }

  // Current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      date: new Date(year, month, day),
      isCurrentMonth: true,
    });
  }

  // Next month's days
  while (calendarDays.length % 7 !== 0) {
    const nextDay = calendarDays.length - startingDay - daysInMonth + 1;

    calendarDays.push({
      date: new Date(year, month + 1, nextDay),
      isCurrentMonth: false,
    });
  }

  const selectedSessions = sessions
    .filter((session) => session.date === selectedDate)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  function goToPreviousMonth() {
    setCurrentMonth(new Date(year, month - 1, 1));
  }

  function goToNextMonth() {
    setCurrentMonth(new Date(year, month + 1, 1));
  }

  function goToToday() {
    const now = new Date();
    const today = formatDate(now);

    setTodayDate(today);
    setCurrentMonth(now);
    setSelectedDate(today);
    setDate(today);
  }

  function selectDay(dayDate: Date) {
    const selected = formatDate(dayDate);

    setSelectedDate(selected);

    if (
      dayDate.getMonth() !== month ||
      dayDate.getFullYear() !== year
    ) {
      setCurrentMonth(
        new Date(
          dayDate.getFullYear(),
          dayDate.getMonth(),
          1
        )
      );
    }
  }

  function resetForm() {
    setTitle("");
    setDate(selectedDate);
    setStartTime("09:00");
    setDuration("60");
    setSubjectId("");
    setEditingId(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !date || !startTime) {
      return;
    }

    const sessionData = {
      title: title.trim(),
      date,
      startTime,
      duration: Number(duration),
      subjectId: subjectId ? Number(subjectId) : null,
    };

    const updatedSessions =
      editingId !== null
        ? updateSession(editingId, sessionData)
        : addSession(sessionData);

    setSessions(updatedSessions);
    setSelectedDate(date);

    const newDate = new Date(`${date}T12:00:00`);

    setCurrentMonth(
      new Date(
        newDate.getFullYear(),
        newDate.getMonth(),
        1
      )
    );

    setTitle("");
    setDate(date);
    setStartTime("09:00");
    setDuration("60");
    setSubjectId("");
    setEditingId(null);
  }

  function handleEdit(session: StudySession) {
    setEditingId(session.id);
    setTitle(session.title);
    setDate(session.date);
    setStartTime(session.startTime);
    setDuration(String(session.duration));

    setSubjectId(
      session.subjectId === null
        ? ""
        : String(session.subjectId)
    );

    document.getElementById("session-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  function handleDelete(id: number) {
    const updatedSessions = deleteSession(id);

    setSessions(updatedSessions);

    if (editingId === id) {
      resetForm();
    }
  }

  function getSubjectName(id: number | null) {
    return (
      subjects.find((subject) => subject.id === id)?.name ??
      "No subject assigned"
    );
  }

  return (
    <main className="calendar-page">

      {/* Header */}
      <header className="calendar-header">
        <Link href="/" className="calendar-back-link">
          ← Back to dashboard
        </Link>

        <p className="calendar-eyebrow">
          YOUR LITTLE PLANNER ♡
        </p>

        <h1>
          My Calendar <span>🌷</span>
        </h1>

        <p className="calendar-subtitle">
          A little space to organize your days and stay on track.
        </p>
      </header>

      {/* Calendar Layout */}
      <div className="calendar-layout">

        {/* Main Calendar */}
        <section className="calendar-main-card">

          {/* Month Controls */}
          <div className="calendar-toolbar">

            <div>
              <p className="calendar-small-label">
                YOUR SCHEDULE
              </p>

              <h2>
                {MONTH_NAMES[month]} {year}
              </h2>
            </div>

            <div className="calendar-controls">

              <button
                type="button"
                className="calendar-arrow"
                onClick={goToPreviousMonth}
                aria-label="Previous month"
              >
                ‹
              </button>

              <button
                type="button"
                className="calendar-today-button"
                onClick={goToToday}
              >
                Today
              </button>

              <button
                type="button"
                className="calendar-arrow"
                onClick={goToNextMonth}
                aria-label="Next month"
              >
                ›
              </button>

            </div>
          </div>

          {/* Calendar Grid */}
          <div className="calendar-grid">

            {WEEK_DAYS.map((day) => (
              <div
                key={day}
                className="calendar-weekday"
              >
                {day}
              </div>
            ))}

            {calendarDays.map((item, index) => {
              const dayDate = formatDate(item.date);

              const isToday = dayDate === todayDate;
              const isSelected = dayDate === selectedDate;

              const hasSessions = sessions.some(
                (session) => session.date === dayDate
              );

              return (
                <button
                  type="button"
                  key={`${dayDate}-${index}`}
                  onClick={() => selectDay(item.date)}
                  className={`calendar-day ${
                    !item.isCurrentMonth ? "other-month" : ""
                  } ${
                    isToday ? "today" : ""
                  } ${
                    isSelected ? "selected" : ""
                  }`}
                >
                  <span>{item.date.getDate()}</span>

                  {(isToday || hasSessions) && (
                    <span className="calendar-today-dot" />
                  )}
                </button>
              );
            })}

          </div>

          {/* Legend */}
          <div className="calendar-legend">

            <div>
              <span className="legend-today" />
              Today
            </div>

            <div>
              <span className="legend-selected" />
              Selected day
            </div>

            <div>
              <span className="legend-selected" />
              Has sessions
            </div>

          </div>
        </section>

        {/* Selected Day Panel */}
        <aside className="calendar-side-card">

          <p className="calendar-eyebrow">
            YOUR DAY ♡
          </p>

          <h2>Daily Overview</h2>

          <div className="calendar-flower">
            🌸
          </div>

          <h3>{getDateText(selectedDate)}</h3>

          <div className="calendar-side-divider" />

          <h4>Study sessions</h4>

          <p className="calendar-subtitle">
            {selectedSessions.length} session(s) planned
          </p>

          <div className="calendar-sessions">

            {selectedSessions.map((session) => (
              <article
                key={session.id}
                className="calendar-session"
              >
                <h4>{session.title}</h4>

                <p>
                  📚 {getSubjectName(session.subjectId)}
                </p>

                <p>
                  🕒 {session.startTime} · {session.duration} min
                </p>

                <div className="calendar-session-actions">

                  <button
                    type="button"
                    className="calendar-edit-button"
                    onClick={() => handleEdit(session)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="calendar-delete-button"
                    onClick={() => handleDelete(session.id)}
                  >
                    Delete
                  </button>

                </div>
              </article>
            ))}

            {selectedSessions.length === 0 && (
              <div className="calendar-empty-events">
                <span>✨</span>

                <h4>No events planned yet!</h4>

                <p>
                  Your study sessions will appear here
                  when you add them.
                </p>
              </div>
            )}

          </div>

          <button
            type="button"
            className="calendar-back-today"
            onClick={goToToday}
          >
            Back to today
          </button>

        </aside>
      </div>

      {/* Add / Edit Session Form */}
      <section
        id="session-form"
        className="calendar-form-card"
      >

        <h2>
          {editingId !== null
            ? "✏️ Edit Study Session"
            : "+ Add a Study Session"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="calendar-form"
        >

          <label>
            Session title

            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Mathematics revision"
            />
          </label>

          <label>
            Subject

            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
            >
              <option value="">No subject</option>

              {subjects.map((subject) => (
                <option
                  key={subject.id}
                  value={subject.id}
                >
                  {subject.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Date

            <input
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>

          <label>
            Start time

            <input
              required
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </label>

          <label>
            Duration

            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">1 hour</option>
              <option value="90">1 hour 30 minutes</option>
              <option value="120">2 hours</option>
            </select>
          </label>

          <div className="calendar-form-actions">

            <button type="submit">
              {editingId !== null
                ? "Save Changes"
                : "Add Session"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="calendar-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

          </div>
        </form>
      </section>

      <footer className="calendar-footer">
        Made with love and a little bit of pink ♡
      </footer>

    </main>
  );
}
