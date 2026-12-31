import { Eyebrow } from './Nav';

const POINTS = [
  {
    title: 'Keep moving.',
    body: "You know what to do. It slips when nobody's asking. I ask.",
  },
  {
    title: 'Think out loud.',
    body: "Bring the half-formed idea, the tricky client or the big hire. You'll leave with a clear next step.",
  },
  {
    title: 'Get your price right.',
    body: "Pricing, margins, contracts and payment terms, from someone who'll tell you the truth about them.",
  },
  {
    title: 'Get it done.',
    body: 'Playbooks, proposals, one-pagers, target lists. I roll up my sleeves and build them with you.',
  },
];

export default function GrowthLeader() {
  return (
    <section className="section pine" id="growth-leader">
      <div className="container">
        <div className="section-head">
          <Eyebrow dark>Your own growth leader</Eyebrow>
          <h2 className="disp">You don&apos;t have to work it all out on your own.</h2>
          <p>You get me, not a junior. I&apos;ve done the job, and I&apos;m in it with you every month.</p>
        </div>
        <div className="leader-grid">
          {POINTS.map((p) => (
            <div className="leader-point" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
        <a className="text-link on-dark" href="/fractional-cro/">See how I help &rarr;</a>
      </div>
    </section>
  );
}
