import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Compass, Layers, Radio } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const dividerScale = useTransform(scrollYProgress, [0.05, 0.35], [0, 1]);
  const statsY = useTransform(scrollYProgress, [0.2, 0.85], [32, -24]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
            01 / About Me
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Hardware Reality &times; Software Intelligence
          </h2>
        </div>
        <HandwrittenNote text="still taking things apart ↓" rotate={-3} />
      </motion.div>

      {/* Scroll-drawn crimson-to-transparent hairline divider */}
      <motion.div
        style={{ scaleX: dividerScale, transformOrigin: 'left' }}
        className="mb-10 h-px w-full bg-gradient-to-r from-red-500/75 via-rose-200/25 to-transparent"
      />

      {/* Scroll-Triggered Word-by-Word Highlighting */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-panel mb-12 rounded-3xl p-7 sm:p-12"
      >
        <ScrollRevealText
          text={PROFILE.manifesto}
          highlightWords={[
            'ECE',
            'open-source',
            'hardware-software',
            'microcontroller',
            'PCB',
            'embedded',
            'hardware',
            'reality',
            'software',
            'intelligence',
            'constrained',
            'communities',
            'mentor',
            'everyone',
          ]}
          className="font-display text-xl font-medium tracking-tight sm:text-3xl lg:text-[2.15rem]"
        />
      </motion.div>

      {/* Bento Grid with subtle parallax offset */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7"
        >
          <TiltCard3D className="p-7 sm:p-8" maxTilt={6}>
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-950/35 px-3 py-1 font-mono text-xs text-rose-100">
                  <Compass className="h-3.5 w-3.5 text-red-400" />
                  <span>Origin &amp; Craft</span>
                </div>
                {PROFILE.aboutParagraphs.map((para, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-neutral-300 sm:text-lg">
                    {para}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-5 font-mono text-xs text-neutral-400">
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-red-400" />
                  SCMS School of Engineering &amp; Technology
                </span>
                <span className="inline-flex items-center gap-2">
                  <Radio className="h-4 w-4 text-red-400" />
                  Keralam, India
                </span>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* Stats 2x2 Bento */}
        <motion.div
          style={{ y: statsY }}
          className="grid grid-cols-2 gap-4 lg:col-span-5"
        >
          {PROFILE.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <TiltCard3D className="p-6" maxTilt={10}>
                <div className="flex h-full flex-col justify-between gap-3">
                  <span className="font-display text-4xl font-extrabold text-gradient-luxury sm:text-5xl">
                    {stat.value}
                  </span>
                  <span className="font-mono text-xs leading-snug text-neutral-400">
                    {stat.label}
                  </span>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
