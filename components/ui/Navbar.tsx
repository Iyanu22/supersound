"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/toggleButton";
import { useTheme } from "next-themes";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Shop", href: "#" },
  { label: "Sale", href: "#" },
  { label: "Gallery", href: "#" },
  { label: "Cart", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { resolvedTheme } = useTheme();
  const mounted = useHasMounted();

  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-10 py-4 relative z-50">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src={
              mounted && resolvedTheme === "dark"
                ? "/supersound_whitelogo.png"
                : "/supersound_darklogo.png"
            }
            alt="Supersound_logo"
            width={120}
            height={40}
            className="w-24 h-auto shrink-0"
            priority
          />
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex gap-6 text-base font-bold text-gray-600 dark:text-zinc-300 items-center whitespace-nowrap">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-zinc-900 dark:hover:text-white duration-500"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side — toggle always visible + hamburger on mobile */}
       <div className="flex items-center gap-3">
  <ThemeToggle />
  {!isOpen && (
    <button
      className="md:hidden"
      onClick={() => setIsOpen(true)}
    >
      <Menu size={24} />
    </button>
  )}
</div>

      </nav>

      {/* Mobile dropdown — full screen overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-100 flex flex-col items-center justify-center bg-white dark:bg-zinc-950 gap-8">

          {/* Close button */}
          <button
            className="absolute top-5 right-6"
            onClick={() => setIsOpen(false)}
          >
            <X size={24} className="text-zinc-900 dark:text-white" />
          </button>

          {/* Nav links */}
          {navLinks.map((link) => (
            
           <a key={link.label}
              href={link.href}
              className="text-2xl font-bold text-zinc-700 dark:text-zinc-200 hover:text-zinc-900 dark:hover:text-white transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}

        </div>
      )}
    </>
  );
}