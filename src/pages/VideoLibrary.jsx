import { useState } from 'react';
import Layout, { BackLink } from '../components/Layout.jsx';
import Table from '../components/Table.jsx';
import { ConfirmDelete } from '../components/Modal.jsx';
import { useStore } from '../store.jsx';
import { go } from '../router.js';
import { lessonCols } from './SchoolOverview.jsx';

export default function VideoLibrary() {
  const { lessons, remove } = useStore();
  const [deleting, setDeleting] = useState(null);
  return (
    <Layout className="library-page">
      <BackLink to="school-overview" className="poppins">Video library</BackLink>
      <Table width={1117} rows={lessons} empty="No videos yet."
        cols={[
          { ...lessonCols.title(348, 32), cell: (l) => <button className="link" onClick={() => go(`class-${l.id}`)}>{l.title}</button> },
          lessonCols.grade(143), lessonCols.subject(167), lessonCols.teacher(177), lessonCols.date(167),
          { width: 115, className: 'actions', cell: (l) => <button className="btn-mini red small" aria-label={`Delete ${l.title}`} onClick={() => setDeleting(l)}>Delete</button> },
        ]} />
      {deleting && <ConfirmDelete name={deleting.title} onClose={() => setDeleting(null)} onDelete={() => remove('lessons', deleting.id)} />}
    </Layout>
  );
}
