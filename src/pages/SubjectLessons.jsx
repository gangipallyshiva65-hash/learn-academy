import Layout, { BackLink } from '../components/Layout.jsx';
import LessonCard from '../components/LessonCard.jsx';
import Icon from '../components/Icon.jsx';
import { useStore } from '../store.jsx';
import { subjectById } from '../data.js';

export default function SubjectLessons({ id }) {
  const { user, lessons } = useStore();
  const subject = subjectById(id);
  const list = lessons.filter((l) => l.subject === subject.id && l.grade === user.grade);
  return (
    <Layout className="topics-page">
      <BackLink to="subjects" className="small">Browse subjects</BackLink>
      <h1 className="topic-title" style={{ '--ink': subject.ink }}><Icon name={subject.icon} /> {subject.heading} · {user.grade}</h1>
      <div className="cards">
        {list.map((l) => <LessonCard key={l.id} lesson={l} />)}
        {!list.length && <p className="none">No {subject.name} lessons for {user.grade} yet.</p>}
      </div>
    </Layout>
  );
}
