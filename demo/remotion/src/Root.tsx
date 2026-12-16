import { Composition } from 'remotion';
import { Demo, TOTAL_FRAMES } from './Demo';

export const Root = () => (
  <Composition
    id="Demo"
    component={Demo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
);
