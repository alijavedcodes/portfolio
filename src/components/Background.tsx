"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* aurora blobs */}
      <div
        className="animate-aurora absolute -top-1/3 left-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full opacity-[0.20] blur-[120px]"
        style={{ background: "radial-gradient(circle at center, #5b8cff, transparent 60%)" }}
      />
      <div
        className="animate-aurora absolute top-1/4 -right-1/4 h-[55vmax] w-[55vmax] rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background: "radial-gradient(circle at center, #9a7cff, transparent 60%)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="animate-aurora absolute bottom-[-25%] left-[-10%] h-[50vmax] w-[50vmax] rounded-full opacity-[0.12] blur-[120px]"
        style={{
          background: "radial-gradient(circle at center, #56d4e0, transparent 60%)",
          animationDelay: "-14s",
        }}
      />
      {/* cursor-follow glow */}
      <div
        ref={glow}
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "radial-gradient(440px circle at var(--mx, 50%) var(--my, 25%), rgba(91,140,255,0.06), transparent 70%)",
        }}
      />
      {/* fine grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(100% 70% at 50% 0%, #000 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(100% 70% at 50% 0%, #000 30%, transparent 80%)",
        }}
      />
      {/* bottom vignette */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 80% at 50% 0%, transparent 45%, rgba(0,0,0,0.55))" }}
      />
    </div>
  );
}
