import { Button, Card, EmptyState, Reveal } from '../common';
import { projectsData } from '../../data/projects';
import { ProjectVisual } from './ProjectVisual';
import './Projects.css';

function ArrowUpRightIcon() {
  return (
    <svg
      className="icon-shift-up-right"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function Projects({ onNavigate }) {
  const handleOpenProject = (event, id) => {
    if (
      onNavigate &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onNavigate(`/projects/${id}`);
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">03 / Projects</span>
          <h2 className="text-h2">Selected enterprise frontend work.</h2>
          <p className="text-secondary">
            Four enterprise applications I contributed to across analytics,
            modernization, knowledge management, and workflow portals. Select
            any project to view its dedicated architecture and contribution page.
          </p>
        </header>

        {projectsData.length === 0 ? (
          <EmptyState
            title="Projects coming soon"
            description="Project case studies are being prepared and will appear here shortly."
          />
        ) : (
        <div className="grid grid--2 grid--gap-lg projects__grid">
          {projectsData.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
            <Card as="article" className="project-item">
              <div className="project-item__media">
                <div className="project-item__media-inner">
                  <ProjectVisual
                    type={project.visualType}
                    accent={project.accent}
                  />
                </div>
                <span className="project-item__media-tag">
                  {project.roleScope}
                </span>
              </div>

              <div className="project-item__body">
                <div className="project-item__meta">
                  <span>{project.category}</span>
                  <span>{project.index}</span>
                </div>

                <div className="project-item__title-group">
                  <h3 className="project-item__title">{project.name}</h3>
                  <span className="project-item__stack">
                    {project.stackLabel}
                  </span>
                </div>

                <div className="project-item__block">
                  <span className="project-item__label">Overview</span>
                  <p className="project-item__text">{project.summary}</p>
                </div>

                <div className="project-item__block">
                  <span className="project-item__label">My Contribution</span>
                  <p className="project-item__text">{project.contribution}</p>
                </div>

                <div className="project-item__footer">
                  <div
                    className="tag-group"
                    aria-label={`${project.name} technologies`}
                  >
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-item__actions">
                    <Button
                      variant="outline"
                      size="sm"
                      href={`/projects/${project.id}`}
                      onClick={(event) => handleOpenProject(event, project.id)}
                      aria-label={`View details for ${project.name}`}
                    >
                      View Details
                      <ArrowUpRightIcon />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
            </Reveal>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
