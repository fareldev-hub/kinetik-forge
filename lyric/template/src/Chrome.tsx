import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { config } from "./config";
import { display, mono } from "./fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const c = config.colors;
  const t = frame;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 18%, ${c.top}, ${c.bottom} 85%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 20% 30%, #ffffff10 0%, transparent 35%), radial-gradient(circle at 80% 70%, #ffffff0d 0%, transparent 30%)" }} />
      <div style={{
        position: "absolute", top: height * 0.3, left: width * 0.9 - ((t * 1.4) % (width * 1.8)),
        fontFamily: display, fontWeight: 700, fontSize: Math.min(width, height) * 0.26, whiteSpace: "nowrap",
        color: c.text, opacity: 0.06, transform: "rotate(-3deg)",
        textShadow: `0 0 60px ${c.accent}55`,
      }}>{config.backdrop}</div>
      <div style={{ position: "absolute", left: width * 0.5 - 420, top: height * 0.2 - 220, width: 840, height: 440, borderRadius: "50%", background: `radial-gradient(closest-side, ${c.accent}, transparent)`, opacity: 0.3 + Math.sin(t / 30) * 0.04 }} />
      {Array.from({ length: 90 }, (_, i) => {
        const r = 2 + random(`r${i}`) * 4;
        const y = (random(`y${i}`) * height + t * (0.35 + random(`v${i}`))) % height;
        const x = random(`x${i}`) * width + Math.sin((t + i * 20) / 40) * 14;
        const tw = 0.12 + ((Math.sin((t + i * 13) / 18) + 1) / 2) * 0.35;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: r, background: c.text, opacity: tw, boxShadow: `0 0 ${r * 3}px ${c.text}66` }} />;
      })}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 0%, ${c.bottom}44 100%)` }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(0,0,0,0.45) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

const time = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export const Player: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const c = config.colors;
  const unit = Math.min(width, height);
  const u = unit / 1080;
  const now = config.musicStart + frame / fps;
  const w = Math.min(width * 0.86, 920 * u);
  const enter = interpolate(frame, [0, 18], [30, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const op = interpolate(frame, [0, 12], [0, 1], clamp);
  return (
    <div style={{
      position: "absolute", left: (width - w) / 2, width: w, bottom: height > width ? 270 : 40 * u,
      display: "flex", alignItems: "center", gap: 22 * u, padding: 18 * u, boxSizing: "border-box",
      background: "linear-gradient(180deg, rgba(35,8,14,0.78), rgba(18,3,7,0.72))", border: "1px solid rgba(246,233,220,0.16)", borderRadius: 24 * u, color: c.text,
      boxShadow: `0 20px 50px #0008, 0 0 0 1px ${c.accent}22`, 
      transform: `translateY(${enter}px)`, opacity: op,
    }}>
      <div style={{ width: 90 * u, height: 90 * u, borderRadius: 14 * u, overflow: "hidden", background: `linear-gradient(135deg, ${c.accent}, ${c.top})`, flexShrink: 0, boxShadow: `0 10px 24px ${c.accent}55` }}>
        {config.cover ? <Img src={staticFile(config.cover)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 * u }}>♪</div>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: display, fontStyle: "italic", fontWeight: 700, fontSize: 34 * u, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{config.title}</div>
        <div style={{ fontFamily: mono, fontSize: 26 * u, opacity: 0.65 }}>{config.artist}</div>
        <div style={{ height: 5 * u, background: "rgba(246,233,220,0.18)", marginTop: 10 * u, borderRadius: 9, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${Math.min(1, now / config.songLength) * 100}%`, background: `linear-gradient(90deg, ${c.accent}, ${c.text})`, borderRadius: 9, boxShadow: `0 0 12px ${c.accent}` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 18 * u, opacity: 0.6, marginTop: 4 }}>
          <span>{time(now)}</span><span>{time(config.songLength)}</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 * u, height: 60 * u }}>
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} style={{ width: 5 * u, height: (8 + Math.abs(Math.sin(frame / 5 + i * 0.7) * Math.sin(i * 0.4 + frame / 11)) * 52) * u, background: `linear-gradient(180deg, ${c.text}, ${c.accent})`, opacity: 0.75, borderRadius: 3, boxShadow: `0 0 8px ${c.accent}55` }} />
        ))}
      </div>
    </div>
  );
};
