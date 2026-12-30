import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import Modal, { ConfirmDelete } from '../components/Modal.jsx';
import Icon from '../components/Icon.jsx';
import { Thumb } from '../components/LessonCard.jsx';
import { useStore } from '../store.jsx';
import { subjectById } from '../data.js';
import { go } from '../router.js';

const day = (text) => Date.parse(text) || 0;
const gradeNo = (g) => Number(g.replace(/\D/g, ''));

export default function MyVideos() {
  const { user, lessons, remove } = useStore();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const newest = [...lessons].sort((a, b) => day(b.date) - day(a.date));
  const mine = newest.filter((l) => l.teacher === user.name);
  const others = newest.filter((l) => l.teacher !== user.name).sort((a, b) => gradeNo(a.grade) - gradeNo(b.grade));
  const teachers = [...new Set(lessons.map((l) => l.teacher))].filter((name) => name !== user.name);
  const grades = [...new Set(mine.map((l) => l.grade))].sort((a, b) => gradeNo(a) - gradeNo(b));

  return (
    <Layout className="videos-page">
      <section className="banner">
        <h1>Hi, {user.name}</h1>
        <p>{subjectById(user.subject).name} · {mine.length} published {mine.length === 1 ? 'video' : 'videos'}</p>
        <button className="btn-upload" onClick={() => go('upload-video')}><Icon name="upload" /> Upload a video</button>
      </section>
      <h2 className="title">My videos</h2>
      {grades.map((grade) => (
        <section key={grade} className="video-group">
          <h3>{grade} · {subjectById(user.subject).name}</h3>
          <div className="cards">
            {mine.filter((l) => l.grade === grade).map((l) => (
              <VideoCard key={l.id} lesson={l} line={[l.teacher, l.date, l.summary]}>
                <button className="btn-row" onClick={() => setEditing(l)}>Edit details</button>
                <button className="btn-row red" onClick={() => setDeleting(l)}>Delete</button>
              </VideoCard>
            ))}
          </div>
        </section>
      ))}
      {!mine.length && <p className="none">You haven’t uploaded any videos yet.</p>}
      {teachers.length > 0 && <h2 className="title other-videos">Other teachers’ videos</h2>}
      {teachers.map((name) => {
        const list = others.filter((l) => l.teacher === name);
        const subjects = [...new Set(list.map((l) => subjectById(l.subject).name))].join(', ');
        return (
          <section key={name} className="video-group">
            <h3>{name} · {subjects}</h3>
            <div className="cards">
              {list.map((l) => <VideoCard key={l.id} lesson={l} line={[l.teacher, l.grade, l.date, l.summary]} />)}
            </div>
          </section>
        );
      })}
      {editing && <EditVideo lesson={editing} onClose={() => setEditing(null)} />}
      {deleting && <ConfirmDelete name={deleting.title} onClose={() => setDeleting(null)} onDelete={() => remove('lessons', deleting.id)} />}
    </Layout>
  );
}

function VideoCard({ lesson, line, children }) {
  return (
    <article className="card">
      <Thumb subject={lesson.subject} />
      <div className="card-text">
        <strong>{lesson.title}</strong>
        <span>{line.filter(Boolean).join(' · ')}</span>
      </div>
      <div className="card-actions">
        <button className="btn-row" onClick={() => go(`class-${lesson.id}`)}>Preview</button>
        {children}
      </div>
    </article>
  );
}

function EditVideo({ lesson, onClose }) {
  const { save } = useStore();
  const [title, setTitle] = useState(lesson.title);
  const [summary, setSummary] = useState(lesson.summary);
  const [error, setError] = useState('');
  const submit = () => {
    if (!title.trim()) { setError('Enter a lesson title.'); return; }
    save('lessons', { id: lesson.id, title: title.trim(), summary: summary.trim() });
    onClose();
  };
  return (
    <Modal title="Edit video" className="edit-video" dim={0.65} error={error} onClose={onClose} onSubmit={submit}>
      <label htmlFor="edit-title">Lesson title</label>
      <input id="edit-title" value={title} onChange={(e) => { setTitle(e.target.value); setError(''); }} />
      <label htmlFor="edit-summary">Lesson summary</label>
      <textarea id="edit-summary" value={summary} onChange={(e) => setSummary(e.target.value)} />
    </Modal>
  );
}
