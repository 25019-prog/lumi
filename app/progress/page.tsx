
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getSubjects,
  getTasks,
  type Subject,
  type Task,
} from "../subjectsStorage";

export default function ProgressPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function loadData() {
      setSubjects(getSubjects());
      setTasks(getTasks());
    }

    loadData();
    setLoaded(true);

    window.addEventListener("focus", loadData);

    return () => window.removeEventListener("focus", loadData);
  }, []);

  if (!loaded) return null;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const overallProgress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  return (
    <main className="min-h-screen bg-cream p-5 sm:p-10">

      <Link
        href="/"
        className="text-dusty-rose font-bold hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <header className="mt-8">
        <p className="text-sm font-semibold text-dusty-rose">
          YOUR LEARNING JOURNEY
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-dusty-rose mt-2">
          My Progress ✦
        </h1>

        <p className="text-gray-600 mt-3">
          Track your achievements and keep growing every day.
        </p>
      </header>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

        <div className="bg-blush-pink p-6 rounded-2xl shadow-sm">
          <p className="text-gray-600">Total Tasks</p>
          <p className="text-3xl font-bold text-dusty-rose mt-3">
            {tasks.length}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            All your study tasks
          </p>
        </div>

        <div className="bg-lavender p-6 rounded-2xl shadow-sm">
          <p className="text-gray-600">Completed</p>
          <p className="text-3xl font-bold text-dusty-rose mt-3">
            {completedTasks}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Tasks finished
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-600">Pending</p>
          <p className="text-3xl font-bold text-dusty-rose mt-3">
            {pendingTasks}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Tasks remaining
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <p className="text-gray-600">Subjects</p>
          <p className="text-3xl font-bold text-dusty-rose mt-3">
            {subjects.length}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Your study subjects
          </p>
        </div>

      </section>

      {/* Overall Progress */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mt-8">

        <div className="flex justify-between items-center gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-700">
              Overall Progress
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Your overall task completion
            </p>
          </div>

          <span className="text-3xl font-bold text-dusty-rose">
            {overallProgress}%
          </span>
        </div>

        <div className="w-full bg-blush-pink rounded-full h-4 mt-6">
          <div
            className="bg-dusty-rose h-4 rounded-full transition-all"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mt-3">
          You completed {completedTasks} out of {tasks.length} tasks.
        </p>

      </section>

      {/* Subject Progress */}
      <section className="mt-10">

        <h2 className="text-2xl font-bold text-dusty-rose mb-6">
          Progress by Subject
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {subjects.map((subject, index) => {
            const subjectTasks = tasks.filter(
              (task) => task.subjectId === subject.id
            );

            const completed = subjectTasks.filter(
              (task) => task.completed
            ).length;

            const progress =
              subjectTasks.length === 0
                ? 0
                : Math.round(
                    (completed / subjectTasks.length) * 100
                  );

            return (
              <article
                key={subject.id}
                className={`p-6 rounded-2xl shadow-sm ${
                  index % 2 === 0 ? "bg-blush-pink" : "bg-lavender"
                }`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-700">
                    {subject.icon} {subject.name}
                  </h3>

                  <span className="font-bold text-dusty-rose">
                    {progress}%
                  </span>
                </div>

                <div className="w-full bg-white/70 rounded-full h-3 mt-5">
                  <div
                    className="bg-dusty-rose h-3 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="text-sm text-gray-600 mt-3">
                  {completed} of {subjectTasks.length} tasks completed
                </p>
              </article>
            );
          })}

          {subjects.length === 0 && (
            <p className="bg-white p-6 rounded-2xl text-gray-500">
              No subjects yet. Add subjects to start tracking progress.
            </p>
          )}

        </div>
      </section>

      {/* Pending Tasks */}
      <section className="mt-10">

        <h2 className="text-2xl font-bold text-dusty-rose mb-6">
          Tasks to Complete
        </h2>

        <div className="space-y-3">

          {tasks.filter((task) => !task.completed).map((task) => {
            const subject = subjects.find(
              (item) => item.id === task.subjectId
            );

            return (
              <div
                key={task.id}
                className="bg-white p-5 rounded-2xl shadow-sm flex justify-between items-center gap-3"
              >
                <div>
                  <h3 className="font-semibold text-gray-700">
                    {task.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {subject?.name ?? "No subject assigned"}
                  </p>
                </div>

                <span className="text-sm text-dusty-rose">
                  Pending
                </span>
              </div>
            );
          })}

          {pendingTasks === 0 && (
            <p className="bg-white p-6 rounded-2xl text-center text-gray-600">
              Amazing! All your tasks are completed. 🌸
            </p>
          )}

        </div>
      </section>

    </main>
  );
}
