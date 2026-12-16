import Player, { type Step, type Values } from '../kit/Player';
import { sources } from './sources';

function steps({ min_containers }: Values): Step[] {
  const warm = min_containers === '1';

  return [
    {
      say: 'You call a function to square 7.',
      source: sources.gettingStarted,
      states: { caller: 'calling', container: warm ? 'ready' : 'off' },
      active: ['caller'],
      console: 'square.remote(7)',
    },
    {
      say: warm
        ? 'A warm container is already available, so the call skips the cold start.'
        : 'The call waits while Modal starts a container: a cold start.',
      source: sources.coldStart,
      states: { caller: 'waiting', container: warm ? 'ready' : 'starting' },
      active: ['container'],
    },
    {
      say: 'The container runs the function and returns 49.',
      source: sources.gettingStarted,
      states: { caller: 'has the answer', container: 'running' },
      active: ['container'],
      console: '49',
    },
    {
      say: 'No more calls arrive, so the container sits idle.',
      source: sources.scale,
      states: { caller: 'idle', container: 'idle' },
      active: ['container'],
    },
    {
      say: warm
        ? 'Modal keeps one container warm, even while there is no work.'
        : 'After the idle period, Modal stops the last container and scales to zero.',
      source: sources.scale,
      states: { caller: 'idle', container: warm ? 'ready (1)' : 'off (0)' },
      active: ['container'],
    },
  ];
}

export default function Model() {
  return (
    <Player
      tool="modal"
      title="What happens when you call a function?"
      simplification="one call and one container, with no measured timings or real cloud output."
      actors={[{ id: 'caller', label: 'You' }, { id: 'container', label: 'Container' }]}
      controls={[{ id: 'min_containers', label: 'min_containers', options: ['0', '1'] }]}
      steps={steps}
    />
  );
}
