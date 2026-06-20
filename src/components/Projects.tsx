import Image from "next/image";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { ArrowUpRight, Github } from "./icons";
import { projects, type Project } from "@/lib/content";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/40 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:bg-panel/70">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-90 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
          />
        ) : (
          <PlaceholderArt name={p.name} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-paper">{p.name}</h3>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-mist">
            {p.kind}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-paper-dim">{p.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li
              key={t}
              className="rounded-md border border-line bg-ink/50 px-2 py-1 font-mono text-[11px] text-mist"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-5 pt-2">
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

function PlaceholderArt({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{
        background:
          "radial-gradient(120% 120% at 20% 0%, rgba(91,140,255,0.22), transparent 55%), radial-gradient(120% 120% at 90% 100%, rgba(154,124,255,0.20), transparent 55%), #0c1119",
      }}
    >
      <span
        className="font-display text-7xl font-bold tracking-tight text-transparent"
        style={{
          WebkitTextStroke: "1px rgba(233,238,247,0.35)",
        }}
      >
        {initials}
      </span>
    </div>
  );
}
