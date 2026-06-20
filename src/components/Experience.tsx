import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { experience as exp } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl snap-start scroll-mt-24 px-6 py-20 md:py-28">
      <Reveal>
        <SectionLabel title="Experience" />
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-[290px_1fr] md:gap-16">
        {/* sticky company column */}
        <Reveal className="md:sticky md:top-28 md:self-start">
          <h3 className="font-display text-2xl font-semibold text-paper">{exp.company}</h3>
          <p className="mt-2 text-sm leading-relaxed text-mist">{exp.context}</p>
          <p className="mt-4 font-mono text-xs text-mist">{exp.period}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {exp.stack.map((s) => (
              <li
                key={s}
                className="rounded-md border border-line bg-panel-2 px-2 py-1 font-mono text-[11px] text-mist"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* achievements */}
        <div>
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-display text-lg font-semibold text-paper">{exp.role}</h4>
              <span className="shrink-0 font-mono text-xs text-mist">{exp.rolePeriod}</span>
            </div>
          </Reveal>

          <ul className="mt-7 space-y-7">
            {exp.bullets.map((b, i) => (
              <Reveal key={b.metric} delay={i * 0.05}>
                <li className="grid grid-cols-[110px_1fr] gap-4 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <span className="pt-0.5 font-mono text-sm font-medium text-blue">{b.metric}</span>
                  <p className="text-sm leading-relaxed text-paper-dim">{b.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal>
            <div className="mt-9 space-y-3 border-t border-line pt-6">
              <p className="text-sm leading-relaxed text-mist">{exp.also}</p>
              <p className="text-sm leading-relaxed text-mist">{exp.intern}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
