import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { SKILLS } from '../data/portfolio';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';

export const SkillsSection: React.FC = () => {
  const [selected, setSelected] = useState<string>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const dividerScale = useTransform(scrollYProgress, [0.05, 0.32], [0, 1]);

  const filtered =
    selected === 'all' ? SKILLS : SKILLS.filter((cat) => cat.id === selected);

  return (
    <section
      ref={sectionRef}
      id="skills"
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
          <span className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
            02 / Technical Arsenal
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Stack &amp; Capabilities
          </h2>
        </div>
        <HandwrittenNote text="from bare-metal C to ML pipelines" rotate={2} />
      </motion.div>

      <motion.div
        style={{ scaleX: dividerScale, transformOrigin: 'left' }}
        className="mb-10 h-px w-full bg-gradient-to-r from-red-500/75 via-rose-200/25 to-transparent"
      />

      {/* Category Filter Pills */}
      <div className="mb-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected('all')}
          className={`relative rounded-full px-4 py-2 font-mono text-xs transition ${
            selected === 'all'
              ? 'text-white'
              : 'border border-red-400/15 bg-red-950/15 text-neutral-400 hover:text-white'
          }`}
        >
          {selected === 'all' && (
            <motion.span
              layoutId="skill-tab"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="absolute inset-0 -z-10 rounded-full border border-red-400/40 bg-gradient-to-r from-red-700 to-red-950 shadow-[0_0_20px_rgba(185,28,28,0.4)]"
            />
          )}
          All Domains
        </button>

        {SKILLS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelected(cat.id)}
            className={`relative rounded-full px-4 py-2 font-mono text-xs transition ${
              selected === cat.id
                ? 'text-white'
                : 'border border-red-400/15 bg-red-950/15 text-neutral-400 hover:text-white'
            }`}
          >
            {selected === cat.id && (
              <motion.span
                layoutId="skill-tab"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full border border-red-400/40 bg-gradient-to-r from-red-700 to-red-950 shadow-[0_0_20px_rgba(185,28,28,0.4)]"
              />
            )}
            {cat.title}
          </button>
        ))}
      </div>

      {/* 3D Glassmorphic Skill Cards */}
      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -10 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <TiltCard3D className="p-6" maxTilt={8}>
                <div className="flex h-full flex-col justify-start gap-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-rose-200/65">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-red-400/15 bg-red-950/20 px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-red-400/50 hover:bg-red-900/30 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
