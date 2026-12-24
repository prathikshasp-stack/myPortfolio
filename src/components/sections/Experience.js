import { Badge, Card, EmptyState, Reveal } from '../common';
import { experienceData } from '../../data/experience';
import './Experience.css';

export function Experience({ onNavigate }) {
  const handleProjectClick = (event, projectId) => {
    if (
      onNavigate &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onNavigate(`/projects/${projectId}`);
    }
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">04 / Experience</span>
          <h2 className="text-h2">Professional experience.</h2>
          <p className="text-secondary">
            Approximately 3 years of frontend engineering experience in
            enterprise application delivery, collaborating across development,
            QA, and DevOps teams.
          </p>
        </header>

        {experienceData.length === 0 ? (
          <EmptyState
            title="Experience details coming soon"
            description="Career history is currently being updated."
          />
        ) : (
        <div className="exp-timeline">
          {experienceData.map((role, idx) => (
            <Reveal key={role.id} delay={idx * 80}>
            <div className="exp-entry">
              <span className="exp-entry__node" aria-hidden="true" />

              <Card variant="featured" className="exp-card">
                <div className="exp-card__header">
                  <div>
                    <h3 className="exp-card__role">{role.role}</h3>
                    <p className="exp-card__company">
                      {role.company} · {role.location}
                    </p>
                  </div>

                  <div className="exp-card__meta">
                    <Badge variant="accent">{role.duration}</Badge>
                    <span className="exp-card__duration">
                      {role.durationNote}
                    </span>
                  </div>
                </div>

                <p className="exp-card__summary">{role.summary}</p>

                <div>
                  <h4 className="exp-card__highlights-title">
                    Key Responsibilities &amp; Focus Areas
                  </h4>
                  <ul className="exp-card__list">
                    {role.highlights.map((item) => (
                      <li key={item} className="exp-card__item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {role.relatedProjects?.length > 0 && (
                  <div className="exp-card__footer">
                    <span
                      className="exp-card__highlights-title"
                      style={{ marginBottom: 0 }}
                    >
                      Related Projects
                    </span>
                    <div className="cluster" style={{ '--cluster-gap': 'var(--space-2)' }}>
                      {role.relatedProjects.map((proj) => (
                        <a
                          key={proj.id}
                          href={`/projects/${proj.id}`}
                          className="exp-project-link"
                          onClick={(event) => handleProjectClick(event, proj.id)}
                        >
                          {proj.name}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>
            </Reveal>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
