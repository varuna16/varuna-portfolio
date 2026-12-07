import { SKILLS_GROUPS } from '../data/portfolio';

export default function SkillsSection() {
  return (
    <section id="skills" className="story-section" aria-label="Skills">
      <div
        className="story-ambient"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 18% 28%, rgba(34, 48, 74, 0.12), transparent 48%), radial-gradient(circle at 84% 72%, rgba(74, 53, 64, 0.12), transparent 46%)',
        }}
      />

      <div className="shell" style={{ position: 'relative' }}>
        <div className="works-head" style={{ marginBottom: '2.75rem' }}>
          <div>
            <h2 className="works-title">Skills</h2>
          </div>
        </div>

        <div className="skills-grid">
          {SKILLS_GROUPS.map((group) => (
            <article key={group.label} className="cred-card">
              <h3 style={{ marginTop: 0 }}>{group.label}</h3>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item} className="tag-chip">
                    {item}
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
