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
            "radial-gradient(85% 55% at 45% -5%, rgba(91,140,255,0.20), transparent 70%), radial-gradient(55% 45% at 85% 5%, rgba(165,133,255,0.18), transparent 70%)",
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
        style={{ background: "linear-gradient(180deg, rgba(8,10,16,0) 62%, #080a10 100%)" }}
      />
    </div>
  );
}
