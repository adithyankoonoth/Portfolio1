import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';
import { ProjectBanner } from '../components/ProjectBanner';

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const dividerScale = useTransform(scrollYProgress, [0.04, 0.28], [0, 1]);

  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      ref={sectionRef}
      id="projects"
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
            04 / Selected Works
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured Builds
          </h2>
        </div>
        <HandwrittenNote text="some of my favorite builds ↓" rotate={3} />
      </motion.div>

      <motion.div
        style={{ scaleX: dividerScale, transformOrigin: 'left' }}
        className="mb-12 h-px w-full bg-gradient-to-r from-red-500/75 via-rose-200/25 to-transparent"
      />

      {/* Featured 2-Column 3D Spotlight */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2 [perspective:1200px]">
        {featured.map((project, idx) => (
          <motion.div
            key={project.index}
            initial={{ opacity: 0, y: 36, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard3D
              className="p-7 sm:p-8"
              maxTilt={8}
              glowColor="rgba(220, 38, 38, 0.26)"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-950/45 px-3 py-1 font-mono text-[11px] text-rose-100">
                      <Sparkles className="h-3 w-3 text-red-400" />
                      {project.fileTag}
                    </span>
                    <span className="font-mono text-xs text-neutral-500">
                      #{project.index}
                    </span>
                  </div>

                  <div className="mt-4">
                    <ProjectBanner fileTag={project.fileTag} />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="mt-1 font-mono text-xs text-rose-200/70">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-red-400/15 bg-red-950/20 px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    {project.handwrittenNote ? (
                      <span className="font-hand text-xl text-rose-200/80">
                        {project.handwrittenNote}
                      </span>
                    ) : (
                      <span />
                    )}

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-red-400/35 bg-gradient-to-r from-red-700 to-red-950 px-4 py-2 font-mono text-xs font-semibold text-white shadow-[0_0_20px_rgba(185,28,28,0.35)] transition hover:brightness-115"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>

      {/* Remaining Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 [perspective:1200px]">
        {others.map((project, idx) => (
          <motion.div
            key={project.index}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard3D className="p-6" maxTilt={9}>
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-rose-100">
                      <Code2 className="h-3.5 w-3.5 text-red-400" />
                      {project.fileTag}
                    </span>
                    <span className="font-mono text-xs text-neutral-500">
                      #{project.index}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <ProjectBanner fileTag={project.fileTag} />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-red-400/15 bg-red-950/20 px-2 py-0.5 font-mono text-[11px] text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                    {project.handwrittenNote ? (
                      <span className="font-hand text-lg text-rose-200/80">
                        {project.handwrittenNote}
                      </span>
                    ) : (
                      <span />
                    )}

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-mono text-xs font-semibold text-rose-200 transition hover:text-white"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
