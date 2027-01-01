import { Eyebrow } from './Nav';

const SERVICES = [
  {
    icon: 'vector-3',
    title: 'Know what matters today',
    description:
      'The one to three actions that will move your pipeline most, ready each day. Skip the digging. Go straight to action.',
  },
  {
    icon: 'vector-5',
    title: 'Just ask Claude',
    description:
      'Tailwind plugs into your Claude, so you can add a task, check a deal or plan your day by asking. On your desktop or phone.',
  },
  {
    icon: 'vector-6',
    title: 'The admin, sorted',
    description:
      'Meeting briefs, proposals, agreements and follow-ups, so you can focus on the conversations that win work.',
  },
];

export default function Services() {
  return (
    <section className="section tint" id="services">
      <div className="container">
        <div className="section-head">
          <Eyebrow>What we handle</Eyebrow>
          <h2 className="disp">Work less. Win more.</h2>
        </div>
        <div className="svc-grid">
          {SERVICES.map((s) => (
            <div className="svc" key={s.title}>
              <div className="svc-ic">
                <img src={`/assets/vectors/${s.icon}-pine.svg`} alt="" aria-hidden="true" />
              </div>
              <h4>{s.title}</h4>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
