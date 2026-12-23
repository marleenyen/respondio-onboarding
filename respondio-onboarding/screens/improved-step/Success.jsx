import { Button } from '../../components/Button.jsx';

export function Success({ email, onChannels, onInbox }) {
  return (
    <div className="success">
      <div className="success__copy">
        <h1 className="heading">You Have Successfully Connected Email!</h1>
        <p>You can now send and receive emails on this channel.</p>
        <p>Scan the QR code or click on the link below and send a message to this account. Check and see if you can start receiving messages on your Inbox.</p>
      </div>
      <div className="success__actions">
        <div className="success__qr" role="img" aria-label="QR code placeholder"><span>QR code placeholder</span></div>
        <div className="success__link">
          <Button variant="link" copyText={`mailto:${email}`}>mailto:{email}</Button>
          <Button variant="outline-icon" icon="copy" label="Copy the email link" copyText={`mailto:${email}`} />
        </div>
        <div className="success__buttons">
          <Button variant="secondary" size="md" block onClick={onChannels}>Go back to Channels</Button>
          <Button size="md" block onClick={onInbox}>Go to Inbox</Button>
        </div>
      </div>
    </div>
  );
}
