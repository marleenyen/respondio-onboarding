import { Button } from '../components/Button.jsx';

export default {
  title: 'Components/Button', component: Button,
  args: { children: 'Connect', variant: 'primary', size: 'sm' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'link', 'text', 'icon', 'outline-icon'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export const Default = {};
export const Large = { args: { size: 'lg' } };
export const Block = { args: { size: 'md', block: true, children: 'Sign Up' } };
export const Secondary = { args: { variant: 'secondary', size: 'md', children: 'Go back to Channels' } };
export const Link = { args: { variant: 'link', strong: true, children: 'App passwords', iconAfter: 'external' } };
export const Back = { args: { variant: 'link', icon: 'back', children: 'Back' } };
export const CopyIcon = { args: { variant: 'outline-icon', children: undefined, icon: 'copy', label: 'Copy the email link', copyText: 'mailto:yourname@gmail.com' } };
export const Loading = { args: { loading: true, children: 'Next' } };
export const Disabled = { args: { disabled: true, children: 'Complete' } };
export const HoverAndFocus = { name: 'Hover and focus', parameters: { docs: { description: { story: 'Point at the button, or press Tab, to see the hover colour and the focus ring.' } } } };
