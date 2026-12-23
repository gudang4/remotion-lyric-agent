import React from 'react';
import {Composition} from 'remotion';
import {LyricVideo} from './Video';
import {lyrics} from './lyrics';

const fps = 30;
const durationInFrames = 30 * fps; // Ubah sesuai durasi audio dalam detik.

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="DahliaLyricVideo"
    component={LyricVideo}
    durationInFrames={durationInFrames}
    fps={fps}
    width={1080}
    height={1920}
    defaultProps={{lines: lyrics}}
  />
  <Composition
    id="LyricVideo"
    component={LyricVideo}
    durationInFrames={durationInFrames}
    fps={fps}
    width={1080}
    height={1920}
    defaultProps={{lines: lyrics}}
  />
  </>
);
