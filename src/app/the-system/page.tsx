import type { Metadata } from 'next';
import Nav, { Eyebrow } from '../components/Nav';
import Footer from '../components/Footer';
import FeatureJourney, { type JourneyItem } from '../components/FeatureJourney';
import { ChatCrm, ChatDeal, PipelineForecast, TargetsList, WeeklyKpis } from '../components/PlatformVisuals';

const TITLE = 'The Tailwind System: Your 24/7 Growth Partner | Tailwind Growth';
const DESCRIPTION =
  "Know what to work on each day, add tasks by asking Claude and keep the CRM you've got. See how the Tailwind system helps B2B founders win more work.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/the-system/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'Tailwind Growth',
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://tailwindgrowth.ai/the-system/',
    images: [{ url: '/assets/images/team-office.jpg', width: 1200, height: 630, alt: 'Tailwind Growth: grow on your terms' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/assets/images/team-office.jpg'],
  },
};

const BOOK_URL = 'https://calendar.app.google/x2YHKEPb5wzDa4JY6';
const SHOTS = '/assets/screenshots';

const ITEMS: JourneyItem[] = [
  {
    heading: 'Just ask Claude',
    body: "The Tailwind platform plugs into your Claude. Plan your day, check a deal or add a task by asking, on your desktop or your phone.",
    visual: <ChatDeal />,
  },
  {
    heading: 'Always know what to work on',
    body: 'Each day you get the one to three actions that matter most across your pipeline: who to contact, what to do and why today.',
    img: `${SHOTS}/todays-priorities.png`,
  },
  {
    heading: "Keep the CRM you've got",
    body: 'Claude reads your activity in HubSpot or another CRM it connects to, then suggests the updates. You approve them. No double entry.',
    visual: <ChatCrm />,
  },
  {
    heading: 'Deal stuck?',
    body: 'Get a plan for that specific opportunity: where it stands, what to do next and what could trip it up.',
    img: `${SHOTS}/sales-advisor.png`,
  },
  {
    heading: "See the gap before it's a gap",
    body: 'Know when your next project slot opens and when to start filling the pipeline, before you come up for air and find an empty patch ahead.',
    visual: <PipelineForecast />,
  },
  {
    heading: "Know if you're on track",
    body: 'A weekly look at leads, meetings, proposals and wins, measured against your own recent pace.',
    visual: <WeeklyKpis />,
  },
  {
    heading: 'Keep your dream clients in sight',
    body: "List the organisations you'd love to work with. Tailwind reminds you when it spots a sign the conversation has started.",
    visual: <TargetsList />,
  },
  {
    heading: 'Turn up prepared',
    body: 'A pre-meeting brief with company research lands in your inbox before the call.',
    img: `${SHOTS}/meeting-brief.png`,
  },
  {
    heading: 'Keep relationships warm',
    body: 'Check-in reminders keep you front of mind with your network, with your history in one place.',
    img: `${SHOTS}/contacts.png`,
  },
  {
    heading: 'Proposals and paperwork, sorted',
    body: 'Send proposals, agreements and onboarding forms, with reminders and follow-ups looked after.',
    img: `${SHOTS}/document-workflow.png`,
  },
  {
    heading: 'We set it up for you',
    body: 'Import and migration are handled. Works with Google Workspace and Microsoft 365.',
    img: `${SHOTS}/migration.png`,
  },
];

const CONTROL = [
  "It's off until you switch it on.",
  'Claude asks before every change.',
  'It never emails your leads and never deletes anything.',
  "It can't see your inbox, calendar or files.",
];

export default function TheSystemPage() {
  return (
    <>
      <Nav bookUrl={BOOK_URL} />
      <main>
        <section className="growth-hero" id="top">
          <img
            className="growth-hero-motif"
            src="/assets/vectors/vector-7-white.svg"
            alt=""
            aria-hidden="true"
            style={{ width: 340, height: 340, top: -60, right: -60 }}
          />
          <img
            className="growth-hero-motif"
            src="/assets/vectors/vector-3-lime.svg"
            alt=""
            aria-hidden="true"
            style={{ width: 220, height: 220, bottom: -40, left: -40 }}
          />
          <div className="container">
            <div className="growth-hero-inner">
              <Eyebrow dark>The Tailwind system</Eyebrow>
              <h1 className="growth-hero-h1">
                Grow on your terms.<br />
                <span style={{ color: 'var(--lime)' }}>Any hour of the day.</span>
              </h1>
              <p className="growth-hero-lead">
                I can&apos;t be in every meeting with you. This is the next best thing: the 24/7
                version of me, inside the tools you already use.
              </p>
            </div>
          </div>
        </section>

        <section className="growth-journey section" id="features">
          <div className="container">
            <div className="section-head">
              <h2 className="disp">Meet the Tailwind platform.</h2>
              <p>
                It&apos;s purpose-built to help B2B founders win more work, and it gives you 24/7 access to me. It knows your pipeline, tells you what to focus on today and takes care of the admin, while you keep working the way you do now.
              </p>
            </div>
            <FeatureJourney items={ITEMS} headingLevel="h2" />
          </div>
        </section>

        <section className="section tint" id="control">
          <div className="container">
            <div className="section-head">
              <h2 className="disp">You stay in control.</h2>
            </div>
            <ul className="control-grid">
              {CONTROL.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="ways-note">
              The Claude connector is included in every plan.
            </p>
          </div>
        </section>

        <section className="growth-bottom-cta" id="get-started">
          <div className="container">
            <h2 className="disp system-close">
              The system&apos;s good.<br />
              <span style={{ color: 'var(--lime)' }}>The two of us together is better.</span>
            </h2>
            <a className="btn btn-accent" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
              Book a growth call
            </a>
            <div>
              <a className="text-link on-dark" href="/fractional-cro/">See how I help &rarr;</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
