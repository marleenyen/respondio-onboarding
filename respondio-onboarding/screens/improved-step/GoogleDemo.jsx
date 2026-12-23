import { Button } from '../../components/Button.jsx';
import { SetupCard } from '../../components/SetupCard.jsx';
import { TextField } from '../../components/TextField.jsx';
import { REJECTED_CODE } from './GmailForm.jsx';
import './screens.css';

/* Stands in for Google, so nobody has to use a real account or password. */
export function GoogleDemo() {
  const page = new URLSearchParams(window.location.search).get('google');
  const appPasswords = page === 'app-passwords';
  // Closes this tab. If the browser doesn't allow that, it opens the prototype at the same place instead.
  const leave = () => {
    window.close();
    setTimeout(() => window.location.replace(`${window.location.pathname}#${page === 'forwarding' ? 'forwarding' : 'guide'}`), 300);
  };
  return (
    <main className="demo">
      <SetupCard title="Simulated Google page" description="The real product opens Google here. Please don't use a real password in this prototype.">
        <div className="demo__fields">
          {appPasswords && <TextField label="Sample app password that works" value="abcd efgh ijkl mnop" readOnly copyable />}
          {appPasswords && <TextField label="Sample app password that Google rejects" value={REJECTED_CODE.replace(/(.{4})(?=.)/g, '$1 ')} readOnly copyable />}
          <div className="demo__actions">
            {appPasswords && <Button copyText="abcd efgh ijkl mnop" onClick={leave}>Copy the working code and go back</Button>}
            <Button variant={appPasswords ? 'secondary' : 'primary'} onClick={leave}>Go back</Button>
          </div>
        </div>
      </SetupCard>
    </main>
  );
}
