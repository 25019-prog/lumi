
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  getNotes,
  addNote,
  updateNote,
  deleteNote,
  type Note,
} from "../notesStorage";
import { getSubjects, type Subject } from "../subjectsStorage";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [subjectId, setSubjectId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    setNotes(getNotes());
    setSubjects(getSubjects());
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    let updatedNotes: Note[];

    if (editingId !== null) {
      updatedNotes = updateNote(
        editingId,
        title.trim(),
        content.trim(),
        subjectId
      );
    } else {
      updatedNotes = addNote(
        title.trim(),
        content.trim(),
        subjectId
      );
    }

    setNotes(updatedNotes);
    resetForm();
  }

  function resetForm() {
    setTitle("");
    setContent("");
    setSubjectId(null);
    setEditingId(null);
  }

  function handleEdit(note: Note) {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setSubjectId(note.subjectId ?? null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    setNotes(deleteNote(id));

    if (editingId === id) {
      resetForm();
    }
  }

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query);

    const matchesSubject =
      selectedSubject === "all" ||
      (selectedSubject === "general" && note.subjectId === null) ||
      note.subjectId === Number(selectedSubject);

    return matchesSearch && matchesSubject;
  });

  function getSubjectName(id: number | null) {
    if (id === null) return "General Notes";

    return (
      subjects.find((subject) => subject.id === id)?.name ??
      "General Notes"
    );
  }

  function getSubjectIcon(id: number | null) {
    if (id === null) return "📝";

    return (
      subjects.find((subject) => subject.id === id)?.icon ??
      "📝"
    );
  }

  return (
    <main className="min-h-screen bg-cream p-5 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-10">
          <Link
            href="/"
            className="mb-6 inline-block font-medium text-dusty-rose hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <p className="text-sm font-semibold text-dusty-rose">
            YOUR PERSONAL SPACE
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-700">
            My Notes 📝
          </h1>

          <p className="mt-3 text-gray-500">
            Write down your ideas, organize your lessons, and keep
            your important notes in one place.
          </p>
        </header>

        {/* Note Form */}
        <section className="mb-10 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-gray-700">
            {editingId !== null ? "Edit Note" : "Create a New Note"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Note Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your note title..."
                className="w-full rounded-xl border border-blush-pink p-3 outline-none focus:border-dusty-rose"
                required
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Note Content
              </label>

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your notes here..."
                rows={7}
                className="w-full resize-y rounded-xl border border-blush-pink p-3 outline-none focus:border-dusty-rose"
                required
              />
            </div>

            {/* Subject Selection */}
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Choose a Subject
              </label>

              <select
                value={subjectId ?? ""}
                onChange={(e) =>
                  setSubjectId(
                    e.target.value === ""
                      ? null
                      : Number(e.target.value)
                  )
                }
                className="w-full rounded-xl border border-blush-pink bg-white p-3 outline-none focus:border-dusty-rose"
              >
                <option value="">📝 General Notes</option>

                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.icon} {subject.name}
                  </option>
                ))}
              </select>

              {subjects.length === 0 && (
                <p className="mt-2 text-sm text-gray-400">
                  You have no subjects yet. You can create general notes
                  or add subjects from My Subjects.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-xl bg-dusty-rose px-6 py-3 font-bold text-white transition hover:opacity-90"
              >
                {editingId !== null ? "Save Changes" : "+ Create Note"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl bg-lavender px-6 py-3 font-bold text-gray-700 hover:bg-white"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Notes List */}
        <section>
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold text-gray-700">
              Your Saved Notes
            </h2>

            <span className="w-fit rounded-full bg-lavender px-4 py-2 text-sm font-semibold text-gray-700">
              {filteredNotes.length} / {notes.length} Notes
            </span>
          </div>

          {/* Search */}
          {notes.length > 0 && (
            <>
              <div className="relative mb-4">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
                  🔍
                </span>

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title or content..."
                  className="w-full rounded-xl border border-blush-pink bg-white py-4 pl-12 pr-4 outline-none transition focus:border-dusty-rose"
                />
              </div>

              {/* Subject Filter */}
              <div className="mb-6">
                <label className="mb-2 block font-medium text-gray-700">
                  Filter by Subject
                </label>

                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full rounded-xl border border-blush-pink bg-white p-3 outline-none focus:border-dusty-rose"
                >
                  <option value="all">All Subjects</option>
                  <option value="general">📝 General Notes</option>

                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.icon} {subject.name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {notes.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <p className="text-4xl">📒</p>

              <h3 className="mt-4 text-xl font-bold text-gray-700">
                No notes yet
              </h3>

              <p className="mt-2 text-gray-500">
                Create your first note and start organizing your ideas!
              </p>
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <p className="text-4xl">🔎</p>

              <h3 className="mt-4 text-xl font-bold text-gray-700">
                No matching notes
              </h3>

              <p className="mt-2 text-gray-500">
                Try another search word or check your filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSubject("all");
                }}
                className="mt-5 rounded-xl bg-dusty-rose px-5 py-3 font-bold text-white hover:opacity-90"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredNotes.map((note) => (
                <article
                  key={note.id}
                  className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-lavender px-3 py-1 text-sm font-semibold text-gray-700">
                    <span>{getSubjectIcon(note.subjectId)}</span>
                    <span>{getSubjectName(note.subjectId)}</span>
                  </div>

                  <h3 className="break-words text-xl font-bold text-dusty-rose">
                    {note.title}
                  </h3>

                  <p className="mt-3 whitespace-pre-wrap break-words text-gray-600">
                    {note.content}
                  </p>

                  <p className="mt-4 text-xs text-gray-400">
                    Last updated:{" "}
                    {new Date(note.updatedAt).toLocaleString()}
                  </p>

                  <div className="mt-5 flex gap-4 border-t border-blush-pink pt-4">
                    <button
                      type="button"
                      onClick={() => handleEdit(note)}
                      className="font-semibold text-gray-600 hover:text-dusty-rose"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      className="font-semibold text-dusty-rose hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
