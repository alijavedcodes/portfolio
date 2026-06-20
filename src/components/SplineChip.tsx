"use client";

import { Suspense, lazy, useState } from "react";

// Paste your published Spline scene URL here (ends in .splinecode).
// In Spline: Export → "Code (React)" / "Public URL" → copy the .splinecode link.
// While empty, the hero just shows the ambient background (no placeholder chip).
export const SPLINE_SCENE = "";

const Spline = lazy(() => import("@splinetool/react-spline"));

export default function SplineChip() {
  const [loaded, setLoaded] = useState(false);

  if (!SPLINE_SCENE) return null;

  return (
    <div className="absolute inset-0">
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-line-2 border-t-blue" />
        </div>
      )}
      <Suspense fallback={null}>
        <Spline
          scene={SPLINE_SCENE}
          onLoad={() => setLoaded(true)}
          style={{ width: "100%", height: "100%" }}
        />
      </Suspense>
    </div>
  );
}
