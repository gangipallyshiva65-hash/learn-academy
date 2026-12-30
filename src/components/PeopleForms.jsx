import { useState } from 'react';
import Modal from './Modal.jsx';
import Select from './Select.jsx';
import { useStore } from '../store.jsx';
import { GRADES, SUBJECTS } from '../data.js';

// Shows only the last four digits, as the Figma tables do.
export const mask = (phone) => (phone.includes('•') ? phone : `••••••${phone.replace(/\D/g, '').slice(-4)}`);

function useForm(start, kind, onClose, check) {
  const store = useStore();
  const [form, setForm] = useState(start);
  const [error, setError] = useState('');
  const set = (key) => (value) => { setForm((f) => ({ ...f, [key]: value?.target ? value.target.value : value })); setError(''); };
  const submit = () => {
    const taken = store[kind].some((p) => p.id !== form.id && p.username.toLowerCase() === form.username.trim().toLowerCase());
    const problem = check(form) || (taken && 'That username is already in use.');
    if (problem) { setError(problem); return; }
    const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, typeof v === 'string' && k !== 'password' ? v.trim() : v]));
    store.save(kind, clean);
    onClose();
  };
  return { form, set, error, submit };
}

const need = (form, fields) => { const f = fields.find(([k]) => !String(form[k]).trim()); return f && `Enter the ${f[1]}.`; };
const phoneProblem = (phone) => !phone.includes('•') && phone.replace(/\D/g, '').length < 4 && 'Enter a full phone number.';

function Field({ id, label, className = '', ...rest }) {
  return <div className={`field ${className}`}><label htmlFor={id}>{label}</label><input id={id} autoComplete="off" {...rest} /></div>;
}

export function StudentForm({ student, x, onClose }) {
  const { form, set, error, submit } = useForm(
    student || { name: '', grade: 'Grade 1', roll: '', phone: '', username: '', password: '' }, 'students', onClose,
    (f) => need(f, [['name', 'full name'], ['roll', 'roll number'], ['phone', 'guardian phone'], ['username', 'username'], ['password', 'password']]) || phoneProblem(f.phone),
  );
  return (
    <Modal title={student ? 'Edit student' : 'Add student'} x={x} className="people student-form" error={error} onClose={onClose} onSubmit={submit}>
      <Field id="st-name" label="Full name" className="full" value={form.name} onChange={set('name')} />
      <div className="field tall"><label htmlFor="st-grade">Grade</label><Select id="st-grade" value={form.grade} options={GRADES} onChange={set('grade')} /></div>
      <Field id="st-roll" label="Roll number" className="tall" inputMode="numeric" value={form.roll} onChange={set('roll')} />
      <Field id="st-phone" label="Guardian phone" className="full" type="tel" value={form.phone} onChange={set('phone')} />
      <Field id="st-user" label="Username" value={form.username} onChange={set('username')} />
      <Field id="st-pass" label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} />
      <p className="private">Give the student their sign-in details privately.</p>
    </Modal>
  );
}

export function TeacherForm({ teacher, x, onClose }) {
  const { form, set, error, submit } = useForm(
    teacher || { name: '', subject: '', grades: '', phone: '', email: '', username: '', password: '', videos: 0 }, 'teachers', onClose,
    (f) => need(f, [['name', 'full name']]) || (!f.subject && 'Choose a subject.')
      || need(f, [['grades', 'grades taught'], ['phone', 'phone number'], ['email', 'email address'], ['username', 'username'], ['password', 'password']])
      || phoneProblem(f.phone) || (!/^\S+@\S+\.\S+$/.test(f.email.trim()) && 'Enter a full email address.'),
  );
  return (
    <Modal title={teacher ? 'Edit teacher' : 'Add teacher'} x={x} className="people teacher-form" error={error} onClose={onClose} onSubmit={submit}>
      <Field id="te-name" label="Full name" className="full" value={form.name} onChange={set('name')} />
      <div className="field"><label htmlFor="te-subject">Subject</label>
        <Select id="te-subject" value={form.subject} options={['science', 'maths', 'social', 'english', 'computer'].map((v) => ({ value: v, label: SUBJECTS.find((s) => s.id === v).select }))} onChange={set('subject')} />
      </div>
      <Field id="te-grades" label="Grades taught" placeholder="8, 9, 10" value={form.grades} onChange={set('grades')} />
      <Field id="te-phone" label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
      <Field id="te-email" label="Email" type="email" value={form.email} onChange={set('email')} />
      <Field id="te-user" label="Username" value={form.username} onChange={set('username')} />
      <Field id="te-pass" label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} />
    </Modal>
  );
}
