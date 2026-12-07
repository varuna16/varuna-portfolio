import { INTERNSHIPS } from '../data/portfolio';

export default function InternshipsSection() {
  return (
    <section id="internships" className="story-section" aria-label="Internships">
      <div
        className="story-ambient"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 14% 25%, rgba(34, 48, 74, 0.14), transparent 48%), radial-gradient(circle at 86% 78%, rgba(164, 85, 44, 0.12), transparent 46%)',
        }}
      />

      <div className="shell" style={{ position: 'relative' }}>
        <div className="works-head" style={{ marginBottom: '2.75rem' }}>
          <div>
            <h2 className="works-title">Internships</h2>
          </div>
        </div>

        <div className="internship-grid">
          {INTERNSHIPS.map((item) => (
            <article key={item.id} className="cred-card internship-card">
              <h3 className="internship-role" style={{ marginTop: 0 }}>
                {item.role}
              </h3>
              <div className="internship-company">{item.company}</div>

              <ul className="project-highlights" style={{ marginTop: '1rem' }}>
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <div className="tag-row" style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                {item.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
