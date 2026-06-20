import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { about } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl snap-start scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionLabel title="About" />
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_320px] md:items-center md:gap-16">
        <Reveal>
          <p className="max-w-2xl font-sans text-xl leading-relaxed font-normal text-paper-dim md:text-2xl md:leading-relaxed">
            {about.bio}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="space-y-5">
          <div className="rounded-2xl border border-line bg-panel p-6 shadow-soft">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">Education</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-paper">
              {about.education.school}
            </h3>
            <p className="mt-1 text-sm text-paper-dim">{about.education.degree}</p>
            <p className="mt-1 font-mono text-xs text-mist">{about.education.detail}</p>
          </div>

          <div className="rounded-2xl border border-line bg-panel p-6 shadow-soft">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
              Beyond code
            </p>
            <h3 className="mt-3 font-display text-lg font-semibold text-paper">
              {about.beyond.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-paper-dim">{about.beyond.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
