import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { SOCIALS } from '../data/portfolio';
import { TiltCard3D } from '../components/TiltCard3D';
import { HandwrittenNote } from '../components/HandwrittenNote';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const dividerScale = useTransform(scrollYProgress, [0.05, 0.35], [0, 1]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('adithyankoonoth@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:adithyankoonoth@gmail.com';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:adithyankoonoth@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-5 pt-24 pb-16 sm:px-8 sm:pt-28"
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
            05 / Connect
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Build Together
          </h2>
        </div>
        <HandwrittenNote text="always up for wild ideas" rotate={-3} />
      </motion.div>

      <motion.div
        style={{ scaleX: dividerScale, transformOrigin: 'left' }}
        className="mb-12 h-px w-full bg-gradient-to-r from-red-500/75 via-rose-200/25 to-transparent"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Info & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <TiltCard3D className="p-7 sm:p-8" maxTilt={6}>
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">
                  Open to internships, hardware/AI collaborations, and interesting
                  conversations. Always up for discussing new projects, creative ideas,
                  or opportunities to build something extraordinary.
                </p>

                {/* Copy Email Bar */}
                <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-red-400/25 bg-black/70 px-4 py-3">
                  <span className="truncate font-mono text-xs text-rose-100 sm:text-sm">
                    adithyankoonoth@gmail.com
                  </span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-400/35 bg-gradient-to-r from-red-700 to-red-950 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:brightness-115"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between rounded-xl border border-red-400/15 bg-red-950/15 px-4 py-3 transition hover:border-red-400/45 hover:bg-red-950/35"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{s.label}</p>
                      <p className="font-mono text-[11px] text-neutral-400">{s.handle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-300" />
                  </a>
                ))}
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* Right Interactive Form */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <TiltCard3D className="p-7 sm:p-8" maxTilt={6}>
            <form onSubmit={handleSubmit} className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-neutral-400 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-red-400/15 bg-black/75 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-red-400/65 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs tracking-wider text-neutral-400 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the hardware, AI, or web project you want to build..."
                    className="w-full resize-none rounded-xl border border-red-400/15 bg-black/75 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-red-400/65 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/40 bg-gradient-to-r from-red-700 via-red-800 to-rose-950 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(185,28,28,0.4)] transition hover:brightness-115"
              >
                <Send className="h-4 w-4" />
                <span>{sent ? 'Opening Mail Client...' : 'Send Message'}</span>
              </button>
            </form>
          </TiltCard3D>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-red-400/15 pt-8 text-center sm:flex-row sm:text-left"
      >
        <div className="flex items-center gap-3">
          <span className="font-hand text-2xl text-rose-100">Adithyan K</span>
          <span className="text-neutral-600">·</span>
          <span className="font-mono text-xs text-neutral-400">© 2026</span>
        </div>

        <p className="font-mono text-xs text-neutral-400">
          Made with ☕ in Keralam
        </p>
      </motion.footer>
    </section>
  );
};
