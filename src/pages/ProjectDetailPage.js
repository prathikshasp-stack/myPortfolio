import { useEffect } from 'react';
import { BackToTop, Badge, Button, Card, EmptyState, Reveal } from '../components/common';
import { ProjectVisual } from '../components/sections/ProjectVisual';
import { projectDetails } from '../data/projectDetails';
import { projectsData } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { Footer, Navbar } from '../layouts';
import './ProjectDetailPage.css';

function ArrowLeftIcon() {
  return (
    <svg
      className="icon-shift-left"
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
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export function ProjectDetailPage({ slug, onNavigate }) {
  const projectIndex = projectsData.findIndex((item) => item.id === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : null;
  const detail = project ? projectDetails[project.id] : null;

  useEffect(() => {
    if (project) {
      document.title = `${project.name} | ${siteConfig.name} — ${siteConfig.title}`;
    } else {
      document.title = `Project Not Found | ${siteConfig.name}`;
    }
  }, [project]);

  const handleHomeNav = (event, sectionId = 'projects') => {
    event.preventDefault();
    onNavigate('/', { sectionId });
  };

  const handleProjectNav = (event, id) => {
    event.preventDefault();
    onNavigate(`/projects/${id}`);
  };

  if (!project || !detail) {
    return (
      <>
        <Navbar onNavigate={onNavigate} isDetailPage />
        <main id="main-content" className="section section--lg">
          <div className="container">
            <EmptyState
              title="Project not found"
              description="The requested project detail page does not exist or may have moved."
              action={
                <Button
                  variant="primary"
                  href="/#projects"
                  onClick={(event) => handleHomeNav(event, 'projects')}
                >
                  <ArrowLeftIcon />
                  Back to Projects
                </Button>
              }
            />
          </div>
        </main>
        <Footer onNavigate={onNavigate} isDetailPage />
      </>
    );
  }

  const prevProject =
    projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <>
      <Navbar onNavigate={onNavigate} isDetailPage />

      <main id="main-content">
        {/* 1. Project Overview Hero */}
        <section className="pd-hero bg-grid-pattern">
          <div className="container">
            <nav className="pd-breadcrumb" aria-label="Breadcrumb">
              <a href="/" onClick={(event) => handleHomeNav(event, 'home')}>
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/#projects"
                onClick={(event) => handleHomeNav(event, 'projects')}
              >
                Projects
              </a>
              <span aria-hidden="true">/</span>
              <span style={{ color: 'var(--text-primary)' }}>{project.name}</span>
            </nav>

            <div className="pd-hero__grid">
              <div className="pd-hero__content">
                <div className="cluster">
                  <Badge variant="accent">{project.category}</Badge>
                  <Badge>{project.roleScope}</Badge>
                </div>

                <h1 className="pd-hero__title">{project.name}</h1>
                <p className="pd-hero__stack">{project.stackLabel}</p>
                <p className="pd-hero__lead">{project.summary}</p>

                <div className="cluster" style={{ paddingTop: 'var(--space-2)' }}>
                  <Button
                    variant="secondary"
                    size="sm"
                    href="/#projects"
                    onClick={(event) => handleHomeNav(event, 'projects')}
                  >
                    <ArrowLeftIcon />
                    Back to Projects
                  </Button>
                  <Button variant="outline" size="sm" href="#contributions">
                    Jump to My Contributions
                  </Button>
                </div>
              </div>

              <div className="pd-hero__preview">
                <ProjectVisual
                  type={project.visualType}
                  accent={project.accent}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Overview Narrative & 2. Business Purpose */}
        <section className="pd-section">
          <div className="container">
            <Reveal>
            <div className="grid grid--2 grid--gap-lg">
              <div>
                <header className="pd-section__header">
                  <span className="eyebrow">01 / Project Overview</span>
                  <h2 className="text-h2">Context &amp; Scope</h2>
                </header>
                <div className="pd-prose">
                  {detail.overview.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div>
                <header className="pd-section__header">
                  <span className="eyebrow">02 / Business Purpose</span>
                  <h2 className="text-h2">Why It Exists</h2>
                </header>
                <Card variant="featured">
                  <p className="pd-contrib-card__detail" style={{ fontSize: 'var(--text-body)' }}>
                    {detail.businessPurpose}
                  </p>
                  {detail.businessPurposeNote && (
                    <p className="text-muted" style={{ fontSize: 'var(--text-xs)', lineHeight: 'var(--leading-relaxed)' }}>
                      {detail.businessPurposeNote}
                    </p>
                  )}
                </Card>
              </div>
            </div>
            </Reveal>
          </div>
        </section>

        <hr className="divider" />

        {/* 3. Technology Stack */}
        <section className="pd-section">
          <div className="container">
            <header className="pd-section__header">
              <span className="eyebrow">03 / Technology Stack</span>
              <h2 className="text-h2">Frameworks, libraries &amp; delivery tools</h2>
            </header>

            <div className="grid grid--3">
              {detail.techStack.map((group) => (
                <Card key={group.group} variant="interactive">
                  <h3 className="card__title">{group.group}</h3>
                  <div className="tag-group">
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* 4. Application Architecture Overview */}
        <section className="pd-section">
          <div className="container">
            <header className="pd-section__header">
              <span className="eyebrow">04 / Architecture Overview</span>
              <h2 className="text-h2">High-level application structure</h2>
              <p className="text-secondary">{detail.architectureSummary}</p>
            </header>

            <div className="pd-arch" aria-label="Application architecture layers">
              {detail.architectureLayers.map((layer, idx) => (
                <div key={layer.label}>
                  <div className="pd-arch__layer">
                    <span className="pd-arch__label">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span>{layer.label}</span>
                    </span>
                    <div className="pd-arch__items">
                      {layer.items.map((item) => (
                        <span key={item} className="pd-arch__node">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  {idx < detail.architectureLayers.length - 1 && (
                    <div className="pd-arch__connector" aria-hidden="true">
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid--3">
              {detail.architecturePatterns.map((pattern) => (
                <Card key={pattern.title} variant="glass">
                  <h3 className="pd-contrib-card__area">{pattern.title}</h3>
                  <p className="pd-contrib-card__detail">{pattern.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* 5. Key Features (Application-Wide) */}
        <section className="pd-section">
          <div className="container">
            <header className="pd-section__header">
              <span className="eyebrow">05 / Key Features</span>
              <h2 className="text-h2">Application-wide capabilities</h2>
              <p className="text-secondary">
                Overview of the product areas present in the application
                (team-built platform features are distinct from my personal
                contributions listed below).
              </p>
            </header>

            <div className="grid grid--3">
              {detail.platformFeatures.map((feature) => (
                <Card key={feature.title} variant="interactive">
                  <h3 className="pd-contrib-card__area">{feature.title}</h3>
                  <p className="pd-contrib-card__detail">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* 6. My Responsibilities and Contributions */}
        <section id="contributions" className="pd-section">
          <div className="container">
            <header className="pd-section__header">
              <div className="cluster">
                <span className="eyebrow">06 / My Responsibilities &amp; Contributions</span>
                <Badge variant="accent">{project.roleScope}</Badge>
              </div>
              <h2 className="text-h2">What I personally worked on</h2>
            </header>

            <div className="grid grid--2">
              {detail.contributions.map((item) => (
                <Card key={item.area} variant="featured" className="pd-contrib-card">
                  <h3 className="pd-contrib-card__area">{item.area}</h3>
                  <p className="pd-contrib-card__detail">{item.detail}</p>
                </Card>
              ))}
            </div>

            <div className="pd-boundary">
              <strong>Scope &amp; ownership note:</strong>{' '}
              {detail.contributionBoundary}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* 7. Technical Challenges and Solutions */}
        <section className="pd-section">
          <div className="container">
            <header className="pd-section__header">
              <span className="eyebrow">07 / Technical Challenges &amp; Solutions</span>
              <h2 className="text-h2">Engineering trade-offs &amp; approaches</h2>
            </header>

            <div className="grid grid--2">
              {detail.challenges.map((entry) => (
                <Card key={entry.challenge} variant="interactive" className="pd-challenge">
                  <span className="pd-challenge__label">Challenge</span>
                  <h3 className="pd-challenge__problem">{entry.challenge}</h3>
                  <div className="pd-challenge__divider" aria-hidden="true" />
                  <span className="pd-challenge__label">Approach</span>
                  <p className="pd-challenge__solution">{entry.solution}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* 8. Key Learnings */}
        <section className="pd-section">
          <div className="container">
            <header className="pd-section__header">
              <span className="eyebrow">08 / Key Learnings</span>
              <h2 className="text-h2">Takeaways from this project</h2>
            </header>

            <ul className="pd-learnings">
              {detail.learnings.map((learning, idx) => (
                <li key={learning} className="pd-learning-item">
                  <span className="pd-learning-item__icon" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <hr className="divider" />

        {/* Confidentiality note + Prev / Next pager */}
        <section className="pd-section">
          <div className="container stack stack--lg">
            <div className="pd-note" style={{ marginTop: 0, maxWidth: 'none' }}>
              <strong>Confidentiality note:</strong> Internal API paths,
              hostnames, credentials, customer data, ticket identifiers, and
              proprietary implementation details have been intentionally omitted
              from this case study.
            </div>

            <div className="pd-pager">
              <a
                href={`/projects/${prevProject.id}`}
                className="pd-pager__link"
                onClick={(event) => handleProjectNav(event, prevProject.id)}
              >
                <span className="pd-pager__dir">← Previous Project</span>
                <span className="pd-pager__title">{prevProject.name}</span>
              </a>

              <a
                href={`/projects/${nextProject.id}`}
                className="pd-pager__link pd-pager__link--next"
                onClick={(event) => handleProjectNav(event, nextProject.id)}
              >
                <span className="pd-pager__dir">Next Project →</span>
                <span className="pd-pager__title">{nextProject.name}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} isDetailPage />
      <BackToTop />
    </>
  );
}
