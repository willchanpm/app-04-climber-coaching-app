"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  const [year, setYear] = useState<number>();
  useEffect(() => setYear(new Date().getFullYear()), []);

  const navItems = [
    { href: "/blog", label: "Blog" },
    { href: "/booking", label: "Booking" },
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
        <nav aria-label="Main navigation">
          {navItems.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={
                path === n.href ||
                (n.href === "/blog" && path?.startsWith("/blog/"))
                  ? "page"
                  : undefined
              }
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
