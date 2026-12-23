import { useState } from 'react';
import { Art } from '../../assets/Art.jsx';
import { AppFrame } from '../../current/AppFrame.jsx';
import { Button } from '../../components/Button.jsx';
import { CurrentCard } from '../../current/CurrentCard.jsx';
import { CurrentField } from '../../current/CurrentField.jsx';

const item = (label, icon, extra) => ({ label, icon: `inbox-${icon}`, ...extra });
const menu = {
  title: 'Inbox',
  groups: [
    { items: [item('All', 'all', { count: 2, selected: true }), item('Mine', 'mine', { count: 2 }), item('Collaborations', 'collaborations'), item('Unassigned', 'unassigned', { count: 0, unread: true }), item('Incoming Calls', 'incoming-calls'), item('Create AI Agent', 'create-ai-agent')] },
    { label: 'Lifecycle', items: [{ emoji: '🆕', label: 'New Lead', count: 2, unread: true }, { emoji: '🔥', label: 'Hot Lead' }, { emoji: '💵', label: 'Payment' }, { emoji: '🤩', label: 'Customer' }] },
    { label: 'Team Inbox', items: [], empty: 'No inboxes created' },
    { label: 'Custom Inbox', items: [], empty: 'No inboxes created' },
  ],
};
const draft = `Hi Marleen,

Thank you for your interest in ordering Vitamin C Boost for your pharmacy event.

To prepare an accurate quotation, please confirm the following details:

Required quantity: ___ units or ___ cartons
Preferred product variant: ___ mg / ___ ml / ___ tablets per pack`;
const lead = <><span className="inbox__lead"><span aria-hidden="true">🆕</span> New Lead</span><Art name="avatar-me-small" /></>;

/* respond.io's current Inbox. The reply now sends, because the app password was checked during setup. */
export function Inbox({ email }) {
  const [text, setText] = useState('');
  const [reply, setReply] = useState('');
  const send = () => { setReply(text.trim()); setText(''); };
  return (
    <AppFrame active="inbox" title="Inbox" menu={menu} started flush>
      <div className="inbox">
        <section className="inbox__list" aria-label="Chats">
          <div className="inbox__tabs"><strong>Chats</strong><span>Calls</span><Art name="chat-actions" /></div>
          <div className="inbox__filter">Open, Newest <Art name="chevron-small" /><Art name="toggle-off" /><small>Unreplied</small></div>
          <CurrentCard tone="conversation" selected logo="avatar-contact" title="Marleen" meta="4:00 PM" description={reply ? `↗ ${reply}` : 'Hi, Clinic. Im marleen, i want to order in bulk'} footer={lead} />
          <CurrentCard tone="conversation" logo="avatar-team" title="Gmail Team" meta="3:58 PM" description="↗ done" footer={lead} />
        </section>
        <section className="inbox__chat" aria-label="Conversation with Marleen">
          <header className="inbox__header">
            <Art name="avatar-contact" />
            <div className="inbox__contact"><h1>Marleen</h1><p>Conversation auto-closes tomorrow, 4:00 PM</p></div>
            <span className="inbox__stage"><span aria-hidden="true">🆕</span> New Lead</span>
            <Art name="header-actions" className="inbox__actions" />
            <span className="inbox__close"><Art name="close-check" />Close</span>
          </header>
          <div className="inbox__messages">
            <p className="inbox__event">Today</p>
            <div className="inbox__message">
              <Art name="avatar-contact" />
              <CurrentCard tone="incoming" title={<><Art name="caret" /> Order in Bulk</>} meta={<Art name="incoming-actions" />}>
                Hi, Clinic. Im marleen, i want to order in bulk for the pharmacy as I will have an event for a big event for vit c boost. Can I get a quotation on that?
              </CurrentCard>
            </div>
            <p className="inbox__event">Lifecycle Stage New Lead added</p>
            <p className="inbox__event">Assigned to you</p>
            <div role="status">
              {reply && (
                <div className="inbox__message inbox__message--mine">
                  <CurrentCard tone="outgoing" title={<><Art name="caret" /> Order in Bulk</>} meta={<Art name="reply" />}>{reply}</CurrentCard>
                  <Art name="avatar-me" />
                </div>
              )}
            </div>
          </div>
          <div className="inbox__composer">
            <div className="inbox__from"><Art name="logo-gmail" /><span>SMTP - Gmail - to: {email}</span><Button variant="text" icon="ai-assist-purple" onClick={() => setText(draft)}>AI Assist</Button></div>
            <div className="inbox__subject">Subject: Order in Bulk</div>
            <div className="inbox__strip"><Art name="format-bar" /></div>
            <CurrentField multiline label="Your reply" placeholder="Use '/' for snippets, '$' for variables, ':' for emoji" value={text} onChange={setText} />
            <div className="inbox__send"><div className="inbox__strip"><Art name="composer-tools" /></div><Button icon="send" label="Send" disabled={!text.trim()} onClick={send} /></div>
          </div>
          <div className="inbox__footer"><span><Art name="comment" />Add comment</span><span className="inbox__summarize"><Art name="summarize" />Summarize</span></div>
        </section>
        <div className="inbox__toolbar"><Art name="contact-toolbar" /></div>
      </div>
    </AppFrame>
  );
}
