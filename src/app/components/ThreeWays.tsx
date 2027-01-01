import { Eyebrow } from './Nav';

// The three tiers, short (homepage) and full (How We Help), kept together so
// the two pages can't drift apart.
const WAYS = [
  {
    name: 'In your corner',
    label: 'Done by you',
    quote: 'You want a plan, and someone to keep you to it.',
    includes: ['Growth strategy', 'Monthly check-in'],
    body: "We set your growth strategy together, then meet monthly to work through deals, decisions and what's next. You put it into action.",
    changes: 'you know where to focus, and growth keeps moving when client work gets loud.',
  },
  {
    name: 'By your side',
    label: 'Done with you',
    quote: 'You want your time back, without adding headcount.',
    includes: [<>Everything from <em>In your corner</em></>, 'AI set up to do your repeat jobs', 'Me on call between sessions'],
    body: "I also set up AI to handle the repeat jobs in your business, your way, like meeting prep, recaps and qualifying leads (we call these AI skills). We do one or two at a time so they stick. With the Tailwind platform alongside and me on call, you get more done with the team you've got.",
    changes: 'less admin, more capacity and better margins, without hiring every time you grow.',
  },
  {
    name: 'On your team',
    label: 'Done for you',
    quote: "You're flat out, and there's no one to drive growth.",
    includes: [<>Everything from <em>By your side</em></>, 'Hands-on work to get it done', 'Me as extra sales and commercial capacity'],
    body: "I also do the work with you: weekly pipeline meetings, outbound campaigns, and the dashboards that show if you're on track.",
    changes: "growth has an owner, and you're free to do the work only you can do.",
  },
];

/** Full cards for How We Help. */
export function ThreeWaysDetail() {
  return (
    <div className="ways-grid">
      {WAYS.map((w) => (
        <div className="way" key={w.name}>
          <h3>{w.name}</h3>
          <p className="way-label">{w.label}</p>
          <p>{w.body}</p>
          <p><strong>What changes:</strong> {w.changes}</p>
        </div>
      ))}
    </div>
  );
}

/** Short section for the homepage. */
export default function ThreeWays() {
  return (
    <section className="section" id="three-ways">
      <div className="container">
        <div className="section-head">
          <Eyebrow>On your terms</Eyebrow>
          <h2 className="disp">Three ways to work together.</h2>
        </div>
        <div className="ways-grid">
          {WAYS.map((w) => (
            <div className="way" key={w.name}>
              <h3>{w.name}</h3>
              <p className="way-label">{w.label}</p>
              <p className="way-quote">{w.quote}</p>
              <ul>
                {w.includes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="ways-note">
          The 24/7 version of me is included in all three. Got a one-off in mind? I run
          strategy days and projects too.
        </p>
        <a className="text-link" href="/fractional-cro/#how-we-work">See how I help &rarr;</a>
      </div>
    </section>
  );
}
