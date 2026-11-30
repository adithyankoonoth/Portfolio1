import React, { useRef } from 'react';
import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';

interface ScrollRevealTextProps {
  text: string;
  highlightWords?: string[];
  className?: string;
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlight: boolean;
}

const Word: React.FC<WordProps> = ({ word, progress, range, isHighlight }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [4, 0]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span
        style={{ opacity, y }}
        className={
          isHighlight
            ? 'bg-gradient-to-r from-white via-rose-100 to-red-400 bg-clip-text font-bold text-transparent underline decoration-red-500/50 decoration-1 underline-offset-8 drop-shadow-[0_0_20px_rgba(220,38,38,0.4)]'
            : 'text-neutral-200'
        }
      >
        {word}
      </motion.span>
    </span>
  );
};

export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({
  text,
  highlightWords = [],
  className = '',
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  const words = text.split(' ');
  const normalizedHighlights = highlightWords.map((w) => w.toLowerCase());

  return (
    <p ref={containerRef} className={`flex flex-wrap leading-[1.35] ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        const cleanWord = word.replace(/[.,—–!?]/g, '').toLowerCase();
        const isHighlight = normalizedHighlights.includes(cleanWord);
        return (
          <Word
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            isHighlight={isHighlight}
          />
        );
      })}
    </p>
  );
};
