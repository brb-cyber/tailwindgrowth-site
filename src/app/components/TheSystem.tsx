import { Eyebrow } from './Nav';

export default function TheSystem() {
  return (
    <section className="section" id="thesystem">
      <div className="container">
        <div className="section-head">
          <Eyebrow>AI-native B2B growth system</Eyebrow>
          <h2 className="disp">Harness your tailwind.</h2>
          <p>
            Most founders are stuck choosing between hiring a salesperson they can&apos;t
            afford and an agency that treats them like a number. You get a senior partner in
            your corner, and a system that backs you up between sessions. Both built around
            how you already work.
          </p>
        </div>
        <div className="duo">
          <div className="feature-card dark">
            <div className="feature-ic">
              <img src="/assets/vectors/vector-9-lime.svg" alt="" aria-hidden="true" />
            </div>
            <h3>The partner</h3>
            <p>
              Someone who&apos;s done it before, embedded in your team. Strategy, accountability
              and a senior sounding board, without a full-time hire on the books.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-ic">
              <img src="/assets/vectors/vector-5-indigo.svg" alt="" aria-hidden="true" />
            </div>
            <h3>The system</h3>
            <p>
              Always know your next move. It&apos;s the 24/7 version of me: it knows your
              pipeline, tells you what matters most today, and works inside the tools you
              already use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
