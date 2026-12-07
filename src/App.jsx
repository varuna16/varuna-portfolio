import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import DoorsSection from './components/DoorsSection';
import InternshipsSection from './components/InternshipsSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import Footer from './components/Footer';
import RoomModal from './components/RoomModal';
import MenuOverlay from './components/MenuOverlay';
import AbilityCardModal from './components/AbilityCardModal';
import HireModal from './components/HireModal';

export default function App() {
  const lenisRef = useRef(null);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDoor, setActiveDoor] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Lenis smooth scroll + header collapse detection
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      setScrolled(window.scrollY > 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  const anyModalOpen = Boolean(activeDoor || menuOpen || abilityOpen || hireOpen);

  // Pause smooth scroll when modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (anyModalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [anyModalOpen]);

  const toggleTheme = () => {
    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => {
        setDarkMode((prev) => !prev);
      });
    } else {
      setDarkMode((prev) => !prev);
    }
  };

  const scrollToSection = (selector) => {
    setActiveDoor(null);
    setMenuOpen(false);
    const target = document.querySelector(selector);
    if (target && lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Preloader />

      {!anyModalOpen && (
        <Header
          scrolled={scrolled}
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
          onOpenMenu={() => setMenuOpen(true)}
          onOpenDoor={(id) => setActiveDoor(id)}
          onOpenHire={() => setHireOpen(true)}
          onScrollTo={scrollToSection}
        />
      )}

      <main>
        <Hero
          onScrollTo={scrollToSection}
          onOpenAbility={() => setAbilityOpen(true)}
        />

        <DoorsSection onEnterDoor={(id) => setActiveDoor(id)} />

        <InternshipsSection />

        <EducationSection />

        <SkillsSection />

        <CertificationsSection />
      </main>

      <Footer onScrollTo={scrollToSection} />

      <RoomModal
        doorId={activeDoor}
        onClose={() => setActiveDoor(null)}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenHire={() => {
          setActiveDoor(null);
          setHireOpen(true);
        }}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenDoor={(id) => setActiveDoor(id)}
        onScrollTo={scrollToSection}
        onOpenHire={() => setHireOpen(true)}
      />

      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />

      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </>
  );
}
