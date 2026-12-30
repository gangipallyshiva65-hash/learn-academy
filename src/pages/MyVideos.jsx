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
  const mine = lessons.filter((l) => l.teacher === user.name).sort((a, b) => day(b.date) - day(a.date));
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
              <article className="card" key={l.id}>
                <Thumb subject={l.subject} />
                <div className="card-text">
                  <strong>{l.title}</strong>
                  <span>{l.date}{l.summary && ` · ${l.summary}`}</span>
                </div>
                <div className="card-actions">
                  <button className="btn-row" onClick={() => go(`class-${l.id}`)}>Preview</button>
                  <button className="btn-row" onClick={() => setEditing(l)}>Edit details</button>
                  <button className="btn-row red" onClick={() => setDeleting(l)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      {!mine.length && <p className="none">You haven’t uploaded any videos yet.</p>}
      {editing && <EditVideo lesson={editing} onClose={() => setEditing(null)} />}
      {deleting && <ConfirmDelete name={deleting.title} onClose={() => setDeleting(null)} onDelete={() => remove('lessons', deleting.id)} />}
    </Layout>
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
