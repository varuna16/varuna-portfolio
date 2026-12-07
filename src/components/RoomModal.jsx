import { useEffect, useState } from 'react';
import { CERTIFICATIONS, DOORS } from '../data/portfolio';

const SALES_REGIONS = {
  All: {
    revenue: '₹48.6L',
    profit: '24.8%',
    orders: '1,840',
    bars: [
      { label: 'Q1', val: 62 },
      { label: 'Q2', val: 76 },
      { label: 'Q3', val: 84 },
      { label: 'Q4', val: 96 },
    ],
  },
  South: {
    revenue: '₹19.2L',
    profit: '27.4%',
    orders: '710',
    bars: [
      { label: 'Q1', val: 68 },
      { label: 'Q2', val: 82 },
      { label: 'Q3', val: 90 },
      { label: 'Q4', val: 98 },
    ],
  },
  West: {
    revenue: '₹15.8L',
    profit: '23.1%',
    orders: '605',
    bars: [
      { label: 'Q1', val: 58 },
      { label: 'Q2', val: 71 },
      { label: 'Q3', val: 79 },
      { label: 'Q4', val: 88 },
    ],
  },
  North: {
    revenue: '₹13.6L',
    profit: '22.5%',
    orders: '525',
    bars: [
      { label: 'Q1', val: 52 },
      { label: 'Q2', val: 64 },
      { label: 'Q3', val: 74 },
      { label: 'Q4', val: 82 },
    ],
  },
};

const SQL_TABS = {
  join: {
    label: 'Active Members & Plans (JOIN)',
    code: `SELECT m.member_id, m.full_name, p.plan_name,
       pay.amount_paid, pay.payment_date
FROM members m
INNER JOIN membership_plans p ON m.plan_id = p.plan_id
LEFT JOIN payments pay ON m.member_id = pay.member_id
WHERE m.status = 'Active'
ORDER BY pay.payment_date DESC;`,
  },
  schema: {
    label: 'Relational Schema (PK / FK)',
    code: `CREATE TABLE members (
  member_id INT PRIMARY KEY,
  full_name VARCHAR(80) NOT NULL,
  trainer_id INT REFERENCES trainers(trainer_id),
  plan_id INT REFERENCES membership_plans(plan_id)
);
CREATE TABLE workout_schedules (
  schedule_id INT PRIMARY KEY,
  member_id INT REFERENCES members(member_id),
  session_day VARCHAR(20), focus_area VARCHAR(50)
);`,
  },
};

function ProjectArtifact({ type, accentColor }) {
  const [region, setRegion] = useState('All');
  const [sqlTab, setSqlTab] = useState('join');
  const [iotAlert, setIotAlert] = useState(false);

  if (type === 'powerbi') {
    const data = SALES_REGIONS[region];
    return (
      <div className="artifact-box">
        <div className="artifact-header">
          <span>Interactive Power BI Preview</span>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            {Object.keys(SALES_REGIONS).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                style={{
                  padding: '0.2rem 0.55rem',
                  borderRadius: '999px',
                  fontSize: '0.68rem',
                  border: '1px solid var(--hairline)',
                  background: region === r ? 'var(--ink)' : 'var(--panel)',
                  color: region === r ? 'var(--bg)' : 'var(--ink)',
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="kpi-grid tnum">
          <div className="kpi-tile">
            <div className="kpi-label">Sales</div>
            <div className="kpi-val">{data.revenue}</div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Profit</div>
            <div className="kpi-val">{data.profit}</div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Orders</div>
            <div className="kpi-val">{data.orders}</div>
          </div>
        </div>
        <div className="bar-chart">
          {data.bars.map((b) => (
            <div key={b.label} className="bar-col">
              <div
                className="bar-fill"
                style={{ height: `${b.val}%`, background: accentColor }}
                title={`${b.label}: ${b.val}% target`}
              />
              <span className="bar-label tnum">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'sql') {
    const active = SQL_TABS[sqlTab];
    return (
      <div className="artifact-box">
        <div className="artifact-header">
          <span>SQL Schema &amp; Query Explorer</span>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {Object.entries(SQL_TABS).map(([k, v]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSqlTab(k)}
                style={{
                  padding: '0.2rem 0.55rem',
                  borderRadius: '999px',
                  fontSize: '0.68rem',
                  border: '1px solid var(--hairline)',
                  background: sqlTab === k ? 'var(--ink)' : 'var(--panel)',
                  color: sqlTab === k ? 'var(--bg)' : 'var(--ink)',
                }}
              >
                {k === 'join' ? 'JOIN Query' : 'PK / FK'}
              </button>
            ))}
          </div>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.55rem' }}>
          {active.label}
        </div>
        <pre className="code-block">{active.code}</pre>
      </div>
    );
  }

  if (type === 'python') {
    return (
      <div className="artifact-box">
        <div className="artifact-header">
          <span>Pandas &amp; NumPy EDA Pipeline</span>
          <span>BDreamz Internship</span>
        </div>
        <pre className="code-block">{`import pandas as pd
import numpy as np

df = pd.read_csv("business_trends.csv")
df = df.drop_duplicates().dropna(subset=["revenue", "region"])
df["margin_pct"] = np.round((df["profit"] / df["revenue"]) * 100, 2)

summary = df.groupby("region")[["revenue", "margin_pct"]].mean()`}</pre>
      </div>
    );
  }

  if (type === 'iot') {
    return (
      <div className="artifact-box">
        <div className="artifact-header">
          <span>Cloud Telemetry Monitor</span>
          <button
            type="button"
            onClick={() => setIotAlert((v) => !v)}
            style={{
              padding: '0.22rem 0.6rem',
              borderRadius: '999px',
              fontSize: '0.68rem',
              border: '1px solid var(--hairline)',
              background: iotAlert ? '#a4552c' : 'var(--panel)',
              color: iotAlert ? '#fff' : 'var(--ink)',
            }}
          >
            {iotAlert ? 'Simulate: Low Supply' : 'Status: Normal'}
          </button>
        </div>
        <div className="kpi-grid tnum">
          <div className="kpi-tile">
            <div className="kpi-label">Portion</div>
            <div className="kpi-val">120g</div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Supply</div>
            <div className="kpi-val" style={{ color: iotAlert ? '#a4552c' : 'inherit' }}>
              {iotAlert ? '14%' : '82%'}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Cloud Sync</div>
            <div className="kpi-val">Live</div>
          </div>
        </div>
        <div
          style={{
            padding: '0.7rem 0.85rem',
            borderRadius: '0.65rem',
            background: iotAlert ? 'rgba(164, 85, 44, 0.14)' : 'var(--panel)',
            border: '1px solid var(--hairline)',
            fontSize: '0.8rem',
          }}
        >
          {iotAlert
            ? 'Alert triggered: Hopper supply below 15% — remote refill notification sent.'
            : 'Automated schedule active · Zero misfeedings detected in last 24h.'}
        </div>
      </div>
    );
  }

  if (type === 'certs') {
    return (
      <div className="artifact-box">
        <div className="artifact-header">
          <span>Verified Certifications</span>
          <span>4 Credentials</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {CERTIFICATIONS.map((c) => (
            <div key={c.title} className="cert-row">
              <div>
                <div className="cert-title">{c.title}</div>
                <div className="cert-issuer">{c.issuer}</div>
              </div>
              <span className="tag-chip">{c.tag}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="artifact-box">
      <div className="artifact-header">
        <span>Applied Deliverable</span>
        <span>Verified Experience</span>
      </div>
      <div className="kpi-grid tnum">
        <div className="kpi-tile">
          <div className="kpi-label">Tools</div>
          <div className="kpi-val">4+</div>
        </div>
        <div className="kpi-tile">
          <div className="kpi-label">Focus</div>
          <div className="kpi-val">Insights</div>
        </div>
        <div className="kpi-tile">
          <div className="kpi-label">Output</div>
          <div className="kpi-val">BI Ready</div>
        </div>
      </div>
    </div>
  );
}

export default function RoomModal({ doorId, onClose, onOpenMenu, onOpenHire }) {
  const door = DOORS.find((d) => d.id === doorId);

  useEffect(() => {
    if (!door) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [door, onClose]);

  if (!door) return null;

  return (
    <div className="room-backdrop" role="dialog" aria-modal="true" aria-label={door.title}>
      <div className="room-window">
        <div className="room-topbar">
          <button type="button" className="room-back-btn" onClick={onClose}>
            <span aria-hidden="true">←</span>
            <span>Back to the doors</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button type="button" className="room-back-btn" onClick={onOpenHire}>
              Contact
            </button>
            <button type="button" className="room-back-btn" onClick={onOpenMenu}>
              ≡ Menu
            </button>
          </div>
        </div>

        <div className="room-body">
          <div className="eyebrow">
            <span
              className="eyebrow-dot"
              style={{ background: door.color, boxShadow: `0 0 0 4px ${door.accentSoft}` }}
            />
            <span>
              ROOM {door.number}
              {!door.hideRoomTagline && door.tagline ? ` · ${door.tagline.toUpperCase()}` : ''}
            </span>
          </div>

          <h2
            className="room-title"
            style={!door.roomIntro ? { marginBottom: '2rem' } : undefined}
          >
            {door.title}
          </h2>
          {door.roomIntro && <p className="room-intro">{door.roomIntro}</p>}

          <div className="room-projects">
            {door.projects.map((proj) => (
              <article key={proj.id} className="project-card">
                <div>
                  {proj.badge && <span className="project-badge">{proj.badge}</span>}
                  <h3 className="project-title">{proj.title}</h3>
                  {proj.summary && <p className="project-summary">{proj.summary}</p>}
                  <ul className="project-highlights">
                    {proj.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {proj.stack.map((tech) => (
                      <span key={tech} className="tag-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ProjectArtifact type={proj.previewType} accentColor={door.color} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
