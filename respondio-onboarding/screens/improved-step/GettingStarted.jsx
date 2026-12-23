import { useState } from 'react';
import { Art } from '../../assets/Art.jsx';
import { AppFrame } from '../../current/AppFrame.jsx';
import { Button } from '../../components/Button.jsx';
import { Dialog } from '../../components/Dialog.jsx';
import { Accordion } from '../../current/Accordion.jsx';

const features = [['ai-agent', 'AI Agent'], ['broadcasts', 'Broadcasts'], ['integrations', 'Integrations'], ['workflows', 'Workflows'], ['team-inbox', 'Team Inbox'], ['reports', 'Reports']];
const resources = [['res-play', 'Watch Inbox intro'], ['res-chat', 'Contact support'], ['res-demo', 'Book a demo'], ['res-help', 'Help center'], ['res-guide', 'Video guides']];
const later = ['Learn how Lifecycle helps turn potential buyers into customers', "Set up AI Agents to lighten your team's workload", 'Invite teammates to collaborate on chats'];

/* respond.io's current page, unchanged. */
export function GettingStarted({ welcome, onWelcomeClosed, onConnect }) {
  const [welcomeOpen, setWelcomeOpen] = useState(Boolean(welcome));
  const closeWelcome = () => { setWelcomeOpen(false); onWelcomeClosed(); };
  const [open, setOpen] = useState(0);
  const toggle = (index) => setOpen(open === index ? null : index);
  return (
    <AppFrame active="guide" title="Getting started" flush>
      <div className="start">
        <div className="start__main">
          <header className="start__header">
            <h1 className="heading"><span aria-hidden="true">👋 </span>Hello, Marleen! Let's get started.</h1>
            <span className="start__progress"><span className="start__bar" aria-hidden="true" />0 of 4</span>
          </header>
          <ol className="start__steps">
            <Accordion title="Connect Channels to unify messaging and calls" open={open === 0} onToggle={() => toggle(0)}>
              <div className="start__connect">
                <div>
                  <p>Chat and call customers from apps like WhatsApp, Messenger, and TikTok—connected as Channels in one unified inbox.</p>
                  <Button size="md" onClick={onConnect}>Connect Channel</Button>
                </div>
                <Art name="channels-orbit" className="start__picture" />
              </div>
            </Accordion>
            {later.map((title, index) => (
              <Accordion key={title} title={title} open={open === index + 1} onToggle={() => toggle(index + 1)}>Not part of this prototype.</Accordion>
            ))}
          </ol>
        </div>
        <aside className="start__resources">
          <h2 className="heading">Resources</h2>
          <ul>{resources.map(([icon, label]) => <li key={label}><Art name={icon} />{label}</li>)}</ul>
        </aside>
      </div>
      {welcomeOpen && (
        <Dialog className="welcome-dialog" title="Welcome to respond.io! 🎉" onClose={closeWelcome}>
          <div className="welcome">
            <div className="welcome__copy">
              <h3 className="welcome__title">Enjoy 7 days of full access to the Growth plan!</h3>
              <p className="welcome__intro">See how respond.io helps your team grow.</p>
              <p className="welcome__label">Try these features:</p>
              <ul className="welcome__features">{features.map(([icon, label]) => <li key={icon}><Art name={`feature-${icon}`} />{label}</li>)}</ul>
            </div>
            <Art name="welcome-video" label="Welcome video from the founder (placeholder)" className="welcome__video" />
          </div>
          <div className="welcome__action"><Button size="md" onClick={closeWelcome}>Explore now</Button></div>
        </Dialog>
      )}
    </AppFrame>
  );
}
