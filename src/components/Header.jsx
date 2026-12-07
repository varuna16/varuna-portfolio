import { useEffect, useState } from 'react';
import { DOORS, PROFILE } from '../data/portfolio';

function formatLocalTime(timezone) {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(now)
    .toLowerCase()
    .replace(/\s+/g, '');

  const dateStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  return { timeStr, dateStr };
}

export default function Header({
  scrolled,
  darkMode,
  onToggleTheme,
  onOpenMenu,
  onOpenDoor,
  onOpenHire,
  onScrollTo,
}) {
  const [clock, setClock] = useState(() => formatLocalTime(PROFILE.timezone));
  const [cordPulled, setCordPulled] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(formatLocalTime(PROFILE.timezone));
    }, 15000);
    return () => clearInterval(id);
  }, []);

  const handlePullCord = () => {
    setCordPulled(true);
    onToggleTheme();
    setTimeout(() => setCordPulled(false), 360);
  };

  return (
    <>
      <header className="site-header">
        <nav className={`top-nav ${scrolled ? 'is-hidden' : ''}`} aria-label="Primary navigation">
          <button type="button" onClick={() => onScrollTo('#home')}>
            Home
          </button>
          {DOORS.map((door) => (
            <button key={door.id} type="button" onClick={() => onOpenDoor(door.id)}>
              {door.shortNav}
            </button>
          ))}
          <button type="button" onClick={() => onScrollTo('#internships')}>
            Internships
          </button>
          <button type="button" onClick={() => onScrollTo('#education')}>
            Education
          </button>
          <button type="button" onClick={() => onScrollTo('#skills')}>
            Skills
          </button>
          <button type="button" onClick={() => onScrollTo('#certification')}>
            Certification
          </button>
          <button type="button" onClick={onOpenHire}>
            Contact
          </button>
        </nav>

        <div className="header-right">
          <div className="clock-pill tnum" title={`${PROFILE.location} local time`}>
            <span className="clock-dot" aria-hidden="true" />
            <span>Local time · {clock.timeStr}</span>
            <span className="clock-date-extra">· {clock.dateStr}</span>
          </div>
        </div>
      </header>

      <button
        type="button"
        className={`menu-pill ${scrolled ? 'is-visible' : ''}`}
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
      >
        <span aria-hidden="true">≡</span>
        <span>Menu</span>
      </button>

      {/* Tactile Hanging Pull-Cord Light/Dark Mode Switch */}
      <button
        type="button"
        role="switch"
        aria-checked={darkMode}
        aria-label="Dark mode (pull the cord)"
        className={`cord-anchor ${cordPulled ? 'is-pulled' : ''}`}
        onClick={handlePullCord}
      >
        <span className="cord-tooltip">
          {darkMode ? 'Pull for warm stone' : 'Pull for charcoal'}
        </span>
        <svg width="26" height="118" viewBox="0 0 26 118" fill="none" aria-hidden="true">
          {/* Braided cord */}
          <line
            x1="13"
            y1="0"
            x2="13"
            y2="86"
            stroke={darkMode ? '#857878' : '#6B5C5C'}
            strokeWidth="2.2"
            strokeDasharray="3 2"
          />
          {/* Brass ferrule */}
          <rect x="9.5" y="84" width="7" height="6" rx="2" fill="#b98f46" />
          {/* Turned wood knob */}
          <defs>
            <linearGradient id="woodKnob" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={darkMode ? '#d8b78f' : '#8a5d3b'} />
              <stop offset="100%" stopColor={darkMode ? '#8f6a44' : '#4a2e1a'} />
            </linearGradient>
          </defs>
          <path
            d="M7 92 C7 89, 19 89, 19 92 L20 106 C20 112, 16.5 115, 13 115 C9.5 115, 6 112, 6 106 Z"
            fill="url(#woodKnob)"
            stroke="rgba(0,0,0,0.22)"
            strokeWidth="1"
          />
          <ellipse cx="11" cy="98" rx="1.6" ry="4" fill="rgba(255,255,255,0.22)" />
        </svg>
      </button>
    </>
  );
}
