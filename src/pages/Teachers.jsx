import PeoplePage from '../components/PeoplePage.jsx';
import { mask, TeacherForm } from '../components/PeopleForms.jsx';
import { subjectById } from '../data.js';

const cols = [
  { head: 'NAME', width: 207, headPad: 32, pad: 34, className: 'strong', cell: (t) => t.name },
  { head: 'SUBJECT', width: 168, headPad: 0, pad: 0, className: 'under-head', cell: (t) => <span>{subjectById(t.subject).name}</span> },
  { head: 'GRADES', width: 166, headPad: 0, pad: 22, cell: (t) => t.grades.replace(/\s+/g, '') },
  { head: 'PHONE', width: 169, headPad: 15, pad: 0, cell: (t) => mask(t.phone) },
  { head: 'EMAIL', width: 232, headPad: 7, pad: 0, cell: (t) => t.email },
  { head: 'VIDEOS', width: 194, headPad: 0, pad: 32, cell: (t) => t.videos },
];

export default function Teachers() {
  return <PeoplePage kind="teachers" word="teacher" width={1329} cols={cols} actionWidth={193} form={TeacherForm} formX={681} match={(t) => `${t.name} ${subjectById(t.subject).name} ${t.email}`} />;
}
