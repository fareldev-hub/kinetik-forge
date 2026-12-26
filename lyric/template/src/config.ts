import type { Cue } from "./Sfx";

export type Layout =
  | "clashL" | "clashR" | "track" | "carousel" | "wallL" | "wallR"
  | "focus" | "whipL" | "whipR" | "flat" | "glide" | "climax";

export type Line = {
  at: number;
  layout: Layout;
  text: string;
  words?: number[];
};

export const config = {
  title: "Judul Video",
  artist: "Nama Anda",
  backdrop: "UCAPAN",
  cover: null as string | null,
  music: null as string | null,
  sfx: true,
  sfxVolume: 0.35,
  sfxExtra: [] as Cue[],
  musicStart: 0,
  songLength: 48.6,
  textStart: 8,
  textEnd: 41,
  end: 48.6,
  camera: {
    916: [{ at: 0, zoom: 1.0 }, { at: 48, zoom: 1.04 }],
    169: [{ at: 0, zoom: 1.0 }, { at: 48, zoom: 1.04 }],
    43: [{ at: 0, zoom: 1.0 }, { at: 48, zoom: 1.04 }],
  } as Record<number, { at: number; x?: number; y?: number; zoom?: number; rot?: number; dur?: number }[]>,
  cam3d: {
    strength: 1,
    drift: 1,
  },
  colors: { top: "#123252", bottom: "#050B16", text: "#F6E9DC", accent: "#C4283A" },
  lines: [] as Line[],
};
