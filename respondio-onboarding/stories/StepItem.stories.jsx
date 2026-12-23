import { useState } from 'react';
import { Button } from '../components/Button.jsx';
import { StepItem } from '../components/StepItem.jsx';

const describe = (story) => ({ parameters: { docs: { description: { story } } } });

export default {
  title: 'Components/StepItem', component: StepItem,
  args: { title: 'Add the address in Gmail', status: 'todo' },
  argTypes: { status: { control: 'select', options: ['todo', 'locked', 'checking', 'done'] } },
  // Checkbox steps really tick and untick here. Chapters can be picked.
  render: function Render(args) {
    const [status, setStatus] = useState(args.status);
    const [current, setCurrent] = useState(args.current);
    const checkbox = args.number === undefined;
    return (
      <ol>
        <StepItem key={args.status} {...args} status={checkbox ? status : undefined} current={current}
          onCheck={checkbox ? (on) => setStatus(on ? 'done' : 'todo') : undefined}
          onSelect={args.time ? () => setCurrent(!current) : undefined} />
      </ol>
    );
  },
};
const help = <>Copy the address above, then click "Add a forwarding address". <Button variant="link" strong iconAfter="external">Open Gmail forwarding settings</Button></>;

export const ToDo = { name: 'To do', args: { children: help }, ...describe('Click the box to tick it, and click again to untick it.') };
export const Done = { args: { status: 'done', children: help }, ...describe('Click the box to untick it.') };
export const Locked = { args: { status: 'locked', title: 'Confirm the request from Gmail' }, ...describe('Can\'t be ticked until the step before it is done.') };
export const Checking = { args: { status: 'checking', children: help }, ...describe('For the real product: shows while respond.io checks the step. Can\'t be clicked.') };
export const Numbered = { args: { status: undefined, number: 1, title: 'Create it in Google', children: 'The step content goes here.' } };
export const Chapter = { args: { status: undefined, number: 2, title: 'Create App Password', time: '00:30' }, ...describe('A chapter of the video tutorial. Click to pick it.') };
export const ChapterSelected = { args: { ...Chapter.args, current: true } };
