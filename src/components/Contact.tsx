import Reveal from "./Reveal";
import { profile } from "@/lib/content";
import { ArrowUpRight, Github, Linkedin, Mail } from "./icons";

export default function Contact() {
  const year = 2026;
  return (
    <footer id="contact" className="snap-start scroll-mt-24 border-t border-line">
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-16">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.22em] text-blue uppercase">Get in touch</p>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2rem,5.5vw,3.4rem)] leading-[1.05] font-semibold tracking-tight text-paper">
              Let&apos;s build something solid.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-paper-dim">
              Open to senior full-stack and AI/LLM roles. The fastest way to reach me is email.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-medium text-paper transition-all hover:-translate-y-0.5"
                style={{
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.95), 0 1px 2px rgba(20,30,60,0.06), 0 8px 20px rgba(20,30,60,0.12)",
                }}
              >
                Download CV
              </a>
            </div>
          </Reveal>

          {/* quick-facts card balances the section + gives recruiters the essentials */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-panel p-6 shadow-soft">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400"
                  style={{ boxShadow: "0 0 10px rgba(52,211,153,0.9)" }}
                />
                <span className="font-mono text-xs tracking-wide text-paper">
                  Available for new roles
                </span>
              </div>
              <dl className="mt-6 space-y-4 text-sm">
                <InfoRow label="Based in" value={profile.location} />
                <InfoRow label="Open to" value="Relocation & remote" />
                <InfoRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              </dl>
              <div className="mt-6 flex items-center gap-1 border-t border-line pt-5">
                <SocialLink href={profile.github} label="GitHub">
                  <Github className="h-[18px] w-[18px]" />
                </SocialLink>
                <SocialLink href={profile.linkedin} label="LinkedIn">
                  <Linkedin className="h-[18px] w-[18px]" />
                </SocialLink>
                <SocialLink href={`mailto:${profile.email}`} label="Email">
                  <Mail className="h-[18px] w-[18px]" />
                </SocialLink>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="font-mono text-xs text-mist">
            © {year} {profile.name} · Built with Next.js & Tailwind
          </p>
        </div>
      </section>
    </footer>
  );
}

function InfoRow({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="font-mono text-[11px] tracking-wide text-mist uppercase">{label}</dt>
      <dd className="text-right text-paper-dim">
        {href ? (
          <a href={href} className="transition-colors hover:text-blue">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

function SocialLink({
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
