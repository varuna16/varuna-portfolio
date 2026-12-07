import { EDUCATION } from '../data/portfolio';

export default function EducationSection() {
  return (
    <section id="education" className="works-section" aria-label="Education">
      <div className="shell">
        <div className="works-head" style={{ marginBottom: '2.75rem' }}>
          <div>
            <h2 className="works-title">Education</h2>
          </div>
        </div>

        <div className="internship-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.degree} className="cred-card internship-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="eyebrow tnum">{edu.period}</span>
                <span className="tag-chip tnum">{edu.score}</span>
              </div>
              <h3 className="internship-role" style={{ marginTop: 0 }}>
                {edu.degree}
              </h3>
              <div className="internship-company">{edu.school}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
