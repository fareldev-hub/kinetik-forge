import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, registerRoot, Sequence, staticFile } from "remotion";
import { config } from "./config";
import { Background, Player } from "./Chrome";
import { Scenes } from "./Scenes";
import { buildCues } from "./cues";
import { Sfx } from "./Sfx";
import { Cam } from "./cam";
import "./fonts";

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);

const Lyric: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Scenes />
    <Player />
    {config.music ? <Audio src={staticFile(config.music)} trimBefore={f(config.musicStart)} /> : null}
    {config.sfx ? <Sfx cues={[[0.3, "chime", 0.6], [config.textStart, "whoosh", 0.4], [config.textEnd, "whoosh", 0.5], ...config.sfxExtra]} volume={config.sfxVolume} /> : null}
  </AbsoluteFill>
);

const sizes = [["916", 1080, 1920], ["169", 1920, 1080], ["43", 1440, 1080]] as const;
registerRoot(() => (
  <>
    {sizes.map(([n, width, height]) => {
      const C: React.FC = () => <Cam shots={config.camera?.[Number(n === "916" ? 916 : n === "169" ? 169 : 43)]}><Lyric /></Cam>;
      return <Composition key={n} id={`Lyric${n}`} component={C} durationInFrames={f(config.end)} fps={FPS} width={width} height={height} />;
    })}
  </>
));
