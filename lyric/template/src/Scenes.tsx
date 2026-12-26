import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { config } from "./config";
import { display, mono, soft } from "./fonts";
import { Walk } from "./Walk";

const c = config.colors;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Fade: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useCurrentFrame() / 30;
  const o = Math.min(interpolate(t, [a, a + 1], [0, 1], clamp), interpolate(t, [b - 0.8, b], [1, 0], clamp));
  if (o <= 0) return null;
  return <AbsoluteFill style={{ opacity: o, transform: `translateY(${(1 - o) * 30}px)`, alignItems: "center", justifyContent: "center", paddingBottom: 170, color: c.text, textAlign: "center" }}>{children}</AbsoluteFill>;
};

export const Scenes: React.FC = () => {
  return (
    <AbsoluteFill>
      <Fade a={0} b={config.textStart + 0.3}>
        <div style={{ fontFamily: display, fontStyle: "italic", fontWeight: 700, fontSize: 128 }}>{config.title}</div>
        <div style={{ fontFamily: mono, fontSize: 34, marginTop: 34, letterSpacing: "0.2em" }}>{config.artist}</div>
      </Fade>
      <Walk />
      <Fade a={config.textEnd} b={config.end + 2}>
        <div style={{ fontFamily: soft, fontSize: 44, opacity: 0.8 }}>Generated with</div>
        <div style={{ fontFamily: display, fontStyle: "italic", fontWeight: 700, fontSize: 140, margin: "14px 0" }}>Kinetik-Forge</div>
        <div style={{ fontFamily: mono, fontSize: 40, letterSpacing: "0.2em" }}>By Farel Dev</div>
      </Fade>
    </AbsoluteFill>
  );
};
