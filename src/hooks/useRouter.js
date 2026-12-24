import { useCallback, useEffect, useState } from 'react';

function getCurrentLocation() {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '' };
  }
  return {
    pathname: window.location.pathname.replace(/\/+$/, '') || '/',
    hash: window.location.hash || '',
  };
}

function scrollToSection(sectionId) {
  if (!sectionId || typeof document === 'undefined') return;
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Lightweight History API router for clean dynamic routes (e.g. /projects/tdw)
 * without requiring an external routing package.
 */
export function useRouter() {
  const [location, setLocation] = useState(getCurrentLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(getCurrentLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const { replace = false, sectionId } = options;
    const targetUrl = sectionId ? `${to}#${sectionId}` : to;

    if (typeof window !== 'undefined') {
      const current = `${window.location.pathname}${window.location.hash}`;
      if (current !== targetUrl) {
        if (replace) {
          window.history.replaceState({}, '', targetUrl);
        } else {
          window.history.pushState({}, '', targetUrl);
        }
      }
    }

    setLocation({
      pathname: to.replace(/\/+$/, '') || '/',
      hash: sectionId ? `#${sectionId}` : '',
    });

    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          scrollToSection(sectionId);
        });
      });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return {
    pathname: location.pathname,
    hash: location.hash,
    navigate,
  };
}

export function matchProjectSlug(pathname) {
  const match = pathname.match(/^\/projects\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}
