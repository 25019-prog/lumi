
export type Subject = {
  id: number;
  name: string;
  progress: number;
  icon: string;
};

export type Task = {
  id: number;
  title: string;
  time: string;
  completed: boolean;
  subjectId: number | null;
};

const SUBJECTS_KEY = "lumi-subjects";
const TASKS_KEY = "lumi-tasks";

export function getSubjects(): Subject[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(SUBJECTS_KEY);
    return saved ? JSON.parse(saved) as Subject[] : [];
  } catch {
    return [];
  }
}

export function saveSubjects(subjects: Subject[]) {
  if (typeof window === "undefined") return;

  localStorage.setItem(SUBJECTS_KEY, JSON.stringify(subjects));
}

export function addSubject(name: string) {
  const current = getSubjects();

  const newSubject: Subject = {
    id: Date.now(),
    name: name.trim(),
    progress: 0,
    icon: "📚",
  };

  const updated = [...current, newSubject];
  saveSubjects(updated);

  return updated;
}

export function deleteSubject(id: number) {
  const updated = getSubjects().filter(
    (subject) => subject.id !== id
  );

  saveSubjects(updated);

  // Unlink tasks from the deleted subject instead of deleting them.
  const updatedTasks = getTasks().map((task) =>
    task.subjectId === id
      ? { ...task, subjectId: null }
      : task
  );

  saveTasks(updatedTasks);

  return updated;
}

export function getTasks(): Task[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(TASKS_KEY);

    if (saved !== null) {
      return JSON.parse(saved) as Task[];
    }

    return [
      {
        id: 1,
        title: "Review Mathematics",
        time: "9:00 AM",
        completed: false,
        subjectId: null,
      },
      {
        id: 2,
        title: "Read Biology chapter",
        time: "10:30 AM",
        completed: true,
        subjectId: null,
      },
      {
        id: 3,
        title: "Practice English",
        time: "2:00 PM",
        completed: false,
        subjectId: null,
      },
    ];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]) {
  if (typeof window === "undefined") return;

  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}
