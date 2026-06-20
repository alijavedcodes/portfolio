"use client";

import { motion } from "motion/react";
import type { Variants } from "motion/react";
import dynamic from "next/dynamic";
import { profile } from "@/lib/content";
import { ArrowRight, ArrowDown, Github, Linkedin, Mail } from "./icons";

const VideoBackdrop = dynamic(() => import("./VideoBackdrop"), { ssr: false });

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const line: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const GRADIENT = "linear-gradient(90deg,#4f8bff,#9bc0ff,#eaf2ff,#9bc0ff,#4f8bff)";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[94vh] max-w-6xl flex-col justify-center px-6 pt-28 pb-20"
    >
      {/* 3D AI chip — capabilities radiating out */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30 md:opacity-100"
        style={{
          WebkitMaskImage:
            "radial-gradient(125% 100% at 62% 42%, #000 72%, transparent 100%)",
          maskImage: "radial-gradient(125% 100% at 62% 42%, #000 72%, transparent 100%)",
        }}
      >
        <VideoBackdrop />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-xl"
      >
        <motion.p
          variants={item}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-panel/50 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-mist uppercase backdrop-blur-sm"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            style={{ boxShadow: "0 0 10px rgba(52,211,153,0.9)" }}
          />
          {profile.availability}
        </motion.p>

        <h1
          className="font-display text-[clamp(3rem,9vw,6rem)] leading-[1.02] font-semibold tracking-tight text-paper"
          style={{ textShadow: "0 2px 50px rgba(0,0,0,0.5)" }}
        >
          <span className="block overflow-hidden">
            <motion.span variants={line} className="block pb-[0.1em]">
              Ali Javed
            </motion.span>
          </span>
        </h1>

        <div className="mt-3 overflow-hidden">
          <motion.p
            variants={line}
            className="animate-shimmer block bg-clip-text pb-[0.1em] font-display text-[clamp(1.15rem,3vw,1.9rem)] font-medium text-transparent"
            style={{ backgroundImage: GRADIENT, backgroundSize: "200% auto" }}
          >
            Full-Stack Software Engineer · AI/LLM
          </motion.p>
        </div>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-paper-dim"
        >
          {profile.lede}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            View work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-panel/40 px-5 py-3 text-sm font-medium text-paper backdrop-blur-sm transition-colors hover:border-blue/60 hover:text-blue"
          >
            Download CV
          </a>
          <div className="ml-1 flex items-center gap-1">
            <IconLink href={profile.github} label="GitHub">
              <Github className="h-[18px] w-[18px]" />
            </IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn">
              <Linkedin className="h-[18px] w-[18px]" />
            </IconLink>
            <IconLink href={`mailto:${profile.email}`} label="Email">
              <Mail className="h-[18px] w-[18px]" />
            </IconLink>
          </div>
        </motion.div>

        <motion.p variants={item} className="mt-12 font-mono text-xs text-mist">
          {profile.location}
        </motion.p>
      </motion.div>

      <motion.a
        href="#work"
        aria-label="Scroll to work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-mist md:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </motion.a>
    </section>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="rounded-full p-2.5 text-mist transition-colors hover:bg-panel hover:text-paper"
    >
      {children}
    </a>
  );
}
