import React from 'react';
import {Composition} from 'remotion';
import {PropertyTour, TourProps, tourDuration} from './PropertyTour';
import demo from '../../../projects/demo-casa-pardo/tour.json';

const FPS = 30;
const props = demo as TourProps;

// One template, three formats. Override props at render time with
// --props=path/to/tour.json (see scripts/render_tour.sh).
const formats = [
  {id: 'Tour-16x9', width: 1920, height: 1080},
  {id: 'Tour-9x16', width: 1080, height: 1920},
  {id: 'Tour-1x1', width: 1080, height: 1080},
];

export const RemotionRoot: React.FC = () => (
  <>
    {formats.map((f) => (
      <Composition
        key={f.id}
        id={f.id}
        component={PropertyTour}
        width={f.width}
        height={f.height}
        fps={FPS}
        durationInFrames={tourDuration(props, FPS)}
        defaultProps={props}
        calculateMetadata={({props: p}) => ({durationInFrames: tourDuration(p as TourProps, FPS)})}
      />
    ))}
  </>
);
