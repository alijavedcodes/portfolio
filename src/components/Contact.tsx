import Reveal from "./Reveal";
import { profile } from "@/lib/content";
import { ArrowUpRight, Github, Linkedin, Mail } from "./icons";

export default function Contact() {
  const year = 2026;
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line">
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-blue">Get in touch</p>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,5.5vw,3.6rem)] font-semibold leading-[1.05] tracking-tight text-paper">
            Let&apos;s build something solid.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper-dim">
            Open to senior full-stack and AI/LLM roles — {profile.availability.toLowerCase()}. The
            fastest way to reach me is email.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {profile.email}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-blue/60 hover:text-blue"
            >
              Download CV
            </a>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-mist">
            © {year} {profile.name} · {profile.location}
          </p>
          <div className="flex items-center gap-1">
            <FooterLink href={profile.github} label="GitHub">
              <Github className="h-[18px] w-[18px]" />
            </FooterLink>
            <FooterLink href={profile.linkedin} label="LinkedIn">
              <Linkedin className="h-[18px] w-[18px]" />
            </FooterLink>
            <FooterLink href={`mailto:${profile.email}`} label="Email">
              <Mail className="h-[18px] w-[18px]" />
            </FooterLink>
          </div>
        </div>
      </section>
    </footer>
  );
}

function FooterLink({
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
