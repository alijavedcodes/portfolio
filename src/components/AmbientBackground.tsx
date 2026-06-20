// Subtle light backdrop for the top of the page: a soft white wash and a very
// faint grid that fades out — keeps the Madde-style clean, airy feel.
export default function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[130vh] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 50% -10%, #ffffff 0%, rgba(255,255,255,0) 55%), radial-gradient(80% 50% at 85% 0%, rgba(58,95,217,0.06), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(24,32,58,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(24,32,58,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(100% 55% at 50% 0%, #000 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(100% 55% at 50% 0%, #000 30%, transparent 78%)",
        }}
      />
    </div>
  );
}
