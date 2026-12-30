import { useStore } from '../store.jsx';
import { subjectById } from '../data.js';
import { go } from '../router.js';
import Icon from './Icon.jsx';

export function Thumb({ subject }) {
  return <span className="thumb"><Icon name={subjectById(subject).icon} /></span>;
}

export default function LessonCard({ lesson }) {
  const { done } = useStore();
  const watched = done.includes(lesson.id);
  return (
    <button className="card lesson" onClick={() => go(`class-${lesson.id}`)}>
      <Thumb subject={lesson.subject} />
      <span className="card-text">
        <strong>{lesson.title}</strong>
        <span>{subjectById(lesson.subject).name} · {lesson.teacher} · {lesson.date}</span>
      </span>
      {watched
        ? <span className="tag-done"><Icon name="done" /> Done</span>
        : <span className="tag-play"><Icon name="playSmall" /> Play</span>}
    </button>
  );
}
