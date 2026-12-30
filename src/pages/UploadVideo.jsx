import { useEffect, useRef, useState } from 'react';
import Layout, { BackLink } from '../components/Layout.jsx';
import Select from '../components/Select.jsx';
import { useStore } from '../store.jsx';
import { GRADES, subjectById } from '../data.js';
import { go } from '../router.js';

export default function UploadVideo() {
  const { user, addLesson } = useStore();
  const [grade, setGrade] = useState('Grade 8');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [link, setLink] = useState('');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [percent, setPercent] = useState(null); // null until Upload is pressed
  const picker = useRef(null);
  const finished = percent >= 100;

  useEffect(() => {
    if (percent === null) return;
    const next = finished
      ? () => { addLesson({ title: title.trim(), summary: summary.trim(), grade, subject: user.subject, teacher: user.name, link: file ? '' : link.trim() }, file); go('my-videos'); }
      : () => setPercent((p) => Math.min(100, p + 4));
    const t = setTimeout(next, finished ? 1400 : 60);
    return () => clearTimeout(t);
  }, [percent]);

  const submit = (e) => {
    e.preventDefault();
    if (percent !== null) return;
    if (!title.trim()) setError('Enter a lesson title.');
    else if (!link.trim() && !file) setError('Add a video link or select a video file.');
    else if (!file && !/^https?:\/\/\S+\.(mp4|webm|ogv|mov|m4v)([?#]\S*)?$/i.test(link.trim())) setError('Use a direct link to a video file, such as one ending in .mp4.');
    else { setError(''); setPercent(0); }
  };

  return (
    <Layout className="upload-page">
      <BackLink to="my-videos" className="poppins">Upload a video</BackLink>
      <section className="steps">
        <h2>Upload a lesson in 6 steps</h2>
        <ol>
          <li>Select a <b>Grade</b>.</li>
          <li>Enter a <b>Lesson title</b> (for example, “Equivalent Fractions”).</li>
          <li>Add a short summary if needed.</li>
          <li>Either <b>add a video link</b> <i>or</i> <b>select a video file</b>.</li>
          <li>Select <b>Upload</b> and wait for the progress bar to reach 100%.</li>
          <li>When you see “Uploaded successfully ✔”, find the lesson in <b>My videos</b>.</li>
        </ol>
      </section>
      <form className="upload-form" onSubmit={submit} noValidate>
        <div className="two">
          <div>
            <label htmlFor="up-grade">1. Grade</label>
            <Select id="up-grade" value={grade} options={GRADES} onChange={setGrade} />
          </div>
          <div>
            <label htmlFor="up-subject">Subject</label>
            <input id="up-subject" value={subjectById(user.subject).name} readOnly />
          </div>
        </div>
        <label htmlFor="up-title">2. Lesson title</label>
        <input id="up-title" placeholder="e.g. Equivalent Fractions" value={title} onChange={(e) => setTitle(e.target.value)} />
        <label htmlFor="up-summary">3. Lesson summary <span>(optional)</span></label>
        <textarea id="up-summary" value={summary} onChange={(e) => setSummary(e.target.value)} />
        <label htmlFor="up-link">4a. Add a video link</label>
        <input id="up-link" type="url" inputMode="url" value={link} onChange={(e) => setLink(e.target.value)} />
        <p className="or">or</p>
        <label htmlFor="up-file">4b. Select a video file</label>
        <div className="file-row">
          <input ref={picker} id="up-file" className="sr" type="file" accept="video/*" tabIndex={-1} onChange={(e) => setFile(e.target.files[0] || null)} />
          <button type="button" onClick={() => picker.current.click()}>Choose file</button>
          <span>{file ? file.name : 'No file selected'}</span>
        </div>
        <p className="hint">In this preview, clips selected from your device are available only while this page stays open.</p>
        <p className="error" role="alert">{error}</p>
        <button className="upload-go" disabled={percent !== null} style={{ '--fill': `${percent ?? 0}%` }} data-busy={percent !== null && !finished}>
          <span role="status">{percent === null ? '5. Upload' : finished ? 'Uploaded successfully ✔' : `Uploading ${percent}%`}</span>
        </button>
      </form>
    </Layout>
  );
}
