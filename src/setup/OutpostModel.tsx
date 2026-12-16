import Player, { type Step } from '../kit/Player';

const outposts = 'https://docs.devin.ai/cloud/outposts/overview';
const integration = 'https://modal.com/docs/devin';
const lifecycle = 'https://modal-devin.mintlify.app/explanation/session-lifecycle';

const steps: Step[] = [
  {
    say: 'You select your Modal-backed outpost and send Devin a task.',
    source: outposts,
    states: { devin: 'task received', queue: 'session waiting', modal: 'watching for work' },
    active: ['devin', 'queue'],
  },
  {
    say: 'The Modal app sees the waiting session and starts an isolated sandbox for it.',
    source: integration,
    states: { devin: 'waiting for workspace', queue: 'session claimed', modal: 'starting sandbox' },
    active: ['queue', 'modal'],
  },
  {
    say: 'Devin plans in its cloud while the worker runs Devin’s commands and edits files in the Modal sandbox.',
    source: integration,
    states: { devin: 'planning', queue: 'session claimed', modal: 'running commands' },
    active: ['devin', 'modal'],
  },
  {
    say: 'When the session ends, the Modal app shuts down its sandbox.',
    source: lifecycle,
    states: { devin: 'session ended', queue: 'no session waiting', modal: 'cleaning up' },
    active: ['modal'],
  },
];

export default function OutpostModel() {
  return (
    <Player
      tool="both"
      title="Follow a task from Devin to Modal"
      simplification="shows one session on an existing outpost and skips credentials and what happens if a session pauses"
      actors={[
        { id: 'devin', label: 'Devin Cloud' },
        { id: 'queue', label: 'Outpost queue' },
        { id: 'modal', label: 'Modal' },
      ]}
      steps={() => steps}
    />
  );
}
