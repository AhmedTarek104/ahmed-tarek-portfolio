import { useEffect } from 'react';
import './App.css';

import ParticleBackground from './components/ParticleBackground';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import SocialDock from './components/SocialDock';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Timeline from './components/Timeline';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import Footer from './components/Footer';

function useFadeIn() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const observeFadeIns = root => {
      const nodes = root instanceof Element && root.matches('.fade-in')
        ? [root]
        : [];
      if (root.querySelectorAll) {
        nodes.push(...root.querySelectorAll('.fade-in'));
      }
      nodes.forEach(el => {
        if (!el.classList.contains('visible')) io.observe(el);
      });
    };

    observeFadeIns(document);

    const mo = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) observeFadeIns(node);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

export default function App() {
  useFadeIn();

  return (
    <>
      <ParticleBackground />
      <ScrollProgress />
      <Navbar />
      <SocialDock />
      <div className="app">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Timeline />
        <TechStack />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
