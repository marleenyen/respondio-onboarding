import { useState } from 'react';
import { Button } from '../components/Button.jsx';
import { SetupCard } from '../components/SetupCard.jsx';
import { StepItem } from '../components/StepItem.jsx';
import { Tutorial } from '../screens/improved-step/Intro.jsx';

const steps = [
  ['Add the address in Gmail', <>Copy the address above, then click "Add a forwarding address". <Button variant="link" strong iconAfter="external">Open Gmail forwarding settings</Button></>],
  ['Confirm the request from Gmail', <>Gmail sent a confirmation email to your respond.io Inbox. <Button variant="link" strong iconAfter="external">Open inbox</Button></>],
  ['Turn on forwarding', <>Back in Gmail, choose "Forward a copy of incoming mail to", then click <strong>Save Changes.</strong></>],
];
function Checklist({ start }) {
  const [done, setDone] = useState(start);
  return (
    <SetupCard title="Finish setting up forwarding" progress={{ done, total: steps.length }}>
      <ol>
        {steps.map(([title, help], index) => (
          <StepItem key={title} title={title} status={index < done ? 'done' : index > done ? 'locked' : 'todo'} onCheck={(on) => setDone(on ? index + 1 : index)}>{help}</StepItem>
        ))}
      </ol>
    </SetupCard>
  );
}

export default { title: 'Components/SetupCard', component: SetupCard, args: { title: 'Card title' } };
export const Default = { args: { description: 'A short line that explains the card.', children: 'Content goes here.' } };
export const Checklist0of3 = { name: 'Checklist, not started', render: () => <Checklist start={0} />, parameters: { docs: { description: { story: 'Try it: tick the steps in order. The count goes up, and the round tick turns blue at 3/3.' } } } };
export const Checklist1of3 = { name: 'Checklist, in progress', render: () => <Checklist start={1} /> };
export const Checklist3of3 = { name: 'Checklist, completed', render: () => <Checklist start={3} /> };
export const VideoTutorial = { name: 'Video tutorial with chapters', render: () => <Tutorial /> };
