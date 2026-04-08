//2nd slidedots code
"use client";

import { useColorTheme } from "@/context/ThemeContext";
import type { ThemeColor } from "@/lib/themes";
import { cn } from "@/lib/utils";

const dots: { color: string; theme: ThemeColor }[] = [
  { color: "#e91e8c", theme: "red" },
  { color: "#16a34a", theme: "green" },
  { color: "#2563eb", theme: "blue" },
  { color: "#c026d3", theme: "purple" },
  { color: "#d97706", theme: "gold" },
];

export default function SlideDots() {
  const { color, setColor } = useColorTheme();

  return (
    <div className="relative flex flex-col items-center" style={{ height: "260px", width: "20px" }}>

      {/* Full height vertical line — runs through everything */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-zinc-500 dark:bg-zinc-500" />

      {/* Dots overlaid on the line */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex flex-col justify-between items-center py-4">
        {dots.map((dot, i) => (
          <button
            key={i}
            onClick={() => setColor(dot.theme)}
            className="flex items-center justify-center focus:outline-none"
            style={{
              width: color === dot.theme ? "22px" : "10px",
              height: color === dot.theme ? "22px" : "10px",
              borderRadius: "50%",
              backgroundColor: dot.color,
              boxShadow: color === dot.theme
                ? `0 0 0 3px #000, 0 0 0 5px ${dot.color}`
                : "none",
              transition: "all 0.3s ease",
              zIndex: 10,
            }}
          />
        ))}
      </div>

    </div>
  );
}