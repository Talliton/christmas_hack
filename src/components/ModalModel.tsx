import Model, { type Step } from './Model';
import { doc } from '../data/docs';
export default function ModalModel() {
  return <Model lesson="modal-play" name="Modal" color="compute" note="one container per call, and every call arrives together. Real start-up times vary."
    nodes={[{ id: 'you', kind: 'you', label: 'You' }, { id: 'modal', kind: 'cloud', label: 'Modal' }, { id: 'box', kind: 'boxes', label: 'Containers' }]}
    controls={[{ id: 'calls', label: 'Calls at once', options: ['1', '3', '8'] }, { id: 'min', label: 'Keep ready', options: ['0', '1'] }]}
    steps={(v) => {
      const n = Number(v.calls), m = Number(v.min), s = n > 1 ? 's' : '', ask = n > 1 ? `${n} numbers` : 'square(7)', back = n > 1 ? `${n} answers` : '49';
      const dash = (ready: number, busy: number, state: string): [string, string][] => [['App', 'my-first-app'], ['Containers', String(ready)], ['Busy', String(busy)], ['Status', state]];
      const out: Step[] = [
        { say: m ? 'You asked Modal to keep one container ready, so it is already waiting. You pay for it.' : 'Your code is on Modal, but nothing is running. No containers means no compute bill.', source: m ? doc.mCold : doc.mScale, state: { you: 'ready', modal: 'has your code', box: m ? 'waiting' : 'none' }, count: m, dash: dash(m, 0, 'Deployed'), log: `$ modal deploy first_app.py\nApp deployed. min_containers=${m}` },
        { say: n > 1 ? `You call your function ${n} times at once.` : 'You call your function from your laptop.', source: doc.mFn, send: ['you', 'modal', ask], state: { you: 'calling', modal: 'receives it', box: m ? 'waiting' : 'none' }, on: ['you'], count: m, dash: dash(m, 0, `${n} call${s} in`), log: n > 1 ? 'square.map(numbers)' : 'square.remote(7)' },
      ];
      if (m === 0) out.push({ say: `No container is ready, so Modal starts ${n > 1 ? 'them' : 'one'}. This wait is the cold start.`, source: doc.mCold, send: ['modal', 'box', 'start'], state: { you: 'waiting', modal: 'scaling up', box: 'starting' }, on: ['modal'], count: n, dash: dash(n, 0, 'Starting'), log: `starting ${n} container${s}...` });
      else if (n > 1) out.push({ say: 'One call starts straight away. The others wait for new containers.', source: doc.mCold, send: ['modal', 'box', 'start more'], state: { you: 'waiting', modal: 'scaling up', box: 'starting' }, on: ['modal'], count: n, dash: dash(n, 1, 'Starting'), log: `1 ready, starting ${n - 1} more...` });
      out.push(
        { say: `Your Python runs inside the container${s}, not on your laptop.`, source: doc.mFn, send: ['modal', 'box', ask], state: { you: 'waiting', modal: 'watching', box: 'running' }, on: ['box'], count: n, dash: dash(n, n, 'Running'), log: n > 1 ? `running ${n} calls side by side` : 'square(7): running' },
        { say: n > 1 ? 'All the answers come back to your laptop.' : 'The answer comes back to your laptop.', source: doc.mFn, send: ['box', 'you', back], state: { you: `got ${back}`, modal: 'logs it', box: 'finished' }, on: ['you'], count: n, dash: dash(n, 0, 'Succeeded'), log: n > 1 ? `returned ${n} answers` : 'returned 49' },
        { say: 'The containers wait for a while, in case you call again. By default Modal looks at the last 60 seconds.', source: doc.mCold, state: { you: 'done', modal: 'watching', box: 'waiting' }, count: n, dash: dash(n, 0, 'Idle'), log: 'idle, scaledown_window=60' },
        { say: m ? `${n > 1 ? 'The extras stop. One stays ready' : 'It stays ready'}, so the next call is quick, but it keeps costing money.` : 'Nobody calls, so they all stop. Modal has scaled to zero.', source: doc.mScale, send: m && n === 1 ? undefined : ['modal', 'box', 'stop'], state: { you: 'done', modal: 'scaled down', box: m ? 'waiting' : 'none' }, on: ['modal'], count: m, dash: dash(m, 0, m ? 'One kept ready' : 'Scaled to zero'), log: m ? '1 container kept ready' : '0 containers running' });
      return out;
    }} />;
}
