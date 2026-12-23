import { useState } from 'react';
import { Art } from '../../assets/Art.jsx';
import { Button } from '../../components/Button.jsx';
import { SetupCard } from '../../components/SetupCard.jsx';
import { StepItem } from '../../components/StepItem.jsx';

const chapters = [
  ['Connect gmail', '00:00'], ['Create App Password', '00:30'], ['Complete Form', '01:00'],
  ['Set up forwarding email', '02:00'], ['Verify forwarding email', '02:30'],
];

/* The video is a placeholder. Picking a chapter only marks it. */
export function Tutorial() {
  const [current, setCurrent] = useState(null);
  return (
    <SetupCard title="Step by step tutorial" meta="3 mins" media={<Art name="video-large" label="Tutorial video (placeholder)" />}>
      <ol>
        {chapters.map(([title, time], index) => (
          <StepItem key={title} number={index + 1} title={title} time={time} current={current === index} onSelect={() => setCurrent(index)} />
        ))}
      </ol>
    </SetupCard>
  );
}

export function Intro({ onBack, onConnect }) {
  return (
    <div className="intro">
      <div className="page-back"><Button variant="link" icon="back" onClick={onBack}>Back</Button></div>
      <Art name="hero" label="Gmail connects to respond.io" className="intro__hero" />
      <h1 className="heading heading--large">Connect Gmail to Respond.io</h1>
      <p className="subheading">Connect Gmail by SMTP and set up mail forwarding.</p>
      <div className="intro__action"><Button size="lg" onClick={onConnect}>Connect</Button></div>
      <Tutorial />
    </div>
  );
}
