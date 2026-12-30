import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store.jsx';
import { go, useRoute } from '../router.js';
import logo from '../assets/logo.png';
import Icon from './Icon.jsx';

const MENUS = [
  { id: 'student', items: [['Today’s Classes', 'todays-lessons'], ['Subjects', 'subjects']] },
  { id: 'teacher', items: [['My Videos', 'my-videos'], ['Upload Video', 'upload-video']] },
  { id: 'admin', items: [['Home', 'school-overview'], ['Student', 'students'], ['Teacher', 'teachers'], ['All Videos', 'video-library']] },
];

export default function Header({ photo = false, teacherLabel = 'Teachers' }) {
  const [open, setOpen] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const bar = useRef(null);
  const page = useRoute();
  const { user, signOut } = useStore();
  const labels = { student: 'Student', teacher: teacherLabel, admin: 'Admin' };

  useEffect(() => { setOpen(null); setDrawer(false); }, [page]);
  useEffect(() => {
    const away = (e) => { if (!bar.current?.contains(e.target)) { setOpen(null); setDrawer(false); } };
    const esc = (e) => { if (e.key === 'Escape') { setOpen(null); setDrawer(false); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, []);

  const pick = (to) => { setOpen(null); setDrawer(false); go(to); };

  return (
    <header className={`header ${photo ? 'on-photo' : ''} ${drawer ? 'drawer-open' : ''}`} ref={bar}>
      <div className="header-in">
        <button className="brand" onClick={() => pick('home')}>
          <img src={logo} alt="" /> <span>Learn Academy</span>
        </button>

        <button className="burger" aria-label="Menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)}>
          <i /><i /><i />
        </button>

        <div className="header-links">
          <nav aria-label="Main">
            <button className="nav-item" onClick={() => pick('home')}>Home</button>
            {MENUS.map(({ id, items }) => (
              <div className={`nav-group ${open === id ? 'open' : ''}`} key={id}>
                <button className="nav-item" aria-haspopup="menu" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>
                  {labels[id]} <Icon name="chev" />
                </button>
                {open === id && (
                  <div className={`nav-menu menu-${id}`} role="menu">
                    {items.map(([text, to]) => <button key={to} role="menuitem" onClick={() => pick(to)}>{text}</button>)}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <LessonSearch />
          {user
            ? <button className="btn-pill" onClick={() => { signOut(); pick('sign-in'); }}>Log Out</button>
            : <button className="btn-pill" onClick={() => pick('sign-in')}>Sign in</button>}
        </div>
      </div>
    </header>
  );
}

function LessonSearch() {
  const [text, setText] = useState('');
  const { lessons, user } = useStore();
  const q = text.trim().toLowerCase();
  const pool = user?.role === 'student' ? lessons.filter((l) => l.grade === user.grade) : lessons;
  const hits = q ? pool.filter((l) => l.title.toLowerCase().includes(q)).slice(0, 6) : [];
  const openLesson = (id) => { setText(''); go(`class-${id}`); };

  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); if (hits[0]) openLesson(hits[0].id); }}>
      <Icon name="search" />
      <input id="lesson-search" type="search" placeholder="Search lessons" aria-label="Search lessons" autoComplete="off"
        value={text} onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape') setText(''); }}
        onBlur={(e) => { if (!e.currentTarget.form.contains(e.relatedTarget)) setText(''); }} />
      {q && (
        <div className="nav-menu search-menu" onPointerDown={(e) => e.preventDefault()}>
          {hits.map((l) => <button type="button" key={l.id} onClick={() => openLesson(l.id)}>{l.title}</button>)}
          {!hits.length && <p>No lessons found</p>}
        </div>
      )}
    </form>
  );
}
