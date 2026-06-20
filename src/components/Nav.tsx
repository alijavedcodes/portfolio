"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work", id: "work" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

const GLOSS =
  "linear-gradient(180deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.82) 45%, rgba(255,255,255,0.66) 100%)";
// glossy rim: bright top highlight + white inner ring + faint hairline + soft drop
const PILL_SHADOW =
  "inset 0 1.5px 0 rgba(255,255,255,1), inset 0 0 0 1px rgba(255,255,255,0.65), 0 0 0 1px rgba(20,30,60,0.05), 0 2px 6px rgba(20,30,60,0.05), 0 12px 30px rgba(20,30,60,0.12)";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* full-width bar skin — fades in on scroll */}
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-line bg-ink/85 transition-opacity duration-300 ${
          scrolled ? "backdrop-blur-md" : ""
        }`}
        style={{ opacity: scrolled ? 1 : 0 }}
      />

      <div
        className={`relative mx-auto max-w-6xl px-6 transition-all duration-300 ${
          scrolled ? "pt-0" : "pt-4"
        }`}
      >
        <div className="relative">
          {/* floating glossy pill skin — fades out on scroll */}
          <div
            aria-hidden
            className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
              scrolled ? "" : "backdrop-blur-md"
            }`}
            style={{ opacity: scrolled ? 0 : 1, background: GLOSS, boxShadow: PILL_SHADOW }}
          />

          <nav className="relative flex w-full items-center justify-between gap-6 px-6 py-3.5">
            <a
              href="#top"
              className="font-display text-[0.95rem] font-semibold tracking-tight text-paper"
            >
              Ali Javed<span className="text-blue">.</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {links.map((l) => {
                const isActive = active === l.id;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    className={`relative text-sm transition-colors ${
                      isActive ? "font-semibold text-paper" : "text-mist hover:text-paper"
                    }`}
                  >
                    {l.label}
                    <span
                      className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                );
              })}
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
        </div>
      </div>
    </header>
  );
}
