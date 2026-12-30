import { useEffect, useRef } from 'react';

// `x` is the window's left edge on the 1440px Figma screen.
export default function Modal({ title, x, dim = 0.55, className = '', onClose, onSubmit, error, confirm = 'Save', danger, children }) {
  const box = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const before = document.activeElement;
    (box.current.querySelector('input, textarea') || box.current.querySelector('button')).focus({ preventScroll: true });
    const keys = (e) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab') return;
      const all = [...box.current.querySelectorAll('button, input, textarea')];
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0]).focus(); }
    };
    document.addEventListener('keydown', keys);
    document.body.classList.add('locked');
    return () => {
      document.removeEventListener('keydown', keys);
      document.body.classList.remove('locked');
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div className="overlay" style={{ '--dim': dim, '--x': x ? `${x}px` : undefined }} onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <form ref={box} className={`modal ${x ? 'placed' : ''} ${className}`} role="dialog" aria-modal="true" aria-label={title} noValidate
        onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <h2>{title}</h2>
        {children}
        <div className="modal-foot">
          <p className="error" role="alert">{error}</p>
          <button type="button" className="btn-soft" onClick={onClose}>Cancel</button>
          <button type="submit" className={danger ? 'btn-danger' : 'btn-main'}>{confirm}</button>
        </div>
      </form>
    </div>
  );
}

export function ConfirmDelete({ name, onClose, onDelete }) {
  return (
    <Modal title={`Delete ${name}?`} className="confirm" confirm="Delete" danger onClose={onClose} onSubmit={() => { onDelete(); onClose(); }}>
      <p>This removes it from the list. You can’t undo this.</p>
    </Modal>
  );
}
