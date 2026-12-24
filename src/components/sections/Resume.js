import { Badge, Button, Card, Reveal } from '../common';
import { siteConfig } from '../../data/siteConfig';
import './Resume.css';

function DocumentIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
      <line x1="10" x2="8" y1="9" y2="9" />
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

function ExternalIcon() {
  return (
    <svg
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
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  );
}

export function Resume() {
  const { resumeUrl, resumeFileName, resumeAvailable } = siteConfig;
  const isReady = Boolean(resumeAvailable && resumeUrl && resumeUrl.trim());

  return (
    <section id="resume" className="section section--sm">
      <div className="container">
        <Reveal>
        <Card variant="glass" className="resume-card">
          <div className="resume-card__content">
            <span className="eyebrow">Resume / CV</span>
            <h2 className="resume-card__title">
              View or download my latest resume.
            </h2>
            <p className="resume-card__text">
              Includes my experience at Tech Mahindra, core frontend skills, and
              education background in PDF format.
            </p>

            {isReady ? (
              <div className="cluster resume-card__actions">
                <Button
                  variant="primary"
                  size="lg"
                  href={resumeUrl}
                  download={resumeFileName}
                >
                  <DownloadIcon />
                  Download Resume
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalIcon />
                  View Resume
                </Button>
              </div>
            ) : (
              <div className="resume-card__notice" role="status">
                <strong>Resume PDF not configured yet.</strong> Place your PDF
                inside <code>public/{resumeFileName}</code> and set{' '}
                <code>resumeUrl: &apos;/{resumeFileName}&apos;</code> with{' '}
                <code>resumeAvailable: true</code> in{' '}
                <code>src/data/siteConfig.js</code>.
              </div>
            )}
          </div>

          <div className="resume-card__file">
            <div className="resume-card__file-top">
              <span className="resume-card__icon">
                <DocumentIcon />
              </span>
              <div>
                <div className="resume-card__filename">{resumeFileName}</div>
                <div className="resume-card__path">
                  {isReady ? resumeUrl : 'Pending configuration'}
                </div>
              </div>
            </div>

            <div className="cluster">
              <Badge variant={isReady ? 'status' : 'default'} showDot={isReady}>
                {isReady ? 'PDF Ready' : 'PDF Missing'}
              </Badge>
              <Badge>Configurable Path</Badge>
            </div>

            <p className="resume-card__hint">
              To update this resume later, replace{' '}
              <code>public/{resumeFileName}</code> or change{' '}
              <code>resumeUrl</code> in <code>src/data/siteConfig.js</code>.
            </p>
          </div>
        </Card>
        </Reveal>
      </div>
    </section>
  );
}
