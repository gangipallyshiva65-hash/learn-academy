import Header from '../components/Header.jsx';
import Icon from '../components/Icon.jsx';
import { useStore } from '../store.jsx';
import { go, START_OF } from '../router.js';
import photo from '../assets/home.jpg';

export default function Home() {
  const { user } = useStore();
  return (
    <div className="photo-page home-page">
      <img className="photo" src={photo} alt="A student in headphones writing in a notebook beside her laptop" />
      <Header photo teacherLabel="Teacher" />
      <main className="hero">
        <p className="hero-tag">Welcome to Learn Academy</p>
        <h1>Your classroom, <span>wherever you are.</span></h1>
        <p className="hero-text">Catch up on lessons from your teachers. Watch at your own pace and revisit tricky topics whenever you need a refresher.</p>
        <div className="hero-buttons">
          <button className="btn-find" onClick={() => go(user ? START_OF[user.role] : 'sign-in')}>Find lessons <Icon name="findArrow" /></button>
          <button className="btn-demo" onClick={() => go('class-equivalent-fractions')}>Watch demo <Icon name="demo" /></button>
        </div>
      </main>
    </div>
  );
}
