"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Drop your hero loop here (put the file in /public). Leave empty to show only
// the ambient background until the clip is ready.
//   VIDEO_SRC   e.g. "/hero.mp4"   (also add /hero.webm for smaller size if you have it)
//   POSTER_SRC  a still frame shown before play / on reduced-motion
export const VIDEO_SRC = "";
export const POSTER_SRC = "";

export default function VideoBackdrop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // subtle mouse parallax + scale so the loop feels "alive" (not just playing)
  useEffect(() => {
    if (reduce) return;
    const el = wrapRef.current;
    if (!el) return;
    let raf = 0;
    const targ = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      targ.x = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      targ.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      cur.x += (targ.x - cur.x) * 0.06;
      cur.y += (targ.y - cur.y) * 0.06;
      el.style.transform = `scale(1.06) translate(${cur.x * 1.4}%, ${cur.y * 1.4}%) rotateX(${-cur.y * 1.5}deg) rotateY(${cur.x * 1.5}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (!VIDEO_SRC) return null;

  return (
    <div className="absolute inset-0 overflow-hidden [perspective:1200px]">
      <div ref={wrapRef} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.06)" }}>
        {reduce ? (
          POSTER_SRC && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={POSTER_SRC} alt="" className="h-full w-full object-cover" />
          )
        ) : (
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={POSTER_SRC || undefined}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}
      </div>
      {/* legibility wash so headline stays readable over the footage */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(8,10,16,0.92) 0%, rgba(8,10,16,0.55) 42%, rgba(8,10,16,0.15) 70%, rgba(8,10,16,0.4) 100%), linear-gradient(180deg, rgba(8,10,16,0) 60%, #080a10 100%)",
        }}
      />
    </div>
  );
}
