import Layout, { BackLink } from '../components/Layout.jsx';
import Icon from '../components/Icon.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';
import { clipFor, useStore } from '../store.jsx';
import { subjectById } from '../data.js';

const pictures = import.meta.glob('../assets/*.jpg', { eager: true, import: 'default' });
const picture = (name) => pictures[`../assets/${name}.jpg`];

export default function ClassPage({ id }) {
  const { user, lessons, done, toggleDone } = useStore();
  const lesson = lessons.find((l) => l.id === id);
  const teacher = user?.role === 'teacher';
  const back = teacher
    ? <BackLink to="my-videos" className="bold">Back to my videos</BackLink>
    : user?.role === 'admin'
      ? <BackLink to="video-library">Back to video library</BackLink>
      : <BackLink to="todays-lessons">Back to today’s lessons</BackLink>;

  if (!lesson) return <Layout className="class-page">{back}<p className="none">This lesson is no longer available.</p></Layout>;

  const subject = subjectById(lesson.subject);
  const clip = clipFor(lesson);
  const watched = done.includes(lesson.id);
  // Classes without a picture in Figma use the lesson-card colours and subject icon.
  const cover = !clip && !lesson.media && <div className="cover"><Icon name={subject.icon} /><strong>{lesson.title}</strong></div>;

  return (
    <Layout className="class-page">
      {back}
      <VideoPlayer src={clip || `./videos/${lesson.media || 'class'}.mp4`} poster={!clip && lesson.media ? picture(lesson.media) : undefined} cover={cover} title={lesson.title} />
      <h1>{lesson.title}</h1>
      <p className="class-meta">{subject.name} · {lesson.grade} · {lesson.teacher} · {lesson.date}</p>
      {lesson.summary && <p className="class-text">{lesson.summary}</p>}
      {(!user || user.role === 'student') && (
        <button className={`mark ${watched ? 'is-done' : ''}`} aria-pressed={watched} onClick={() => toggleDone(lesson.id)}>
          {watched ? <><Icon name="check" /> Done (undo)</> : 'Mark as done'}
        </button>
      )}
    </Layout>
  );
}
