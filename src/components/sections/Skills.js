import { Card, Reveal } from '../common';
import { skillGroups } from '../../data/profile';
import './Skills.css';

function CategoryIcon({ id }) {
  switch (id) {
    case 'frontend':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'state-management':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="18" r="2.5" />
          <circle cx="19" cy="18" r="2.5" />
          <path d="M10.5 7.2 6.5 15.8" />
          <path d="m13.5 7.2 4 8.6" />
          <path d="M7.5 18h9" />
        </svg>
      );
    case 'ui-libraries':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="7" height="7" x="3" y="3" rx="1.5" />
          <rect width="7" height="7" x="14" y="3" rx="1.5" />
          <rect width="7" height="7" x="14" y="14" rx="1.5" />
          <rect width="7" height="7" x="3" y="14" rx="1.5" />
        </svg>
      );
    case 'api-integration':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12h16" />
          <path d="m14 6 6 6-6 6" />
          <path d="M10 18 4 12l6-6" />
        </svg>
      );
    case 'authentication':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'tools':
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
  }
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">02 / Technical Skills</span>
          <h2 className="text-h2">Core technologies &amp; engineering toolkit.</h2>
          <p className="text-secondary">
            Grouped across the frameworks, state patterns, UI libraries, API
            workflows, authentication standards, and tooling used in enterprise
            frontend delivery.
          </p>
        </header>

        <div className="grid grid--3">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.id} delay={(idx % 3) * 65}>
            <Card variant="interactive" className="skill-card">
              <div className="skill-card__header">
                <div className="skill-card__title-wrap">
                  <span
                    className={`skill-card__icon skill-card__icon--${group.accent}`}
                  >
                    <CategoryIcon id={group.id} />
                  </span>
                  <h3 className="card__title">{group.title}</h3>
                </div>
                <span className="skill-card__index">{group.index}</span>
              </div>

              <ul className="skill-card__list" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li key={skill} className="skill-card__item">
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
