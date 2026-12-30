import { useState } from 'react';
import Layout from './Layout.jsx';
import Table from './Table.jsx';
import Icon from './Icon.jsx';
import { ConfirmDelete } from './Modal.jsx';
import { useStore } from '../store.jsx';

// Students and Teachers share one layout.
export default function PeoplePage({ kind, word, width, cols, actionWidth, form: Form, formX, match }) {
  const store = useStore();
  const [find, setFind] = useState('');
  const [editing, setEditing] = useState(null); // null | 'new' | person
  const [deleting, setDeleting] = useState(null);
  const q = find.trim().toLowerCase();
  const rows = store[kind].filter((p) => !q || match(p).toLowerCase().includes(q));

  return (
    <Layout className={`people-page ${kind}-page`}>
      <h1 className="sr">{word}s</h1>
      <div className="people-tools">
        <label className="search find"><Icon name="search" /><input id={`find-${kind}`} type="search" placeholder={`Find ${kind}`} aria-label={`Find ${kind}`} value={find} onChange={(e) => setFind(e.target.value)} /></label>
        <button className="btn-add" onClick={() => setEditing('new')}><i>+</i> Add {word}</button>
      </div>
      <Table width={width} rows={rows} empty={q ? `No ${kind} match “${find.trim()}”.` : `No ${kind} yet.`}
        cols={[...cols, {
          width: actionWidth, className: 'actions',
          cell: (p) => <><button className="btn-mini" aria-label={`Edit ${p.name}`} onClick={() => setEditing(p)}>Edit</button><button className="btn-mini red" aria-label={`Delete ${p.name}`} onClick={() => setDeleting(p)}>Delete</button></>,
        }]} />
      {editing && <Form {...{ [word]: editing === 'new' ? undefined : editing }} x={formX} onClose={() => setEditing(null)} />}
      {deleting && <ConfirmDelete name={deleting.name} onClose={() => setDeleting(null)} onDelete={() => store.remove(kind, deleting.id)} />}
    </Layout>
  );
}
