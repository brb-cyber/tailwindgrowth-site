import Nav from './components/Nav';
import Hero from './components/Hero';
import LogoStrip from './components/LogoStrip';
import TheSystem from './components/TheSystem';
import GrowthLeader from './components/GrowthLeader';
import ThreeWays from './components/ThreeWays';
import Services from './components/Services';
import FeelsLike from './components/FeelsLike';
import AboutFounder from './components/AboutFounder';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import { HOME_FAQS } from './components/homeFaqs';
import CTABand from './components/CTABand';
import Footer from './components/Footer';

const BOOK_URL = 'https://calendar.app.google/x2YHKEPb5wzDa4JY6';

// Homepage FAQ schema. Kept here, not in layout.tsx, so pages with their own
// FAQ (fractional-cro, growth-sprint, insights articles) don't get two FAQPage blocks.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <Nav bookUrl={BOOK_URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main>
        <Hero bookUrl={BOOK_URL} />
        <LogoStrip />
        <TheSystem />
        <GrowthLeader />
        <ThreeWays />
        <Services />
        <FeelsLike />
        <AboutFounder />
        <Testimonials />
        <FAQ />
        <CTABand bookUrl={BOOK_URL} />
      </main>
      <Footer />
    </>
  );
}
