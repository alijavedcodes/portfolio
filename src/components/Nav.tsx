"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
      {/* floating glossy capsule */}
      <nav
        className="mx-auto flex w-full max-w-3xl items-center justify-between gap-6 rounded-full border border-line px-4 py-2 backdrop-blur-xl transition-shadow duration-300 sm:px-5 sm:py-2.5"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.70))",
          boxShadow: scrolled
            ? "inset 0 1px 0 rgba(255,255,255,0.95), 0 2px 8px rgba(20,30,60,0.08), 0 14px 36px rgba(20,30,60,0.16)"
            : "inset 0 1px 0 rgba(255,255,255,0.95), 0 2px 6px rgba(20,30,60,0.05), 0 8px 24px rgba(20,30,60,0.09)",
        }}
      >
        <a href="#top" className="pl-1 font-display text-sm font-semibold tracking-tight text-paper">
          Ali Javed<span className="text-blue">.</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-mist transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={profile.cv}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-paper px-4 py-1.5 text-xs font-semibold text-ink transition-transform hover:-translate-y-0.5"
          style={{ boxShadow: "0 2px 8px rgba(20,30,60,0.25)" }}
        >
          Résumé
        </a>
      </nav>
    </header>
  );
}
