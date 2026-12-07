import { useEffect } from 'react';
import { DOORS, PROFILE } from '../data/portfolio';

export default function MenuOverlay({ open, onClose, onOpenDoor, onScrollTo, onOpenHire }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const items = [
    { num: '01', label: 'Home', action: () => onScrollTo('#home') },
    ...DOORS.map((d, i) => ({
      num: `0${i + 2}`,
      label: d.title,
      action: () => onOpenDoor(d.id),
    })),
    { num: `0${DOORS.length + 2}`, label: 'Internships', action: () => onScrollTo('#internships') },
    { num: `0${DOORS.length + 3}`, label: 'Education', action: () => onScrollTo('#education') },
    { num: `0${DOORS.length + 4}`, label: 'Skills', action: () => onScrollTo('#skills') },
    { num: `0${DOORS.length + 5}`, label: 'Certification', action: () => onScrollTo('#certification') },
    { num: `0${DOORS.length + 6}`, label: 'Contact', action: onOpenHire },
  ];

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', fontWeight: 600 }}>
          <span aria-hidden="true">✦</span>
          <span>{PROFILE.firstName}</span>
        </div>

        <button
          type="button"
          className="loader-skip"
          onClick={onClose}
          aria-label="Close menu"
        >
          Close ✕
        </button>
      </div>

      <ul className="menu-list">
        {items.map((item) => (
          <li key={item.num}>
            <button
              type="button"
              className="menu-list-btn"
              onClick={() => {
                onClose();
                item.action();
              }}
            >
              <span className="menu-num tnum">{item.num}</span>
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          borderTop: '1px solid rgba(232,228,224,0.14)',
          paddingTop: '1.25rem',
        }}
      >
        <div style={{ fontSize: '0.85rem', color: '#9f9292' }}>
          {PROFILE.location} · {PROFILE.email}
        </div>
      </div>
    </div>
  );
}
