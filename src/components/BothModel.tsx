import Model from './Model';
import { doc } from '../data/docs';
export default function BothModel() {
  return <Model lesson="both-play" name="Devin on Modal" color="data" note="one session and one GPU. Training usually takes several tries."
    nodes={[{ id: 'you', kind: 'you', label: 'You' }, { id: 'devin', kind: 'cloud', label: 'Devin Cloud' }, { id: 'queue', kind: 'queue', label: 'Queue' }, { id: 'box', kind: 'boxes', label: 'Modal sandbox' }]}
    controls={[{ id: 'job', label: 'Job', options: ['Train a small model', 'Fix a test'] }]}
    steps={(v) => {
      const gpu = v.job !== 'Fix a test', job = gpu ? 'train a small model' : 'fix a failing test', what = gpu ? 'GPU sandbox' : 'sandbox';
      const dash = (d: string, m: string, g: string): [string, string][] => [['Devin', d], ['Modal', m], ['GPU in use', g]];
      return [
        { say: `You ask Devin to ${job}.`, source: doc.dOut, send: ['you', 'devin', 'task'], state: { you: 'sends a task', devin: 'reads it', queue: 'empty', box: 'none' }, on: ['you'], count: 0, dash: dash('Session started', 'Nothing running', 'No'), log: `task: ${job}` },
        { say: 'Devin Cloud does the thinking. It puts the session in a queue for a machine to pick up.', source: doc.dOut, send: ['devin', 'queue', 'session'], state: { you: 'can watch', devin: 'thinking', queue: '1 waiting', box: 'none' }, on: ['queue'], count: 0, dash: dash('Waiting for a machine', 'Nothing running', 'No'), log: 'session joined the queue' },
        { say: `Your Modal app sees the queue and starts a ${what} for this session.`, source: doc.mDevin, send: ['queue', 'box', 'start'], state: { you: 'can watch', devin: 'thinking', queue: 'empty', box: 'starting' }, on: ['queue'], count: 1, dash: dash('Connecting', '1 starting', gpu ? 'Starting' : 'No'), log: `modal: starting ${what}` },
        { say: 'The commands and file edits happen on Modal, in your own account.', source: doc.dOut, send: ['devin', 'box', 'next step'], state: { you: 'can watch', devin: 'deciding', queue: 'empty', box: 'running' }, on: ['box'], count: 1, dash: dash('Working', '1 running', gpu ? 'Yes' : 'No'), log: gpu ? '> python train.py' : '> pytest' },
        { say: gpu ? 'The results come back, and Devin decides whether to try again.' : 'The test passes, and Devin prepares the change for you.', source: gpu ? doc.dTrain : doc.dOut, send: ['box', 'devin', 'results'], state: { you: 'can watch', devin: 'reads results', queue: 'empty', box: 'running' }, on: ['devin'], count: 1, dash: dash('Reviewing', '1 running', gpu ? 'Yes' : 'No'), log: gpu ? 'training finished, saving model' : '1 passed' },
        { say: 'The session ends, so the sandbox stops. You are back to zero.', source: doc.mDevin, send: ['devin', 'you', 'finished work'], state: { you: 'reviews it', devin: 'finished', queue: 'empty', box: 'none' }, on: ['you'], count: 0, dash: dash('Finished', 'Scaled to zero', 'No'), log: 'sandbox stopped' },
      ];
    }} />;
}
