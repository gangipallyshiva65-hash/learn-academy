import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

const SPEEDS = [[2, '2× · Fastest'], [1.5, '1.5× · Fast'], [1.25, '1.25× · Faster'], [1, '1× · Normal']];
const QUALITIES = ['1080p', '720p', '360p', 'Auto'];
const clock = (s) => {
  if (!Number.isFinite(s)) return '0:00';
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor(t / 60) % 60;
  const sec = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};

export default function VideoPlayer({ src, poster, cover, title }) {
  const box = useRef(null);
  const video = useRef(null);
  const timer = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(NaN);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState('Auto');
  const [panel, setPanel] = useState(null); // settings | quality | captions | speed | volume
  const [awake, setAwake] = useState(true);
  const [wide, setWide] = useState(false); // fills the window where real fullscreen is not allowed
  const [failed, setFailed] = useState(false);

  const silent = muted || volume === 0;
  useEffect(() => { video.current.volume = volume; }, [volume]);
  useEffect(() => { video.current.muted = muted; }, [muted]);
  useEffect(() => { video.current.playbackRate = speed; }, [speed]);

  const wake = useCallback(() => {
    setAwake(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAwake(false), 2500);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = useCallback(() => {
    const v = video.current;
    if (v.paused) v.play().catch(() => { if (v.error) setFailed(true); });
    else v.pause();
    setPanel(null);
    wake();
  }, [wake]);
  const seek = useCallback((to) => {
    const v = video.current;
    if (!Number.isFinite(v.duration)) return;
    v.currentTime = Math.min(v.duration, Math.max(0, to));
    setTime(v.currentTime);
    wake();
  }, [wake]);
  const changeVolume = (n) => { setVolume(n); setMuted(n === 0); };
  const toggleMute = () => { if (silent) { setMuted(false); if (volume === 0) setVolume(0.5); } else setMuted(true); };

  const fullscreen = useCallback(async () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (wide) { setWide(false); return; }
    try {
      if (!box.current.requestFullscreen) throw new Error('not available');
      await box.current.requestFullscreen();
    } catch { setWide(true); }
  }, [wide]);
  useEffect(() => { document.body.classList.toggle('locked', wide); return () => document.body.classList.remove('locked'); }, [wide]);

  const keys = (e) => {
    if (e.key === 'Escape') { if (panel) setPanel(null); else if (wide) setWide(false); return; }
    if (e.target !== box.current) return;
    const act = {
      ' ': toggle, k: toggle, m: toggleMute, f: fullscreen,
      ArrowLeft: () => seek(video.current.currentTime - 10), ArrowRight: () => seek(video.current.currentTime + 10),
      ArrowUp: () => changeVolume(Math.min(1, Math.round((volume + 0.1) * 10) / 10)),
      ArrowDown: () => changeVolume(Math.max(0, Math.round((volume - 0.1) * 10) / 10)),
    }[e.key];
    if (act) { e.preventDefault(); act(); }
  };

  const show = !playing || awake || panel;
  const swap = (name) => setPanel(panel === name ? null : name);
  const played = length ? (time / length) * 100 : 0;
  const level = silent ? 0 : Math.round(volume * 100);

  return (
    <div ref={box} className={`player ${show ? '' : 'quiet'} ${wide ? 'wide' : ''}`} tabIndex={0} role="group" aria-label={`Video: ${title}`}
      onPointerMove={wake} onFocus={wake} onKeyDown={keys}>
      <video ref={video} src={src} poster={poster} preload="metadata" playsInline
        onClick={() => (panel ? setPanel(null) : toggle())}
        onLoadedMetadata={(e) => { setLength(e.currentTarget.duration); e.currentTarget.playbackRate = speed; }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => { setPlaying(true); wake(); }} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      {cover}
      {failed && <p className="player-note">This video can’t be played here. Try another link or file.</p>}

      {!failed && (
        <button className="big-play" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}><Icon name={playing ? 'pause' : 'play'} /></button>
      )}

      <div className="controls">
        <input className="seek" type="range" min="0" max={length || 1} step="0.1" value={Math.min(time, length || 1)} aria-label="Seek"
          aria-valuetext={clock(time)} style={{ '--fill': `${played}%` }} onChange={(e) => seek(Number(e.target.value))} />
        <div className="controls-row">
          <button className="round" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}><Icon name={playing ? 'pause' : 'play'} /></button>
          <button className="bare" aria-label="Back 10 seconds" onClick={() => seek(video.current.currentTime - 10)}><Icon name="prev" /></button>
          <button className="bare" aria-label="Forward 10 seconds" onClick={() => seek(video.current.currentTime + 10)}><Icon name="next" /></button>
          <span className="time">{clock(time)} / {clock(length)}</span>
          <span className="right">
            <button aria-label="Volume" aria-expanded={panel === 'volume'} onClick={() => swap('volume')}><Icon name={silent ? 'mute' : 'volume'} /></button>
            <button aria-label="Settings" aria-expanded={!!panel && panel !== 'volume'} onClick={() => setPanel(panel && panel !== 'volume' ? null : 'settings')}><Icon name="settings" /></button>
            <button aria-label="Fullscreen" onClick={fullscreen}><Icon name="fullscreen" /></button>
          </span>
        </div>

        {panel === 'settings' && (
          <div className="panel panel-settings">
            <button onClick={() => setPanel('quality')}><Icon name="quality" /> Video quality <em>{quality}</em> <Icon name="next" /></button>
            <button onClick={() => setPanel('captions')}><Icon name="captions" /> Captions <em>Off</em> <Icon name="next" /></button>
            <button onClick={() => setPanel('speed')}><Icon name="speed" /> Playback speed <em>{speed}×</em> <Icon name="next" /></button>
          </div>
        )}
        {panel === 'quality' && (
          <Choices name="Quality" className="panel-quality" back={() => setPanel('settings')} options={QUALITIES.map((q) => [q, q])} value={quality}
            onPick={(q) => { setQuality(q); setPanel(null); }} />
        )}
        {panel === 'captions' && (
          <Choices name="Captions" className="panel-captions" back={() => setPanel('settings')} options={[['Off', 'Off']]} value="Off" onPick={() => setPanel(null)} />
        )}
        {panel === 'speed' && (
          <Choices name="Playback speed" className="panel-speed" back={() => setPanel('settings')} options={SPEEDS} value={speed}
            onPick={(s) => { setSpeed(s); setPanel(null); }} />
        )}
        {panel === 'volume' && (
          <div className="panel panel-volume">
            <button className="panel-head" onClick={() => setPanel(null)}><Icon name="prev" /> Volume</button>
            <div className="level">
              <button aria-label={silent ? 'Unmute' : 'Mute'} onClick={toggleMute}><Icon name={silent ? 'mute' : 'volume'} /></button>
              <output>{level}%</output>
              <input type="range" min="0" max="100" value={level} aria-label="Volume level" style={{ '--fill': `${level}%` }}
                onChange={(e) => changeVolume(Number(e.target.value) / 100)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Choices({ name, className, back, options, value, onPick }) {
  return (
    <div className={`panel panel-list ${className}`}>
      <button className="panel-head" onClick={back}><Icon name="prev" /> {name}</button>
      {options.map(([v, label]) => (
        <button key={v} aria-pressed={v === value} onClick={() => onPick(v)}>
          {v === value && <Icon name="check" />}{label}{v === '1080p' && <sup>HD</sup>}
        </button>
      ))}
    </div>
  );
}
