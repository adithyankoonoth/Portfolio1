import React from 'react';

export const MacbookScreenPreview: React.FC = () => {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black p-5 text-white select-none">
      {/* Subtle monochrome grid inside laptop screen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top mini OS bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-2 font-mono text-[9px] text-neutral-400">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          <span className="tracking-widest text-white uppercase">adithyan.os</span>
        </div>
        <span>SSET // GAIA SPACE</span>
      </div>

      {/* Center screen showcase */}
      <div className="relative z-10 my-auto flex items-center justify-between gap-4 py-2">
        <div className="space-y-2">
          <span className="inline-block border border-white/25 px-2 py-0.5 font-mono text-[8px] tracking-[0.2em] text-neutral-300 uppercase">
            ECE · Tinkerer · Maker
          </span>
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-white">
            ADITHYAN K
          </h3>
          <p className="max-w-[230px] text-[10px] leading-relaxed text-neutral-400">
            Embedded systems, satellite hardware &amp; intelligent machines built from Keralam.
          </p>
          <div className="flex flex-wrap gap-1 pt-1">
            {['PCB', 'Embedded C', 'Verilog', 'AI'].map((tag) => (
              <span
                key={tag}
                className="border border-white/20 bg-white/5 px-1.5 py-0.5 font-mono text-[8px] text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="h-28 w-24 shrink-0 overflow-hidden rounded-lg border border-white/25 bg-neutral-900">
          <img
            src="/profile.png"
            alt="Adithyan K"
            className="h-full w-full object-cover object-top grayscale contrast-125"
          />
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[8px] text-neutral-500">
        <span>KERALAM, IN</span>
        <span className="text-white">ENTERING FULLSCREEN ↓</span>
      </div>
    </div>
  );
};
