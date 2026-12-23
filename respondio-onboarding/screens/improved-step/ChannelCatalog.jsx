import { useState } from 'react';
import { Art } from '../../assets/Art.jsx';
import { AppFrame } from '../../current/AppFrame.jsx';
import { Button } from '../../components/Button.jsx';
import { CurrentCard } from '../../current/CurrentCard.jsx';
import { CurrentField } from '../../current/CurrentField.jsx';

const item = (label, icon, extra) => ({ label, icon: `set-${icon}`, ...extra });
const menu = {
  title: 'Workspace settings',
  groups: [
    { label: 'General settings', items: [item('General info', 'general-info')] },
    { label: 'User role settings', items: [item('User settings', 'user-settings'), item('Team settings', 'team-settings')] },
    { label: 'Apps', items: [item('Channels', 'channels', { selected: true }), item('Integrations', 'integrations'), item('Growth widgets', 'growth-widgets')] },
    { label: 'Inbox settings', items: [item('Contact fields', 'contact-fields'), item('Lifecycle', 'lifecycle'), item('Conversations', 'conversations'), item('Snippets', 'snippets'), item('Tags', 'tags'), item('AI Assist', 'ai-assist'), item('AI Prompts', 'ai-prompts'), item('Calls', 'calls', { tag: 'New' })] },
    { label: 'Data settings', items: [item('Files', 'files'), item('Contacts import', 'contacts-import')] },
  ],
};

const sections = [
  { name: 'Business Messaging', channels: [
    ['WhatsApp Business Platform (API)', 'whatsapp', 'green', 'Connect WhatsApp Business API via Facebook to enable seamless customer engagement and support.', 'Popular'],
    ['TikTok', 'tiktok', 'grey', 'Connect TikTok Business Messaging to engage with a whole new audience from TikTok.', 'Beta'],
    ['Facebook Messenger', 'messenger', 'blue', 'Connect Facebook Messenger to engage with your customers on the world\'s largest social media platform.', 'Popular'],
    ['Instagram', 'instagram', 'pink', 'Connect Instagram to reply to private messages and build strong brand...'],
    ['Telegram', 'telegram', 'sky', 'Connect Telegram Bot to provide real-time support when customers reach out.'],
    ['Viber', 'viber', 'purple', 'Connect Viber Bot to enable customer support and engagement on Viber.'],
    ['LINE', 'line', 'green', 'Connect LINE Official Account to provide timely support to your customers...'],
    ['WeChat', 'wechat', 'green', 'Connect WeChat Official Account for customer engagement, brand...'],
    ['WhatsApp Cloud API', 'whatsapp-cloud', 'blue', 'Connect WhatsApp Cloud API and manage your messages easily in one...'],
    ['Custom Channel', 'custom', 'orange', 'Connect any channels not natively available in respond.io to expand your...'],
  ] },
  { name: 'Email', channels: [
    ['Google Workspace', 'google', 'orange', 'Connect Google Workspace to streamline your email communication.'],
    ['Gmail', 'gmail', 'orange', 'Connect Gmail via SMTP to manage your email communication seamlessly.'],
    ['Yahoo', 'yahoo', 'purple', 'Connect Yahoo Mail via SMTP to manage your email communication seamlessly.'],
    ['Microsoft 365 and Outlook', 'microsoft', 'sky', 'Connect Microsoft 365 or Outlook to manage your email communication.', 'New'],
    ['Other Email', 'other-email', 'sky', 'Connect other email providers via SMTP to manage your email...'],
  ] },
];
const tabs = ['All', 'Business Messaging', 'Calls', 'RCS', 'SMS', 'Email', 'Live Chat'];
const working = ['All', ...sections.map((section) => section.name)];

/* respond.io's current page, unchanged. Only Gmail can be connected here. */
export function ChannelCatalog({ onBack, onConnect }) {
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');
  const [searching, setSearching] = useState(false); // phone only: the search icon opens the field
  const shown = sections
    .filter((section) => tab === 'All' || section.name === tab)
    .map((section) => ({ ...section, channels: section.channels.filter(([name]) => name.toLowerCase().includes(search.trim().toLowerCase())) }))
    .filter((section) => section.channels.length);

  return (
    <AppFrame menu={menu} title="Settings" onBack={onBack} flush
      topAction={<Button variant="icon" icon="search" label="Search channels" aria-expanded={searching} onClick={() => setSearching(!searching)} />}>
      <header className="catalog__header">
        <Art name="tags" />
        <div><h1 className="catalog__title">Channel Catalog</h1><p>Manage your messaging channels and discover new ones to help you acquire more customers.</p></div>
      </header>
      <div className="catalog">
        <div className={`catalog__tools${searching ? ' is-searching' : ''}`}>
          <div className="catalog__tabs" role="group" aria-label="Channel type">
            {tabs.map((name) => (
              <button key={name} type="button" aria-pressed={tab === name} onClick={() => working.includes(name) && setTab(name)}
                title={working.includes(name) ? undefined : 'Not part of this prototype'}>{name}</button>
            ))}
          </div>
          <div className="catalog__search"><CurrentField label="Search Channel Catalog" icon="search" placeholder="Search Channel Catalog" value={search} onChange={setSearch} /></div>
        </div>
        {shown.map((section) => (
          <section key={section.name} aria-label={section.name}>
            <h2 className="catalog__section">{section.name}</h2>
            <div className="catalog__grid">
              {section.channels.map(([name, logo, tint, description, badge]) => (
                <CurrentCard key={name} level={3} tone="channel" tint={tint} logo={`logo-${logo}`} title={name} description={description} badge={badge}
                  footer={<Button variant="secondary" label={`Connect ${name}`} title={name === 'Gmail' ? undefined : 'Only Gmail is part of this prototype'} onClick={name === 'Gmail' ? onConnect : undefined}>Connect</Button>} />
              ))}
            </div>
          </section>
        ))}
        {!shown.length && <p>No channels found.</p>}
      </div>
    </AppFrame>
  );
}
