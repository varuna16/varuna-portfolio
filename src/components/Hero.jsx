import { PROFILE } from '../data/portfolio';

export default function Hero({ onScrollTo, onOpenAbility }) {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="shell hero-grid">
        <div className="hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{PROFILE.roleHeadline}</span>
          </div>

          <h1 className="hero-title">Hi, I&apos;m {PROFILE.firstName}.</h1>

          <p className="hero-desc">{PROFILE.objective}</p>

          <div className="hero-ctas">
            <button type="button" className="btn-primary" onClick={() => onScrollTo('#works')}>
              <span>See my work</span>
              <span className="btn-arrow-badge" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="portrait-stage">
            <div className="portrait-arch">
              {PROFILE.portraitUrl ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.fullName} portrait`}
                  className="portrait-img"
                />
              ) : (
                <div className="portrait-artwork" aria-label="Editorial analyst monogram and visual">
                  {/* Editorial B&W Data Analyst Sculptural Portrait Silhouette */}
                  <svg
                    viewBox="0 0 280 340"
                    width="100%"
                    height="100%"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ maxHeight: '26rem' }}
                  >
                    <defs>
                      <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.92" />
                        <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.72" />
                      </linearGradient>
                    </defs>
                    {/* Orbital data rings behind silhouette */}
                    <circle
                      cx="140"
                      cy="128"
                      r="96"
                      stroke="var(--ink)"
                      strokeOpacity="0.12"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="140"
                      cy="128"
                      r="72"
                      stroke="var(--ink)"
                      strokeOpacity="0.16"
                    />
                    {/* Minimalist Editorial Head + Shoulders Silhouette */}
                    <circle cx="140" cy="110" r="44" fill="url(#suitGrad)" />
                    <path
                      d="M52 330 C52 248, 86 202, 140 202 C194 202, 228 248, 228 330 Z"
                      fill="url(#suitGrad)"
                    />
                    {/* Clean lapel & collar accent */}
                    <path
                      d="M118 206 L140 256 L162 206"
                      stroke="var(--bg)"
                      strokeWidth="3"
                      fill="none"
                      opacity="0.8"
                    />
                    {/* Subtle analytical chart motif on badge */}
                    <rect
                      x="104"
                      y="258"
                      width="72"
                      height="24"
                      rx="12"
                      fill="var(--bg)"
                      fillOpacity="0.14"
                    />
                    <text
                      x="140"
                      y="274"
                      textAnchor="middle"
                      fill="var(--bg)"
                      fontSize="10"
                      fontWeight="600"
                      letterSpacing="2"
                      fontFamily="Onest, sans-serif"
                    >
                      SQL · BI · PY
                    </text>
                  </svg>
                </div>
              )}
            </div>

            <button type="button" className="ability-trigger" onClick={onOpenAbility}>
              <span aria-hidden="true">✦</span>
              <span>My ability card</span>
            </button>
          </div>
        </div>
      </div>

      <div className="shell hero-bottom-strip">
        <span>{PROFILE.availability}</span>
        <span>{PROFILE.workMode}</span>
        <button type="button" onClick={() => onScrollTo('#works')}>
          SCROLL TO EXPLORE ↓
        </button>
      </div>
    </section>
  );
}
