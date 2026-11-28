
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  getSubjects,
  getTasks,
  addSubject,
  deleteSubject,
  type Subject,
  type Task,
} from "../subjectsStorage";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newSubject, setNewSubject] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function updateData() {
      setSubjects(getSubjects());
      setTasks(getTasks());
    }

    updateData();
    setLoaded(true);

    window.addEventListener("focus", updateData);

    return () => {
      window.removeEventListener("focus", updateData);
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newSubject.trim()) return;

    setSubjects(addSubject(newSubject));
    setNewSubject("");
  }

  function handleDelete(id: number) {
    setSubjects(deleteSubject(id));
    setTasks(getTasks());
  }

  if (!loaded) return null;

  return (
    <main className="min-h-screen bg-cream p-5 sm:p-10">

      <Link href="/" className="text-dusty-rose font-bold">
        ← Back to Dashboard
      </Link>

      <header className="flex flex-wrap justify-between items-center gap-4 mt-6">
        <div>
          <h1 className="text-4xl font-bold text-dusty-rose">
            My Subjects ✦
          </h1>
          <p className="text-gray-600 mt-2">
            Organize your learning journey.
          </p>
        </div>

        <div className="bg-lavender p-4 rounded-2xl">
          <p className="text-sm text-gray-600">Total Subjects</p>
          <p className="text-3xl font-bold text-dusty-rose">
            {subjects.length}
          </p>
        </div>
      </header>

      {/* Add Subject */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 mt-10"
      >
        <input
          value={newSubject}
          onChange={(event) => setNewSubject(event.target.value)}
          placeholder="Enter a subject name..."
          className="flex-1 min-w-0 bg-white border border-blush-pink rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-lavender"
        />

        <button
          type="submit"
          className="bg-dusty-rose text-white px-6 py-3 rounded-xl"
        >
          + Add Subject
        </button>
      </form>

      {/* Subjects Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {subjects.map((subject, index) => {
          const subjectTasks = tasks.filter(
            (task) => task.subjectId === subject.id
          );

          const completedTasks = subjectTasks.filter(
            (task) => task.completed
          ).length;

          const progress =
            subjectTasks.length === 0
              ? 0
              : Math.round(
                  (completedTasks / subjectTasks.length) * 100
                );

          return (
            <article
              key={subject.id}
              className={`p-6 rounded-2xl shadow-sm ${
                index % 2 === 0 ? "bg-blush-pink" : "bg-lavender"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-3xl">{subject.icon}</span>

                <button
                  type="button"
                  onClick={() => handleDelete(subject.id)}
                  aria-label={`Delete ${subject.name}`}
                  className="text-gray-500 hover:text-red-500"
                >
                  ✕
                </button>
              </div>

              <h2 className="text-xl font-bold text-gray-700 mt-5">
                {subject.name}
              </h2>

              <div className="flex justify-between mt-6 text-sm">
                <span className="text-gray-600">Study Progress</span>
                <span className="font-bold text-dusty-rose">
                  {progress}%
                </span>
              </div>

              <div className="w-full bg-white/70 rounded-full h-3 mt-3">
                <div
                  className="bg-dusty-rose h-3 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-sm text-gray-600 mt-3">
                {completedTasks} of {subjectTasks.length} tasks completed
              </p>
            </article>
          );
        })}
      </section>

      {subjects.length === 0 && (
        <p className="text-center text-gray-500 mt-12">
          No subjects yet. Add your first subject! 🌸
        </p>
      )}
    </main>
  );
}
