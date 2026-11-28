"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  getSubjects,
  getTasks,
  saveTasks,
  type Subject,
  type Task,
} from "./subjectsStorage";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newTask, setNewTask] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  useEffect(() => {
    function loadData() {
      setTasks(getTasks());
      setSubjects(getSubjects());
    }

    loadData();
    window.addEventListener("focus", loadData);

    return () => window.removeEventListener("focus", loadData);
  }, []);

  function handleAddTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newTask.trim()) return;

    const updated = [
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        time: "Not scheduled",
        completed: false,
        subjectId: selectedSubject ? Number(selectedSubject) : null,
      },
    ];

    setTasks(updated);
    saveTasks(updated);
    setNewTask("");
    setSelectedSubject("");
  }

  function toggleTask(id: number) {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    setTasks(updated);
    saveTasks(updated);
  }

  function deleteTask(id: number) {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
    saveTasks(updated);
  }

  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  
const navigation = [
  { label: "Dashboard", href: "/", icon: "⌂" },
  { label: "My Subjects", href: "/subjects", icon: "📚" },
  { label: "My Progress", href: "/progress", icon: "📊" },
  { label: "Study Schedule", href: "/schedule", icon: "📅" },
  { label: "Pomodoro Timer", href: "/pomodoro", icon: "◷" },
  { label: "Study Hours", href: "/study-hours", icon: "✧" },
  { label: "My Exams", href: "/exams", icon: "♡" },
  { label: "My Notes", href: "/notes", icon: "📝" },
];


  return (
    <main className="lumi-dashboard">

      {/* SIDEBAR */}
      <aside className="lumi-sidebar">
        <div>
          <h1 className="lumi-logo">✿ Lumi</h1>
          <p className="lumi-sidebar-subtitle">YOUR STUDY SPACE</p>
        </div>

        <nav className="lumi-nav">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`lumi-nav-link ${
                item.href === "/" ? "active" : ""
              }`}
            >
              <span className="lumi-nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="lumi-sidebar-note">
          <span>🌷</span>
          <p className="lumi-note-title">Little steps...</p>
          <p>
            Small steps every day lead to beautiful achievements.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="lumi-content">

        <header className="lumi-topbar">
          <div>
            <p className="lumi-eyebrow">YOUR PERSONAL STUDY PLANNER</p>
            <h2>Hello, lovely! ♡</h2>
            <p className="lumi-muted">
              Let's make today a productive one.
            </p>
          </div>

          <div className="lumi-avatar">L</div>
        </header>

        {/* WELCOME */}
        <section className="lumi-welcome-card">
          <div>
            <p>YOUR STUDY JOURNEY ✨</p>
            <h2>Make time for your dreams.</h2>
            <span>One little step at a time. You've got this!</span>
          </div>
          <div className="lumi-welcome-flower">🌸</div>
        </section>

        {/* OVERVIEW */}
        <section className="lumi-section">
          <div className="lumi-section-heading">
            <h3>My Overview</h3>
            <span>♡</span>
          </div>

          <div className="lumi-stats-grid">
            <div className="lumi-stat-card pink">
              <span className="lumi-stat-icon">📚</span>
              <p>My Subjects</p>
              <h2>{subjects.length}</h2>
            </div>

            <div className="lumi-stat-card lavender">
              <span className="lumi-stat-icon">✎</span>
              <p>Study Tasks</p>
              <h2>{tasks.length}</h2>
            </div>

            <div className="lumi-stat-card white">
              <span className="lumi-stat-icon">♡</span>
              <p>Completed Tasks</p>
              <h2>{completedTasks}</h2>
            </div>
          </div>
        </section>

        {/* PROGRESS */}
        <section className="lumi-panel">
          <div className="lumi-panel-heading">
            <div>
              <p className="lumi-eyebrow">KEEP GOING</p>
              <h3>Daily Progress</h3>
              <p className="lumi-muted">
                Every completed task is a little victory.
              </p>
            </div>

            <span className="lumi-progress-number">{progress}%</span>
          </div>

          <div className="lumi-progress-track">
            <div
              className="lumi-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        {/* TASKS */}
        <section className="lumi-panel">
          <div className="lumi-panel-heading">
            <div>
              <p className="lumi-eyebrow">YOUR TO-DO LIST</p>
              <h3>Today's Tasks</h3>
              <p className="lumi-muted">
                A little progress goes a long way.
              </p>
            </div>
            <span className="lumi-task-decoration">✿</span>
          </div>

          <form onSubmit={handleAddTask} className="lumi-task-form">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="What do you need to study?"
              className="lumi-input"
            />

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="lumi-input"
            >
              <option value="">Choose a subject (optional)</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>

            <button type="submit" className="lumi-primary-button">
              + Add Task
            </button>
          </form>

          <div className="lumi-task-list">
            {tasks.map((task) => (
              <article key={task.id} className="lumi-task-item">
                <div className="lumi-task-main">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="lumi-checkbox"
                  />

                  <div className="lumi-task-copy">
                    <p
                      className={`lumi-task-title ${
                        task.completed ? "completed" : ""
                      }`}
                    >
                      {task.title}
                    </p>

                    <p className="lumi-task-subject">
                      {subjects.find(
                        (subject) => subject.id === task.subjectId
                      )?.name ?? "No subject assigned"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className="lumi-delete-button"
                >
                  Delete
                </button>
              </article>
            ))}

            {tasks.length === 0 && (
              <div className="lumi-empty-state">
                <span>🌷</span>
                <p>No tasks yet.</p>
                <small>Add your first study task and start growing!</small>
              </div>
            )}
          </div>
        </section>

        <footer className="lumi-footer">
          Made with ♡ for your little study journey
        </footer>
      </section>
    </main>
  );
}