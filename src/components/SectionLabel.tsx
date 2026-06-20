export default function SectionLabel({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
        style={{ boxShadow: "0 0 12px rgba(91,140,255,0.7)" }}
      />
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-mist">
        {title}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
    </div>
  );
}
