import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { ArrowRight, ArrowUpRight, Github } from "./icons";
import { projects, type Project } from "@/lib/content";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionLabel title="Selected work" />
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article
      className={`group gloss-surface relative flex h-full flex-col overflow-hidden rounded-2xl border border-line shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-tile ${
        p.caseStudy ? "cursor-pointer" : ""
      }`}
    >
      {/* Stretched link: makes the whole card clickable while the action
          links below (z-20) stay individually clickable. */}
      {p.caseStudy && (
        <Link
          href={p.caseStudy}
          aria-label={`Open ${p.name} case study`}
          className="absolute inset-0 z-10 rounded-2xl"
        />
      )}
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[center_30%] opacity-90 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
          />
        ) : (
          <PlaceholderArt />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3
            className={`font-display text-xl font-semibold text-paper ${
              p.caseStudy ? "transition-colors group-hover:text-blue" : ""
            }`}
          >
            {p.name}
          </h3>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-mist">
            {p.kind}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-paper-dim">{p.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li
              key={t}
              className="rounded-md border border-line bg-panel-2 px-2 py-1 font-mono text-[11px] text-mist"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="relative z-20 mt-6 flex items-center gap-5 pt-2">
          {p.caseStudy && (
            <Link
              href={p.caseStudy}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue transition-opacity hover:opacity-80"
            >
              View case study <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue transition-opacity hover:opacity-80"
            >
              Live demo <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {p.code && (
            <a
              href={p.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-paper"
            >
              <Github className="h-4 w-4" /> Code
            </a>
          )}
          {p.note && !p.demo && (
            <span className="font-mono text-[11px] text-mist">{p.note}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function PlaceholderArt() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 120% at 20% 0%, rgba(58,95,217,0.10), transparent 55%), radial-gradient(120% 120% at 90% 100%, rgba(58,95,217,0.06), transparent 55%), #eef1f6",
      }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(24,32,58,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(24,32,58,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* stylized phone / app screen */}
      <div className="relative h-[80%] w-[150px] rounded-[1.5rem] border border-line bg-panel p-3 shadow-tile">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-line-2" />
        <div className="h-12 rounded-lg bg-gradient-to-r from-blue to-iris" />
        <div className="mt-3 space-y-2">
          <div className="h-2 w-3/4 rounded bg-line-2" />
          <div className="h-2 w-1/2 rounded bg-line" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-md bg-panel-2" />
          ))}
        </div>
      </div>
    </div>
  );
}
