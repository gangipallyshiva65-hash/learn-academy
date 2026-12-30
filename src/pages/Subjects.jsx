import Layout, { BackLink } from '../components/Layout.jsx';
import Icon from '../components/Icon.jsx';
import { useStore } from '../store.jsx';
import { SUBJECTS } from '../data.js';
import { go } from '../router.js';

export default function Subjects() {
  const { user, lessons } = useStore();
  return (
    <Layout className="subjects-page">
      <BackLink to="todays-lessons">Browse subjects</BackLink>
      <p className="lead">Choose a subject to explore its lessons.</p>
      <div className="subject-grid">
        {SUBJECTS.map((s) => {
          const n = lessons.filter((l) => l.subject === s.id && l.grade === user.grade).length;
          return (
            <button className="subject" key={s.id} onClick={() => go(`subject-${s.id}`)}>
              <span className="subject-icon" style={{ background: s.circle, color: s.ink, '--cut': s.circle }}><Icon name={s.icon} /></span>
              <strong>{s.name}</strong>
              <span>{n} {n === 1 ? 'lesson' : 'lessons'}</span>
            </button>
          );
        })}
      </div>
    </Layout>
  );
}
