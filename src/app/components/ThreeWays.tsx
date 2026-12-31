// The three tiers, short (homepage) and full (How We Help), kept together so
// the two pages can't drift apart.
const WAYS = [
  {
    name: 'Done by you',
    quote: 'You want a plan, and someone to keep you to it.',
    includes: ['Growth strategy', 'Monthly check-in'],
    body: "We set your growth strategy together, then meet monthly to work through deals, decisions and what's next. You put it into action.",
    changes: 'you know where to focus, and growth keeps moving when client work gets loud.',
  },
  {
    name: 'Done with you',
    quote: 'You want your time back, without adding headcount.',
    includes: ['Everything in Done by you', 'Skills built for your business', 'Me on call between sessions'],
    body: "I also build skills for your business, one or two at a time so they stick, and I'm on call between sessions. You use them in your everyday work.",
    changes: 'less admin, more capacity and better margins, without hiring every time you grow.',
  },
  {
    name: 'Done for you',
    quote: "You're flat out, and there's no one to drive growth.",
    includes: ['Everything in Done with you', 'Hands-on work to get it done', 'Me as extra sales and commercial capacity'],
    body: "I also do the work with you: weekly pipeline meetings, outbound campaigns, and the dashboards that show if you're on track.",
    changes: "growth has an owner, and you're free to do the work only you can do.",
    example:
      'a flat-out founder with no one dedicated to growth. I run the weekly pipeline meeting, build the target lists and track the numbers, so they can stay in front of clients.',
  },
];

/** Full cards for How We Help. */
export function ThreeWaysDetail() {
  return (
    <div className="ways-grid">
      {WAYS.map((w) => (
        <div className="way" key={w.name}>
          <h3>{w.name}</h3>
          <p>{w.body}</p>
          <p><strong>What changes:</strong> {w.changes}</p>
          {w.example && <p><strong>For example:</strong> {w.example}</p>}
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
          <h2 className="disp">Three ways to work together.</h2>
        </div>
        <div className="ways-grid">
          {WAYS.map((w) => (
            <div className="way" key={w.name}>
              <h3>{w.name}</h3>
              <p className="way-quote">{w.quote}</p>
              <ul>
                {w.includes.map((i) => (
                  <li key={i}>{i}</li>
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
