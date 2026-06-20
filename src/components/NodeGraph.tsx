"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Soft "AI orchestration" node grid: glossy 3D tiles that float in, a faint mesh
// that fades in, then connectivity — a single line slowly travels a random path
// and activates each node as it reaches it, holds, disappears, and repeats.
// Pure CSS + SVG — no video, no 3D engine.

const COLS = 5;
const ROWS = 5;

const GRAPH_PX = 440;
const ORIGIN = { x: -360, y: -30 };

const GRID_BASE = 1.9; // s — grid starts forming after the nodes are placed
const GRID_SPREAD = 1.2; // s — window over which the grid spreads outward
const CONNECT_START = 3500; // ms — activation starts after the grid has formed
const SEG = 0.8; // seconds the line takes to travel one node→node segment
const HOLD = 900; // ms the finished path lingers
const GAP = 900; // ms of empty before the next path

const cx = (c: number) => ((c + 0.5) / COLS) * 100;
const cy = (r: number) => ((r + 0.5) / ROWS) * 100;

type Cell = [number, number];
const key = (c: Cell) => `${c[0]},${c[1]}`;

function neighbors([c, r]: Cell): Cell[] {
  const out: Cell[] = [];
  if (c > 0) out.push([c - 1, r]);
  if (c < COLS - 1) out.push([c + 1, r]);
  if (r > 0) out.push([c, r - 1]);
  if (r < ROWS - 1) out.push([c, r + 1]);
  return out;
}
function randomCell(): Cell {
  return [Math.floor(Math.random() * COLS), Math.floor(Math.random() * ROWS)];
}
// self-avoiding random walk → a path connecting `len` nodes
function generatePath(len: number): Cell[] {
  const start = randomCell();
  const path: Cell[] = [start];
  const seen = new Set([key(start)]);
  while (path.length < len) {
    const opts = neighbors(path[path.length - 1]).filter((n) => !seen.has(key(n)));
    if (!opts.length) break;
    const nx = opts[Math.floor(Math.random() * opts.length)];
    path.push(nx);
    seen.add(key(nx));
  }
  return path;
}
const pathD = (cells: Cell[]) =>
  cells.map((c, i) => `${i ? "L" : "M"} ${cx(c[0])} ${cy(c[1])}`).join(" ");

const STATIC_ROUTE: Cell[] = [[1, 0], [1, 2], [3, 2], [3, 4], [0, 4]];

export default function NodeGraph() {
  const reduce = useReducedMotion();
  const [path, setPath] = useState<{ id: number; cells: Cell[]; dur: number } | null>(null);
  const [lit, setLit] = useState<Set<string>>(new Set());
  const [visible, setVisible] = useState(true);
  const idRef = useRef(0);
  const boxRef = useRef<HTMLDivElement>(null);

  // pause the loop when scrolled off-screen (don't steal frames during scroll)
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !visible) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const after = (fn: () => void, ms: number) => {
      timers.push(setTimeout(() => !cancelled && fn(), ms));
    };
    const cycle = () => {
      if (cancelled) return;
      const cells = generatePath(3 + Math.floor(Math.random() * 6)); // 3–8 nodes
      const K = cells.length;
      const dur = (K - 1) * SEG; // seconds for the whole path
      setPath({ id: idRef.current++, cells, dur });
      setLit(new Set([key(cells[0])])); // first node lights as the line starts
      for (let i = 1; i < K; i++) {
        after(() => setLit((prev) => new Set(prev).add(key(cells[i]))), i * SEG * 1000);
      }
      after(() => {
        setPath(null); // line fades, nodes fade back to white
        setLit(new Set());
      }, dur * 1000 + HOLD);
      after(cycle, dur * 1000 + HOLD + GAP);
    };
    after(cycle, CONNECT_START);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reduce, visible]);

  const litSet = reduce ? new Set(STATIC_ROUTE.map(key)) : lit;

  // grid segments, each delayed by distance from centre → spreads outward
  const mesh: { d: string; delay: number }[] = [];
  const addSeg = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dist = Math.hypot(mx - 50, my - 50) / 70.7; // 0 (centre) → 1 (corner)
    mesh.push({ d: `M ${x1} ${y1} L ${x2} ${y2}`, delay: GRID_BASE + dist * GRID_SPREAD });
  };
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) addSeg(cx(c), cy(r), cx(c + 1), cy(r));
      if (r < ROWS - 1) addSeg(cx(c), cy(r), cx(c), cy(r + 1));
    }
  }

  return (
    <div ref={boxRef} className="relative ml-auto aspect-square w-full max-w-[440px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {/* faint mesh — spreads outward from the centre after nodes are placed */}
        {mesh.map((m, i) =>
          reduce ? (
            <path key={i} d={m.d} stroke="var(--color-line-2)" strokeWidth={0.5} fill="none" />
          ) : (
            <motion.path
              key={i}
              d={m.d}
              stroke="var(--color-line-2)"
              strokeWidth={0.5}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: m.delay, duration: 0.5, ease: "easeOut" }}
            />
          )
        )}

        {reduce ? (
          <polyline
            points={STATIC_ROUTE.map((c) => `${cx(c[0])},${cy(c[1])}`).join(" ")}
            stroke="var(--color-navy)"
            strokeWidth={1.6}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <AnimatePresence>
            {path && (
              <motion.path
                key={path.id}
                d={pathD(path.cells)}
                stroke="var(--color-navy)"
                strokeWidth={1.6}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  pathLength: { duration: path.dur, ease: "linear" },
                  opacity: { duration: 0.6 },
                }}
              />
            )}
          </AnimatePresence>
        )}
      </svg>

      {/* glossy 3D tiles: float in, settle, then light up as the line reaches them */}
      {Array.from({ length: ROWS }).map((_, r) =>
        Array.from({ length: COLS }).map((__, c) => {
          const isLit = litSet.has(`${c},${r}`);
          const tileX = ((c + 0.5) / COLS) * GRAPH_PX;
          const tileY = ((r + 0.5) / ROWS) * GRAPH_PX;
          return (
            <motion.div
              key={`${c},${r}`}
              className="absolute"
              style={{
                left: `${(c / COLS) * 100}%`,
                top: `${(r / ROWS) * 100}%`,
                width: `${(1 / COLS) * 100}%`,
                height: `${(1 / ROWS) * 100}%`,
              }}
              initial={{ opacity: 0, x: ORIGIN.x - tileX, y: ORIGIN.y - tileY, scale: 0.35 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{
                duration: 1.6,
                delay: 0.2 + (r + c) * 0.09,
                ease: [0.16, 1, 0.3, 1],
                opacity: { duration: 0.5, delay: 0.2 + (r + c) * 0.09 },
              }}
            >
              {/* base tile — all white */}
              <div
                className="absolute inset-[16%] rounded-[28%]"
                style={{
                  background: "linear-gradient(150deg,#ffffff 0%,#eef1f6 55%,#dde3ec 100%)",
                  boxShadow:
                    "inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(20,30,60,0.09), 0 5px 12px rgba(20,30,60,0.14), 0 16px 32px rgba(20,30,60,0.11)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-[28%]"
                  style={{
                    background: "radial-gradient(58% 46% at 32% 24%, rgba(255,255,255,0.9), transparent 70%)",
                  }}
                />
              </div>
              {/* "connected" overlay — turns navy the moment the line reaches it */}
              <div
                className="absolute inset-[16%] rounded-[28%] transition-opacity duration-300"
                style={{
                  opacity: isLit ? 1 : 0,
                  background: "linear-gradient(150deg,#33426e 0%,#1a2444 55%,#121a35 100%)",
                  boxShadow:
                    "inset 0 1.5px 1px rgba(255,255,255,0.30), inset 0 -3px 5px rgba(0,0,0,0.38), 0 5px 12px rgba(20,30,60,0.30), 0 16px 32px rgba(20,30,60,0.22)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-[28%]"
                  style={{
                    background: "radial-gradient(58% 46% at 32% 24%, rgba(255,255,255,0.22), transparent 72%)",
                  }}
                />
              </div>
            </motion.div>
          );
        })
      )}
    </div>
  );
}
