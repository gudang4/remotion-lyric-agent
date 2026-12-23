import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import type {LyricLine} from './lyrics';

type Props = {lines: LyricLine[]};

const Visualizer: React.FC = () => {
  const frame = useCurrentFrame();
  return <div style={{display: 'flex', gap: 9, alignItems: 'center', height: 90, justifyContent: 'center'}}>
    {Array.from({length:  thirty}, (_, i) => {
      const wave = Math.abs(Math.sin(frame * 0.12 + i * 0.57) * Math.cos(frame * 0.047 + i));
      return <div key={i} style={{width: 7, height: 12 + wave * 64, borderRadius: 8, background: `rgba(255,220,170,${0.45 + wave * 0.5})`}}/>;
    })}
  </div>;
};
const thirty = 30;

export const LyricVideo: React.FC<Props> = ({lines}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const seconds = frame / fps;
  const active = lines.find((line) => seconds >= line.start && seconds < line.end);
  const index = active ? lines.indexOf(active) : -1;
  const localFrame = active ? frame - active.start * fps : 0;
  const enter = active ? spring({frame: localFrame, fps, config: {damping: 18, stiffness: 110}}) : 0;
  const opacity = active ? interpolate(localFrame, [0, 8, Math.max(9, (active.end-active.start)*fps-8), (active.end-active.start)*fps], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const scale = interpolate(frame, [0, durationInFrames], [1.06, 1.16]);

  return <AbsoluteFill style={{backgroundColor: '#090b17', color: 'white', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #54304a 0%, #1a1b35 43%, #070914 100%)', transform: `scale(${scale})`}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,5,15,.12), rgba(4,5,15,.25) 35%, rgba(4,5,15,.92) 100%)'}} />
    {/* Opsional: taruh public/images/background.jpg lalu aktifkan Img di bawah. */}
    {/* <Img src={staticFile('images/background.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',opacity:.7}} /> */}
    <AbsoluteFill style={{padding: '110px 74px 130px', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{fontSize: 30, letterSpacing: 8, color: '#f2d7b0', textTransform: 'uppercase'}}>LYRIC VIDEO</div>
      <div style={{width: '100%', textAlign: 'center', marginTop: 350}}>
        <div style={{fontSize: 25, letterSpacing: 6, color: 'rgba(255,255,255,.65)', marginBottom: 35}}>♪ NOW PLAYING ♪</div>
        <div style={{minHeight: 260, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {active && <div key={index} style={{opacity, transform: `translateY(${(1-enter)*45}px) scale(${0.96+enter*.04})`, fontSize: 58, lineHeight: 1.35, fontWeight: 700, textShadow: '0 5px 35px rgba(0,0,0,.7)', maxWidth: 900}}>{active.text}</div>}
        </div>
        <div style={{marginTop: 40}}><Visualizer /></div>
        <div style={{fontSize: 22, color: 'rgba(255,255,255,.55)', letterSpacing: 4, marginTop: 30}}>SING ALONG</div>
      </div>
      <div style={{width: '100%', textAlign: 'center'}}>
        <div style={{fontSize: 30, color: '#f2d7b0', letterSpacing: 3}}>JUDUL LAGU</div>
        <div style={{fontSize: 22, color: 'rgba(255,255,255,.6)', marginTop: 14}}>NAMA PENYANYI</div>
        <div style={{height: 3, background: 'rgba(255,255,255,.2)', marginTop: 45, borderRadius: 9}}><div style={{height: 3, width: `${(frame/durationInFrames)*100}%`, background: '#f2d7b0', borderRadius: 9}}/></div>
      </div>
    </AbsoluteFill>
    {/* Letakkan audio milik sendiri/berlisensi di public/audio/track.mp3 */}
    <Audio src={staticFile('audio/track.mp3')} volume={1} />
  </AbsoluteFill>;
};
