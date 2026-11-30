import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Cpu, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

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
      className="relative z-10 mx-auto flex h-full w-full max-w-6xl items-center px-5 pt-20 pb-8 sm:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
        {/* Left Column */}
        <div className="md:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-1 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-white" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-200 uppercase sm:text-[11px]">
              {PROFILE.eyebrow}
            </span>
          </div>

          <div className="relative">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-[3.35rem] lg:text-[4.25rem] xl:text-[4.85rem] md:leading-[0.98]">
              <span className="mb-1.5 block text-xl font-medium tracking-normal text-neutral-400 sm:text-2xl lg:text-3xl">
                Hello, I&apos;m
              </span>
              <span className="text-gradient-luxury whitespace-nowrap">{PROFILE.name}</span>
            </h1>

            <div className="mt-2">
              <HandwrittenNote
                text="hardware reality × software intelligence"
                arrow="up-right"
                rotate={-2}
                className="text-neutral-300"
              />
            </div>
          </div>

          {/* Animated Role Switcher */}
          <div className="mt-4 flex h-7 items-center overflow-hidden">
            <span className="mr-2.5 font-mono text-xs text-white">&gt;_</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-xs text-neutral-200 sm:text-sm lg:text-base"
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base lg:text-lg">
            {PROFILE.tagline}
          </p>

          {/* Key Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {['PCB Design', 'Embedded C', 'Satellite Systems', 'Verilog', 'Applied AI', 'FOSS'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-neutral-300 backdrop-blur-sm transition hover:border-white/50 hover:text-white"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-xs font-semibold text-black shadow-[0_0_35px_rgba(255,255,255,0.22)] transition hover:scale-[1.02] hover:bg-neutral-200 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>View Selected Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-white transition hover:border-white/50 hover:bg-white/10 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>Let&apos;s Talk</span>
            </button>
          </div>
        </div>

        {/* Right Column — 3D Monochrome Glassmorphic Profile Card */}
        <div className="relative md:col-span-5">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-3xl bg-white/[0.04] blur-2xl"
          />

          <TiltCard3D maxTilt={11} className="p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col gap-4">
              {/* Top telemetry bar */}
              <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400 sm:text-[11px]">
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
              <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-xl border border-white/15 bg-neutral-950">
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
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/20 bg-black/75 px-3 py-2 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xs font-bold text-white sm:text-sm">
                        Adithyan K
                      </p>
                      <p className="font-mono text-[10px] text-neutral-300 sm:text-[11px]">
                        ECE · Satellite &amp; Embedded
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-neutral-300 sm:text-[11px]">
                      <MapPin className="h-3 w-3 text-white" />
                      Keralam
                    </span>
                  </div>
                </div>
              </div>

              {/* Mini Handwritten Signature */}
              <div className="flex items-center justify-between px-1">
                <span className="font-hand text-lg text-neutral-200 sm:text-xl">
                  &ldquo;I build stuffs.&rdquo;
                </span>
                <span className="font-mono text-[10px] text-neutral-400 sm:text-[11px]">
                  SSET &apos;27
                </span>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
};
