import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from './theme';
import {VideoProps} from './content';

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// fade in at start, fade out at end of a scene (frames local to the Sequence)
const useFade = (dur: number, f = 12) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, f, dur - f, dur], [0, 1, 1, 0], clamp);
};

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 450], [0, 120]);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at ${30 + shift / 6}% 20%, ${theme.bg2} 0%, ${theme.bg} 70%)`}}>
      {Array.from({length: 40}).map((_, i) => {
        const x = (i * 97) % 1920;
        const y0 = (i * 211) % 1080;
        const y = (y0 - frame * (0.3 + (i % 5) * 0.15) + 1080 * 2) % 1080;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 4 + (i % 3), height: 4 + (i % 3), borderRadius: '50%',
            background: i % 2 ? theme.accent : theme.accent2, opacity: 0.12 + (i % 4) * 0.06}} />
        );
      })}
      <AbsoluteFill style={{background: 'linear-gradient(transparent 96%, rgba(56,189,248,0.05) 100%)', backgroundSize: '100% 60px'}} />
    </AbsoluteFill>
  );
};

const Intro: React.FC<VideoProps> = ({brand, tagline}) => {
  const frame = useCurrentFrame();
  const o = useFade(90);
  const lineW = interpolate(frame, [5, 50], [0, 700], {...clamp, easing: ease});
  const letter = interpolate(frame, [0, 90], [30, 8], clamp);
  const scale = interpolate(frame, [0, 90], [1.12, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: o, transform: `scale(${scale})`}}>
      <div style={{fontFamily: theme.font, fontSize: 150, fontWeight: 800, color: theme.text, letterSpacing: letter}}>{brand}</div>
      <div style={{width: lineW, height: 4, margin: '24px 0', background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`}} />
      <div style={{fontFamily: theme.font, fontSize: 38, color: theme.muted, letterSpacing: 14, opacity: interpolate(frame, [35, 60], [0, 1], clamp)}}>{tagline}</div>
    </AbsoluteFill>
  );
};

const TitleScene: React.FC<VideoProps> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const o = useFade(90);
  const words = title.split(' ');
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: o, padding: 160}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 28px'}}>
        {words.map((w, i) => {
          const s = spring({frame: frame - i * 5, fps, config: {damping: 16}});
          return (
            <span key={i} style={{fontFamily: theme.font, fontWeight: 800, fontSize: 118, color: i >= words.length - 2 ? theme.accent : theme.text,
              opacity: s, transform: `translateY(${(1 - s) * 60}px)`}}>{w}</span>
          );
        })}
      </div>
      <div style={{fontFamily: theme.font, fontSize: 42, color: theme.muted, marginTop: 40, opacity: interpolate(frame, [40, 65], [0, 1], clamp)}}>{subtitle}</div>
    </AbsoluteFill>
  );
};

const ChartScene: React.FC<VideoProps> = ({bars, chartTitle, stats, disclaimer}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const o = useFade(150);
  const max = Math.max(...bars.map((b) => b.value));
  const H = 480;
  return (
    <AbsoluteFill style={{opacity: o, fontFamily: theme.font, padding: '90px 140px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div style={{fontSize: 56, fontWeight: 700, color: theme.text}}>{chartTitle}</div>
        <div style={{fontSize: 26, fontWeight: 700, color: theme.warn, border: `2px solid ${theme.warn}`, padding: '10px 22px', borderRadius: 8, letterSpacing: 3}}>{disclaimer}</div>
      </div>
      <div style={{display: 'flex', marginTop: 50, gap: 100, alignItems: 'flex-end'}}>
        <div style={{display: 'flex', gap: 36, alignItems: 'flex-end', height: H + 80, flex: 1, borderBottom: `2px solid ${theme.muted}`}}>
          {bars.map((b, i) => {
            const s = spring({frame: frame - 10 - i * 8, fps, config: {damping: 18}});
            const h = (b.value / max) * H * s;
            const shown = Math.round(b.value * s);
            return (
              <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end'}}>
                <div style={{fontSize: 40, fontWeight: 700, color: theme.text, marginBottom: 10}}>{shown}</div>
                <div style={{width: '100%', height: h, borderRadius: '12px 12px 0 0', background: `linear-gradient(${theme.accent}, ${theme.accent2})`,
                  boxShadow: `0 0 40px rgba(56,189,248,${0.35 * s})`}} />
                <div style={{fontSize: 30, color: theme.muted, margin: '14px 0'}}>{b.label}</div>
              </div>
            );
          })}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 50, width: 380, paddingBottom: 60}}>
          {stats.map((st, i) => {
            const s = interpolate(frame, [50 + i * 12, 75 + i * 12], [0, 1], {...clamp, easing: ease});
            return (
              <div key={i} style={{opacity: s, transform: `translateX(${(1 - s) * 60}px)`}}>
                <div style={{fontSize: 110, fontWeight: 800, color: theme.accent}}>{st.value}</div>
                <div style={{fontSize: 30, color: theme.muted}}>{st.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<VideoProps> = ({brand, outroLine}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 15, 100, 120], [0, 1, 1, 0], clamp);
  const s = interpolate(frame, [0, 60], [0.92, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: o, transform: `scale(${s})`}}>
      <div style={{fontFamily: theme.font, fontSize: 130, fontWeight: 800, color: theme.text, letterSpacing: 8}}>{brand}</div>
      <div style={{width: 500, height: 4, margin: '24px 0', background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`}} />
      <div style={{fontFamily: theme.font, fontSize: 40, color: theme.muted, letterSpacing: 6}}>{outroLine}</div>
    </AbsoluteFill>
  );
};

export const TrendVideo: React.FC<VideoProps> = (p) => (
  <AbsoluteFill style={{backgroundColor: theme.bg}}>
    <Background />
    <Sequence from={0} durationInFrames={90}><Intro {...p} /></Sequence>
    <Sequence from={90} durationInFrames={90}><TitleScene {...p} /></Sequence>
    <Sequence from={180} durationInFrames={150}><ChartScene {...p} /></Sequence>
    <Sequence from={330} durationInFrames={120}><Outro {...p} /></Sequence>
    <Audio src={staticFile(p.audioFile)} />
  </AbsoluteFill>
);
