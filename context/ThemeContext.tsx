"use client";

import { createContext, useContext, useState } from "react";
import type { ThemeColor } from "@/lib/themes";

type ThemeContextType = {
  color: ThemeColor;
  setColor: (c: ThemeColor) => void;
};

const ThemeContext = createContext<ThemeContextType>({
  color: "green",
  setColor: () => {},
});

export function ColorThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [color, setColor] = useState<ThemeColor>("green");
  return (
    <ThemeContext.Provider value={{ color, setColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useColorTheme = () => useContext(ThemeContext);