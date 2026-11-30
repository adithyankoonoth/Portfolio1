import React from 'react';
import { motion } from 'motion/react';

interface HandwrittenNoteProps {
  text: string;
  className?: string;
  arrow?: 'down-left' | 'down-right' | 'up-right' | 'none';
  rotate?: number;
}

export const HandwrittenNote: React.FC<HandwrittenNoteProps> = ({
  text,
  className = '',
  arrow = 'none',
  rotate = -4,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      style={{ rotate: `${rotate}deg` }}
      className={`inline-flex items-center gap-1.5 select-none font-hand text-xl sm:text-2xl text-rose-200/85 drop-shadow-[0_0_12px_rgba(220,38,38,0.28)] ${className}`}
    >
      {arrow === 'down-left' && (
        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" className="text-red-400/80 shrink-0">
          <path
            d="M22 3C14 5 8 11 5 20M5 20L2 14M5 20L11 18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span>{text}</span>
      {arrow === 'down-right' && (
        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" className="text-red-400/80 shrink-0">
          <path
            d="M4 3C12 5 18 11 21 20M21 20L24 14M21 20L15 18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {arrow === 'up-right' && (
        <svg width="24" height="22" viewBox="0 0 24 22" fill="none" className="text-red-400/80 shrink-0">
          <path
            d="M3 18C9 15 15 10 20 4M20 4L14 4M20 4L20 10"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </motion.div>
  );
};
