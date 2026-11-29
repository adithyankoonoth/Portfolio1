import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Cpu, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const { scrollY } = useScroll();
  const leftY = useTransform(scrollY, [1200, 2200], [0, 45]);
  const rightY = useTransform(scrollY, [1200, 2200], [0, -35]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-5 py-24 sm:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <motion.div style={{ y: leftY }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-white" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-neutral-200 uppercase">
              {PROFILE.eyebrow}
            </span>
          </motion.div>

          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-[4.25rem] xl:text-[4.85rem] lg:leading-[0.98]"
            >
              <span className="mb-2 block text-2xl font-medium tracking-normal text-neutral-400 sm:text-3xl">
                Hello, I&apos;m
              </span>
              <span className="text-gradient-luxury whitespace-nowrap">{PROFILE.name}</span>
            </motion.h1>

            <div className="mt-2 sm:mt-3">
              <HandwrittenNote
                text="hardware reality × software intelligence"
                arrow="up-right"
                rotate={-2}
                className="text-neutral-300"
              />
            </div>
          </div>

          {/* Animated Role Switcher */}
          <div className="mt-5 flex h-8 items-center overflow-hidden">
            <span className="mr-2.5 font-mono text-xs text-white">&gt;_</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-sm text-neutral-200 sm:text-base"
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* Key Tags */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {['PCB Design', 'Embedded C', 'Satellite Systems', 'Verilog', 'Applied AI', 'FOSS'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-neutral-300 backdrop-blur-sm transition hover:border-white/50 hover:text-white"
                >
                  {tag}
                </span>
              )
            )}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_35px_rgba(255,255,255,0.22)] transition hover:scale-[1.02] hover:bg-neutral-200"
            >
              <span>View Selected Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              <span>Let&apos;s Talk</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column — 3D Monochrome Glassmorphic Profile Card */}
        <motion.div
          style={{ y: rightY }}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-3xl bg-white/[0.04] blur-2xl"
          />

          <TiltCard3D maxTilt={11} className="p-5 sm:p-6">
            <div className="flex flex-col gap-5">
              {/* Top telemetry bar */}
              <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400">
                <span className="inline-flex items-center gap-1.5 text-white">
                  <Cpu className="h-3.5 w-3.5" />
                  SYS.ID // 0xAD17
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] text-white">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  BUILDING
                </span>
              </div>

              {/* Profile Image Frame */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-white/15 bg-neutral-950">
                {!imgError ? (
                  <img
                    src="/profile.png"
                    alt="Adithyan K"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top grayscale contrast-125 transition duration-700 hover:scale-105 hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-neutral-400">
                    <span className="font-display text-5xl font-bold text-white">AK</span>
                    <span className="font-mono text-xs">Adithyan K</span>
                  </div>
                )}

                {/* Bottom glass overlay badge */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/20 bg-black/75 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-sm font-bold text-white">Adithyan K</p>
                      <p className="font-mono text-[11px] text-neutral-300">
                        ECE · Satellite &amp; Embedded
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] text-neutral-300">
                      <MapPin className="h-3 w-3 text-white" />
                      Keralam
                    </span>
                  </div>
                </div>
              </div>

              {/* Mini Handwritten Signature */}
              <div className="flex items-center justify-between px-1">
                <span className="font-hand text-xl text-neutral-200">
                  &ldquo;I build stuffs.&rdquo;
                </span>
                <span className="font-mono text-[11px] text-neutral-400">SSET &apos;27</span>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </div>
    </section>
  );
};
