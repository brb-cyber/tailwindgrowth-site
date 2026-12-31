'use client';

import { useState } from 'react';
import { Eyebrow } from './Nav';
import { HOME_FAQS } from './homeFaqs';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section tint" id="faq">
      <div className="container">
        <div className="section-head">
          <Eyebrow>Common questions</Eyebrow>
          <h2 className="disp">Good to know.</h2>
        </div>
        <div className="faq-list">
          {HOME_FAQS.map((f, i) => (
            <div className={'faq-item' + (openIndex === i ? ' open' : '')} key={i}>
              <button
                className="faq-q"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                aria-expanded={openIndex === i}
              >
                <span>{f.q}</span>
                <span className="faq-ic" aria-hidden="true"></span>
              </button>
              <div className="faq-a" aria-hidden={openIndex !== i}>
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
