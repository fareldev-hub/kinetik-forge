import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, staticFile, useVideoConfig } from "remotion";

export type SfxName =
  | "whoosh" | "swipe" | "pop" | "click" | "key" | "tick"
  | "ding" | "chime" | "impact" | "riser" | "boing";

export type Cue = [at: number, name: SfxName | (string & {}), level?: number];

export const Sfx: React.FC<{ cues: Cue[]; volume: number }> = ({ cues, volume }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <>
      {cues.map(([at, name, level = 1], i) => {
        const from = Math.max(0, Math.round(at * fps));
        return from < durationInFrames ? (
          <Sequence key={i} from={from} layout="none">
            <Audio src={staticFile(`sfx/${name}.wav`)} volume={Math.min(1, level * volume)} />
          </Sequence>
        ) : null;
      })}
    </>
  );
};
