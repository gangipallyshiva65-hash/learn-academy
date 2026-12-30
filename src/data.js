// Sample content, taken from the Figma screens.
export const DEMO_PASSWORD = 'learn123';

export const SUBJECTS = [
  { id: 'maths', name: 'Maths', heading: 'Maths', select: 'Maths', tag: 'Maths', icon: 'maths', circle: '#cee2fd', ink: '#1d4fb8' },
  { id: 'science', name: 'Science', heading: 'Science', select: 'Science', tag: 'Science', icon: 'science', circle: '#d2ffca', ink: '#1c7a3a' },
  { id: 'english', name: 'English', heading: 'English', select: 'English', tag: 'English', icon: 'english', circle: '#fcc5b0', ink: '#b3431c' },
  { id: 'social', name: 'Social studies', heading: 'Social', select: 'Social', tag: 'Social', icon: 'social', circle: '#fcc6fc', ink: '#8f2a93' },
  { id: 'computer', name: 'Computer', heading: 'Computer', select: 'Computer', tag: 'Computer', icon: 'computer', circle: '#ffb6b6', ink: '#ae2236' },
];
export const subjectById = (id) => SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
export const GRADES = Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`);

const D9 = '9 Dec 2026';
const D10 = '10 Dec 2026';
const row = (id, title, grade, subject, teacher, date, summary, media) =>
  ({ id, title, grade: `Grade ${grade}`, subject, teacher, date, summary, media });

// The last text is the topic shown with each video. `media` names its picture (src/assets) and clip (public/videos).
export const LESSONS = [
  row('equivalent-fractions', 'Equivalent Fractions', 8, 'maths', 'Ms. Rao', D9, 'See why 1/2 and 2/4 are equal.', 'fractions'),
  row('how-plants-make-food', 'How Plants Make Food', 8, 'science', 'Mr. Sen', D9, 'Learn and observe the Process', 'plants'),
  row('choosing-the-right-pronoun', 'Choosing the Right Pronoun', 8, 'english', 'Ms. Iyer', D9, 'Pick he, she, it or they to match the noun.', 'pronoun'),
  row('measuring-speed', 'Measuring Speed', 9, 'science', 'Mr. Sen', D9, 'Work out speed from distance and time.', 'speed'),
  row('multiplying-by-11', 'Multiplying by 11', 8, 'maths', 'Ms. Rao', D9, 'Find patterns in the 11 times table.', 'eleven'),
  row('solids-liquids-and-gases', 'Solids, Liquids and Gases', 8, 'science', 'Mr. Sen', D9, 'Where Matter located', 'solids'),
  row('past-and-present-tense', 'Past and Present Tense', 8, 'english', 'Ms. Iyer', D9, 'Tell what happened before from what happens now.', 'tense'),
  row('solving-linear-equations', 'Solving Linear Equations', 9, 'maths', 'Ms. Rao', D10, 'Solve for an unknown.', 'linear'),
  row('newtons-laws-of-motion', 'Newton’s Laws of Motion', 9, 'science', 'Mr. Sen', D10, 'How forces start, stop and change movement.', 'newton'),
  row('writing-a-short-story', 'Writing a Short Story', 9, 'english', 'Ms. Iyer', D10, 'Plan a beginning, middle and end.', 'story'),
  row('states-and-capitals-of-india', 'States and Capitals of India', 8, 'social', 'Mr. Das', D9, 'Match each state with its capital city.', 'states'),
  row('how-computers-work', 'How Computers Work', 8, 'computer', 'Ms. Shah', D9, 'Follow data from input to output.', 'computers'),
  row('indias-constitution', 'India’s Constitution', 9, 'social', 'Mr. Das', D10, 'Learn the rights and duties of citizens.', 'constitution'),
  row('typing-and-editing-text', 'Typing and Editing Text', 9, 'computer', 'Ms. Shah', D10, 'Type, correct and format a document.', 'typing'),
  row('reading-decimals', 'Reading Decimals', 8, 'maths', 'Ms. Rao', D10, 'Read and write decimals.', 'decimals'),
  row('working-with-variables', 'Working with Variables', 9, 'maths', 'Ms. Rao', D10, 'Write simple expressions.', 'variables'),
  row('indias-major-rivers', 'India’s Major Rivers', 8, 'social', 'Mr. Das', D10, 'Trace where the big rivers begin and end.', 'rivers'),
  row('algorithms-in-everyday-life', 'Algorithms in Everyday Life', 8, 'computer', 'Ms. Shah', D10, 'Break daily tasks into clear steps.', 'algorithms'),
  row('inside-a-cell', 'Inside a Cell', 8, 'science', 'Mr. Sen', D10, 'Where Matter located', 'cell'),
];
export const TODAY = D9;

const student = (name, grade, roll, phone) =>
  ({ id: name.toLowerCase(), name, grade: `Grade ${grade}`, roll, phone, username: name, password: DEMO_PASSWORD });
export const STUDENTS = [
  student('Ayaan', 8, '6', '••••••0142'),
  student('Meera', 9, '65', '••••••0163'),
  student('Kabir', 8, '19', '••••••0184'),
  student('Nikhil', 8, '23', '••••••0106'),
  student('Tara', 9, '35', '••••••0175'),
];

const teacher = (username, name, subject, grades, phone, videos) =>
  ({ id: username, name, subject, grades, phone, email: `${username}@cedar.test`, username, password: DEMO_PASSWORD, videos });
export const TEACHERS = [
  teacher('mrao', 'Ms. Rao', 'maths', '8, 9, 10', '••••••0112', 3),
  teacher('asen', 'Mr. Sen', 'science', '8, 9, 10', '••••••0133', 3),
  teacher('niyer', 'Ms. Iyer', 'english', '8', '••••••0154', 2),
  teacher('rdas', 'Mr. Das', 'social', '8, 9', '••••••0176', 2),
  teacher('pshah', 'Ms. Shah', 'computer', '8, 9, 10', '••••••0198', 2),
];

export const ADMIN = { username: 'principal', password: DEMO_PASSWORD, name: 'Principal' };

// The overview cards in Figma show school-wide totals; the lists hold a sample of them.
export const TOTALS = { students: 10, teachers: 5, videos: 5, today: 16 };
