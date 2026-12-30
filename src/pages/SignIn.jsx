import { useEffect, useState } from 'react';
import Header from '../components/Header.jsx';
import Icon from '../components/Icon.jsx';
import { useStore } from '../store.jsx';
import { go } from '../router.js';
import { DEMO_PASSWORD } from '../data.js';
import home from '../assets/home.jpg';
import student from '../assets/student.jpg';
import teacher from '../assets/teacher.jpg';
import admin from '../assets/admin.jpg';

const PHOTO = { student, teacher, admin };
const DEMO_USER = { student: 'Ayaan', teacher: 'mrao', admin: 'principal' };

export default function SignIn({ role, onSignedIn }) {
  const { signIn } = useStore();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [seen, setSeen] = useState(false);
  const [note, setNote] = useState('');
  const [filled, setFilled] = useState(false);

  useEffect(() => { setName(''); setPassword(''); setNote(''); setFilled(false); }, [role]);

  // As in the Figma prototype, the first click on an empty box fills in the sample account.
  const fillSample = (e) => {
    if (filled || name || password) return;
    const box = e.currentTarget;
    setName(DEMO_USER[role || 'student']);
    setPassword(DEMO_PASSWORD);
    setFilled(true);
    requestAnimationFrame(() => box.select());
  };

  const submit = (e) => {
    e.preventDefault();
    const as = role || 'student';
    if (!name.trim() || !password) setNote('Enter your username and password.');
    else if (signIn(as, name, password)) onSignedIn(as);
    else setNote(`That ${as} username or password isn’t right.`);
  };

  return (
    <div className="photo-page">
      <img className="photo" key={role} src={PHOTO[role] || home} alt="" />
      <Header photo teacherLabel="Teacher" />
      <main className="signin-wrap">
        <form className={`signin signin-${role || 'any'}`} onSubmit={submit} noValidate>
          <h1>Welcome back</h1>
          <p>Choose a role to sign in</p>
          <div className="roles" role="tablist" aria-label="Role">
            {['student', 'teacher', 'admin'].map((r) => (
              <button type="button" key={r} role="tab" aria-selected={role === r} onClick={() => go(`sign-in-${r}`)}>
                <Icon name={r} /> {r[0].toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
          <label htmlFor="username">Username</label>
          <div className="glass-input">
            <input id="username" autoComplete="username" autoCapitalize="none" placeholder="Your username" value={name}
              onClick={fillSample} onChange={(e) => { setName(e.target.value); setFilled(true); setNote(''); }} />
            <Icon name="user" />
          </div>
          <label htmlFor="password">Password</label>
          <div className="glass-input">
            <input id="password" type={seen ? 'text' : 'password'} autoComplete="current-password" placeholder="Your password" value={password}
              onClick={fillSample} onChange={(e) => { setPassword(e.target.value); setFilled(true); setNote(''); }} />
            <button type="button" aria-label={seen ? 'Hide password' : 'Show password'} aria-pressed={seen} onClick={() => setSeen(!seen)}><Icon name="eye" /></button>
          </div>
          <div className="signin-line">
            <span role="alert">{note}</span>
            <button type="button" onClick={() => setNote('Ask your school admin to reset it.')}>Forgot password?</button>
          </div>
          <button className={`signin-go ${name && password ? 'ready' : ''}`}>Sign in</button>
        </form>
      </main>
    </div>
  );
}
