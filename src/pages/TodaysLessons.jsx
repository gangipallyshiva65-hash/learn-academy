import Layout from '../components/Layout.jsx';
import LessonCard from '../components/LessonCard.jsx';
import { useStore } from '../store.jsx';

export default function TodaysLessons() {
  const { user, lessons, done, isToday } = useStore();
  const mine = lessons.filter((l) => l.grade === user.grade);
  const today = mine.filter(isToday);
  const watched = mine.filter((l) => done.includes(l.id)).length;
  return (
    <Layout className="lessons-page">
      <section className="banner">
        <h1>Hi, {user.name}</h1>
        <p>{user.grade} · {today.length} new lessons today</p>
        <div className="progress" role="progressbar" aria-label="Lessons watched" aria-valuemin="0" aria-valuemax={mine.length} aria-valuenow={watched}>
          <i style={{ width: `${mine.length ? (watched / mine.length) * 100 : 0}%` }} />
        </div>
        <p>{watched} of {mine.length} lessons watched</p>
      </section>
      <h2 className="title">Today’s lessons</h2>
      <div className="cards">
        {today.map((l) => <LessonCard key={l.id} lesson={l} />)}
        {!today.length && <p className="none">No new lessons for {user.grade} today.</p>}
      </div>
    </Layout>
  );
}
