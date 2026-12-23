import { useState } from 'react';
import { Art } from '../../assets/Art.jsx';
import { Button } from '../../components/Button.jsx';
import { SetupCard } from '../../components/SetupCard.jsx';
import { StepItem } from '../../components/StepItem.jsx';
import { AppFrame } from '../../current/AppFrame.jsx';
import '../improved-step/screens.css'; // the same page layout as the Gmail setup

const chapters = [
  ['Check your phone number', '00:00'], ['Check Meta Business access', '00:30'], ['Connect with Facebook', '01:00'],
  ['Verify your number', '02:00'], ['Send a test message', '02:30'],
];

/* Task 3: one new screen, made only with the components in the guide. The video is a placeholder. */
export default function ConnectWhatsApp() {
  const [chapter, setChapter] = useState(null);
  const [clicked, setClicked] = useState(false);
  const goBack = () => { window.location.hash = 'channels'; };

  return (
    <AppFrame wide helpFooter logo="logo-whatsapp" title="Connect WhatsApp" onBack={goBack} name="WhatsApp Business Platform (API)"
      description="Connect WhatsApp Business API via Facebook to enable seamless customer engagement and support.">
      <div className="intro">
        <div className="page-back"><Button variant="link" icon="back" onClick={goBack}>Back</Button></div>
        <Art name="hero-whatsapp" label="WhatsApp connects to respond.io" className="intro__hero" />
        <h1 className="heading heading--large">Connect WhatsApp to Respond.io</h1>
        <p className="subheading">Check your phone number and connect your Meta Business account.</p>
        <div className="intro__action">
          <Button size="lg" onClick={() => setClicked(true)}>Connect</Button>
          <p className="subheading" role="status">{clicked && "Next is respond.io's current eligibility check. It isn't part of this prototype."}</p>
        </div>
        <SetupCard title="Step by step tutorial" meta="3 mins" media={<Art name="video-large-whatsapp" label="Tutorial video (placeholder)" />}>
          <ol>
            {chapters.map(([title, time], index) => (
              <StepItem key={title} number={index + 1} title={title} time={time} current={chapter === index} onSelect={() => setChapter(index)} />
            ))}
          </ol>
        </SetupCard>
      </div>
    </AppFrame>
  );
}
