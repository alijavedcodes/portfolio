"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Soft "AI orchestration" node grid: glossy 3D tiles, a faint connecting mesh,
// fixed navy accent nodes, and live connections that draw node-to-node (the
// connected nodes light up) — a small network that keeps wiring itself.
// Pure CSS + SVG — no video, no 3D engine.

const COLS = 5;
const ROWS = 5;
const ACTIVE = new Set(["1,0", "3,2", "3,4", "0,4", "2,1"]);

// entrance: every tile spawns from ONE shared point (left side, ~25% down) and
// floats in, crossing behind the hero text, to its grid slot.
const GRAPH_PX = 440;
const ORIGIN = { x: -360, y: -30 };

const cx = (c: number) => ((c + 0.5) / COLS) * 100;
const cy = (r: number) => ((r + 0.5) / ROWS) * 100;

type Cell = [number, number];
type Edge = { id: number; a: Cell; b: Cell };

function neighbors([c, r]: Cell): Cell[] {
  const out: Cell[] = [];
  if (c > 0) out.push([c - 1, r]);
  if (c < COLS - 1) out.push([c + 1, r]);
  if (r > 0) out.push([c, r - 1]);
  if (r < ROWS - 1) out.push([c, r + 1]);
  return out;
}
const key = (c: Cell) => `${c[0]},${c[1]}`;

const STATIC_ROUTE: Cell[] = [[1, 0], [1, 2], [3, 2], [3, 4], [0, 4]];
const MAX_EDGES = 6;

export default function NodeGraph() {
  const reduce = useReducedMotion();
  const [edges, setEdges] = useState<Edge[]>([]);
  const walk = useRef<{ prev: Cell; cur: Cell; id: number }>({
    prev: [0, 4],
    cur: [1, 4],
    id: 0,
  });

  // keep adding connections, node to node
  useEffect(() => {
    if (reduce) return;
    const tick = () => {
      const w = walk.current;
      const opts = neighbors(w.cur).filter((n) => key(n) !== key(w.prev));
      const pool = opts.length ? opts : neighbors(w.cur);
      const next = pool[Math.floor(Math.random() * pool.length)];
      const edge: Edge = { id: w.id++, a: w.cur, b: next };
      w.prev = w.cur;
      w.cur = next;
      setEdges((e) => [...e, edge].slice(-MAX_EDGES));
    };
    tick();
    const iv = setInterval(tick, 850);
    return () => clearInterval(iv);
  }, [reduce]);

  // which nodes are "connected" right now → light them up (the 2 most recent edges)
  const lit = new Set<string>();
  edges.slice(-2).forEach((e) => {
    lit.add(key(e.a));
    lit.add(key(e.b));
  });

  // faint mesh
  const mesh: string[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) mesh.push(`M ${cx(c)} ${cy(r)} L ${cx(c + 1)} ${cy(r)}`);
      if (r < ROWS - 1) mesh.push(`M ${cx(c)} ${cy(r)} L ${cx(c)} ${cy(r + 1)}`);
    }
  }

  return (
    <div className="relative ml-auto aspect-square w-full max-w-[440px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {mesh.map((d, i) => (
          <path key={i} d={d} stroke="var(--color-line-2)" strokeWidth={0.5} fill="none" />
        ))}

        {reduce ? (
          <polyline
            points={STATIC_ROUTE.map((c) => `${cx(c[0])},${cy(c[1])}`).join(" ")}
            stroke="var(--color-navy)"
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <AnimatePresence>
            {edges.map((e) => (
              <motion.line
                key={e.id}
                x1={cx(e.a[0])}
                y1={cy(e.a[1])}
                x2={cx(e.b[0])}
                y2={cy(e.b[1])}
                stroke="var(--color-navy)"
                strokeWidth={1.6}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                exit={{ opacity: 0 }}
                transition={{
                  pathLength: { duration: 0.55, ease: "easeOut" },
                  opacity: { duration: 0.35 },
                }}
              />
            ))}
          </AnimatePresence>
        )}
      </svg>

      {/* glossy 3D tiles: float in from the left, settle, and light up when connected */}
      {Array.from({ length: ROWS }).map((_, r) =>
        Array.from({ length: COLS }).map((__, c) => {
          const active = ACTIVE.has(`${c},${r}`);
          const isLit = lit.has(`${c},${r}`);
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
              {/* base tile */}
              <div
                className="absolute inset-[16%] rounded-[28%]"
                style={{
                  background: active
                    ? "linear-gradient(150deg,#33426e 0%,#1a2444 55%,#121a35 100%)"
                    : "linear-gradient(150deg,#ffffff 0%,#eef1f6 55%,#dde3ec 100%)",
                  boxShadow: active
                    ? "inset 0 1.5px 1px rgba(255,255,255,0.30), inset 0 -3px 5px rgba(0,0,0,0.38), 0 5px 12px rgba(20,30,60,0.30), 0 16px 32px rgba(20,30,60,0.22)"
                    : "inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(20,30,60,0.09), 0 5px 12px rgba(20,30,60,0.14), 0 16px 32px rgba(20,30,60,0.11)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-[28%]"
                  style={{
                    background: active
                      ? "radial-gradient(58% 46% at 32% 24%, rgba(255,255,255,0.22), transparent 72%)"
                      : "radial-gradient(58% 46% at 32% 24%, rgba(255,255,255,0.9), transparent 70%)",
                  }}
                />
              </div>
              {/* "connected" overlay — fades the node to the same navy as the hubs */}
              <div
                className="absolute inset-[16%] rounded-[28%] transition-opacity duration-700"
                style={{
                  opacity: active || !isLit ? 0 : 1,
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
