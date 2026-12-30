import { useSyncExternalStore } from 'react';

// Pages are named in the address after the #, for example #my-videos.
const listen = (cb) => { addEventListener('hashchange', cb); return () => removeEventListener('hashchange', cb); };
const read = () => location.hash.slice(1) || 'home';
export const useRoute = () => useSyncExternalStore(listen, read);
export const go = (page) => { location.hash = page; };

// Which sign-in each page needs.
export const ROLE_OF = {
  'todays-lessons': 'student', subjects: 'student',
  'my-videos': 'teacher', 'upload-video': 'teacher',
  'school-overview': 'admin', students: 'admin', teachers: 'admin', 'video-library': 'admin',
};
export const roleOf = (page) => ROLE_OF[page] || (page.startsWith('subject-') ? 'student' : null);
export const START_OF = { student: 'todays-lessons', teacher: 'my-videos', admin: 'school-overview' };
