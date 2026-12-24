import { useEffect, useState } from 'react';
import { Button, ThemeToggle } from '../components/common';
import { siteConfig } from '../data/siteConfig';
import './Navbar.css';

function ResumeIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M12 18v-6" />
      <path d="m9 15 3 3 3-3" />
    </svg>
  );
}

export function Navbar({ onNavigate, isDetailPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState(isDetailPage ? 'projects' : 'home');

  useEffect(() => {
    setActiveId(isDetailPage ? 'projects' : 'home');
  }, [isDetailPage]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);

      // Ensure final section activates reliably when scrolled to the bottom.
      if (!isDetailPage && docHeight > 0 && y >= docHeight - 40) {
        const lastLink = siteConfig.navLinks[siteConfig.navLinks.length - 1];
        if (lastLink) {
          setActiveId(lastLink.id);
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDetailPage]);

  useEffect(() => {
    if (isDetailPage) return undefined;

    const sectionIds = siteConfig.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isDetailPage]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (event, id) => {
    setActiveId(id);
    setMenuOpen(false);
    if (isDetailPage && onNavigate) {
      event.preventDefault();
      onNavigate('/', { sectionId: id });
    }
  };

  const getHref = (link) => (isDetailPage ? `/${link.href}` : link.href);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href={isDetailPage ? '/#home' : '#home'}
            className="navbar__brand"
            onClick={(event) => handleLinkClick(event, 'home')}
          >
            <span className="navbar__brand-mark" aria-hidden="true">
              {siteConfig.brandMark}
            </span>
            <span>
              {siteConfig.name}
              <span className="navbar__brand-dot">.</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {siteConfig.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={getHref(link)}
                      className={`navbar__link ${
                        isActive ? 'navbar__link--active' : ''
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleLinkClick(event, link.id)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar__actions">
            <ThemeToggle />

            <Button
              variant="outline"
              size="sm"
              href={siteConfig.resumeUrl}
              download={siteConfig.resumeFileName}
              className="navbar__resume-desktop"
            >
              <ResumeIcon />
              Resume
            </Button>

            <Button
              variant="secondary"
              iconOnly
              className="navbar__menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </Button>
          </div>
        </div>
        <div
          className="navbar__progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <div
        className={`navbar__backdrop ${
          menuOpen ? 'navbar__backdrop--open' : ''
        }`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <div
        id="mobile-navigation"
        className={`navbar__mobile-panel ${
          menuOpen ? 'navbar__mobile-panel--open' : ''
        }`}
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__mobile-list">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={getHref(link)}
                  tabIndex={menuOpen ? 0 : -1}
                  className={`navbar__mobile-link ${
                    isActive ? 'navbar__mobile-link--active' : ''
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, link.id)}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-mono" style={{ fontSize: 'var(--text-xs)' }}>
                      •
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <Button
          variant="primary"
          size="md"
          href={siteConfig.resumeUrl}
          download={siteConfig.resumeFileName}
          tabIndex={menuOpen ? 0 : -1}
          className="navbar__mobile-resume"
          onClick={() => setMenuOpen(false)}
        >
          <ResumeIcon />
          Download Resume
        </Button>
      </div>
    </>
  );
}
