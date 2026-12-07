import { useEffect, useState } from 'react';
import { ABILITY_CARD, CERTIFICATIONS, PROFILE } from '../data/portfolio';

export default function AbilityCardModal({ open, onClose }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 20,
      mx: Math.round(px * 100),
      my: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div
      className="ability-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Varuna Ability Card"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          width: 'min(36rem, 100%)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.25rem',
        }}
      >
        <span style={{ fontSize: '0.74rem', letterSpacing: '0.14em', color: '#c9a14e' }}>
          VARUNA R · ANALYST CARD
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="loader-skip"
            onClick={() => setFlipped((f) => !f)}
          >
            Flip card ↻
          </button>
          <button type="button" className="loader-skip" onClick={onClose}>
            Close ✕
          </button>
        </div>
      </div>

      <div className="ability-card-scene">
        <div
          className="ability-card-3d"
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          onDoubleClick={() => setFlipped((f) => !f)}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
            '--mx': `${tilt.mx}%`,
            '--my': `${tilt.my}%`,
          }}
        >
          {/* FRONT */}
          <div className="ability-face" style={{ justifyContent: 'flex-start', gap: '1.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
              {PROFILE.portraitUrl && (
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.fullName}
                  style={{
                    width: '3.6rem',
                    height: '3.6rem',
                    borderRadius: '0.9rem',
                    objectFit: 'cover',
                    objectPosition: '44% 24%',
                    border: '1.5px solid rgba(226, 192, 118, 0.65)',
                    flexShrink: 0,
                  }}
                />
              )}
              <div>
                <h3
                  style={{
                    margin: '0 0 0.15rem',
                    fontSize: '1.65rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {ABILITY_CARD.name}
                </h3>
                <div style={{ fontSize: '0.78rem', color: '#c4b8a5', letterSpacing: '0.08em' }}>
                  {ABILITY_CARD.subtitle}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {ABILITY_CARD.stats.map((stat) => (
                <div key={stat.label}>
                  <div
                    className="tnum"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem',
                    }}
                  >
                    <span>{stat.label}</span>
                    <span style={{ color: '#f4db9c', fontWeight: 600 }}>{stat.value}</span>
                  </div>
                  <div className="ability-stat-bar">
                    <div className="ability-stat-fill" style={{ width: `${stat.value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1.15fr 0.85fr',
                gap: '1.15rem',
                borderTop: '1px solid rgba(226,192,118,0.28)',
                paddingTop: '0.9rem',
                fontSize: '0.72rem',
              }}
            >
              {ABILITY_CARD.meta.map((m) => (
                <div key={m.key}>
                  <div style={{ fontSize: '0.62rem', color: '#a89982', letterSpacing: '0.1em' }}>
                    {m.key}
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.15rem' }}>{m.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* BACK */}
          <div className="ability-face ability-face-back" style={{ justifyContent: 'flex-start', gap: '1.1rem' }}>
            <div>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: '#d9b974' }}>
                CERTIFICATION
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.title}
                  style={{
                    padding: '0.6rem 0.75rem',
                    borderRadius: '0.6rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(226,192,118,0.2)',
                  }}
                >
                  <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{c.title}</div>
                  <div style={{ fontSize: '0.7rem', color: '#b5a894' }}>{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p
        style={{
          marginTop: '1.25rem',
          fontSize: '0.72rem',
          letterSpacing: '0.14em',
          color: '#9f9292',
          textAlign: 'center',
        }}
      >
        HOVER TO TILT · DOUBLE-CLICK TO FLIP
      </p>
    </div>
  );
}
