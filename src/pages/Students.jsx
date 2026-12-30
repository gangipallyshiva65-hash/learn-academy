import PeoplePage from '../components/PeoplePage.jsx';
import { mask, StudentForm } from '../components/PeopleForms.jsx';

const cols = [
  { head: 'NAME', width: 317, headPad: 32, pad: 34, className: 'strong', cell: (s) => s.name },
  { head: 'GRADE', width: 143, headPad: 0, pad: 2, cell: (s) => s.grade },
  { head: 'ROLL NO', width: 163, headPad: 0, pad: 36, cell: (s) => s.roll },
  { head: 'GUARDIAN PHONE', width: 218, headPad: 0, pad: 21, cell: (s) => mask(s.phone) },
  { head: 'USERNAME', width: 164, headPad: 0, pad: 27, cell: (s) => s.username },
];

export default function Students() {
  return <PeoplePage kind="students" word="student" width={1205} cols={cols} actionWidth={200} form={StudentForm} formX={683} match={(s) => `${s.name} ${s.grade} ${s.username} ${s.roll}`} />;
}
