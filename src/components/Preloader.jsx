import { useEffect, useState } from 'react';
import { DOORS, PROFILE } from '../data/portfolio';

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let rafId;
    const start = performance.now();
    const duration = 950;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * 100);
      setCount(val);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onDone?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  const handleSkip = () => {
    setCount(100);
    setDone(true);
    onDone?.();
  };

  const activeStackIndex = Math.min(DOORS.length - 1, Math.floor((count / 100) * DOORS.length));

  return (
    <div className={`loader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="loader-top">
        <span>OPENING UP THE WORK</span>
        <button type="button" className="loader-skip" onClick={handleSkip}>
          Skip
        </button>
      </div>

      <div className="loader-center">
        <div className="loader-pills" aria-hidden="true">
          {DOORS.map((door, idx) => {
            const offset = idx - activeStackIndex;
            const visible = idx <= activeStackIndex;
            return (
              <div
                key={door.id}
                className="loader-pill"
                style={{
                  background: door.color,
                  opacity: visible ? (offset === 0 ? 1 : 0.45) : 0,
                  transform: `translateY(${offset * 10}px) scale(${offset === 0 ? 1 : 0.92}) rotate(${(idx - 1.5) * 2.5}deg)`,
                  zIndex: idx + 1,
                }}
              >
                {door.shortNav}
              </div>
            );
          })}
        </div>

        <div className="loader-count tnum">{String(count).padStart(3, '0')}</div>
      </div>

      <div className="loader-bot">
        <span>{PROFILE.fullName}</span>
        <span>{PROFILE.roleHeadline}</span>
      </div>
    </div>
  );
}
