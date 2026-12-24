import { useEffect } from 'react';
import { BackToTop } from '../components/common';
import {
  About,
  Contact,
  Experience,
  Hero,
  Projects,
  Resume,
  Skills,
} from '../components/sections';
import { siteConfig } from '../data/siteConfig';
import { Footer, Navbar } from '../layouts';

export function Home({ onNavigate }) {
  useEffect(() => {
    document.title = `${siteConfig.name} | ${siteConfig.title}`;
  }, []);

  return (
    <>
      <Navbar onNavigate={onNavigate} />

      <main id="main-content">
        <Hero />

        <hr className="divider" />
        <About />

        <hr className="divider" />
        <Skills />

        <hr className="divider" />
        <Projects onNavigate={onNavigate} />

        <hr className="divider" />
        <Experience onNavigate={onNavigate} />

        <hr className="divider" />
        <Resume />

        <hr className="divider" />
        <Contact />
      </main>

      <Footer onNavigate={onNavigate} />
      <BackToTop />
    </>
  );
}
