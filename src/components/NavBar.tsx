"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Terminal, Code, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "~/home" },
  { href: "/projects", label: "~/lab" },
  { href: "/hobbies", label: "~/explore" },
  { href: "/contact", label: "~/connect" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-background/80 backdrop-blur-lg border-b border-outline-variant z-50 sticky top-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-gutter py-sm">
        <Link href="/" className="font-headline-md text-headline-md font-bold text-secondary">
          ROOT@PORTFOLIO:~
        </Link>

        <div className="hidden md:flex gap-lg items-center font-code-sm text-code-sm">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex gap-md text-secondary items-center">
          <Code className="w-6 h-6 cursor-pointer hover:bg-surface-container-high/50 p-xs transition-all rounded-lg" />
          <Terminal className="w-6 h-6 cursor-pointer hover:bg-surface-container-high/50 p-xs transition-all rounded-lg" />
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-outline-variant bg-surface-container-low"
        >
          <div className="flex flex-col px-gutter py-md gap-md">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-code-sm text-code-sm transition-colors ${
                    isActive
                      ? "text-primary font-bold"
                      : "text-on-surface-variant hover:text-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
