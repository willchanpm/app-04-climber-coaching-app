"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [year, setYear] = useState<number>();
  useEffect(() => setYear(new Date().getFullYear()), []);

  const navItems = [
    { href: "/blog", label: "Blog" },
    { href: "/booking", label: "Book a Session" },
    { href: "/qa", label: "Q&A" },
    { href: "/progress", label: "Progress" },
    { href: "/progress/journal", label: "Journal" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <div className="fieldbook">
      <header className="mast">
        <Link href="/">
          <b>△ Will Chan</b> / Climbing
        </Link>
        <button
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "Close ×" : "Menu +"}
        </button>
        <nav data-show={isMobileMenuOpen}>
          {navItems.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer>© {year} Will Chan · Brisbane, Australia</footer>
    </div>
  );
}
