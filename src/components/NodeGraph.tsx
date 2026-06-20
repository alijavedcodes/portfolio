"use client";

import { motion } from "motion/react";

// A soft "AI orchestration" node grid: rounded tiles with subtle shadows, a faint
// connecting mesh, and a bold navy route through the active (navy) nodes.
// Pure CSS + SVG — no video, no 3D.

const COLS = 5;
const ROWS = 5;

// active (navy) nodes + the orthogonal route between them (each step shares a row or col)
const ROUTE: [number, number][] = [
  [1, 0],
  [1, 2],
  [3, 2],
  [3, 4],
  [0, 4],
];
const ACTIVE = new Set(["1,0", "3,2", "3,4", "0,4", "2,1"]);

const cx = (c: number) => ((c + 0.5) / COLS) * 100;
const cy = (r: number) => ((r + 0.5) / ROWS) * 100;

export default function NodeGraph() {
  // faint mesh: connect each tile to its right & bottom neighbour
  const mesh: string[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) mesh.push(`M ${cx(c)} ${cy(r)} L ${cx(c + 1)} ${cy(r)}`);
      if (r < ROWS - 1) mesh.push(`M ${cx(c)} ${cy(r)} L ${cx(c)} ${cy(r + 1)}`);
    }
  }
  const routeD = ROUTE.map((p, i) => `${i === 0 ? "M" : "L"} ${cx(p[0])} ${cy(p[1])}`).join(" ");

  return (
    <div className="relative ml-auto aspect-square w-full max-w-[440px]">
      {/* connector layer */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {/* faint mesh */}
        {mesh.map((d, i) => (
          <path key={i} d={d} stroke="var(--color-line-2)" strokeWidth={0.5} fill="none" />
        ))}
        {/* bold animated route */}
        <motion.path
          d={routeD}
          stroke="var(--color-navy)"
          strokeWidth={1.4}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.6 }}
        />
      </svg>

      {/* tiles */}
      {Array.from({ length: ROWS }).map((_, r) =>
        Array.from({ length: COLS }).map((__, c) => {
          const active = ACTIVE.has(`${c},${r}`);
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
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: (r + c) * 0.04, ease: [0.22, 1, 0.36, 1] }}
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
                {/* glossy specular highlight */}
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
