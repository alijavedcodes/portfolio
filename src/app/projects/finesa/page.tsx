import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import FinesaDemo from "@/components/FinesaDemo";
import { ArrowUpRight } from "@/components/icons";
import { profile, finesaDemo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Finesa — Case study · Ali Javed",
  description:
    "A cross-platform salon-booking platform for Pakistan — one codebase running native iOS, Android, and web, with a cash-first billing engine. Built end-to-end. Try the live demo.",
};

const TECH = [
  "TypeScript",
  "React Native (Expo)",
  "React Native Web",
  "Tamagui",
  "Node / Express",
  "MongoDB Atlas",
  "Atlas Search",
  "AWS (Lightsail · SES · S3)",
  "Cloudinary",
  "GitHub Actions",
];

const CLIENT_FEATURES = [
  "Browse & search salons (typo-tolerant)",
  "Filter by service, price & location",
  "View services and provider portfolios",
  "Book appointments",
  "Pay in cash at the salon — no card required",
  "Manage bookings, with email confirmations",
];

const PROVIDER_FEATURES = [
  "Manage a service catalog (active / inactive)",
  "Set weekly availability",
  "Build a portfolio",
  "Confirm and track appointments",
  "Payments hub: revenue stats, per-booking billing status, monthly bills",
  "Download bills & earnings reports as PDFs",
];

const BUILD = [
  "Monorepo (pnpm + Turborepo): an Expo client, a React admin panel, an Express API, and shared packages — a UI design system, types, services, and validation.",
  "One codebase → iOS, Android, and web via react-native-web, with .native / .web platform shims for native-only dependencies (maps, camera).",
  "A custom Tamagui design system: tokens → atoms → molecules → organisms, documented in Storybook.",
  "Size-based responsiveness — the same components flow from phone to desktop through media breakpoints, not device forks.",
  "Backend on Express + Mongoose with MongoDB Atlas, full-text discovery via Atlas Search, JWT auth, and a Cloudinary image pipeline.",
  "A cash-market billing engine: commission snapshotted at booking time, an auditable ledger that keeps billed / collected / written-off amounts distinct, and sequential monthly statements with PDF export.",
  "Runs on AWS Mumbai (Lightsail + SES + S3 backups) behind Caddy auto-HTTPS; GitHub Actions ships separate dev and prod tiers on merge, with a PR-only branch flow.",
];

const HIGHLIGHTS = [
  "Shipped a single UI source to three platforms without forking components.",
  "Built a token-driven, size-responsive design system instead of hardcoding layouts.",
  "Made discovery typo-tolerant with Atlas Search rather than naive regex matching.",
  "Designed for a cash-first market: customers pay the salon directly, the platform never touches customer money, and commission is tracked in an auditable ledger.",
];

export default function FinesaCaseStudy() {
  return (
    <main className="min-h-screen">
      {/* top bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-mist transition-colors hover:text-paper"
        >
          <BackArrow className="h-4 w-4" /> Back to work
        </Link>
        <Link href="/" className="font-display text-sm font-semibold text-paper">
          {profile.name}
        </Link>
      </div>

      {/* hero */}
      <section className="mx-auto max-w-6xl px-6 pt-6 pb-10 md:pt-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist">
            Startup product · Full-stack · Cross-platform
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-paper md:text-6xl">
            Finesa
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper-dim">
            A unisex beauty &amp; grooming booking platform for Pakistan — one
            codebase running native iOS, Android, and web. Designed and built
            end-to-end; live as Finesa by Primelle Technologies.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={finesaDemo.appUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary inline-flex items-center gap-2 rounded-lg bg-paper px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              Open full app <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {TECH.map((t) => (
              <li
                key={t}
                className="rounded-md border border-line bg-panel-2 px-2.5 py-1 font-mono text-[11px] text-mist"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* live demo */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <Reveal>
          <SectionLabel title="Live demo" />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-paper-dim">
            The real app, embedded. Switch device sizes to watch the layout adapt —
            the app inside sees each viewport and reflows for real, mobile through
            desktop.
          </p>
          <div className="mt-8">
            <FinesaDemo
              appUrl={finesaDemo.appUrl}
              password={finesaDemo.password}
              accounts={finesaDemo.accounts}
            />
          </div>
        </Reveal>
      </section>

      {/* overview */}
      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <Reveal>
          <SectionLabel title="Overview" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-paper-dim">
            Finesa is a two-sided booking product for Pakistan&apos;s salon
            market: members discover salons and book appointments; salons manage
            their services, availability, and earnings. Customers pay in cash at
            the salon — the platform never handles customer money — while salons
            pay a commission tracked by a built-in billing ledger. I built it
            end-to-end, from data model and design system to AWS infrastructure
            and CI/CD.
          </p>
        </Reveal>
      </section>

      {/* what it does */}
      <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
        <Reveal>
          <SectionLabel title="What it does" />
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal>
            <FeatureCard title="For clients" items={CLIENT_FEATURES} />
          </Reveal>
          <Reveal delay={0.08}>
            <FeatureCard title="For providers" items={PROVIDER_FEATURES} />
          </Reveal>
        </div>
      </section>

      {/* how it's built */}
      <section className="mx-auto max-w-6xl px-6 pb-14 md:pb-20">
        <Reveal>
          <SectionLabel title="How it's built" />
        </Reveal>
        <ul className="mt-10 grid gap-4">
          {BUILD.map((b, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <li className="gloss-surface flex gap-4 rounded-xl border border-line p-5 shadow-soft">
                <span className="mt-0.5 font-mono text-xs text-blue">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-paper-dim">{b}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* engineering highlights */}
      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        <Reveal>
          <SectionLabel title="Engineering highlights" />
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="flex h-full gap-3 rounded-xl border border-line bg-panel p-5 shadow-soft">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
                  style={{ boxShadow: "0 0 0 3px rgba(58,95,217,0.14)" }}
                />
                <p className="text-sm leading-relaxed text-paper">{h}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* footer links */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-paper"
          >
            <BackArrow className="h-4 w-4" /> Back to portfolio
          </Link>
          <a
            href={finesaDemo.appUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue transition-opacity hover:opacity-80"
          >
            Live app <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="gloss-surface h-full rounded-2xl border border-line p-6 shadow-soft">
      <h3 className="font-display text-lg font-semibold text-paper">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-sm text-paper-dim">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BackArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
