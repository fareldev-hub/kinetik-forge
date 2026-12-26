import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RATE = 44100;
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "sfx");
mkdirSync(out, { recursive: true });

let seed = 7;
const noise = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed / 2147483647) * 2 - 1;
};
const TAU = Math.PI * 2;

const tone = (length, from, to, shape) => {
  let phase = 0;
  return Array.from({ length: Math.round(length * RATE) }, (_, i) => {
    const t = i / RATE;
    phase += (TAU * (from * Math.pow(to / from, t / length))) / RATE;
    return Math.sin(phase) * shape(t);
  });
};

const air = (length, from, to, shape) => {
  let low = 0;
  let band = 0;
  return Array.from({ length: Math.round(length * RATE) }, (_, i) => {
    const t = i / RATE;
    const f = 2 * Math.sin((Math.PI * from * Math.pow(to / from, t / length)) / RATE);
    low += f * band;
    band += f * (noise() - low - 0.7 * band);
    return band * shape(t);
  });
};

const decay = (rate) => (t) => Math.min(1, t / 0.002) * Math.exp(-t * rate);
const swell = (length, peak) => (t) =>
  t < peak ? Math.pow(t / peak, 2) : Math.pow(Math.max(0, 1 - (t - peak) / (length - peak)), 2);

const mix = (...layers) => {
  const size = Math.max(...layers.map(([data, , at = 0]) => data.length + Math.round(at * RATE)));
  const sum = new Array(size).fill(0);
  for (const [data, gain, at = 0] of layers) {
    const start = Math.round(at * RATE);
    data.forEach((v, i) => (sum[start + i] += v * gain));
  }
  return sum;
};

const save = (name, data, level) => {
  const max = data.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const buf = Buffer.alloc(44 + data.length * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + data.length * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(RATE, 24);
  buf.writeUInt32LE(RATE * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(data.length * 2, 40);
  const fadeLength = Math.round(0.005 * RATE);
  data.forEach((v, i) => {
    const edge = Math.min(1, (data.length - 1 - i) / fadeLength);
    buf.writeInt16LE(Math.round((v / max) * level * edge * 32767), 44 + i * 2);
  });
  writeFileSync(join(out, `${name}.wav`), buf);
};

save("whoosh", air(0.55, 300, 3200, swell(0.55, 0.27)), 0.7);
save("swipe", air(0.22, 1200, 5000, swell(0.22, 0.09)), 0.5);
save("pop", tone(0.12, 280, 820, decay(30)), 0.7);
save("click", mix([air(0.03, 3500, 3500, decay(180)), 1], [tone(0.03, 1900, 1400, decay(150)), 0.5]), 0.6);
save("key", mix([air(0.04, 2400, 1800, decay(130)), 1], [tone(0.04, 220, 140, decay(100)), 0.6]), 0.45);
save("tick", tone(0.05, 2100, 2000, decay(90)), 0.35);
save("ding", mix([tone(0.7, 1319, 1319, decay(6)), 1], [tone(0.7, 2637, 2637, decay(10)), 0.35]), 0.6);
save("chime", mix(
  [tone(0.9, 784, 784, decay(5)), 1],
  [tone(0.9, 988, 988, decay(5)), 0.9, 0.09],
  [tone(1, 1568, 1568, decay(4)), 0.8, 0.18],
), 0.65);
save("impact", mix([tone(0.6, 140, 42, decay(7)), 1], [air(0.18, 900, 200, decay(22)), 0.5]), 0.85);
save("riser", mix([air(1.5, 200, 4000, swell(1.5, 1.4)), 1], [tone(1.5, 180, 900, swell(1.5, 1.4)), 0.25]), 0.55);
save("boing", tone(0.3, 180, 520, decay(11)), 0.45);
