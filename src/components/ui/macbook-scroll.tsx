"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  type MotionValue,
  motion,
  useReducedMotion,
  useScroll,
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
    offset: ["start start", "end start"],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scaleX = useTransform(
    scrollYProgress,
    startClosed ? [0, 0.25, 0.58, 0.88] : [0, 0.3],
    shouldReduceMotion
      ? [1, 1, 1, 1]
      : startClosed
        ? [1, 1.05, isMobile ? 1.15 : 1.55, isMobile ? 1.45 : 2.75]
        : [1.2, isMobile ? 1 : 1.5],
  );
  const scaleY = useTransform(
    scrollYProgress,
    startClosed ? [0, 0.25, 0.58, 0.88] : [0, 0.3],
    shouldReduceMotion
      ? [1, 1, 1, 1]
      : startClosed
        ? [1, 1.05, isMobile ? 1.15 : 1.55, isMobile ? 1.45 : 2.75]
        : [0.6, isMobile ? 1 : 1.5],
  );
  const translate = useTransform(
    scrollYProgress,
    startClosed ? [0, 0.35, 0.85] : [0, 1],
    shouldReduceMotion
      ? [0, 0, 0]
      : startClosed
        ? [0, 140, 680]
        : [0, 1500],
  );
  const rotate = useTransform(
    scrollYProgress,
    startClosed ? [0, 0.08, 0.38] : [0.1, 0.12, 0.3],
    shouldReduceMotion
      ? [0, 0, 0]
      : startClosed
        ? [-172, -165, 0]
        : [-28, -28, 0],
  );
  const laptopShiftY = useTransform(
    scrollYProgress,
    [0, 0.38],
    shouldReduceMotion ? [0, 0] : [-150, 30],
  );
  const textTransform = useTransform(
    scrollYProgress,
    [0, 0.28],
    shouldReduceMotion ? [0, 0] : [0, 80],
  );
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.18],
    shouldReduceMotion ? [1, 1] : [1, 0],
  );
  const baseOpacity = useTransform(
    scrollYProgress,
    [0.45, 0.72],
    shouldReduceMotion ? [1, 1] : [1, 0],
  );

  return (
    <div
      ref={ref}
      className={cn(
        "flex shrink-0 transform flex-col items-center justify-start [perspective:1200px]",
        startClosed
          ? "min-h-[250vh] scale-[0.58] py-16 sm:scale-75 md:scale-100 md:py-24"
          : "min-h-[200vh] scale-[0.35] py-0 sm:scale-50 md:scale-100 md:py-80",
      )}
    >
      <div className="sticky top-12 flex flex-col items-center justify-center sm:top-16">
        <motion.h2
          style={{
            translateY: textTransform,
            opacity: textOpacity,
          }}
          className="mb-10 text-center text-2xl font-bold text-neutral-800 sm:mb-14 sm:text-3xl dark:text-white"
        >
          {title || (
            <span>
              This Macbook is built with Tailwindcss. <br /> No kidding.
            </span>
          )}
        </motion.h2>
        <motion.div
          style={startClosed ? { y: laptopShiftY } : undefined}
          className="flex flex-col items-center justify-center [perspective:1200px]"
        >
          {/* Lid */}
          <Lid
            src={src}
            lidLabel={lidLabel}
            screenContent={screenContent}
            startClosed={startClosed}
            scaleX={scaleX}
            scaleY={scaleY}
            rotate={rotate}
            translate={translate}
          />
          {/* Base area */}
          <motion.div
            style={startClosed ? { opacity: baseOpacity } : undefined}
            className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl border border-white/10 bg-gray-200 dark:bg-[#171717]"
          >
            {/* above keyboard bar */}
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
              <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black"></div>
            )}
            {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
          </motion.div>
        </motion.div>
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
  lidLabel = "ADITHYAN",
  screenContent,
  startClosed = true,
}: {
  scaleX: MotionValue<number>;
  scaleY: MotionValue<number>;
  rotate: MotionValue<number>;
  translate: MotionValue<number>;
  src?: string;
  lidLabel?: string;
  screenContent?: React.ReactNode;
  startClosed?: boolean;
}) => {
  return (
    <div className="relative [perspective:1200px]">
      {!startClosed && (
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
      )}

      {/* Hinged 3D Lid: back face shows ADITHYAN when closed; front face shows screen as it opens */}
      <motion.div
        style={{
          scaleX: scaleX,
          scaleY: scaleY,
          rotateX: rotate,
          translateY: translate,
          transformStyle: "preserve-3d",
          transformOrigin: startClosed ? "bottom" : "top",
        }}
        className={cn(
          "h-[22rem] w-[32rem] rounded-2xl bg-[#050505] p-2",
          startClosed ? "relative z-20" : "absolute inset-0 h-96",
        )}
      >
        {/* Outer Aluminum/Obsidian Lid Back (visible when closed) */}
        <div
          style={{
            transform: "rotateX(180deg) translateZ(2px)",
            backfaceVisibility: "hidden",
            boxShadow:
              "0px 0px 0px 1px rgba(255,255,255,0.16) inset, 0px 24px 60px rgba(0,0,0,0.9)",
          }}
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#161616] via-[#090909] to-[#030303]"
        >
          {/* Subtle brushed metallic hairline */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/10" />
          <div className="flex flex-col items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.45em] text-neutral-500 uppercase">
              Portfolio // 2026
            </span>
            <span className="font-display text-4xl font-extrabold tracking-[0.28em] text-white uppercase drop-shadow-[0_0_24px_rgba(255,255,255,0.35)]">
              {lidLabel}
            </span>
            <div className="mt-1 h-[1px] w-20 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
            <span className="font-hand text-xl text-neutral-300">
              scroll to open ↓
            </span>
          </div>
        </div>

        {/* Inner Screen Face (visible as laptop opens) */}
        <div
          style={{
            backfaceVisibility: "hidden",
            boxShadow: "0px 0px 0px 1px rgba(255,255,255,0.18) inset",
          }}
          className="relative h-full w-full overflow-hidden rounded-xl bg-[#040404]"
        >
          {/* Camera notch */}
          <div className="pointer-events-none absolute top-1.5 left-1/2 z-30 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-white/20 bg-neutral-900" />
          {screenContent ? (
            <div className="h-full w-full">{screenContent}</div>
          ) : (
            <img
              src={src as string}
              alt="Portfolio screen preview"
              className="absolute inset-0 h-full w-full rounded-lg object-cover object-left-top"
            />
          )}
        </div>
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
