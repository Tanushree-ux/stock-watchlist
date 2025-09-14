import React from "react";

export default function LineChart({ points = [], compact = false }) {
  if (!points || points.length === 0) return null;
  const w = compact ? 120 : 320;
  const h = compact ? 36 : 100;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const normalize = p => ((p - min) / (max - min || 1)) * (h - 6) + 3;
  const step = w / (points.length - 1);
  const d = points.map((p, i) => `${i*step},${h - normalize(p)}`).join(" ");

  return (
    <svg className="spark" width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <polyline fill="none" stroke="#0ea5a4" strokeWidth={compact ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round" points={d} />
    </svg>
  );
}
