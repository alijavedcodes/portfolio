import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { skills } from "@/lib/content";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl snap-start scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionLabel title="Skills" />
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.06} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-panel p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-tile">
              <h3 className="font-display text-base font-semibold text-paper">{s.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-md border border-line bg-panel-2 px-2.5 py-1 font-mono text-[11px] text-paper-dim"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
