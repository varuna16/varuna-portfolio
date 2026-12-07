import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export default function Footer({ onScrollTo }) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <>
      <footer id="contact-footer" className="sf">
        <div className="shell">
          <div className="sf-top" style={{ borderBottom: 'none', paddingBottom: '2.5rem' }}>
            <div>
              <div className="eyebrow" style={{ color: '#b5a8a8', marginBottom: '1.15rem' }}>
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>

              <p className="sf-pitch">
                Ready to contribute from day one with SQL, Power BI, Microsoft Excel, and Python
                (Pandas &amp; NumPy). Reach out for Data Analyst, BI, or Junior Data roles.
              </p>

              <div className="hero-ctas">
                <button
                  type="button"
                  className="btn-outline sf-btn-outline"
                  onClick={() => onScrollTo('#works')}
                >
                  See my work
                </button>
              </div>
            </div>
          </div>

          <div className="sf-bottom">
            <span>© 2026 {PROFILE.fullName}. Data Analyst Portfolio.</span>
            <button type="button" onClick={() => onScrollTo('#home')}>
              Back to top ↑
            </button>
          </div>
        </div>

        <div className="sf-watermark" aria-hidden="true">
          {PROFILE.watermark}
        </div>
      </footer>

      <button
        type="button"
        className={`btt-btn ${scrollPct > 0.1 ? 'is-visible' : ''}`}
        onClick={() => onScrollTo('#home')}
        aria-label="Back to top"
      >
        <svg className="btt-svg" width="50" height="50" viewBox="0 0 50 50" aria-hidden="true">
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="var(--hairline)"
            strokeWidth="2.5"
          />
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <span aria-hidden="true" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
          ↑
        </span>
      </button>
    </>
  );
}
