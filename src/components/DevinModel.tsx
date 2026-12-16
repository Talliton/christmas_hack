import Model from './Model';
import { doc } from '../data/docs';
export default function DevinModel() {
  return <Model lesson="devin-play" name="Devin" color="agents" note="one short task with no surprises. Real sessions go back and forth, and even a clear task can need fixes."
    nodes={[{ id: 'you', kind: 'you', label: 'You' }, { id: 'devin', kind: 'cloud', label: 'Devin' }, { id: 'box', kind: 'machine', label: 'Its computer' }, { id: 'repo', kind: 'repo', label: 'Your code' }]}
    controls={[{ id: 'task', label: 'Your task', options: ['Clear', 'Vague'] }]}
    steps={(v) => {
      const ok = v.task === 'Clear';
      const dash = (st: string, files: string, pr: string): [string, string][] => [['Session', st], ['Files changed', files], ['Pull request', pr]];
      return [
        { say: ok ? 'You say: “On the home page, change Sign up to Start free. Check it at phone width.”' : 'You say: “Make the sign-up button better.”', source: doc.dPrompt, send: ['you', 'devin', 'task'], state: { you: 'sends a task', devin: 'reads it', box: 'ready', repo: 'unchanged' }, on: ['you'], dash: dash('Started', '0', 'None'), log: ok ? 'task: clear place, change and check' : 'task: no place, goal or check' },
        { say: 'Devin opens your repository on its own computer and looks around.', source: doc.dStart, send: ['repo', 'box', 'your files'], state: { you: 'can watch', devin: 'exploring', box: 'reading', repo: 'copied' }, on: ['box'], dash: dash('Reading code', '0', 'None'), log: '> open Header.tsx' },
        { say: ok ? 'It plans a small change, because you said exactly what done looks like.' : 'It has to guess what “better” means. It decides on a new colour.', source: doc.dPrompt, state: { you: 'can message it', devin: ok ? 'has a plan' : 'guessing', box: 'ready', repo: 'unchanged' }, on: ['devin'], dash: dash('Planning', '0', 'None'), log: ok ? 'plan: change one label, then check it' : 'plan: try a brighter button?' },
        { say: 'It edits the code on its own computer, which has a shell, an editor and a browser.', source: doc.dWhen, send: ['devin', 'box', 'edit'], state: { you: 'can watch', devin: 'working', box: 'editing', repo: 'unchanged' }, on: ['box'], dash: dash('Working', ok ? '1' : '3', 'None'), log: ok ? '- Sign up\n+ Start free' : '- blue\n+ orange (and 2 more files)' },
        { say: ok ? 'It opens the page in its browser and checks the phone width you asked for.' : 'You never said how to check it, so it can only check that the page opens.', source: doc.dPrompt, state: { you: 'can watch', devin: 'checking', box: 'browser open', repo: 'unchanged' }, on: ['box'], dash: dash('Testing', ok ? '1' : '3', 'None'), log: ok ? 'phone width: button fits' : 'page opens' },
        { say: 'It opens a pull request. Your main code has not changed yet.', source: doc.dStart, send: ['box', 'repo', 'pull request'], state: { you: 'your turn', devin: 'waiting', box: 'done', repo: 'has a proposal' }, on: ['repo'], dash: dash('Waiting for you', ok ? '1' : '3', 'Open'), log: 'pull request opened' },
        ok ? { say: 'You read the change, see it is right and merge it.', source: doc.dStart, send: ['you', 'repo', 'merge'], state: { you: 'approves', devin: 'finished', box: 'done', repo: 'updated' }, on: ['you', 'repo'], dash: dash('Finished', '1', 'Merged'), log: 'merged into main' }
          : { say: 'It is not what you wanted, so you explain properly and go round again.', source: doc.dStart, send: ['you', 'devin', 'what I meant'], state: { you: 'asks for changes', devin: 'starts again', box: 'ready', repo: 'unchanged' }, on: ['you'], dash: dash('Working again', '3', 'Changes asked'), log: 'comment: I only wanted new text' },
      ];
    }} />;
}
