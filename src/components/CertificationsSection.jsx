import { CERTIFICATIONS } from '../data/portfolio';

export default function CertificationsSection() {
  return (
    <section id="certification" className="works-section" aria-label="Certification">
      <div className="shell">
        <div className="works-head" style={{ marginBottom: '2.75rem' }}>
          <div>
            <h2 className="works-title">Certification</h2>
          </div>
        </div>

        <div className="education-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="cred-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div>
                  <div className="cert-title" style={{ fontSize: '1.08rem' }}>
                    {cert.title}
                  </div>
                  <div className="cert-issuer" style={{ marginTop: '0.25rem' }}>
                    Issuer: {cert.issuer}
                  </div>
                </div>
                <span className="tag-chip">{cert.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
