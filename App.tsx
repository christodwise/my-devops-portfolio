import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import MiniChristo from './components/MiniChristo';
import Toolbox from './components/Toolbox';
import Pipeline from './components/Pipeline';
import Shell from './components/Shell';
import Incidents from './components/Incidents';
import CommandPalette from './components/CommandPalette';
import { Search } from 'lucide-react';
import { ANALYTICS, RESUME_DATA } from './constants';

const NAV = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'toolbox' },
  { name: 'Work', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

const App: React.FC = () => {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [palette, setPalette] = useState(false);

  // Cookie-free visitor stats, only when a GoatCounter code is configured
  useEffect(() => {
    if (!ANALYTICS.goatcounter || location.hostname === 'localhost') return;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${ANALYTICS.goatcounter}.goatcounter.com/count`;
    document.body.appendChild(s);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let current = 'home';
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <header className={`topbar ${active === 'about' ? 'is-dark' : ''}`}>
        <a href="#home" className="nav-logo" aria-label="Back to top">cj</a>
        <nav className="nav" aria-label="Main">
          {NAV.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={`nav-link ${active === l.id ? 'is-active' : ''}`}>
              {l.name}
            </a>
          ))}
        </nav>
        <div className="topbar-actions">
          <button type="button" className="jump-btn" onClick={() => setPalette(true)} aria-label="Jump to (Command K)">
            <Search size={15} aria-hidden="true" /><kbd>⌘K</kbd>
          </button>
          <a href={RESUME_DATA.resume} download className="resume-link">Resume</a>
          <a href={`mailto:${RESUME_DATA.email}`} className="cta-btn">Get in touch</a>
        </div>
      </header>

      <main>
        <Hero />
        <About />
        <Services />
        <Toolbox />
        <Pipeline />
        <Shell />
        <Experience />
        <Incidents />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {RESUME_DATA.name}</p>
        <p>Built with React and three.js. Deployed with GitHub Pages, obviously.</p>
      </footer>

      <MiniChristo />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </>
  );
};

export default App;
