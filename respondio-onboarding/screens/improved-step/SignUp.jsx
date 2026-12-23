import { useState } from 'react';
import { Button } from '../../components/Button.jsx';
import { TextField } from '../../components/TextField.jsx';

const unsafe = "This password can't be used for security reasons. Avoid using common words, your name, or patterns like “1234”";
// Rejects a password that contains any of these. The names are the sample user's.
const avoid = ['password', 'qwerty', 'admin', 'welcome', 'letmein', 'marleen', 'olivia', '1234', 'abcd'];
const isUnsafe = (value) => avoid.some((word) => value.toLowerCase().includes(word));

export function SignUp({ fresh, onDone }) {
  const [password, setPassword] = useState(fresh ? '' : 'Abcd123!');
  const [confirm, setConfirm] = useState(fresh ? '' : 'Abcd123!');
  const [error, setError] = useState(fresh ? '' : unsafe);
  const [mismatch, setMismatch] = useState('');

  const rules = [
    { label: 'Contains at least 1 special character', met: /[^A-Za-z0-9]/.test(password) },
    { label: 'Contains at least 8 characters', met: password.length >= 8 },
    { label: 'Contains at least 1 uppercase', met: /[A-Z]/.test(password) },
    { label: 'Contains at least 1 number', met: /\d/.test(password) },
    { label: 'Contains at least 1 lowercase', met: /[a-z]/.test(password) },
  ];
  const strong = rules.every((rule) => rule.met);

  const submit = (event) => {
    event.preventDefault();
    if (isUnsafe(password)) return setError(unsafe);
    if (password !== confirm) return setMismatch("Passwords don't match.");
    return onDone();
  };

  return (
    <main className="auth">
      <form className="auth__form" onSubmit={submit}>
        <h1 className="auth__title">Welcome to respond.io. Set your password to continue.</h1>
        <TextField label="Password" hideLabel placeholder="Password" type="password" value={password} error={error}
          rules={password && !strong ? rules : undefined}
          onChange={(value) => { setPassword(value); setError(''); setMismatch(''); }} />
        <TextField label="Confirm Password" hideLabel placeholder="Confirm Password" masked value={confirm} error={mismatch}
          onChange={(value) => { setConfirm(value); setMismatch(''); }} />
        <Button type="submit" size="md" block disabled={!strong || !confirm}>Sign Up</Button>
      </form>
    </main>
  );
}
