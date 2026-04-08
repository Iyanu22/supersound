"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useColorTheme } from "@/context/ThemeContext";
import { themes } from "@/lib/themes";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

export default function Hero() {
  const { resolvedTheme } = useTheme();
  const { color } = useColorTheme();
  const theme = themes[color];
  const mounted = useHasMounted();

  const cardBackground = mounted && resolvedTheme === "dark"
    ? theme.cardGradient
    : theme.cardBg;

  const pageBackground = mounted && resolvedTheme === "dark"
    ? theme.accentDark
    : theme.accentLight;

  return (
    <section
      className="relative min-h-screen flex flex-col md:flex-row items-center px-6 md:px-10 py-10 md:py-0 overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: pageBackground }}
    >
      {/* Left side */}
      <div className="flex flex-col gap-5 w-full md:max-w-md z-10">

        {/* Summer Collection label */}
        <p
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: theme.accent }}
        >
          Summer Collection
        </p>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-zinc-900 dark:text-white leading-none">
          SuperSound
          <sup className="text-base font-normal align-super"  style={{ color: theme.accent }}>™</sup>
        </h1>

        {/* Description */}
        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xs">
          Enjoy a super listening experience at maximum comfort and sound
          quality this summer. Sounds made to thrill and style made to please.
        </p>

        {/* Feature card */}
        <div
          className="shadow-2xl rounded-2xl p-4 md:p-5 flex items-start gap-4 w-full max-w-sm transition-all duration-500"
          style={{ background: cardBackground }}
        >
          {/* Icon circle */}
          <div className="w-12 h-12 rounded-full border-2 border-white/40 flex items-center justify-center flex-shrink-0">
            <svg
              width="22" height="22" viewBox="0 0 24 24"
              fill="none" stroke="white" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>

          {/* Card content */}
          <div className="flex flex-col gap-1 flex-1">
            <h3 className="text-white font-bold text-sm">
              Long-lasting Battery life
            </h3>
            <p className="text-white/80 text-xs leading-relaxed">
              With cutting-edge technology cell engineering, you can be
              assured of quality performance for as long as a 5-day stretch
              on full charge
            </p>

            

            {/* Arrow buttons */}
            <div className="flex gap-2 mt-3 justify-end">
              <button className="w-7 h-7 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button className="w-7 h-7 rounded-full border border-white/40 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Right side — headphone image */}
      {/* Mobile: below text, Desktop: absolute right */}
      <div className="relative md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 w-full md:w-[50%] flex items-center justify-center mt-8 md:mt-0">
        <Image
          src={theme.headphone}
          alt={`SuperSound ${color} headphone`}
          width={700}
          height={700}
          className="w-[80%] sm:w-[60%] md:w-[80%] h-auto object-contain"
          priority
        />
      </div>

      {/* Sound waveform — hidden on mobile */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/4 items-end gap-0.5">
        {Array.from({ length: 40 }).map((_, i) => {
          const heights = [3,5,8,12,6,10,15,8,5,3,6,10,14,8,4,7,12,9,5,3,8,14,10,6,4,9,13,7,5,3,6,11,8,4,7,12,9,5,3,6];
          return (
            <div
              key={i}
              className="w-0.5 rounded-full opacity-40"
              style={{
                height: `${heights[i]}px`,
                backgroundColor: theme.accent,
              }}
            />
          );
        })}
      </div>

    </section>
  );
}