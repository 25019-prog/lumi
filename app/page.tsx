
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
        subjectId: selectedSubject
          ? Number(selectedSubject)
          : null,
      },
    ];

    setTasks(updated);
    saveTasks(updated);
    setNewTask("");
    setSelectedSubject("");
  }

  function toggleTask(id: number) {
    const updated = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updated);
    saveTasks(updated);
  }

  function deleteTask(id: number) {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
    saveTasks(updated);
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const navigation = [
    { label: "Dashboard", href: "/", icon: "⌂" },
    { label: "My Subjects", href: "/subjects", icon: "📚" },
    { label: "My Progress", href: "/progress", icon: "📊" },
    { label: "Study Schedule", href: "/schedule", icon: "📅" },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-cream md:flex-row">

      {/* Sidebar */}
      <aside className="w-full bg-lavender p-6 md:min-h-screen md:w-64">
        <h1 className="mb-2 text-3xl font-bold text-dusty-rose">
          lumi ✦
        </h1>

        <p className="mb-10 text-sm text-gray-600">
          Your study companion
        </p>

        <nav className="space-y-3">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl p-3 font-medium text-gray-700 transition hover:bg-white"
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-12 rounded-2xl bg-white/70 p-4">
          <p className="font-bold text-dusty-rose">
            Keep growing 🌸
          </p>
          <p className="mt-2 text-sm text-gray-600">
            Small steps every day lead to big achievements.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">

        <header className="mb-10">
          <p className="text-sm font-semibold text-dusty-rose">
            WELCOME BACK
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-700 sm:text-4xl">
            Your Learning Dashboard ✨
          </h2>

          <p className="mt-3 text-gray-500">
            Stay organized, stay focused, and make progress.
          </p>
        </header>

        {/* Overview Cards */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-blush-pink p-6 shadow-sm">
            <p className="text-gray-600">My Subjects</p>
            <p className="mt-3 text-3xl font-bold text-dusty-rose">
              {subjects.length}
            </p>
          </div>

          <div className="rounded-2xl bg-lavender p-6 shadow-sm">
            <p className="text-gray-600">Study Tasks</p>
            <p className="mt-3 text-3xl font-bold text-dusty-rose">
              {tasks.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-gray-600">Completed Tasks</p>
            <p className="mt-3 text-3xl font-bold text-dusty-rose">
              {completedTasks}
            </p>
          </div>
        </section>

        {/* Progress */}
        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-gray-700">
                Daily Progress
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your task completion
              </p>
            </div>

            <span className="text-2xl font-bold text-dusty-rose">
              {progress}%
            </span>
          </div>

          <div className="mt-5 h-4 w-full rounded-full bg-blush-pink">
            <div
              className="h-4 rounded-full bg-dusty-rose transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        {/* Tasks */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-xl font-bold text-gray-700">
            Today's Tasks
          </h3>

          <form
            onSubmit={handleAddTask}
            className="mb-6 flex flex-col gap-3"
          >
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="What do you need to study?"
              className="w-full rounded-xl border border-blush-pink p-3 outline-none focus:border-dusty-rose"
            />

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full rounded-xl border border-blush-pink bg-white p-3 outline-none"
            >
              <option value="">Choose a subject (optional)</option>

              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="rounded-xl bg-dusty-rose p-3 font-bold text-white hover:opacity-90"
            >
              + Add Task
            </button>
          </form>

          <div className="space-y-3">
            {tasks.map((task) => (
              <article
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-cream p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="h-5 w-5 accent-dusty-rose"
                  />

                  <div className="min-w-0">
                    <p className={`break-words font-medium ${
                      task.completed
                        ? "text-gray-400 line-through"
                        : "text-gray-700"
                    }`}>
                      {task.title}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {subjects.find(
                        (subject) => subject.id === task.subjectId
                      )?.name ?? "No subject assigned"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="shrink-0 text-sm font-semibold text-dusty-rose hover:underline"
                >
                  Delete
                </button>
              </article>
            ))}

            {tasks.length === 0 && (
              <p className="rounded-xl bg-cream p-5 text-center text-gray-500">
                No tasks yet. Add your first study task!
              </p>
            )}
          </div>
        </section>

      </section>
    </main>
  );
}
