"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Hero loop assets live in /public.
const MP4_SRC = "/hero.mp4";
const WEBM_SRC = "/hero.webm";
const POSTER_SRC = "/hero-poster.jpg"; // first frame — smooth start before play
const STILL_SRC = "/hero-still.jpg"; // last (charged) frame — reduced-motion resting state

export default function VideoBackdrop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // subtle mouse parallax + scale so it feels alive — even after the clip settles
  useEffect(() => {
    if (reduce) return;
    const el = wrapRef.current;
    if (!el) return;
    let raf = 0;
    const targ = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      targ.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targ.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      cur.x += (targ.x - cur.x) * 0.06;
      cur.y += (targ.y - cur.y) * 0.06;
      el.style.transform = `scale(1.07) translate(${cur.x * 1.3}%, ${cur.y * 1.3}%) rotateX(${-cur.y}deg) rotateY(${cur.x}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="absolute inset-0 overflow-hidden [perspective:1200px]">
      <div
        ref={wrapRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "scale(1.07)" }}
      >
        {reduce ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={STILL_SRC}
            alt=""
            className="h-full w-full object-cover object-[78%_center] md:object-[70%_center]"
          />
        ) : (
          // plays once on load, then holds the final charged frame (no loop)
          <video
            className="h-full w-full object-cover object-[78%_center] md:object-[70%_center]"
            autoPlay
            muted
            playsInline
            preload="auto"
            poster={POSTER_SRC}
          >
            <source src={WEBM_SRC} type="video/webm" />
            <source src={MP4_SRC} type="video/mp4" />
          </video>
        )}
      </div>

      {/* legibility wash so the headline stays readable over the footage */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,8,15,0.94) 0%, rgba(5,8,15,0.6) 40%, rgba(5,8,15,0.12) 68%, rgba(5,8,15,0.35) 100%), linear-gradient(180deg, rgba(5,8,15,0) 58%, #05080f 100%)",
        }}
      />
    </div>
  );
}
