import type { Metadata } from "next";
import { Rubik, Merriweather_Sans } from "next/font/google";
// import { ThemeProvider } from "next-themes";
import {Providers } from "@/components/providers"
import "./globals.css";

import { ColorThemeProvider } from "@/context/ThemeContext";


const rubik = Rubik({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const merriweather_sans = Merriweather_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Super Sound",
  description: "Summer Collection — Sounds made to thrill, style made to please.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${rubik.variable} ${merriweather_sans.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
     <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
