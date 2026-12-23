import { useState } from 'react';
import { Button } from '../../components/Button.jsx';
import { SetupCard } from '../../components/SetupCard.jsx';
import { StepItem } from '../../components/StepItem.jsx';
import { TextField } from '../../components/TextField.jsx';

/* The steps go in order. In the prototype a box ticks right away.
   In the real product respond.io would check the step first, using StepItem's "checking" status. */
export function Forwarding({ start, onDone }) {
  const [done, setDone] = useState(start.done ?? 0);
  const statusOf = (index) => (index < done ? 'done' : index > done ? 'locked' : 'todo');
  // Unticking a step also clears the steps after it.
  const toggle = (index) => (on) => setDone(on ? index + 1 : index);

  return (
    <div className="forwarding">
      <h1 className="heading">Connect Gmail</h1>
      <p className="subheading">
        <Button variant="link" strong href="?google=forwarding" newTab>Set up an email forwarding rule</Button> in your inbox settings to forward all incoming emails to the following email address.
      </p>
      <div className="forwarding__address"><TextField label="Email Address" value="000000_abc123@respondmail.io" readOnly copyable /></div>
      <SetupCard title="Finish setting up forwarding" progress={{ done, total: 3 }}>
        <ol>
          <StepItem title="Add the address in Gmail" status={statusOf(0)} onCheck={toggle(0)}>
            Copy the address above, then click "Add a forwarding address". <Button variant="link" strong iconAfter="external" onClick={() => setDone(1)}>Open Gmail forwarding settings</Button>
          </StepItem>
          <StepItem title="Confirm the request from Gmail" status={statusOf(1)} onCheck={toggle(1)}>
            Gmail sent a confirmation email to your respond.io Inbox. <Button variant="link" strong iconAfter="external" onClick={() => setDone(2)}>Open inbox</Button>
          </StepItem>
          <StepItem title="Turn on forwarding" status={statusOf(2)} onCheck={toggle(2)}>
            Back in Gmail, choose "Forward a copy of incoming mail to", then click <strong>Save Changes.</strong>
          </StepItem>
        </ol>
      </SetupCard>
      <div className="forwarding__action"><Button disabled={done < 3} onClick={onDone}>Complete</Button></div>
    </div>
  );
}
