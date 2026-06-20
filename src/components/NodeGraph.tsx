"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Soft "AI orchestration" node grid: glossy 3D tiles that float in, a faint
// mesh that fades in, then one connection at a time — a single line draws a
// random path through a random set of nodes, holds, disappears, repeats.
// Pure CSS + SVG — no video, no 3D engine.

const COLS = 5;
const ROWS = 5;

// entrance: every tile spawns from ONE shared point (left side, ~25% down) and
// floats in, crossing behind the hero text, to its grid slot.
const GRAPH_PX = 440;
const ORIGIN = { x: -360, y: -30 };

// nodes settle ~2.5s in; start the connectivity after that
const CONNECT_START = 2800;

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

// a self-avoiding random walk → a path connecting `len` nodes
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
  const [path, setPath] = useState<{ id: number; cells: Cell[] } | null>(null);
  const idRef = useRef(0);

  // cycle: draw a random path → hold → disappear → gap → repeat (after entrance)
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const cycle = () => {
      if (cancelled) return;
      const cells = generatePath(3 + Math.floor(Math.random() * 5)); // 3–7 nodes
      setPath({ id: idRef.current++, cells });
      timer = setTimeout(() => {
        if (cancelled) return;
        setPath(null); // fade the line + un-light nodes
        timer = setTimeout(cycle, 900); // gap before the next path
      }, 2600); // draw (~1.2s) + hold
    };
    timer = setTimeout(cycle, CONNECT_START);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reduce]);

  const litSet = new Set<string>();
  (reduce ? STATIC_ROUTE : path?.cells ?? []).forEach((c) => litSet.add(key(c)));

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
        {/* faint mesh — fades in */}
        <motion.g
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {mesh.map((d, i) => (
            <path key={i} d={d} stroke="var(--color-line-2)" strokeWidth={0.5} fill="none" />
          ))}
        </motion.g>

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
                  pathLength: { duration: 1.2, ease: "easeInOut" },
                  opacity: { duration: 0.6 },
                }}
              />
            )}
          </AnimatePresence>
        )}
      </svg>

      {/* glossy 3D tiles: float in, settle, then light up when a path connects them */}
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
              {/* "connected" overlay — only the connected node turns navy */}
              <div
                className="absolute inset-[16%] rounded-[28%] transition-opacity duration-500"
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
