import { useEffect, useRef, useState } from 'react';
import googleImage from '../../assets/google-app-password.png';
import { Button } from '../../components/Button.jsx';
import { Dialog } from '../../components/Dialog.jsx';
import { StepItem } from '../../components/StepItem.jsx';
import { TextField } from '../../components/TextField.jsx';

export const REJECTED_CODE = 'wrongwrongwrongw';
const clean = (value) => value.replace(/\s/g, '');
const isAppPassword = (value) => /^[a-z]{16}$/i.test(clean(value));
const rejectedMessage = "Google didn't accept this app password. Check the 16 letters, or create a new one.";

export function PasswordGuide({ initialCode, onUse, onClose }) {
  const [code, setCode] = useState(initialCode);
  return (
    <Dialog title="Create a Google app password" onClose={onClose}
      description="It's a 16-letter code that lets respond.io send emails from your Gmail. It takes about 2 minutes.">
      <ol>
        <StepItem number={1} title="Create it in Google">
          <div className="guide">
            <img className="guide__image" src={googleImage} alt="Google's app passwords page, with a field for the app name" />
            <ol className="guide__steps">
              <li>a. First open <Button variant="link" strong href="?google=app-passwords" newTab iconAfter="external">App passwords</Button></li>
              <li>b. Fill the app name <Button variant="text" iconAfter="copy" label="Copy the app name respondio" copyText="respondio">respondio</Button></li>
              <li>c. Click <strong>Create</strong>, then copy the 16-letter code. Google shows it only once.</li>
            </ol>
          </div>
          <p>Google says it's not available? <Button variant="link" strong href="?google=two-step" newTab>Turn on 2-Step Verification</Button> first, then try again.</p>
        </StepItem>
        <StepItem number={2} title="Paste the code here">
          <div className="guide__paste">
            <TextField label="App password code" hideLabel type="password" placeholder="Paste 16-letter code from Google" value={code} onChange={setCode} />
            <Button disabled={!isAppPassword(code)} onClick={() => onUse(clean(code))}>Use this Password</Button>
          </div>
        </StepItem>
      </ol>
    </Dialog>
  );
}

export function GmailForm({ start, email, onEmail, onGuide, onBack, onDone }) {
  const [code, setCode] = useState(start.guide ? '' : start.code ?? '');
  const [error, setError] = useState(start.rejected ? rejectedMessage : '');
  const [guide, setGuideOpen] = useState(Boolean(start.guide));
  const setGuide = (open) => { setGuideOpen(open); onGuide(open); };
  const [checking, setChecking] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const submit = (event) => {
    event.preventDefault();
    if (checking) return;
    setChecking(true);
    timer.current = setTimeout(() => {
      setChecking(false);
      if (isAppPassword(code) && clean(code).toLowerCase() !== REJECTED_CODE) onDone();
      else setError(rejectedMessage);
    }, 1200);
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="page-back"><Button variant="link" icon="back" onClick={onBack}>Back</Button></div>
      <h1 className="heading form__heading">Enter your Gmail address and a Google app password</h1>
      <p className="subheading">Fill up the following information of your email channel.</p>
      <div className="form__fields">
        <TextField label="Email Address" value={email} onChange={onEmail} placeholder="yourname@gmail.com" />
        <TextField label="App Password" type="password" placeholder="16-letter code from Google" value={code} error={error}
          info="Use the 16-letter code from Google, not your Gmail password."
          onChange={(value) => { setCode(value); setError(''); }}
          aside={<>Don't have an app password? <Button variant="link" onClick={() => setGuide(true)}>Create one in Google</Button></>} />
      </div>
      <div><Button type="submit" loading={checking} disabled={!email || !code}>Next</Button></div>
      {guide && (
        <PasswordGuide initialCode={start.guide ? start.code ?? '' : ''} onClose={() => setGuide(false)}
          onUse={(value) => { setCode(value); setError(''); setGuide(false); }} />
      )}
    </form>
  );
}
