import { Eyebrow } from './Nav';
import FeatureJourney, { type JourneyItem } from './FeatureJourney';
import { ChatCrm, ChatFocus, ChatTask } from './PlatformVisuals';

const ITEMS: JourneyItem[] = [
  {
    heading: '“What should I focus on today?”',
    body: 'Ask between meetings, on your phone. The answer comes from your own pipeline: who to contact, what to do and why it matters today.',
    visual: <ChatFocus />,
  },
  {
    heading: '“Remind me to follow up with Sam next Friday.”',
    body: "Say yes and it's in Tailwind. One place for everything you need to do, so tomorrow's priorities already know about it.",
    visual: <ChatTask />,
  },
  {
    heading: '“Check my CRM and update Tailwind.”',
    body: "Keep the CRM you've got. Claude reads what you did there and suggests the updates. You just say yes. No double entry.",
    visual: <ChatCrm />,
  },
  {
    heading: 'Deal stuck?',
    body: 'Get a plan for that specific opportunity: where it stands, what to do next and what could trip it up. Your own deal advisor, without the commission.',
    img: '/assets/screenshots/sales-advisor.png',
  },
];

/** "What working with Tailwind actually feels like": homepage and /growth/. */
export default function FeelsLike() {
  return (
    <section className="growth-journey section" id="journey">
      <div className="container">
        <div className="section-head">
          <Eyebrow>What working with Tailwind actually feels like</Eyebrow>
          <h2 className="disp">Keep working the way you do now. Just get more from it.</h2>
          <p>The 24/7 version of me lives inside the Tailwind platform, which plugs into your Claude, so there&apos;s no new system to learn.</p>
        </div>
        <FeatureJourney items={ITEMS} />
        <a className="text-link" href="/the-system/">See everything it does &rarr;</a>
      </div>
    </section>
  );
}
