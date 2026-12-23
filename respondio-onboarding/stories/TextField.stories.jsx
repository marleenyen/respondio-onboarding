import { useState } from 'react';
import { Button } from '../components/Button.jsx';
import { TextField } from '../components/TextField.jsx';

export default {
  title: 'Components/TextField', component: TextField,
  args: { label: 'Email Address', value: '', placeholder: 'yourname@gmail.com' },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <TextField {...args} value={value} onChange={setValue} />;
  },
};
const appPassword = { label: 'App Password', type: 'password', placeholder: '16-letter code from Google', info: 'Use the 16-letter code from Google, not your Gmail password.' };

export const Default = {};
export const Filled = { args: { value: 'yourname@gmail.com' } };
export const WithTooltip = { args: appPassword, parameters: { docs: { description: { story: 'Point at the info icon, or press Tab, to open the tooltip.' } } } };
export const WithHelpLink = { args: { ...appPassword, aside: <>Don't have an app password? <Button variant="link">Create one in Google</Button></> } };
export const Error = { args: { ...appPassword, value: 'mypassword', error: "Google didn't accept this app password. Check the 16 letters, or create a new one." } };
export const PasswordRules = {
  args: { label: 'Password', type: 'password', value: 'abcd', rules: [
    { label: 'Contains at least 8 characters', met: false }, { label: 'Contains at least 1 number', met: false }, { label: 'Contains at least 1 lowercase', met: true },
  ] },
};
export const ReadOnlyWithCopy = { args: { value: '000000_abc123@respondmail.io', readOnly: true, copyable: true } };
export const Disabled = { args: { value: 'yourname@gmail.com', disabled: true } };
