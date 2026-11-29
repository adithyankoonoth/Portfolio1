import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [data-interactive="true"]')
      );
      setHoveringInteractive(interactive);
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hoveringInteractive ? 46 : 20,
        height: hoveringInteractive ? 46 : 20,
        borderColor: hoveringInteractive
          ? 'rgba(255, 255, 255, 0.9)'
          : 'rgba(255, 255, 255, 0.45)',
        backgroundColor: hoveringInteractive
          ? 'rgba(255, 255, 255, 0.12)'
          : 'rgba(255, 255, 255, 0.02)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden rounded-full border backdrop-blur-[1px] md:block"
    />
  );
};
