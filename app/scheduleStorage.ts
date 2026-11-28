
export type StudySession = {
  id: number;
  title: string;
  date: string;
  startTime: string;
  duration: number;
  subjectId: number | null;
};

const SCHEDULE_KEY = "lumi-schedule";

export function getSessions(): StudySession[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(SCHEDULE_KEY);
    return saved ? JSON.parse(saved) as StudySession[] : [];
  } catch {
    return [];
  }
}

export function saveSessions(sessions: StudySession[]) {
  if (typeof window === "undefined") return;

  localStorage.setItem(SCHEDULE_KEY, JSON.stringify(sessions));
}

export function addSession(
  session: Omit<StudySession, "id">
): StudySession[] {
  const updated = [
    ...getSessions(),
    { ...session, id: Date.now() },
  ];

  saveSessions(updated);
  return updated;
}

export function updateSession(
  id: number,
  changes: Omit<StudySession, "id">
): StudySession[] {
  const updated = getSessions().map((session) =>
    session.id === id
      ? { ...session, ...changes }
      : session
  );

  saveSessions(updated);
  return updated;
}

export function deleteSession(id: number): StudySession[] {
  const updated = getSessions().filter(
    (session) => session.id !== id
  );

  saveSessions(updated);
  return updated;
}
