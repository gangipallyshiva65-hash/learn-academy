import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

// The drop-down from the Figma components "Frame 65" and "Frame 80".
export default function Select({ id, value, options, placeholder = 'Choose', onChange }) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const box = useRef(null);
  const list = useRef(null);
  const items = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const current = items.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (!box.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);
  useEffect(() => { if (open) list.current?.children[at]?.scrollIntoView({ block: 'nearest' }); }, [open, at]);

  const show = () => { setAt(Math.max(0, items.findIndex((o) => o.value === value))); setOpen(true); };
  const choose = (o) => { onChange(o.value); setOpen(false); };
  const keys = (e) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setAt((i) => Math.min(items.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAt((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(items[at]); }
    else if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div className="select" ref={box} onKeyDown={keys}>
      <button type="button" id={id} className="select-box" aria-haspopup="listbox" aria-expanded={open} onClick={() => (open ? setOpen(false) : show())}>
        <span>{current?.label || placeholder}</span> <Icon name="chev" />
      </button>
      {open && (
        <ul className="select-list" role="listbox" ref={list}>
          {items.map((o, i) => (
            <li key={o.value} role="option" aria-selected={o.value === value} className={i === at ? 'at' : ''}
              onPointerMove={() => setAt(i)} onClick={() => choose(o)}>{o.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
