"use client";
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { useColorTheme } from "@/context/ThemeContext";
import { themes } from "@/lib/themes";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

export default function FooterSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const { color } = useColorTheme();
  const theme = themes[color];
  const { resolvedTheme } = useTheme();
  const mounted = useHasMounted();

  const pageBackground = mounted && resolvedTheme === "dark"
    ? theme.accentDark
    : theme.accentLight;

  return (
    <div
      className="flex items-center justify-between w-full px-10 py-6 relative"
      style={{ backgroundColor: pageBackground }}
    >

      {/* Slide Counter */}
      <div className="font-bold text-4xl flex items-baseline text-zinc-900 dark:text-white">
        01<span className="text-lg text-neutral-500 ml-1">/05.</span>
      </div>

      {/* Bottom slide dots */}
      <div className="flex items-center gap-2">
        {[0, 1, 2, 3, 4].map((dot) => (
          <div
            key={dot}
            onClick={() => setActiveSlide(dot)}
            className="rounded-full transition-all duration-300"
            style={{
              width:           dot === activeSlide ? "10px" : "6px",
              height:          dot === activeSlide ? "10px" : "6px",
              backgroundColor: dot === activeSlide ? theme.accent : "gray",
              opacity:         dot === activeSlide ? 1 : 0.4,
              cursor:          "pointer",
            }}
          />
        ))}
      </div>

      {/* Social icons */}
      <div className="flex items-center gap-3">
        <a href="#" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">
          <Facebook size={18} />
        </a>
        <a href="#" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">
          <Instagram size={18} />
        </a>
        <a href="#" className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">
          <Twitter size={18} />
        </a>
      </div>

    </div>
  );
}