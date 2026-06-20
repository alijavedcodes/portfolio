"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { profile } from "@/lib/content";
import { ArrowRight, ArrowDown, Github, Linkedin, Mail } from "./icons";
import NodeGraph from "./NodeGraph";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const line: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative mx-auto flex min-h-[92vh] max-w-6xl items-center px-6 pt-28 pb-20"
    >
      <motion.div
        style={reduce ? undefined : { opacity, y, scale, willChange: "transform, opacity" }}
        className="grid w-full items-center gap-14 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]"
      >
        {/* left: intro */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.p
            variants={item}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-panel/50 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-mist uppercase"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              style={{ boxShadow: "0 0 10px rgba(52,211,153,0.9)" }}
            />
            {profile.availability}
          </motion.p>

          <h1 className="font-display text-[clamp(3rem,8vw,5.5rem)] leading-[1.0] font-semibold tracking-tight text-paper">
            <span className="block overflow-hidden">
              <motion.span variants={line} className="block pb-[0.08em]">
                Ali Javed
              </motion.span>
            </span>
          </h1>

          <div className="mt-4 overflow-hidden">
            <motion.p
              variants={line}
              className="block font-display text-[clamp(1.1rem,2.6vw,1.6rem)] font-medium text-blue"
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
              className="gloss-surface inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-paper transition-all hover:-translate-y-0.5"
              style={{
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.95), 0 1px 2px rgba(20,30,60,0.06), 0 8px 20px rgba(20,30,60,0.12)",
              }}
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

        {/* right: node-graph visual */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="relative z-0 hidden w-full md:block"
        >
          <NodeGraph />
        </motion.div>
      </motion.div>

      <motion.a
        href="#work"
        aria-label="Scroll to work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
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
