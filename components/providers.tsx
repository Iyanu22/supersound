"use client";

import { ThemeProvider } from "next-themes";
import { ColorThemeProvider } from "@/context/ThemeContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <ColorThemeProvider>
        {children}
      </ColorThemeProvider>
    </ThemeProvider>
  );
}