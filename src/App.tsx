import { useEffect } from 'react';
import Lenis from 'lenis';
import { ThreeCanvas } from './components/ThreeCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { MacbookScroll } from './components/ui/macbook-scroll';
import { MacbookScreenPreview } from './components/MacbookScreenPreview';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ContactSection } from './sections/ContactSection';

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Three.js Monochrome 3D Orbital WebGL Scene */}
      <ThreeCanvas />
      {/* Subtle Film Grain */}
      <div aria-hidden className="noise-overlay pointer-events-none fixed inset-0 z-1" />

      <CustomCursor />
      <Navbar />

      <main className="relative z-10">
        {/* Closed MacBook ("ADITHYAN" on lid) -> Opens & Zooms Fullscreen on Scroll */}
        <div className="w-full overflow-x-clip">
          <MacbookScroll
            startClosed
            lidLabel="ADITHYAN"
            showGradient={false}
            title={
              <span className="flex flex-col items-center gap-2">
                <span className="font-mono text-xs tracking-[0.35em] text-neutral-400 uppercase">
                  Scroll to unlock workspace
                </span>
                <span className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Adithyan K
                </span>
              </span>
            }
            screenContent={<MacbookScreenPreview />}
          />
        </div>

        {/* Fullscreen Monochrome Portfolio Experience */}
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
