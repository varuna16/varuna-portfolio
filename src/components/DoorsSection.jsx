import { useState } from 'react';
import { DOORS } from '../data/portfolio';

export default function DoorsSection({ onEnterDoor }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [enteringId, setEnteringId] = useState(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  const handleDoorClick = (doorId) => {
    setEnteringId(doorId);
    setHoveredId(null);
    setCursor((prev) => ({ ...prev, visible: false }));
    setTimeout(() => {
      onEnterDoor(doorId);
      setEnteringId(null);
      setHoveredId(null);
    }, 320);
  };

  return (
    <section id="works" className="works-section" aria-label="Disciplines and Projects">
      <div className="shell">
        <div className="works-head">
          <div>
            <h2 className="works-title">Projects</h2>
          </div>
        </div>

        <div className="doors-stage">
          <div className={`doors-grid ${hoveredId ? 'has-active' : ''}`}>
            {DOORS.map((door) => {
              const isHovered = hoveredId === door.id;
              const isEntering = enteringId === door.id;

              return (
                <div
                  key={door.id}
                  className={`door-slot ${isHovered ? 'is-hovered' : ''} ${
                    isEntering ? 'is-entering' : ''
                  }`}
                  style={{ '--door-color': door.color }}
                  onMouseEnter={() => setHoveredId(door.id)}
                  onMouseLeave={() => {
                    setHoveredId(null);
                    setCursor((prev) => ({ ...prev, visible: false }));
                  }}
                  onMouseMove={(e) =>
                    setCursor({ x: e.clientX, y: e.clientY, visible: true })
                  }
                >
                  <div className="door-frame">
                    <div className="door-cavity">
                      <div className="door-interior-glow" aria-hidden="true" />

                      <button
                        type="button"
                        className="door-leaf"
                        onClick={() => handleDoorClick(door.id)}
                        aria-label={`Enter ${door.title} project room`}
                      >
                        <span className="door-plaque">
                          <span className="door-plaque-num tnum">{door.number}</span>
                          <span className="door-plaque-title">{door.title}</span>
                        </span>

                        <span className="door-hardware" aria-hidden="true">
                          <span className="door-handle" />
                          <span className="door-keyhole" />
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="door-plinths" aria-hidden="true">
                    <span className="door-plinth" />
                    <span className="door-plinth" />
                  </div>
                  <div className="door-reflection" aria-hidden="true" />

                  <div className="door-meta">
                    <h3 className="door-meta-name">{door.title}</h3>
                    <p className="door-meta-tag">{door.tagline}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {cursor.visible && (
        <div
          className="cursor-pill"
          style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
          aria-hidden="true"
        >
          Click to enter →
        </div>
      )}
    </section>
  );
}
