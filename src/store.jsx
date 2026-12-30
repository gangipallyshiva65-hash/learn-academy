import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ADMIN, LESSONS, STUDENTS, TEACHERS, TODAY } from './data.js';

const KEY = 'learn-academy-v1';
const seed = () => ({ lessons: LESSONS, students: STUDENTS, teachers: TEACHERS, progress: {}, session: null, topics: true });

// Lessons saved in a browser by an earlier version get the topics and videos added since.
const update = (lessons, addTopics) => lessons.map((l) => {
  const now = !l.uploaded && LESSONS.find((x) => x.id === l.id);
  return now ? { ...l, media: now.media, summary: l.summary || (addTopics ? now.summary : '') } : l;
});

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved) return seed();
    const state = { ...seed(), ...saved };
    return { ...state, lessons: update(state.lessons, !saved.topics) };
  } catch {
    return seed();
  }
}

const Store = createContext(null);
export const useStore = () => useContext(Store);

// Clips picked from the device live only while the page is open.
const localClips = new Map();
export const clipFor = (lesson) => localClips.get(lesson.id) || lesson.link || null;

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
const uniqueId = (text, list) => {
  const base = slug(text);
  let id = base;
  for (let n = 2; list.some((x) => x.id === id); n++) id = `${base}-${n}`;
  return id;
};
const todayText = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private window: keep going in memory */ }
  }, [state]);

  const { session, students, teachers, lessons, progress } = state;
  const user = useMemo(() => {
    if (!session) return null;
    if (session.role === 'admin') return { ...ADMIN, role: 'admin' };
    const found = (session.role === 'student' ? students : teachers).find((p) => p.id === session.id);
    return found ? { ...found, role: session.role } : null;
  }, [session, students, teachers]);

  const signIn = useCallback((role, username, password) => {
    const list = role === 'admin' ? [{ ...ADMIN, id: 'admin' }] : role === 'teacher' ? teachers : students;
    const match = list.find((p) => same(p.username, username) && p.password === password);
    if (!match) return false;
    setState((s) => ({ ...s, session: { role, id: match.id } }));
    return true;
  }, [students, teachers]);

  const signOut = useCallback(() => setState((s) => ({ ...s, session: null })), []);

  const who = user?.role === 'student' ? user.id : 'guest';
  const done = progress[who] || [];
  const toggleDone = useCallback((id) => setState((s) => {
    const mine = s.progress[who] || [];
    return { ...s, progress: { ...s.progress, [who]: mine.includes(id) ? mine.filter((x) => x !== id) : [...mine, id] } };
  }), [who]);

  const save = useCallback((kind, item) => setState((s) => {
    const list = s[kind];
    const next = item.id
      ? list.map((x) => (x.id === item.id ? { ...x, ...item } : x))
      : [...list, { ...item, id: uniqueId(item.username || item.name, list) }];
    return { ...s, [kind]: next };
  }), []);

  const remove = useCallback((kind, id) => setState((s) => {
    const next = { ...s, [kind]: s[kind].filter((x) => x.id !== id) };
    if (kind === 'lessons') {
      localClips.delete(id);
      const gone = s.lessons.find((l) => l.id === id);
      next.teachers = s.teachers.map((t) => (t.name === gone?.teacher ? { ...t, videos: Math.max(0, t.videos - 1) } : t));
    }
    return next;
  }), []);

  const addLesson = useCallback((lesson, file) => {
    const id = uniqueId(lesson.title, lessons);
    if (file) localClips.set(id, URL.createObjectURL(file));
    setState((s) => ({
      ...s,
      lessons: [{ ...lesson, id, date: todayText(), uploaded: true }, ...s.lessons],
      teachers: s.teachers.map((t) => (t.name === lesson.teacher ? { ...t, videos: t.videos + 1 } : t)),
    }));
    return id;
  }, [lessons]);

  const isToday = (lesson) => lesson.uploaded || lesson.date === TODAY;

  const value = { user, students, teachers, lessons, done, isToday, signIn, signOut, toggleDone, save, remove, addLesson };
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
