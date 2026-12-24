import { siteConfig } from '../data/siteConfig';
import './Footer.css';

export function Footer({ onNavigate, isDetailPage = false }) {
  const year = new Date().getFullYear();

  const handleNavClick = (event, id) => {
    if (isDetailPage && onNavigate) {
      event.preventDefault();
      onNavigate('/', { sectionId: id });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <span className="site-footer__name">
              {siteConfig.name}
              <span className="site-footer__name-dot">.</span>
            </span>
            <span className="site-footer__title">{siteConfig.title}</span>
            <p className="site-footer__tagline">
              Responsive, scalable enterprise web applications built with React,
              Angular, JavaScript, and TypeScript.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="site-footer__heading">Quick Links</h2>
            <ul className="site-footer__links">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={isDetailPage ? `/${link.href}` : link.href}
                    className="site-footer__link"
                    onClick={(event) => handleNavClick(event, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="site-footer__heading">Connect</h2>
            <ul className="site-footer__socials">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="site-footer__link"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {year} {siteConfig.name}. All rights reserved.
          </span>
          <span className="text-mono">Built with React</span>
        </div>
      </div>
    </footer>
  );
}
