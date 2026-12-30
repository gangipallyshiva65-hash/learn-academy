import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import Table from '../components/Table.jsx';
import Icon from '../components/Icon.jsx';
import { StudentForm, TeacherForm } from '../components/PeopleForms.jsx';
import { useStore } from '../store.jsx';
import { LESSONS, STUDENTS, subjectById, TEACHERS, TOTALS } from '../data.js';
import { go } from '../router.js';

export const lessonCols = {
  title: (w, p) => ({ head: 'LESSON', width: w, headPad: p, pad: p + 2, className: 'strong', cell: (l) => l.title }),
  grade: (w) => ({ head: 'GRADE', width: w, headPad: 0, pad: 2, cell: (l) => l.grade }),
  subject: (w) => ({ head: 'SUBJECT', width: w, headPad: 0, pad: 0, cell: (l) => <span className="pill">{subjectById(l.subject).tag}</span> }),
  teacher: (w) => ({ head: 'TEACHER', width: w, headPad: 6, pad: 0, cell: (l) => l.teacher }),
  date: (w) => ({ head: 'DATE', width: w, headPad: 23, pad: 0, cell: (l) => l.date }),
};

export default function SchoolOverview() {
  const { students, teachers, lessons } = useStore();
  const [adding, setAdding] = useState(null);
  const fresh = lessons.filter((l) => l.uploaded).length;
  const stats = [
    ['student', 'Student', TOTALS.students + students.length - STUDENTS.length, 'students'],
    ['teacher', 'Teachers', TOTALS.teachers + teachers.length - TEACHERS.length, 'teachers'],
    ['videos', 'Videos', TOTALS.videos + lessons.length - LESSONS.length, 'video-library'],
  ];
  return (
    <Layout className="overview-page">
      <section className="banner">
        <h1>School overview</h1>
        <p>{TOTALS.today + fresh} videos published today</p>
        <div className="banner-buttons">
          <button onClick={() => setAdding('student')}><i>+</i> Add student</button>
          <button onClick={() => setAdding('teacher')}><i>+</i> Add teacher</button>
        </div>
      </section>
      <div className="stats">
        {stats.map(([icon, label, n, to]) => (
          <button key={to} onClick={() => go(to)}><span><Icon name={icon} /> {label}</span><strong>{n}</strong></button>
        ))}
      </div>
      <h2 className="title poppins">Recent uploads</h2>
      <Table width={894} rows={lessons.slice(0, 5)} empty="No videos yet."
        cols={[lessonCols.title(317, 32), lessonCols.grade(143), lessonCols.subject(157), lessonCols.teacher(148), lessonCols.date(129)]} />
      {adding === 'student' && <StudentForm x={296} onClose={() => setAdding(null)} />}
      {adding === 'teacher' && <TeacherForm x={305} onClose={() => setAdding(null)} />}
    </Layout>
  );
}
