import React from 'react';
import {Composition} from 'remotion';
import {TrendVideo} from './TrendVideo';
import {defaultContent, VideoProps} from './content';

export const FPS = 30;
export const DURATION = 15 * FPS; // exactly 15 seconds

export const Root: React.FC = () => (
  <Composition
    id="TrendVideo"
    component={TrendVideo as React.FC<VideoProps>}
    durationInFrames={DURATION}
    fps={FPS}
    width={1920}
    height={1080}
    defaultProps={defaultContent}
  />
);
