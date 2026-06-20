// Lightweight CSS ambient backdrop for the top of the page (the 3D chip is the
// only WebGL on the hero). Cool radial glow + faint grid, fading into the page.
export default function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[135vh] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 80% at 50% -12%, rgba(79,139,255,0.16), transparent 62%), radial-gradient(95% 70% at 78% -6%, rgba(79,139,255,0.20), transparent 68%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "62px 62px",
          maskImage: "radial-gradient(110% 60% at 50% 0%, #000 35%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(110% 60% at 50% 0%, #000 35%, transparent 78%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(5,8,15,0) 62%, #05080f 100%)" }}
      />
    </div>
  );
}
