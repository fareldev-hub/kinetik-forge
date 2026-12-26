import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type Shot = {
  at: number;
  x?: number;
  y?: number;
  zoom?: number;
  rot?: number;
  rx?: number;
  ry?: number;
  dur?: number;
};

const num = (v: number | undefined, d: number) => (typeof v === "number" ? v : d);

export const useCam = (shots?: Shot[]) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const list = (shots && shots.length ? [...shots] : [{ at: 0 }]).sort((a, b) => a.at - b.at);
  const t = frame / fps;
  const seg = (i: number) => {
    const a = list[Math.max(0, Math.min(i, list.length - 1))];
    const b = list[Math.max(0, Math.min(i + 1, list.length - 1))];
    return { a, b };
  };
  let idx = 0;
  for (let i = 0; i < list.length - 1; i++) if (t >= list[i].at) idx = i;
  const { a, b } = seg(idx);
  const span = Math.max(0.001, (a.dur ?? Math.max(0.001, b.at - a.at)) || 0.8);
  const p = interpolate(t, [a.at, a.at + span], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const v = (k: keyof Shot, d: number) => interpolate(p, [0, 1], [num(a[k] as number, d), num(b[k] as number, num(a[k] as number, d))]);
  const zoom = v("zoom", 1);
  const x = v("x", 0) * width;
  const y = v("y", 0) * height;
  const rot = v("rot", 0);
  const rx = v("rx", 0);
  const ry = v("ry", 0);
  return { x, y, zoom, rot, rx, ry };
};

export const Cam: React.FC<{ shots?: Shot[]; children: React.ReactNode; style?: React.CSSProperties }> = ({ shots, children, style }) => {
  const { width, height } = useVideoConfig();
  const { x, y, zoom, rot, rx, ry } = useCam(shots);
  return (
    <AbsoluteFill style={{ perspective: Math.max(width, height) * 1.2, ...style }}>
      <AbsoluteFill style={{ transform: `translate(${-x}px, ${-y}px) scale(${zoom}) rotate(${rot}deg) rotateX(${rx}deg) rotateY(${ry}deg)`, transformOrigin: "50% 50%" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const AutoCam: React.FC<{ children: React.ReactNode; intensity?: number; style?: React.CSSProperties }> = ({ children, intensity = 1, style }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const x = Math.sin(t * 0.35) * width * 0.008 * intensity;
  const y = Math.cos(t * 0.28) * height * 0.008 * intensity;
  const zoom = 1 + Math.sin(t * 0.22) * 0.012 * intensity;
  const rot = Math.sin(t * 0.18) * 0.25 * intensity;
  return (
    <AbsoluteFill style={{ perspective: Math.max(width, height) * 1.2, ...style }}>
      <AbsoluteFill style={{ transform: `translate(${-x}px, ${-y}px) scale(${zoom}) rotate(${rot}deg)`, transformOrigin: "50% 50%" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
