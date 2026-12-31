import type { ReactNode } from 'react';

export type JourneyItem = {
  heading: string;
  body: string;
  /** Either a screenshot path or an illustration from PlatformVisuals. */
  img?: string;
  visual?: ReactNode;
};

/** Alternating text and picture rows. Shared by the homepage, /growth/ and /the-system/. */
export default function FeatureJourney({
  items,
  headingLevel: Heading = 'h3',
}: {
  items: JourneyItem[];
  headingLevel?: 'h2' | 'h3';
}) {
  return (
    <div className="growth-journey-list">
      {items.map((item) => (
        <div key={item.heading} className="growth-journey-item">
          <div className="growth-journey-text">
            <Heading>{item.heading}</Heading>
            <p>{item.body}</p>
          </div>
          <div className="growth-journey-visual growth-journey-visual--media" aria-hidden="true">
            {item.img ? <img src={item.img} alt="" loading="lazy" /> : item.visual}
          </div>
        </div>
      ))}
    </div>
  );
}
