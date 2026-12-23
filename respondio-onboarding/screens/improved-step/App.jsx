import { useEffect, useState } from 'react';
import { SignUp } from './SignUp.jsx';
import { Intro, Tutorial } from './Intro.jsx';
import { GmailForm } from './GmailForm.jsx';
import { Forwarding } from './Forwarding.jsx';
import { Success } from './Success.jsx';
import { GettingStarted } from './GettingStarted.jsx';
import { ChannelCatalog } from './ChannelCatalog.jsx';
import { Inbox } from './Inbox.jsx';
import { AppFrame } from '../../current/AppFrame.jsx';
import { Dialog } from '../../components/Dialog.jsx';
import './screens.css';
import './pages.css';

/* Every screen has its own address, so the browser's Back button and refresh keep your place.
   #0 to #11 open the design files 0.svg to 11.svg directly. #error shows the wrong app password message. */
const sample = 'yourname@gmail.com';
const states = {
  signup: { screen: 'signup', fresh: true }, welcome: { screen: 'start', welcome: true }, start: { screen: 'start' },
  channels: { screen: 'channels' }, intro: { screen: 'intro' }, form: { screen: 'form' }, guide: { screen: 'form', guide: true },
  forwarding: { screen: 'forwarding' }, success: { screen: 'success' }, inbox: { screen: 'inbox' },
  0: { screen: 'signup' }, 1: { screen: 'intro' },
  2: { screen: 'form' }, 3: { screen: 'form' },
  4: { screen: 'form', guide: true }, 5: { screen: 'form', guide: true, code: 'abcdefghijklmnop' },
  6: { screen: 'form', email: sample, code: 'abcdefghijklmnop' }, error: { screen: 'form', email: sample, code: 'mypassword', rejected: true },
  7: { screen: 'forwarding', done: 0 }, 8: { screen: 'forwarding', done: 1 },
  9: { screen: 'forwarding', done: 2 }, 10: { screen: 'forwarding', done: 3 },
  11: { screen: 'success' },
};
const readHash = () => states[window.location.hash.slice(1)] ?? states.signup;
const savedEmail = () => sessionStorage.getItem('email') ?? '';

export function App() {
  const [start, setStart] = useState(readHash);
  const [run, setRun] = useState(0);
  const [email, setEmail] = useState(() => start.email ?? savedEmail());
  const [tutorial, setTutorial] = useState(false);
  const { screen } = start;

  useEffect(() => {
    const show = () => {
      const next = readHash();
      setStart(next); setTutorial(false); setRun((value) => value + 1);
      if (next.email) setEmail(next.email);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', show);
    return () => window.removeEventListener('hashchange', show);
  }, []);

  const go = (name) => { window.location.hash = name; };
  // Changes the address without adding a Back step, for pop-ups.
  const mark = (name) => window.history.replaceState(null, '', `#${name}`);
  const changeEmail = (value) => { setEmail(value); sessionStorage.setItem('email', value); };

  if (screen === 'signup') return <SignUp key={run} fresh={start.fresh} onDone={() => { changeEmail(''); go('welcome'); }} />;
  if (screen === 'start') return <GettingStarted key={run} welcome={start.welcome} onWelcomeClosed={() => mark('start')} onConnect={() => go('channels')} />;
  if (screen === 'channels') return <ChannelCatalog onBack={() => go('start')} onConnect={() => go('intro')} />;
  if (screen === 'inbox') return <Inbox key={run} email={email || sample} />;

  return (
    <AppFrame name="Gmail" title="Connect Gmail" onBack={{ intro: () => go('channels'), form: () => go('intro') }[screen]} description="Connect Gmail via SMTP to manage your email communication seamlessly."
      started={screen === 'forwarding' || screen === 'success'} wide={screen === 'intro'}
      helpFooter={screen === 'intro' || screen === 'form'}
      onTutorial={screen === 'intro' ? undefined : () => setTutorial(true)}>
      {screen === 'intro' && <Intro onBack={() => go('channels')} onConnect={() => go('form')} />}
      {screen === 'form' && <GmailForm key={run} start={start} email={email} onEmail={changeEmail} onGuide={(open) => mark(open ? 'guide' : 'form')} onBack={() => go('intro')} onDone={() => go('forwarding')} />}
      {screen === 'forwarding' && <Forwarding key={run} start={start} onDone={() => go('success')} />}
      {screen === 'success' && <Success email={email || sample} onChannels={() => go('channels')} onInbox={() => go('inbox')} />}
      {tutorial && <Dialog title="Step-by-Step Video Tutorial" onClose={() => setTutorial(false)}><Tutorial /></Dialog>}
    </AppFrame>
  );
}
