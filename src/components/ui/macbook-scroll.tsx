"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import IconBrightnessDown from "@tabler/icons-react/icons/IconBrightnessDown";
import IconBrightnessUp from "@tabler/icons-react/icons/IconBrightnessUp";
import IconCaretRightFilled from "@tabler/icons-react/icons/IconCaretRightFilled";
import IconCaretUpFilled from "@tabler/icons-react/icons/IconCaretUpFilled";
import IconChevronUp from "@tabler/icons-react/icons/IconChevronUp";
import IconMicrophone from "@tabler/icons-react/icons/IconMicrophone";
import IconMoon from "@tabler/icons-react/icons/IconMoon";
import IconPlayerSkipForward from "@tabler/icons-react/icons/IconPlayerSkipForward";
import IconPlayerTrackNext from "@tabler/icons-react/icons/IconPlayerTrackNext";
import IconPlayerTrackPrev from "@tabler/icons-react/icons/IconPlayerTrackPrev";
import IconTable from "@tabler/icons-react/icons/IconTable";
import IconVolume from "@tabler/icons-react/icons/IconVolume";
import IconVolume2 from "@tabler/icons-react/icons/IconVolume2";
import IconVolume3 from "@tabler/icons-react/icons/IconVolume3";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import IconWorld from "@tabler/icons-react/icons/IconWorld";
import IconCommand from "@tabler/icons-react/icons/IconCommand";
import IconCaretLeftFilled from "@tabler/icons-react/icons/IconCaretLeftFilled";
import IconCaretDownFilled from "@tabler/icons-react/icons/IconCaretDownFilled";

export const MacbookScroll = ({
  src,
  showGradient,
  title,
  badge,
  lidLabel = "ADITHYAN",
  screenContent,
  startClosed = true,
}: {
  src?: string;
  showGradient?: boolean;
  title?: string | React.ReactNode;
  badge?: React.ReactNode;
  lidLabel?: string;
  screenContent?: React.ReactNode;
  startClosed?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [viewport, setViewport] = useState({ width: 1280, height: 800 });
  const [showScrollHint, setShowScrollHint] = useState(false);

  // Subtle interactive 3D tilt + specular sheen when hovering the closed MacBook
  const hoverX = useMotionValue(0.5);
  const hoverY = useMotionValue(0.5);
  const smoothHoverX = useSpring(hoverX, { stiffness: 160, damping: 22 });
  const smoothHoverY = useSpring(hoverY, { stiffness: 160, damping: 22 });
  const closedTiltX = useTransform(smoothHoverY, [0, 1], [7, -7]);
  const closedTiltY = useTransform(smoothHoverX, [0, 1], [-8, 8]);
  const sheenX = useTransform(smoothHoverX, [0, 1], ["15%", "85%"]);
  const sheenY = useTransform(smoothHoverY, [0, 1], ["15%", "85%"]);
  const hoverInfluence = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const activeTiltX = useTransform(
    [closedTiltX, hoverInfluence],
    ([tilt, inf]) => (shouldReduceMotion ? 0 : (tilt as number) * (inf as number)),
  );
  const activeTiltY = useTransform(
    [closedTiltY, hoverInfluence],
    ([tilt, inf]) => (shouldReduceMotion ? 0 : (tilt as number) * (inf as number)),
  );
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([sx, sy]) =>
      `radial-gradient(360px circle at ${sx} ${sy}, rgba(255,255,255,0.14), transparent 65%)`,
  );

  useEffect(() => {
    const update = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!startClosed) return;
    let timer: number | undefined;

    const scheduleHint = () => {
      window.clearTimeout(timer);
      if (window.scrollY < 40) {
        timer = window.setTimeout(() => {
          if (window.scrollY < 40) {
            setShowScrollHint(true);
          }
        }, 3000);
      }
    };

    const onScroll = () => {
      if (window.scrollY >= 40) {
        setShowScrollHint(false);
        window.clearTimeout(timer);
      } else {
        scheduleHint();
      }
    };

    scheduleHint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [startClosed]);

  const isMobile = viewport.width < 640;
  const laptopResponsiveScale = isMobile
    ? Math.min(0.66, (viewport.width - 28) / 520)
    : Math.min(1, (viewport.width - 72) / 560);

  // Base chassis dimensions (32rem = 512px, 22rem = 352px)
  const baseW = 512 * laptopResponsiveScale;
  const baseH = 352 * laptopResponsiveScale;
  const innerScreenW = 496 * laptopResponsiveScale;
  const innerScreenH = 336 * laptopResponsiveScale;

  // Inner content fits inside the laptop screen cleanly, then scales up to 1.0 at fullscreen
  const initialContentScale = Math.min(
    innerScreenW / viewport.width,
    innerScreenH / viewport.height,
  );

  // Phase 1 (0 -> 0.36): Lid opens smoothly (-180deg -> 0deg) while locked to top hinge of base
  const rotate = useTransform(
    scrollYProgress,
    startClosed ? [0, 0.04, 0.36] : [0.1, 0.12, 0.3],
    startClosed ? [-180, -176, 0] : [-28, -28, 0],
  );

  // Phase 2 (0.38 -> 0.85): Screen box expands smoothly from laptop screen dimensions to exact 100vw x 100vh
  const screenBoxW = useTransform(
    scrollYProgress,
    [0, 0.38, 0.85],
    [baseW, baseW, viewport.width],
  );
  const screenBoxH = useTransform(
    scrollYProgress,
    [0, 0.38, 0.85],
    [baseH, baseH, viewport.height],
  );
  const screenPadding = useTransform(
    scrollYProgress,
    [0, 0.38, 0.78],
    [8 * laptopResponsiveScale, 8 * laptopResponsiveScale, 0],
  );
  const screenRadius = useTransform(
    scrollYProgress,
    [0, 0.38, 0.8],
    [16 * laptopResponsiveScale, 16 * laptopResponsiveScale, 0],
  );
  const contentScale = useTransform(
    scrollYProgress,
    [0, 0.38, 0.85],
    [initialContentScale, initialContentScale, 1],
  );

  // Position the assembly vertically:
  // - At 0 (closed): shift up by -baseH*0.5 so the closed laptop sits dead center in viewport
  // - At 0.38 (open): shift down to +16px so lid + keyboard fit balanced together
  // - At 0.85 (fullscreen): center the expanded screen
  const assemblyY = useTransform(
    scrollYProgress,
    [0, 0.36, 0.85],
    [-baseH * 0.48, 16, viewport.height * 0.5],
  );

  // Shift lid center down to viewport center during fullscreen expansion
  const lidY = useTransform(
    scrollYProgress,
    [0, 0.38, 0.85],
    [0, 0, -viewport.height * 0.5 + baseH * 0.5],
  );

  const textTransform = useTransform(
    scrollYProgress,
    [0, 0.2],
    shouldReduceMotion ? [0, 0] : [0, -32],
  );
  const textOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  const baseOpacity = useTransform(scrollYProgress, [0.38, 0.62], [1, 0]);
  const baseY = useTransform(
    scrollYProgress,
    [0.38, 0.68],
    shouldReduceMotion ? [0, 0] : [0, 120],
  );
  const bezelGlowOpacity = useTransform(scrollYProgress, [0.65, 0.84], [1, 0]);

  // Classic Aceternity props kept for external compatibility
  const legacyScaleX = useTransform(
    scrollYProgress,
    [0, 0.3],
    [1.2, isMobile ? 1 : 1.5],
  );
  const legacyScaleY = useTransform(
    scrollYProgress,
    [0, 0.3],
    [0.6, isMobile ? 1 : 1.5],
  );
  const legacyTranslate = useTransform(scrollYProgress, [0, 1], [0, 1500]);

  if (!startClosed) {
    return (
      <div
        ref={ref}
        className="flex min-h-[200vh] shrink-0 scale-[0.35] transform flex-col items-center justify-start py-0 [perspective:800px] sm:scale-50 md:scale-100 md:py-80"
      >
        <motion.h2
          style={{ translateY: textTransform, opacity: textOpacity }}
          className="mb-20 text-center text-3xl font-bold text-neutral-800 dark:text-white"
        >
          {title || (
            <span>
              This Macbook is built with Tailwindcss. <br /> No kidding.
            </span>
          )}
        </motion.h2>
        <Lid
          src={src}
          scaleX={legacyScaleX}
          scaleY={legacyScaleY}
          rotate={rotate}
          translate={legacyTranslate}
        />
        <div className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl bg-gray-200 dark:bg-[#272729]">
          <div className="relative h-10 w-full">
            <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-[#050505]" />
          </div>
          <div className="relative flex">
            <div className="mx-auto h-full w-[10%] overflow-hidden">
              <SpeakerGrid />
            </div>
            <div className="mx-auto h-full w-[80%]">
              <Keypad />
            </div>
            <div className="mx-auto h-full w-[10%] overflow-hidden">
              <SpeakerGrid />
            </div>
          </div>
          <Trackpad />
          <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
          {showGradient && (
            <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black" />
          )}
          {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[320vh] w-full shrink-0">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Optional top prompt if provided */}
        {title && (
          <motion.div
            style={{ y: textTransform, opacity: textOpacity }}
            className="pointer-events-none absolute top-20 z-40 flex flex-col items-center text-center sm:top-24"
          >
            {title}
          </motion.div>
        )}

        {/* Continuous Laptop -> Fullscreen Stage */}
        <motion.div
          style={{
            y: assemblyY,
            rotateX: activeTiltX,
            rotateY: activeTiltY,
            transformStyle: "preserve-3d",
          }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            hoverX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
            hoverY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
          }}
          onMouseLeave={() => {
            hoverX.set(0.5);
            hoverY.set(0.5);
          }}
          className="relative flex flex-col items-center justify-center [perspective:1400px]"
        >
          {/* LID WRAPPER: explicit z-30 so closed lid ALWAYS sits on top of the z-10 keyboard base */}
          <div className="relative z-30 flex items-end justify-center [perspective:1400px]">
            <motion.div
              style={{
                width: screenBoxW,
                height: screenBoxH,
                padding: screenPadding,
                borderRadius: screenRadius,
                rotateX: rotate,
                y: lidY,
                transformStyle: "preserve-3d",
                transformOrigin: "bottom center",
              }}
              className="relative bg-[#0c0c0e] shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
            >
              {/* Outer Lid Back Face (visible when closed at -180deg -> faces viewer upright) */}
              <div
                style={{
                  transform: "rotateX(180deg) translateZ(2px)",
                  backfaceVisibility: "hidden",
                  boxShadow:
                    "0px 0px 0px 1px rgba(255,255,255,0.22) inset, 0px 30px 80px rgba(0,0,0,0.98)",
                }}
                className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#202024] via-[#0d0d10] to-[#050506]"
              >
                {/* Live cursor-tracked anodized metallic sheen */}
                <motion.div
                  aria-hidden
                  style={{ background: sheenBackground }}
                  className="pointer-events-none absolute inset-0"
                />

                {/* Subtle etched ECE / orbital schematic lines on the obsidian shell */}
                <svg
                  aria-hidden
                  viewBox="0 0 512 352"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
                >
                  <circle cx="256" cy="176" r="132" stroke="white" strokeWidth="0.8" strokeDasharray="4 6" />
                  <circle cx="256" cy="176" r="192" stroke="white" strokeWidth="0.6" />
                  <path d="M40 72H142L168 98H220" stroke="white" strokeWidth="0.8" />
                  <path d="M472 280H370L344 254H292" stroke="white" strokeWidth="0.8" />
                  <circle cx="40" cy="72" r="2.5" fill="white" />
                  <circle cx="472" cy="280" r="2.5" fill="white" />
                </svg>

                {/* CNC chamfered inner rim */}
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/12" />
                <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />

                {/* Minimal hardware badge & location coordinates on corners */}
                <span className="pointer-events-none absolute top-6 left-7 font-mono text-[9px] tracking-[0.25em] text-neutral-500 uppercase">
                  SYS // 01
                </span>
                <span className="pointer-events-none absolute top-6 right-7 font-mono text-[9px] tracking-[0.22em] text-neutral-500 uppercase">
                  10.17° N · 76.34° E
                </span>
                <span className="pointer-events-none absolute bottom-6 left-7 -rotate-3 font-hand text-base text-neutral-400">
                  ece · space · ai
                </span>
                <span className="pointer-events-none absolute right-7 bottom-6 font-mono text-[9px] tracking-[0.25em] text-neutral-500 uppercase">
                  MK-IV
                </span>

                {/* Front thumb notch accent on bottom lip of closed lid */}
                <div className="pointer-events-none absolute bottom-1.5 h-1 w-14 rounded-full bg-white/20" />

                <div
                  aria-label={lidLabel}
                  className="relative z-10 flex items-center justify-center gap-1.5 px-4 sm:gap-2"
                >
                  {lidLabel
                    .toUpperCase()
                    .split("")
                    .map((char, idx) => {
                      const tileThemes = [
                        "bg-white text-black border-neutral-900",
                        "bg-[#262626] text-white border-white/30",
                        "bg-[#e5e5e5] text-black border-neutral-900",
                        "bg-[#0a0a0a] text-white border-white/35",
                        "bg-[#a3a3a3] text-black border-neutral-900",
                        "bg-white text-black border-neutral-900",
                        "bg-[#1f1f1f] text-white border-white/30",
                        "bg-[#d4d4d4] text-black border-neutral-900",
                      ];
                      const theme = tileThemes[idx % tileThemes.length];
                      const tiltDeg = idx % 2 === 0 ? -2 : 2;
                      return (
                        <motion.span
                          key={`${char}-${idx}`}
                          initial={
                            shouldReduceMotion
                              ? undefined
                              : { opacity: 0, y: -8, rotate: 0 }
                          }
                          animate={{ opacity: 1, y: 0, rotate: tiltDeg }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.04,
                            ease: "easeOut",
                          }}
                          whileHover={
                            shouldReduceMotion ? undefined : { y: -5, rotate: 0, scale: 1.06 }
                          }
                          style={{
                            boxShadow: "2px 4px 0px #000000",
                          }}
                          className={cn(
                            "flex h-9 w-9 cursor-default items-center justify-center rounded-lg border-[1.5px] font-sans text-base font-extrabold tracking-tight select-none sm:h-11 sm:w-11 sm:text-xl",
                            theme,
                          )}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                </div>
              </div>

              {/* Inner Screen Face (visible as lid opens & expands seamlessly into the main page) */}
              <motion.div
                style={{
                  backfaceVisibility: "hidden",
                  borderRadius: screenRadius,
                }}
                className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black"
              >
                {/* Subtle bezel hairline & webcam dot that fade away at fullscreen */}
                <motion.div
                  style={{ opacity: bezelGlowOpacity }}
                  className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] border border-white/20"
                >
                  <div className="absolute top-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-white/25 bg-neutral-900" />
                </motion.div>

                {/* Live 1:1 Hero Page scaled smoothly from laptop screen size up to 1.0 fullscreen */}
                {screenContent ? (
                  <motion.div
                    style={{
                      width: viewport.width,
                      height: viewport.height,
                      scale: contentScale,
                      transformOrigin: "center center",
                    }}
                    className="flex shrink-0 items-center justify-center"
                  >
                    {screenContent}
                  </motion.div>
                ) : (
                  <img
                    src={src as string}
                    alt="Portfolio screen"
                    className="h-full w-full object-cover object-left-top"
                  />
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* Precision Hinge Cylinder Seam at exact lid-to-base edge */}
          <motion.div
            style={{
              opacity: baseOpacity,
              scale: laptopResponsiveScale,
            }}
            className="relative z-20 -my-[2px] h-[5px] w-[26rem] origin-top rounded-full bg-gradient-to-b from-neutral-500 via-neutral-900 to-black shadow-[0_1px_6px_rgba(255,255,255,0.16)]"
          />

          {/* Keyboard Base (z-10, directly beneath the closed lid) */}
          <motion.div
            style={{
              opacity: baseOpacity,
              y: baseY,
              width: baseW,
              height: baseH,
            }}
            className="relative z-10 flex items-start justify-center overflow-hidden"
          >
            <div
              style={{
                transform: `scale(${laptopResponsiveScale})`,
                transformOrigin: "top center",
              }}
              className="relative h-[22rem] w-[32rem] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#1e1e20] via-[#131315] to-[#0b0b0d] shadow-[0_35px_90px_-15px_rgba(0,0,0,0.95)]"
            >
              <div className="relative h-10 w-full">
                <div className="absolute inset-x-0 mx-auto h-4 w-[80%] rounded-b-sm bg-[#050505]" />
              </div>
              <div className="relative flex">
                <div className="mx-auto h-full w-[10%] overflow-hidden">
                  <SpeakerGrid />
                </div>
                <div className="mx-auto h-full w-[80%]">
                  <Keypad />
                </div>
                <div className="mx-auto h-full w-[10%] overflow-hidden">
                  <SpeakerGrid />
                </div>
              </div>
              <Trackpad />
              <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#272729] to-[#050505]" />
              {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
            </div>
          </motion.div>
        </motion.div>

        {/* Delayed scroll cue (only appears if user stays > 3s on closed laptop) */}
        <AnimatePresence>
          {showScrollHint && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-none fixed bottom-10 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2"
            >
              <span className="font-mono text-[11px] tracking-[0.32em] text-neutral-400 uppercase">
                Scroll
              </span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-base text-white"
              >
                ↓
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const Lid = ({
  scaleX,
  scaleY,
  rotate,
  translate,
  src,
}: {
  scaleX: MotionValue<number>;
  scaleY: MotionValue<number>;
  rotate: MotionValue<number>;
  translate: MotionValue<number>;
  src?: string;
}) => {
  return (
    <div className="relative [perspective:800px]">
      <div
        style={{
          transform: "perspective(800px) rotateX(-25deg) translateZ(0px)",
          transformOrigin: "bottom",
          transformStyle: "preserve-3d",
        }}
        className="relative h-[12rem] w-[32rem] rounded-2xl bg-[#010101] p-2"
      >
        <div
          style={{
            boxShadow: "0px 2px 0px 2px #171717 inset",
          }}
          className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#010101]"
        >
          <span className="text-white">
            <AceternityLogo />
          </span>
        </div>
      </div>
      <motion.div
        style={{
          scaleX: scaleX,
          scaleY: scaleY,
          rotateX: rotate,
          translateY: translate,
          transformStyle: "preserve-3d",
          transformOrigin: "top",
        }}
        className="absolute inset-0 h-96 w-[32rem] rounded-2xl bg-[#010101] p-2"
      >
        <div className="absolute inset-0 rounded-lg bg-[#272729]" />
        <img
          src={src as string}
          alt="aceternity logo"
          className="absolute inset-0 h-full w-full rounded-lg object-cover object-left-top"
        />
      </motion.div>
    </div>
  );
};

export const Trackpad = () => {
  return (
    <div
      className="mx-auto my-1 h-32 w-[40%] rounded-xl border border-white/10 bg-[#0d0d0d]"
      style={{
        boxShadow: "0px 0px 1px 1px #00000020 inset",
      }}
    ></div>
  );
};

export const Keypad = () => {
  return (
    <div className="mx-1 h-full [transform:translateZ(0)] rounded-md bg-[#050505] p-1 [will-change:transform]">
      {/* First Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          esc
        </KBtn>
        <KBtn>
          <IconBrightnessDown className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F1</span>
        </KBtn>
        <KBtn>
          <IconBrightnessUp className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F2</span>
        </KBtn>
        <KBtn>
          <IconTable className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F3</span>
        </KBtn>
        <KBtn>
          <IconSearch className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F4</span>
        </KBtn>
        <KBtn>
          <IconMicrophone className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F5</span>
        </KBtn>
        <KBtn>
          <IconMoon className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F6</span>
        </KBtn>
        <KBtn>
          <IconPlayerTrackPrev className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F7</span>
        </KBtn>
        <KBtn>
          <IconPlayerSkipForward className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F8</span>
        </KBtn>
        <KBtn>
          <IconPlayerTrackNext className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F9</span>
        </KBtn>
        <KBtn>
          <IconVolume3 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F10</span>
        </KBtn>
        <KBtn>
          <IconVolume2 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F11</span>
        </KBtn>
        <KBtn>
          <IconVolume className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F12</span>
        </KBtn>
        <KBtn>
          <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95% p-px">
            <div className="h-full w-full rounded-full bg-black" />
          </div>
        </KBtn>
      </div>

      {/* Second row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn>
          <span className="block">~</span>
          <span className="mt-1 block">`</span>
        </KBtn>
        <KBtn>
          <span className="block">!</span>
          <span className="block">1</span>
        </KBtn>
        <KBtn>
          <span className="block">@</span>
          <span className="block">2</span>
        </KBtn>
        <KBtn>
          <span className="block">#</span>
          <span className="block">3</span>
        </KBtn>
        <KBtn>
          <span className="block">$</span>
          <span className="block">4</span>
        </KBtn>
        <KBtn>
          <span className="block">%</span>
          <span className="block">5</span>
        </KBtn>
        <KBtn>
          <span className="block">^</span>
          <span className="block">6</span>
        </KBtn>
        <KBtn>
          <span className="block">&amp;</span>
          <span className="block">7</span>
        </KBtn>
        <KBtn>
          <span className="block">*</span>
          <span className="block">8</span>
        </KBtn>
        <KBtn>
          <span className="block">(</span>
          <span className="block">9</span>
        </KBtn>
        <KBtn>
          <span className="block">)</span>
          <span className="block">0</span>
        </KBtn>
        <KBtn>
          <span className="block">&mdash;</span>
          <span className="block">_</span>
        </KBtn>
        <KBtn>
          <span className="block">+</span>
          <span className="block"> = </span>
        </KBtn>
        <KBtn
          className="w-10 items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          delete
        </KBtn>
      </div>

      {/* Third row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          tab
        </KBtn>
        <KBtn>
          <span className="block">Q</span>
        </KBtn>
        <KBtn>
          <span className="block">W</span>
        </KBtn>
        <KBtn>
          <span className="block">E</span>
        </KBtn>
        <KBtn>
          <span className="block">R</span>
        </KBtn>
        <KBtn>
          <span className="block">T</span>
        </KBtn>
        <KBtn>
          <span className="block">Y</span>
        </KBtn>
        <KBtn>
          <span className="block">U</span>
        </KBtn>
        <KBtn>
          <span className="block">I</span>
        </KBtn>
        <KBtn>
          <span className="block">O</span>
        </KBtn>
        <KBtn>
          <span className="block">P</span>
        </KBtn>
        <KBtn>
          <span className="block">{`{`}</span>
          <span className="block">{`[`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`}`}</span>
          <span className="block">{`]`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`|`}</span>
          <span className="block">{`\\`}</span>
        </KBtn>
      </div>

      {/* Fourth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          caps lock
        </KBtn>
        <KBtn>
          <span className="block">A</span>
        </KBtn>
        <KBtn>
          <span className="block">S</span>
        </KBtn>
        <KBtn>
          <span className="block">D</span>
        </KBtn>
        <KBtn>
          <span className="block">F</span>
        </KBtn>
        <KBtn>
          <span className="block">G</span>
        </KBtn>
        <KBtn>
          <span className="block">H</span>
        </KBtn>
        <KBtn>
          <span className="block">J</span>
        </KBtn>
        <KBtn>
          <span className="block">K</span>
        </KBtn>
        <KBtn>
          <span className="block">L</span>
        </KBtn>
        <KBtn>
          <span className="block">{`:`}</span>
          <span className="block">{`;`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`"`}</span>
          <span className="block">{`'`}</span>
        </KBtn>
        <KBtn
          className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          return
        </KBtn>
      </div>

      {/* Fifth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          shift
        </KBtn>
        <KBtn>
          <span className="block">Z</span>
        </KBtn>
        <KBtn>
          <span className="block">X</span>
        </KBtn>
        <KBtn>
          <span className="block">C</span>
        </KBtn>
        <KBtn>
          <span className="block">V</span>
        </KBtn>
        <KBtn>
          <span className="block">B</span>
        </KBtn>
        <KBtn>
          <span className="block">N</span>
        </KBtn>
        <KBtn>
          <span className="block">M</span>
        </KBtn>
        <KBtn>
          <span className="block">{`<`}</span>
          <span className="block">{`,`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`>`}</span>
          <span className="block">{`.`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`?`}</span>
          <span className="block">{`/`}</span>
        </KBtn>
        <KBtn
          className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          shift
        </KBtn>
      </div>

      {/* sixth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <span className="block">fn</span>
          </div>
          <div className="flex w-full justify-start pl-1">
            <IconWorld className="h-[6px] w-[6px]" />
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <IconChevronUp className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">control</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <KBtn
          className="w-8"
          childrenClassName="h-full justify-between py-[4px]"
        >
          <div className="flex w-full justify-end pr-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="w-[8.2rem]"></KBtn>
        <KBtn
          className="w-8"
          childrenClassName="h-full justify-between py-[4px]"
        >
          <div className="flex w-full justify-start pl-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
          <KBtn className="h-3 w-6">
            <IconCaretUpFilled className="h-[6px] w-[6px]" />
          </KBtn>
          <div className="flex">
            <KBtn className="h-3 w-6">
              <IconCaretLeftFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <IconCaretDownFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <IconCaretRightFilled className="h-[6px] w-[6px]" />
            </KBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KBtn = ({
  className,
  children,
  childrenClassName,
  backlit = true,
}: {
  className?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  backlit?: boolean;
}) => {
  return (
    <div
      className={cn(
        "[transform:translateZ(0)] rounded-[4px] p-[0.5px] [will-change:transform]",
        backlit && "bg-white/[0.2] shadow-xl shadow-white",
      )}
    >
      <div
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]",
          className,
        )}
        style={{
          boxShadow:
            "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset",
        }}
      >
        <div
          className={cn(
            "flex w-full flex-col items-center justify-center text-[5px] text-neutral-200",
            childrenClassName,
            backlit && "text-white",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export const SpeakerGrid = () => {
  return (
    <div
      className="mt-2 flex h-40 gap-[2px] px-[0.5px]"
      style={{
        backgroundImage:
          "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)",
        backgroundSize: "3px 3px",
      }}
    ></div>
  );
};

export const OptionKey = ({ className }: { className: string }) => {
  return (
    <svg
      fill="none"
      version="1.1"
      id="icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={className}
    >
      <rect
        stroke="currentColor"
        strokeWidth={2}
        x="18"
        y="5"
        width="10"
        height="2"
      />
      <polygon
        stroke="currentColor"
        strokeWidth={2}
        points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 "
      />
      <rect
        id="_Transparent_Rectangle_"
        className="st0"
        width="32"
        height="32"
        stroke="none"
      />
    </svg>
  );
};

const AceternityLogo = () => {
  return (
    <svg
      width="66"
      height="65"
      viewBox="0 0 66 65"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-3 w-3 text-white"
    >
      <path
        d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696"
        stroke="currentColor"
        strokeWidth="15"
        strokeMiterlimit="3.86874"
        strokeLinecap="round"
      />
    </svg>
  );
};
