
export type Note = {
  id: number;
  title: string;
  content: string;
  subjectId: number | null;
  createdAt: string;
  updatedAt: string;
};

const NOTES_KEY = "lumi-notes";

export function getNotes(): Note[] {
  if (typeof window === "undefined") return [];

  const savedNotes = localStorage.getItem(NOTES_KEY);

  if (!savedNotes) return [];

  try {
    const parsedNotes = JSON.parse(savedNotes) as Partial<Note>[];

    return parsedNotes.map((note) => ({
      ...note,
      subjectId: note.subjectId ?? null,
    })) as Note[];
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

export function addNote(
  title: string,
  content: string,
  subjectId: number | null
): Note[] {
  const notes = getNotes();
  const now = new Date().toISOString();

  const newNote: Note = {
    id: Date.now(),
    title,
    content,
    subjectId,
    createdAt: now,
    updatedAt: now,
  };

  const updatedNotes = [newNote, ...notes];
  saveNotes(updatedNotes);

  return updatedNotes;
}

export function updateNote(
  id: number,
  title: string,
  content: string,
  subjectId: number | null
): Note[] {
  const notes = getNotes();

  const updatedNotes = notes.map((note) =>
    note.id === id
      ? {
          ...note,
          title,
          content,
          subjectId,
          updatedAt: new Date().toISOString(),
        }
      : note
  );

  saveNotes(updatedNotes);
  return updatedNotes;
}

export function deleteNote(id: number): Note[] {
  const updatedNotes = getNotes().filter((note) => note.id !== id);
  saveNotes(updatedNotes);

  return updatedNotes;
}
