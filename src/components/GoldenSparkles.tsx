"use client";

import type { CSSProperties } from "react";

const SPARKLES = [
  { id: 1, tx: "-120px", ty: "-95px", color: "#fbbf24", delay: "0ms", size: 12 },
  { id: 2, tx: "-75px", ty: "-135px", color: "#f59e0b", delay: "40ms", size: 9 },
  { id: 3, tx: "-25px", ty: "-145px", color: "#fde68a", delay: "70ms", size: 14 },
  { id: 4, tx: "35px", ty: "-140px", color: "#fbbf24", delay: "20ms", size: 10 },
  { id: 5, tx: "90px", ty: "-115px", color: "#34d399", delay: "60ms", size: 12 },
  { id: 6, tx: "135px", ty: "-70px", color: "#fbbf24", delay: "90ms", size: 11 },
  { id: 7, tx: "-145px", ty: "-30px", color: "#ef4444", delay: "50ms", size: 10 },
  { id: 8, tx: "145px", ty: "-15px", color: "#fde68a", delay: "30ms", size: 13 },
  { id: 9, tx: "-110px", ty: "55px", color: "#fbbf24", delay: "80ms", size: 11 },
  { id: 10, tx: "-55px", ty: "85px", color: "#34d399", delay: "110ms", size: 9 },
  { id: 11, tx: "60px", ty: "80px", color: "#f59e0b", delay: "45ms", size: 12 },
  { id: 12, tx: "115px", ty: "45px", color: "#ef4444", delay: "95ms", size: 10 },
  { id: 13, tx: "0px", ty: "-105px", color: "#fffbeb", delay: "15ms", size: 15 },
  { id: 14, tx: "-90px", ty: "-65px", color: "#fde68a", delay: "120ms", size: 8 },
  { id: 15, tx: "85px", ty: "-65px", color: "#fbbf24", delay: "100ms", size: 9 },
];

export function GoldenSparkles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      {SPARKLES.map((s) => (
        <span
          key={s.id}
          className="sparkle-particle absolute select-none"
          style={
            {
              "--tx": s.tx,
              "--ty": s.ty,
              color: s.color,
              fontSize: `${s.size}px`,
              animationDelay: s.delay,
              textShadow: `0 0 10px ${s.color}`,
            } as CSSProperties
          }
        >
          ✦
        </span>
      ))}
    </div>
  );
}
