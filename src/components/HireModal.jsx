import { useEffect } from 'react';
import { PROFILE } from '../data/portfolio';

export default function HireModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="hire-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Varuna"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hire-modal">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <span className="eyebrow">CONTACT · {PROFILE.fullName.toUpperCase()}</span>
          <button type="button" className="room-back-btn" onClick={onClose} aria-label="Close contact">
            ✕
          </button>
        </div>

        <h3 style={{ margin: '0 0 1.25rem', fontSize: '1.65rem', letterSpacing: '-0.025em' }}>
          Contact
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {PROFILE.socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="cert-row"
              style={{ transition: 'transform 0.2s ease, border-color 0.2s ease' }}
            >
              <div style={{ minWidth: 0 }}>
                <div className="skill-group-label" style={{ marginBottom: '0.2rem' }}>
                  {item.label}
                </div>
                <div
                  className="cert-title"
                  style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                >
                  {item.display}
                </div>
              </div>
              <span className="tag-chip" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
