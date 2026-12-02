import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {color, font, labelStyle} from './brand';

// ---------------------------------------------------------------------------
// Data model: one JSON per property/campaign (see projects/*/tour.json).
// ---------------------------------------------------------------------------
export type Shot = {
  src: string; // path inside public/
  label?: string; // small uppercase label, e.g. "LA SALA"
  caption?: string; // Playfair line, sentence case
  pan?: 'up' | 'down' | 'in' | 'out'; // camera move
  seconds?: number; // default 2.4
};

export type TourProps = {
  hook: {src: string; title: string; kicker?: string; seconds?: number};
  shots: Shot[];
  facts: string[]; // e.g. ["2 dormitorios", "2 baños", ...]
  end: {src: string; logo: string; title: string; cta: string; address: string; seconds?: number};
  music?: string; // path inside public/
  musicVolume?: number;
};

const T = 15; // transition length (frames)

export const tourDuration = (p: TourProps, fps: number) => {
  const s = (x?: number, d = 2.4) => Math.round((x ?? d) * fps);
  const parts = [s(p.hook.seconds, 2.6), ...p.shots.map((x) => s(x.seconds)), s(3), s(p.end.seconds, 4)];
  return parts.reduce((a, b) => a + b, 0) - T * (parts.length - 1);
};

// Layout helper: everything scales from the short side; vertical keeps text
// inside the safe zone (Reels/TikTok UI covers the bottom ~20% and right edge).
const useLayout = () => {
  const {width, height} = useVideoConfig();
  const unit = Math.min(width, height) / 1080;
  const vertical = height > width * 1.2;
  const square = !vertical && height > width * 0.8;
  return {width, height, unit, vertical, square};
};

// ---------------------------------------------------------------------------
// Ken Burns photo
// ---------------------------------------------------------------------------
const KenBurns: React.FC<{src: string; pan?: Shot['pan']}> = ({src, pan = 'in'}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateRight: 'clamp',
  });
  const scale = pan === 'out' ? 1.14 - 0.1 * t : pan === 'in' ? 1.04 + 0.1 * t : 1.08;
  const y = pan === 'up' ? 70 - 40 * t : pan === 'down' ? 30 + 40 * t : 50;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: color.carbon}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `50% ${y}%`,
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};

const Scrim: React.FC<{strength?: number}> = ({strength = 0.55}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, rgba(52,51,47,0) 45%, rgba(52,51,47,${strength}) 100%)`,
    }}
  />
);

const rise = (frame: number, fps: number, delay = 0) =>
  spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames: 20});

// ---------------------------------------------------------------------------
// Scenes
// ---------------------------------------------------------------------------
const Hook: React.FC<TourProps['hook']> = ({src, title, kicker}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = useLayout();
  const a = rise(frame, fps, 4);
  const b = rise(frame, fps, 12);
  return (
    <AbsoluteFill>
      <KenBurns src={src} pan="out" />
      {/* Brand rule: marron-tierra at 55-65% over hero photos */}
      <AbsoluteFill style={{backgroundColor: color.marronTierra, opacity: 0.55}} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: 80 * L.unit,
          textAlign: 'center',
        }}
      >
        {kicker && (
          <div
            style={{
              ...labelStyle,
              color: color.marfil,
              fontSize: (L.vertical ? 30 : 26) * L.unit,
              opacity: b,
              marginBottom: 28 * L.unit,
            }}
          >
            {kicker}
          </div>
        )}
        <div
          style={{
            fontFamily: font.display,
            color: color.marfil,
            fontSize: (L.vertical ? 104 : 92) * L.unit,
            lineHeight: 1.1,
            textWrap: 'balance',
            maxWidth: L.vertical ? '92%' : '75%',
            opacity: a,
            transform: `translateY(${(1 - a) * 40 * L.unit}px)`,
          }}
        >
          {title}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ShotScene: React.FC<Shot> = ({src, label, caption, pan}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = useLayout();
  const a = rise(frame, fps, 8);
  const b = rise(frame, fps, 14);
  const bottom = L.vertical ? L.height * 0.22 : 90 * L.unit;
  return (
    <AbsoluteFill>
      <KenBurns src={src} pan={pan ?? (L.vertical ? 'in' : 'up')} />
      {(label || caption) && <Scrim />}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          paddingLeft: 90 * L.unit,
          paddingRight: (L.vertical ? 140 : 90) * L.unit,
          paddingBottom: bottom,
        }}
      >
        {label && (
          <div style={{display: 'flex', alignItems: 'center', gap: 18 * L.unit, opacity: a}}>
            <div style={{width: 48 * L.unit * a, height: 2 * L.unit, backgroundColor: color.taupe}} />
            <div style={{...labelStyle, color: color.marfil, fontSize: (L.vertical ? 30 : 24) * L.unit}}>
              {label}
            </div>
          </div>
        )}
        {caption && (
          <div
            style={{
              fontFamily: font.display,
              color: color.marfil,
              fontSize: (L.vertical ? 68 : 56) * L.unit,
              lineHeight: 1.15,
            textWrap: 'balance',
              marginTop: 14 * L.unit,
              opacity: b,
              transform: `translateY(${(1 - b) * 24 * L.unit}px)`,
            }}
          >
            {caption}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Facts: React.FC<{facts: string[]}> = ({facts}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = useLayout();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color.beigeCalido,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 80 * L.unit,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: L.vertical ? 'column' : 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: (L.vertical ? 36 : 28) * L.unit,
          maxWidth: L.vertical ? '100%' : '85%',
        }}
      >
        {facts.map((f, i) => {
          const a = rise(frame, fps, 4 + i * 5);
          return (
            <div
              key={f}
              style={{
                fontFamily: font.display,
                color: color.carbon,
                fontSize: (L.vertical ? 76 : 54) * L.unit,
                opacity: a,
                transform: `translateY(${(1 - a) * 20 * L.unit}px)`,
                padding: `${8 * L.unit}px ${26 * L.unit}px`,
                borderBottom: `${2 * L.unit}px solid ${color.taupe}`,
              }}
            >
              {f}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<TourProps['end']> = ({src, logo, title, cta, address}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = useLayout();
  const a = rise(frame, fps, 4);
  const b = rise(frame, fps, 14);
  const c = rise(frame, fps, 24);
  return (
    <AbsoluteFill>
      <KenBurns src={src} pan="in" />
      <AbsoluteFill style={{backgroundColor: color.marronTierra, opacity: 0.65}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 30 * L.unit}}>
        <Img
          src={staticFile(logo)}
          style={{width: (L.vertical ? 420 : 300) * L.unit, opacity: a, transform: `scale(${0.94 + 0.06 * a})`}}
        />
        <div
          style={{
            fontFamily: font.display,
            color: color.marfil,
            fontSize: (L.vertical ? 72 : 60) * L.unit,
            maxWidth: '85%',
            opacity: b,
          }}
        >
          {title}
        </div>
        {/* Primary button: marron-profundo with marfil text (5.4:1) */}
        <div
          style={{
            ...labelStyle,
            backgroundColor: color.marronProfundo,
            color: color.marfil,
            fontSize: (L.vertical ? 32 : 26) * L.unit,
            padding: `${22 * L.unit}px ${48 * L.unit}px`,
            borderRadius: 4 * L.unit,
            opacity: c,
            transform: `translateY(${(1 - c) * 16 * L.unit}px)`,
          }}
        >
          {cta}
        </div>
        <div style={{...labelStyle, fontWeight: 400, color: color.marfil, fontSize: 22 * L.unit, opacity: c}}>
          {address}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Composition
// ---------------------------------------------------------------------------
export const PropertyTour: React.FC<TourProps> = (p) => {
  const {fps, durationInFrames} = useVideoConfig();
  const s = (x: number | undefined, d: number) => Math.round((x ?? d) * fps);
  const vol = p.musicVolume ?? 0.6;
  return (
    <AbsoluteFill style={{backgroundColor: color.carbon}}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s(p.hook.seconds, 2.6)}>
          <Hook {...p.hook} />
        </TransitionSeries.Sequence>
        {p.shots.map((shot, i) => (
          <React.Fragment key={i}>
            <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
            <TransitionSeries.Sequence durationInFrames={s(shot.seconds, 2.4)}>
              <ShotScene {...shot} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
        <TransitionSeries.Sequence durationInFrames={s(3, 3)}>
          <Facts facts={p.facts} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} />
        <TransitionSeries.Sequence durationInFrames={s(p.end.seconds, 4)}>
          <EndCard {...p.end} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      {p.music && (
        <Audio
          src={staticFile(p.music)}
          volume={(f) =>
            vol *
            interpolate(f, [0, fps, durationInFrames - fps * 1.5, durationInFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      )}
    </AbsoluteFill>
  );
};
