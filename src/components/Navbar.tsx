import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [active, setActive] = useState<string>('');
  const [scrolledPastLaptop, setScrolledPastLaptop] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < window.innerHeight * 2.2) {
          setActive('');
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    const onScroll = () => {
      const threshold = window.innerHeight * 2.2;
      setScrolledPastLaptop(window.scrollY > window.innerHeight * 1.4);
      if (window.scrollY < threshold) {
        setActive('');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 right-0 left-0 z-40 mx-auto flex max-w-5xl items-center justify-between px-4"
    >
      <nav
        className={`glass-pill flex w-full items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-5 ${
          scrolledPastLaptop ? 'border-red-400/25 bg-[#090203]/85' : 'border-red-400/15'
        }`}
      >
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 pl-1 font-mono text-xs font-semibold tracking-widest text-white uppercase"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
          </span>
          <span>adithyan.k</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-red-400/35 bg-gradient-to-r from-red-700/80 to-red-950/90 shadow-[0_0_18px_rgba(185,28,28,0.45)]"
                    />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="rounded-full bg-gradient-to-r from-red-700 via-red-800 to-rose-950 px-4 py-1.5 text-xs font-semibold text-white border border-red-400/30 shadow-[0_0_20px_rgba(185,28,28,0.4)] transition hover:brightness-115"
        >
          Let&apos;s Talk ↗
        </button>
      </nav>
    </motion.header>
  );
};
