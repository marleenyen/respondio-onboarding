import { useState } from 'react';
import { Button } from '../components/Button.jsx';
import { Dialog } from '../components/Dialog.jsx';
import { PasswordGuide } from '../screens/improved-step/GmailForm.jsx';
import { Tutorial } from '../screens/improved-step/Intro.jsx';
import '../screens/improved-step/screens.css';

// Starts open. Close it with the X or Esc, then open it again with the button.
function Demo({ children }) {
  const [open, setOpen] = useState(true);
  const stayHere = (event) => { if (event.target.closest('a')) event.preventDefault(); };
  return (
    <div onClickCapture={stayHere}>
      <Button onClick={() => setOpen(true)}>Open the pop-up</Button>
      {open && children(() => setOpen(false))}
    </div>
  );
}

export default {
  title: 'Components/Dialog', component: Dialog,
  parameters: { docs: { story: { inline: false, iframeHeight: 560 } } },
};
export const Default = {
  args: { title: 'Pop-up title', description: 'A short line that explains the pop-up.', children: 'Content goes here.' },
  render: (args) => <Demo>{(close) => <Dialog {...args} onClose={close} />}</Demo>,
};
export const AppPasswordGuide = {
  name: 'App password guide',
  render: () => <Demo>{(close) => <PasswordGuide initialCode="" onUse={close} onClose={close} />}</Demo>,
};
export const VideoTutorial = {
  name: 'Video tutorial',
  render: () => <Demo>{(close) => <Dialog title="Step-by-Step Video Tutorial" onClose={close}><Tutorial /></Dialog>}</Demo>,
};
