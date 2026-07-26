"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Live, embeddable StyleZone demo with a device switcher.
 *
 * How the responsive preview works: the iframe is rendered at each device's
 * *logical* width/height (so the app inside sees that viewport and fires its
 * real media breakpoints), then visually scaled with a CSS transform to fit
 * the available stage. Switching device changes the iframe's width/height
 * attributes — the app reflows for real; it does not reload.
 *
 * The iframe is lazy-mounted on click so the ~6MB web bundle (and the free-tier
 * backend cold start) isn't paid for on every page visit.
 */

const DEVICES = {
  mobile: { label: "Mobile", w: 390, h: 844 },
  tablet: { label: "Tablet", w: 834, h: 1112 },
  desktop: { label: "Desktop", w: 1440, h: 900 },
} as const;

type DeviceKey = keyof typeof DEVICES;

const CHROME_H = 40; // window title bar height
const PAD = 28; // breathing room inside the stage

export default function StyleZoneDemo({
  appUrl,
  password,
  accounts,
}: {
  appUrl: string;
  password: string;
  accounts: { role: string; email: string }[];
}) {
  const [device, setDevice] = useState<DeviceKey>("mobile");
  const [launched, setLaunched] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [avail, setAvail] = useState({ w: 0, h: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setAvail({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const d = DEVICES[device];
  const scaleW = avail.w > 0 ? (avail.w - PAD) / d.w : 1;
  const scaleH = avail.h > 0 ? (avail.h - CHROME_H - PAD) / d.h : 1;
  const scale = Math.max(0.1, Math.min(1, scaleW, scaleH));
  const vw = Math.round(d.w * scale);
  const vh = Math.round(d.h * scale);

  let host = appUrl;
  try {
    host = new URL(appUrl).host;
  } catch {
    /* keep raw */
  }

  return (
    <div>
      {/* Control bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Preview device"
          className="inline-flex rounded-lg border border-line bg-panel p-1 shadow-soft"
        >
          {(Object.keys(DEVICES) as DeviceKey[]).map((key) => {
            const active = key === device;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                onClick={() => setDevice(key)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "bg-paper text-white"
                    : "text-mist hover:text-paper"
                }`}
              >
                <DeviceIcon which={key} className="h-3.5 w-3.5" />
                {DEVICES[key].label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {launched && (
            <button
              onClick={() => setReloadKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-mist transition-colors hover:text-paper"
              title="Reload the app"
            >
              <Refresh className="h-3.5 w-3.5" /> Reload
            </button>
          )}
          <a
            href={appUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue transition-opacity hover:opacity-80"
          >
            Open full app <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        className="relative flex h-[68vh] max-h-[780px] min-h-[460px] items-center justify-center overflow-hidden rounded-2xl border border-line"
        style={{
          background:
            "radial-gradient(120% 120% at 20% 0%, rgba(58,95,217,0.10), transparent 55%), radial-gradient(120% 120% at 90% 100%, rgba(58,95,217,0.06), transparent 55%), #eef1f6",
        }}
      >
        {/* faint grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(24,32,58,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(24,32,58,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {launched ? (
          <div
            className="relative overflow-hidden rounded-xl border border-line-2 bg-panel shadow-tile"
            style={{ width: vw }}
          >
            {/* window chrome */}
            <div
              className="flex items-center gap-2 border-b border-line bg-panel-2 px-3"
              style={{ height: CHROME_H }}
            >
              <span className="flex gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-line-2" />
                <i className="h-2.5 w-2.5 rounded-full bg-line-2" />
                <i className="h-2.5 w-2.5 rounded-full bg-line-2" />
              </span>
              <span className="mx-auto max-w-[70%] truncate rounded-md border border-line bg-panel px-3 py-0.5 font-mono text-[11px] text-mist">
                {host}
              </span>
            </div>
            {/* scaled viewport */}
            <div style={{ width: vw, height: vh }} className="overflow-hidden bg-panel-2">
              <iframe
                key={reloadKey}
                src={appUrl}
                title="StyleZone live app"
                width={d.w}
                height={d.h}
                allow="camera; microphone; geolocation; clipboard-write; encrypted-media"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                  border: 0,
                }}
              />
            </div>
          </div>
        ) : (
          <button
            onClick={() => setLaunched(true)}
            className="group relative flex flex-col items-center gap-4 text-center"
          >
            <span className="btn-secondary flex h-16 w-16 items-center justify-center rounded-full bg-paper text-white transition-transform group-hover:scale-105">
              <Play className="h-6 w-6 translate-x-0.5" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold text-paper">
                Launch live demo
              </span>
              <span className="mt-1 block max-w-xs text-sm text-mist">
                Loads the real app in an embedded window. First load may take a few
                seconds while the free-tier backend wakes up.
              </span>
            </span>
          </button>
        )}
      </div>

      {/* Demo credentials */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-line bg-panel px-4 py-3 shadow-soft">
        <span className="font-mono text-[11px] uppercase tracking-wider text-mist">
          Demo logins
        </span>
        {accounts.map((a) => (
          <Cred key={a.email} label={a.role} value={a.email} />
        ))}
        <Cred label="password" value={password} />
        <span className="text-xs text-mist">Test data · Stripe in test mode.</span>
      </div>
    </div>
  );
}

function Cred({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex items-center gap-2 text-sm transition-colors hover:text-blue"
      title={`Copy ${label}`}
    >
      <span className="text-mist">{label}:</span>
      <span className="rounded-md border border-line bg-panel-2 px-2 py-0.5 font-mono text-[13px] text-paper">
        {value}
      </span>
      <span className="font-mono text-[11px] text-mist">{copied ? "copied" : "copy"}</span>
    </button>
  );
}

/* — icons (kept local so this component is self-contained) — */

function DeviceIcon({ which, className }: { which: DeviceKey; className?: string }) {
  if (which === "mobile")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="7" y="2" width="10" height="20" rx="2.5" />
        <line x1="11" y1="18.5" x2="13" y2="18.5" />
      </svg>
    );
  if (which === "tablet")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="5" y="2.5" width="14" height="19" rx="2" />
        <line x1="11" y1="18.5" x2="13" y2="18.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.6" />
      <line x1="8" y1="20.5" x2="16" y2="20.5" />
      <line x1="12" y1="16.5" x2="12" y2="20.5" />
    </svg>
  );
}

function Play({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function Refresh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v5h-5" />
    </svg>
  );
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
