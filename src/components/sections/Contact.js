import { useState } from 'react';
import { Button, Card, Reveal } from '../common';
import { siteConfig } from '../../data/siteConfig';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

function MailIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function Contact() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const formEndpoint = siteConfig.contactFormEndpoint;
  const isEndpointConnected = Boolean(formEndpoint && formEndpoint.trim());

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi ${siteConfig.name},\n\n${values.message.trim()}\n\nBest,\n${values.name.trim()} (${values.email.trim()})`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});

    if (!isEndpointConnected) {
      setStatus({
        type: 'unconfigured',
        message:
          'No form backend is connected yet, so this message was not sent. You can send it directly via your email app below, or configure REACT_APP_CONTACT_FORM_ENDPOINT.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }

      setValues(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thank you for reaching out. Your message has been sent successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send your message right now. Please try again later or email me directly at ${siteConfig.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <header className="section-header">
          <span className="eyebrow">05 / Contact</span>
          <h2 className="text-h2">Get in touch.</h2>
          <p className="text-secondary">
            Open to frontend development opportunities, collaboration, and
            technical conversations. Reach out via email, LinkedIn, or the
            contact form below.
          </p>
        </header>

        <Reveal>
        <div className="contact__grid">
          {/* Direct contact links */}
          <div className="contact__channels">
            <Card variant="interactive" className="contact-channel">
              <div className="contact-channel__main">
                <span className="contact-channel__icon">
                  <MailIcon />
                </span>
                <div>
                  <span className="contact-channel__label">Email</span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="contact-channel__value"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </Card>

            <Card variant="interactive" className="contact-channel">
              <div className="contact-channel__main">
                <span className="contact-channel__icon">
                  <LinkedInIcon />
                </span>
                <div>
                  <span className="contact-channel__label">LinkedIn</span>
                  <a
                    href={siteConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel__value"
                  >
                    linkedin.com/in/prathiksha-s-p-6870211b7
                  </a>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile"
              >
                Visit ↗
              </Button>
            </Card>

            <Card variant="interactive" className="contact-channel">
              <div className="contact-channel__main">
                <span className="contact-channel__icon">
                  <GitHubIcon />
                </span>
                <div>
                  <span className="contact-channel__label">GitHub</span>
                  <a
                    href={siteConfig.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel__value"
                  >
                    github.com/your-github-username
                  </a>
                  <p className="contact-channel__hint">
                    Configurable placeholder in <code>src/data/siteConfig.js</code>
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
              >
                Visit ↗
              </Button>
            </Card>
          </div>

          {/* Contact Form */}
          <Card variant="featured" className="contact-form-card">
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
              aria-busy={submitting}
            >
              {!isEndpointConnected && (
                <div className="contact-banner contact-banner--info" role="note">
                  <span>
                    <strong>Note:</strong> Form submission service is not
                    connected yet. Submitting validates your fields without
                    pretending to send a message. Connect a backend or form
                    service via <code>REACT_APP_CONTACT_FORM_ENDPOINT</code>{' '}
                    (for example, Formspree), or email me directly.
                  </span>
                </div>
              )}

              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name<span className="form-label__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email<span className="form-label__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject<span className="form-label__req" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="How can I help?"
                  value={values.subject}
                  onChange={handleChange}
                  className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  required
                />
                {errors.subject && (
                  <span id="contact-subject-error" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message<span className="form-label__req" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Share details about the opportunity or project..."
                  value={values.message}
                  onChange={handleChange}
                  className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  required
                />
                {errors.message && (
                  <span id="contact-message-error" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {status.type === 'success' && (
                <div className="contact-banner contact-banner--success" role="status">
                  {status.message}
                </div>
              )}

              {status.type === 'error' && (
                <div className="contact-banner contact-banner--error" role="alert">
                  {status.message}
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="contact-banner contact-banner--warning" role="alert">
                  <span>{status.message}</span>
                  <div>
                    <Button variant="outline" size="sm" href={buildMailtoHref()}>
                      Open Draft in Email App
                    </Button>
                  </div>
                </div>
              )}

              <div className="contact-form__footer">
                <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                  All fields marked * are required.
                </span>
                <Button variant="primary" size="md" type="submit" disabled={submitting}>
                  {submitting && <span className="btn-spinner" aria-hidden="true" />}
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
