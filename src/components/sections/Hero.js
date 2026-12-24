import { Badge, Button } from '../common';
import { siteConfig } from '../../data/siteConfig';
import './Hero.css';

function ArrowRightIcon() {
  return (
    <svg
      className="icon-shift-right"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function DeveloperVisual() {
  return (
    <div className="hero__visual animate-fade-up" style={{ '--delay': '180ms' }}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__orbit-ring" aria-hidden="true" />

      <div className="hero__chip hero__chip--top" aria-hidden="true">
        <span className="hero__chip-icon">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
        <span>Auth &amp; API Integration</span>
      </div>

      <div className="hero__editor" aria-label="Developer profile code preview">
        <div className="hero__editor-header">
          <div className="hero__window-dots" aria-hidden="true">
            <span className="hero__window-dot hero__window-dot--cyan" />
            <span className="hero__window-dot hero__window-dot--blue" />
            <span className="hero__window-dot hero__window-dot--purple" />
          </div>
          <span className="hero__editor-tab">developer.config.ts</span>
        </div>

        <pre className="hero__code">
          <code>
            <span className="tok-keyword">const</span>{' '}
            <span className="tok-name">developer</span>{' '}
            <span className="tok-punct">=</span> {'{\n'}
            {'  '}
            <span className="tok-prop">name</span>
            <span className="tok-punct">:</span>{' '}
            <span className="tok-string">'Pratiksha'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'  '}
            <span className="tok-prop">role</span>
            <span className="tok-punct">:</span>{' '}
            <span className="tok-string">'Frontend Developer'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'  '}
            <span className="tok-prop">stack</span>
            <span className="tok-punct">:</span> {'[\n'}
            {'    '}
            <span className="tok-string">'React'</span>
            <span className="tok-punct">,</span>{' '}
            <span className="tok-string">'Angular'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'    '}
            <span className="tok-string">'JavaScript'</span>
            <span className="tok-punct">,</span>{' '}
            <span className="tok-string">'TypeScript'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'  ],'}
            {'\n'}
            {'  '}
            <span className="tok-prop">focus</span>
            <span className="tok-punct">:</span> {'[\n'}
            {'    '}
            <span className="tok-string">'Enterprise UI'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'    '}
            <span className="tok-string">'Reusable Components'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'    '}
            <span className="tok-string">'Scalable Architecture'</span>
            <span className="tok-punct">,</span>
            {'\n'}
            {'  ],'}
            {'\n'}
            {'};'}
          </code>
        </pre>

        <div className="hero__editor-footer">
          <span className="hero__editor-status">
            <span className="badge__dot" aria-hidden="true" />
            Ready to build
          </span>
          <span>UTF-8 • TypeScript</span>
        </div>
      </div>

      <div className="hero__chip hero__chip--bottom" aria-hidden="true">
        <span className="hero__chip-icon">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
          </svg>
        </span>
        <span>Reusable UI Systems</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero bg-grid-pattern">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="animate-fade-up" style={{ '--delay': '0ms' }}>
              <Badge variant="status" showDot>
                {siteConfig.availabilityText}
              </Badge>
            </div>

            <p
              className="hero__greeting animate-fade-up"
              style={{ '--delay': '60ms' }}
            >
              {siteConfig.greeting}
            </p>

            <h1
              className="hero__headline animate-fade-up"
              style={{ '--delay': '110ms' }}
            >
              Building resilient,{' '}
              <span className="text-gradient">refined interfaces</span> for the
              modern web.
            </h1>

            <p
              className="hero__role animate-fade-up"
              style={{ '--delay': '160ms' }}
            >
              {siteConfig.roleLine}
            </p>

            <p
              className="hero__summary animate-fade-up"
              style={{ '--delay': '210ms' }}
            >
              {siteConfig.summary}
            </p>

            <div
              className="hero__actions animate-fade-up"
              style={{ '--delay': '260ms' }}
            >
              <Button variant="primary" size="lg" href="#projects">
                View My Projects
                <ArrowRightIcon />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
              >
                <DownloadIcon />
                Download Resume
              </Button>
            </div>

            <div
              className="hero__socials animate-fade-up"
              style={{ '--delay': '320ms' }}
            >
              <span className="hero__social-label">Connect</span>
              <span className="hero__social-divider" aria-hidden="true" />
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="GitHub profile"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <DeveloperVisual />
        </div>
      </div>
    </section>
  );
}
