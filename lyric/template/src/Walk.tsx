import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { config } from "./config";
import { display } from "./fonts";
import teks from "./teks.json";

// Waktu (detik) bagian teks: setelah judul, sebelum penutup.
const START = config.textStart, END = config.textEnd;
const STEP = (END - START) / teks.length;
const spots = teks.map((_, i) => ({ x: i % 2 ? 620 : -620, y: ((i % 3) - 1) * 180, z: -i * 1500, ry: i % 2 ? -24 : 24 }));
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Walk: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const o = Math.min(interpolate(t, [START, START + 0.8], [0, 1], clamp), interpolate(t, [END - 0.6, END], [1, 0], clamp));
  if (o <= 0) return null;
  const i = Math.max(0, Math.min(teks.length - 1, Math.floor((t - START) / STEP)));
  const a = spots[Math.max(0, i - 1)], b = spots[i];
  const p = ease(Math.max(0, Math.min(1, (t - START - i * STEP) / 1.4)));
  const mix = (k: "x" | "y" | "z" | "ry") => a[k] + (b[k] - a[k]) * p;
  const push = (t - START - i * STEP) * 25;
  return (
    <AbsoluteFill style={{ perspective: 1400, opacity: o, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: "44%", transformStyle: "preserve-3d",
        transform: `translateZ(${push}px) rotateX(${Math.sin(t / 3) * 2}deg) rotateY(${-mix("ry") + Math.sin(t / 2) * 3}deg) translate3d(${-mix("x")}px, ${-mix("y")}px, ${-mix("z")}px)` }}>
        {teks.map((line, n) => {
          const s = spots[n];
          const near = n === i ? p : n === i - 1 ? 1 - p : 0;
          if (n < i - 1 || n > i + 2) return null;
          return (
            <div key={n} style={{ position: "absolute", width: 1100, marginLeft: -550, marginTop: -130, textAlign: "center",
              transform: `translate3d(${s.x}px, ${s.y}px, ${s.z}px) rotateY(${s.ry}deg)`,
              fontFamily: display, fontWeight: 700, fontSize: 104, lineHeight: 1.18, color: config.colors.text,
              opacity: n < i ? 1 - p : 0.18 + 0.82 * near, textShadow: "0 10px 34px #000a" }}>
              {line.split(" ").map((w, k) => (
                <span key={k} style={{ color: w.startsWith("*") ? "#FFD66B" : undefined, fontStyle: w.startsWith("*") ? "italic" : undefined }}>{w.replace(/\*/g, "")} </span>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
