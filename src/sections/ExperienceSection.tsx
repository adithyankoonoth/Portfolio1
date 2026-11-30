import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EXPERIENCES } from '../data/portfolio';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const dividerScale = useTransform(sectionProgress, [0.05, 0.3], [0, 1]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.55'],
  });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-neutral-400 uppercase">
            03 / Journey &amp; Leadership
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Experience Timeline
          </h2>
        </div>
        <HandwrittenNote text="space-grade &amp; community-first" rotate={-2} />
      </motion.div>

      <motion.div
        style={{ scaleX: dividerScale, transformOrigin: 'left' }}
        className="mb-14 h-px w-full bg-gradient-to-r from-white/60 via-white/20 to-transparent"
      />

      <div ref={timelineRef} className="relative pl-6 sm:pl-10">
        {/* Static faint track behind spine */}
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-2 w-[2px] bg-white/10 sm:left-3"
        />

        {/* Scroll-drawn luminous vertical spine */}
        <motion.div
          aria-hidden
          style={{ scaleY: timelineProgress, transformOrigin: 'top' }}
          className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-white via-neutral-200 to-white/40 shadow-[0_0_12px_rgba(255,255,255,0.45)] sm:left-3"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={`${exp.role}-${exp.organization}`}
              initial={{ opacity: 0, x: -28, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Timeline node */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                aria-hidden
                className={`absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[34px] ${
                  exp.current
                    ? 'border-white bg-white shadow-[0_0_18px_rgba(255,255,255,0.85)]'
                    : 'border-neutral-400 bg-black'
                }`}
              >
                {exp.current && (
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" />
                )}
              </motion.div>

              <TiltCard3D className="p-6 sm:p-8" maxTilt={5}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-neutral-400">{exp.period}</span>
                      {exp.current && (
                        <span className="rounded-full border border-white/30 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                      {exp.role}{' '}
                      <span className="font-semibold text-neutral-400">
                        @ {exp.organization}
                      </span>
                    </h3>
                  </div>

                  {exp.note && (
                    <span className="font-hand text-xl text-neutral-300 sm:text-right">
                      ~ {exp.note}
                    </span>
                  )}
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {exp.description}
                </p>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
