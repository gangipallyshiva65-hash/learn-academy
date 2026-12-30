import { useEffect, useRef } from 'react';
import { useStore } from './store.jsx';
import { go, roleOf, START_OF, useRoute } from './router.js';
import Home from './pages/Home.jsx';
import SignIn from './pages/SignIn.jsx';
import TodaysLessons from './pages/TodaysLessons.jsx';
import Subjects from './pages/Subjects.jsx';
import SubjectLessons from './pages/SubjectLessons.jsx';
import ClassPage from './pages/ClassPage.jsx';
import MyVideos from './pages/MyVideos.jsx';
import UploadVideo from './pages/UploadVideo.jsx';
import SchoolOverview from './pages/SchoolOverview.jsx';
import Students from './pages/Students.jsx';
import Teachers from './pages/Teachers.jsx';
import VideoLibrary from './pages/VideoLibrary.jsx';

const PAGES = {
  home: Home, 'todays-lessons': TodaysLessons, subjects: Subjects, 'my-videos': MyVideos, 'upload-video': UploadVideo,
  'school-overview': SchoolOverview, students: Students, teachers: Teachers, 'video-library': VideoLibrary,
};

export default function App() {
  const page = useRoute();
  const { user } = useStore();
  const wanted = useRef(null); // page asked for before signing in

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const role = roleOf(page);
  const blocked = role && user?.role !== role;
  useEffect(() => {
    if (blocked) { wanted.current = page; go(`sign-in-${role}`); }
  }, [blocked, page, role]);
  if (blocked) return null;

  if (page.startsWith('sign-in')) {
    const picked = page.slice('sign-in-'.length);
    return (
      <SignIn
        role={START_OF[picked] ? picked : null}
        onSignedIn={(as) => {
          const next = wanted.current && roleOf(wanted.current) === as ? wanted.current : START_OF[as];
          wanted.current = null;
          go(next);
        }}
      />
    );
  }
  if (page.startsWith('class-')) return <ClassPage key={page} id={page.slice(6)} />;
  if (page.startsWith('subject-')) return <SubjectLessons id={page.slice(8)} />;
  const Page = PAGES[page] || Home;
  return <Page />;
}
