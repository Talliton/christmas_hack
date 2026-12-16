import Player from '../kit/Player';
import { sources } from './sources';

export default function Model() {
  return (
    <Player
      tool="devin"
      title="From task to pull request"
      simplification="shows two possible outcomes for one task. A real session may ask questions, get blocked, or need more than one review."
      actors={[
        { id: 'you', label: 'You' },
        { id: 'devin', label: 'Devin' },
        { id: 'machine', label: 'Session machine' },
        { id: 'repo', label: 'GitHub' },
      ]}
      controls={[{ id: 'task', label: 'Task detail', options: ['Vague task', 'Clear task'] }]}
      steps={({ task }) => {
        const clear = task === 'Clear task';

        return [
          {
            say: clear
              ? 'You name the affected view, expected text, and test.'
              : 'You ask for a fix without saying which view is wrong.',
            source: sources.prompting,
            states: { you: 'sending a task', devin: 'reading', machine: 'not started', repo: 'unchanged' },
            active: ['you'],
            console: clear
              ? 'Fix the empty-list message in the mobile view.\nShow “No items yet”. Leave desktop unchanged.\nRun the list tests and open a pull request.'
              : 'Fix the empty-list message. Open a pull request.',
          },
          {
            say: clear
              ? 'In Ask mode, Devin drafts a plan to fix and test the mobile view.'
              : 'In Ask mode, Devin drafts a plan for desktop, guessing which message you meant.',
            source: sources.firstRun,
            states: { you: 'waiting', devin: 'planning', machine: 'not started', repo: 'unchanged' },
            active: ['devin'],
          },
          {
            say: 'You send the plan to Agent, which starts on its own machine.',
            source: sources.environment,
            states: { you: 'sending the plan', devin: 'starting work', machine: 'booting from snapshot', repo: 'unchanged' },
            active: ['you', 'machine'],
          },
          {
            say: clear
              ? 'Devin edits the mobile view and runs the list tests on its machine.'
              : 'Devin edits the desktop view and checks desktop, leaving mobile untested.',
            source: sources.choosing,
            states: { you: 'waiting', devin: 'editing and checking', machine: 'running checks', repo: 'unchanged' },
            active: ['devin', 'machine'],
            console: clear
              ? 'Mobile empty-list test: passed\nDesktop list tests: passed'
              : 'Desktop empty-list check: passed\nMobile: not checked',
          },
          {
            say: clear
              ? 'Devin opens a pull request that fixes the mobile message and leaves desktop unchanged.'
              : 'Devin opens a pull request, but the mobile message is still wrong.',
            source: sources.github,
            states: { you: 'reviewing', devin: 'reported back', machine: 'checks complete', repo: 'pull request open' },
            active: ['repo', 'you'],
            console: clear
              ? 'Pull request: Fix mobile empty-list message\nReady for you to review'
              : 'Pull request: Update desktop empty-list message\nNeeds revision: mobile was the affected view',
          },
        ];
      }}
    />
  );
}
