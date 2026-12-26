import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) } as const;
export const easeInOut = { ...clamp, easing: Easing.inOut(Easing.cubic) } as const;
export const easeSoft = { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) } as const;

export const useSpr = (delay = 0, config?: { damping?: number; stiffness?: number; mass?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 140, mass: 0.9, ...config } });
};

export const useSprSoft = (delay = 0) => useSpr(delay, { damping: 20, stiffness: 110, mass: 1 });
export const useSprSnap = (delay = 0) => useSpr(delay, { damping: 14, stiffness: 180, mass: 0.8 });
export const useSprBounce = (delay = 0) => useSpr(delay, { damping: 10, stiffness: 160, mass: 0.9 });

export const lerp = (frame: number, a: number, b: number, from = 0, to = 1, extra?: object) =>
  interpolate(frame, [a, b], [from, to], { ...clamp, ...extra });

export const reveal = (frame: number, start: number, dur = 12) => {
  const p = lerp(frame, start, start + dur, 0, 1, { easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return { opacity: p, y: (1 - p) * 36, blur: (1 - p) * 10, scale: 0.96 + p * 0.04, p };
};

export const stagger = (i: number, base = 0, step = 4) => base + i * step;

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.045 }) => {
  const frame = useCurrentFrame();
  const id = `g${frame % 3}`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity }}>
      <svg width="100%" height="100%">
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" seed={frame % 5} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ strength?: number; color?: string }> = ({ strength = 0.45, color = "#000" }) => (
  <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse 70% 70% at 50% 45%, transparent 30%, ${color} 100%)`, opacity: strength }} />
);

export const GlowOrb: React.FC<{ x: number; y: number; size: number; color: string; blur?: number; opacity?: number }> = ({ x, y, size, color, blur = 120, opacity = 0.7 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const dx = Math.sin(frame / 50) * 18;
  const dy = Math.cos(frame / 60) * 14;
  return (
    <div style={{ position: "absolute", left: width * x - size / 2 + dx, top: height * y - size / 2 + dy, width: size, height: size, borderRadius: "50%", background: color, filter: `blur(${blur}px)`, opacity }} />
  );
};

export const ShineSweep: React.FC<{ delay?: number; width?: number; color?: string }> = ({ delay = 0, width = 120, color = "rgba(255,255,255,0.35)" }) => {
  const frame = useCurrentFrame();
  const { width: W } = useVideoConfig();
  const x = lerp(frame, delay, delay + 20, -width, W + width, { easing: Easing.bezier(0.22, 1, 0.36, 1) });
  return <div style={{ position: "absolute", top: 0, bottom: 0, left: x, width, background: `linear-gradient(90deg, transparent, ${color}, transparent)`, transform: "skewX(-18deg)", pointerEvents: "none" }} />;
};
