"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

// Soft "AI orchestration" node grid: glossy 3D tiles, a faint connecting mesh,
// fixed navy accent nodes, and a glowing pulse that roams the grid edge-to-edge.
// Entrance (mode B): all tiles arrive as one horizontal line, then spread into the grid.

const COLS = 5;
const ROWS = 5;
const N = COLS * ROWS;
const ACTIVE = new Set(["1,0", "3,2", "3,4", "0,4", "2,1"]);

const GRAPH_PX = 440; // reference container size for the offset math
const SETTLE = 2.7; // seconds until the grid has settled (mesh + pulse start after)

const cx = (c: number) => ((c + 0.5) / COLS) * 100;
const cy = (r: number) => ((r + 0.5) / ROWS) * 100;

type Cell = [number, number];

function neighbors([c, r]: Cell): Cell[] {
  const out: Cell[] = [];
  if (c > 0) out.push([c - 1, r]);
  if (c < COLS - 1) out.push([c + 1, r]);
  if (r > 0) out.push([c, r - 1]);
  if (r < ROWS - 1) out.push([c, r + 1]);
  return out;
}

export default function NodeGraph() {
  const reduce = useReducedMotion();
  const trailRef = useRef<SVGPolylineElement>(null);
  const headRef = useRef<SVGGElement>(null);

  const mesh: string[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) mesh.push(`M ${cx(c)} ${cy(r)} L ${cx(c + 1)} ${cy(r)}`);
      if (r < ROWS - 1) mesh.push(`M ${cx(c)} ${cy(r)} L ${cx(c)} ${cy(r + 1)}`);
    }
  }

  // roaming pulse — random walk along grid edges (starts after the grid settles)
  useEffect(() => {
    if (reduce) return;
    const trail = trailRef.current;
    const head = headRef.current;
    if (!trail || !head) return;

    let prev: Cell = [0, 4];
    let cur: Cell = [1, 4];
    let nxt: Cell = pick(cur, prev);
    let t = 0;
    const DUR = 0.5;
    const MAXLEN = 64;
    const pts: { x: number; y: number }[] = [];
    let raf = 0;
    let last = 0;

    function pick(from: Cell, avoid: Cell): Cell {
      const opts = neighbors(from).filter(([c, r]) => !(c === avoid[0] && r === avoid[1]));
      const pool = opts.length ? opts : neighbors(from);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    const step = (ts: number) => {
      if (!last) last = ts;
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      t += dt / DUR;
      while (t >= 1) {
        t -= 1;
        prev = cur;
        cur = nxt;
        nxt = pick(cur, prev);
      }
      const x = cx(cur[0]) + (cx(nxt[0]) - cx(cur[0])) * t;
      const y = cy(cur[1]) + (cy(nxt[1]) - cy(cur[1])) * t;
      pts.push({ x, y });
      if (pts.length > MAXLEN) pts.shift();
      trail.setAttribute("points", pts.map((p) => `${p.x},${p.y}`).join(" "));
      head.setAttribute("transform", `translate(${x} ${y})`);
      raf = requestAnimationFrame(step);
    };

    const startTimer = setTimeout(() => {
      raf = requestAnimationFrame(step);
    }, SETTLE * 1000 + 100);

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="relative ml-auto aspect-square w-full max-w-[440px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {/* faint mesh — fades in once tiles have settled */}
        <motion.g
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{ delay: SETTLE - 0.2, duration: 0.6 }}
        >
          {mesh.map((d, i) => (
            <path key={i} d={d} stroke="var(--color-line-2)" strokeWidth={0.5} fill="none" />
          ))}
        </motion.g>

        {reduce ? (
          <polyline
            points={[[1, 0], [1, 2], [3, 2], [3, 4], [0, 4]]
              .map(([c, r]) => `${cx(c)},${cy(r)}`)
              .join(" ")}
            stroke="var(--color-navy)"
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: SETTLE, duration: 0.5 }}
          >
            <polyline
              ref={trailRef}
              fill="none"
              stroke="var(--color-navy)"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.85}
            />
            <g ref={headRef}>
              <circle r={2.6} fill="#3a5fd9" opacity={0.18} />
              <circle r={1.4} fill="#3a5fd9" opacity={0.55} />
              <circle r={0.7} fill="#dfe7ff" />
            </g>
          </motion.g>
        )}
      </svg>

      {/* glossy 3D tiles — arrive as one line, then spread into the grid */}
      {Array.from({ length: ROWS }).map((_, r) =>
        Array.from({ length: COLS }).map((__, c) => {
          const active = ACTIVE.has(`${c},${r}`);
          const idx = r * COLS + c;

          // final centre vs. the shared horizontal "line" position (px, reference space)
          const finalX = ((c + 0.5) / COLS) * GRAPH_PX;
          const finalY = ((r + 0.5) / ROWS) * GRAPH_PX;
          const LINE_W = GRAPH_PX * 1.7;
          const lineX = ((idx + 0.5) / N) * LINE_W - (LINE_W - GRAPH_PX) / 2;
          const lineY = GRAPH_PX / 2;
          const offLX = lineX - finalX; // offset to the line slot
          const offLY = lineY - finalY;

          const tile = reduce
            ? {}
            : {
                initial: { opacity: 0, x: offLX - 220, y: offLY, scale: 0.5 },
                animate: { opacity: [0, 1, 1], x: [offLX - 220, offLX, 0], y: [offLY, offLY, 0], scale: [0.5, 0.55, 1] },
                transition: {
                  duration: SETTLE - 0.2,
                  delay: 0.2,
                  times: [0, 0.34, 1],
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                },
              };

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
              {...tile}
            >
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
            </motion.div>
          );
        })
      )}
    </div>
  );
}
