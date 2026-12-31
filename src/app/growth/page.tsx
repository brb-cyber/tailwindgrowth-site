import type { Metadata } from "next"
import { Suspense } from "react"
import GrowthNav from "./GrowthNav"
import Footer from "../components/Footer"
import CtaButton from "./CtaButton"
import FeelsLike from "../components/FeelsLike"

export const metadata: Metadata = {
  title: "Growth on Your Terms | Tailwind Growth",
  description:
    "The system and the person to win more work — without the chaos. Tailwind gives SME founders the AI-powered growth engine and a fractional growth leader in their corner.",
  robots: { index: false, follow: false },
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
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
          <span className="eyebrow on-dark">
            <img
              className="star"
              src="/assets/logos/icon-lime.svg"
              alt=""
              aria-hidden="true"
            />
            Your growth engine, activated
          </span>
          <h1 className="growth-hero-h1">
            Growth on your<br />
            terms is a<br />
            <span style={{ color: "var(--lime)" }}>click away.</span>
          </h1>
          <p className="growth-hero-lead">
            Finally, everything you need to win new work, and someone in your corner who&apos;s done it before.
          </p>
          <div className="growth-hero-cta">
            <Suspense
              fallback={
                <a
                  className="btn btn-accent"
                  href="https://calendar.app.google/x2YHKEPb5wzDa4JY6"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 17, padding: "17px 40px" }}
                >
                  Let&apos;s get growing
                </a>
              }
            >
              <CtaButton size="lg" />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Trust bar ───────────────────────────────────────────────────────────────

function TrustBar() {
  const items = [
    "Google CASA Tier 2 approved",
    "Foundation clients live on platform",
    "Built on tools you already use",
  ]
  return (
    <div className="growth-trust-bar">
      <div className="container">
        <div className="growth-trust-bar-inner">
          {items.map((item) => (
            <span key={item} className="growth-trust-item">
              <span className="growth-trust-dot" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Features Grid ────────────────────────────────────────────────────────────

const HERO_FEATURES = [
  {
    name: "Just ask Claude",
    label: "Claude connector",
    bg: "linear-gradient(135deg, var(--indigo) 0%, var(--pine) 100%)",
    problem: "Too many tools already, and no appetite for entering things twice",
    benefit: "Add a task, check a deal or plan your day from Claude, on your desktop or phone. No new system to learn.",
  },
  {
    name: "Today's Priorities",
    label: "Prioritisation Agent",
    bg: "linear-gradient(135deg, var(--indigo) 0%, var(--indigo-700) 100%)",
    problem: "Wasting your 30-minute window between calls just working out what to do and where each deal stands",
    benefit: "The one to three actions that will move your pipeline most, ready each day. Skip the digging, go straight to action.",
  },
  {
    name: "Deal advice",
    label: "Sales Advisor",
    bg: "linear-gradient(135deg, var(--pine) 0%, var(--pine-400) 100%)",
    problem: "A deal has gone stuck and you are not sure what to do next. You just want a second opinion.",
    benefit: "On-demand advice, tailored to that specific lead, on the action to take today to get the opportunity moving again.",
  },
  {
    name: "Pipeline Helper",
    label: "Capacity and Forecast",
    bg: "linear-gradient(135deg, var(--pine-800) 0%, var(--pine) 100%)",
    problem: "Guessing at capacity or tracking it in a spreadsheet, and waking up at 3am wondering if there is enough pipeline",
    benefit: "Full visibility of your pipeline and capacity. Proactive notifications when it is time to go out and win more work, so you never get caught short.",
  },
]

function FeaturesGridSection() {
  return (
    <section className="section tint" id="features">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <img className="star" src="/assets/logos/icon-fullcolour.svg" alt="" aria-hidden="true" />
            The platform
          </span>
          <h2 style={{ margin: "16px 0 0" }}>Every feature, built for one job.</h2>
          <p>Winning new work, and keeping you sane while you do it.</p>
        </div>

        <div className="growth-hero-features">
          {HERO_FEATURES.map((f) => (
            <div key={f.name} className="growth-hero-card">
              <div className="growth-hero-card-preview" style={{ background: f.bg }}>
                <span className="pv-name">{f.name}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 7, width: "100%", maxWidth: 220, marginTop: 8 }}>
                  {[0, 1, 2].map((line) => (
                    <div key={line} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.5)", flexShrink: 0 }} />
                      <div style={{ height: 5, borderRadius: 3, background: "rgba(255,255,255,0.3)", flex: 1 }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="growth-hero-card-body">
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--indigo)", display: "block", marginBottom: 8 }}>
                  {f.label}
                </span>
                <h4>{f.name}</h4>
                <p><strong style={{ color: "var(--midnight)", fontWeight: 600 }}>The problem:</strong> {f.problem}</p>
                <p style={{ marginTop: 8 }}><strong style={{ color: "var(--midnight)", fontWeight: 600 }}>What changes:</strong> {f.benefit}</p>
              </div>
            </div>
          ))}
        </div>

        <a className="text-link" href="/the-system/">See everything it does &rarr;</a>
      </div>
    </section>
  )
}

// ─── Why Tailwind ─────────────────────────────────────────────────────────────

const WHY_CARDS = [
  {
    heading: "Google CASA Tier 2 approved",
    body: "The same security bar required of enterprise Google Workspace integrations. Not common for early-stage SaaS. Your data, your pipeline, your client info, taken seriously.",
    iconBg: "var(--indigo-050)",
    iconSrc: "/assets/logos/icon-fullcolour.svg",
  },
  {
    heading: "Built from the ground up for SMEs",
    body: "Not enterprise software turned down. Not a CRM adapted sideways. Every decision was made for how SME service businesses actually win work.",
    iconBg: "var(--pine-100)",
    iconSrc: "/assets/logos/icon-pine.svg",
  },
  {
    heading: "Works where you already work",
    body: "Runs inside Gmail, Google Calendar and Drive, Microsoft 365 and Claude. No new inbox to check. No new tool to learn. No copy-pasting between systems. It slots into the tools you already live in.",
    iconBg: "var(--sky-tint)",
    iconSrc: "/assets/logos/icon-fullcolour.svg",
  },
  {
    heading: "Join the Tailwind community",
    body: "You are not going it alone. Join a community of founders harnessing their tailwind. Share what is working, get a second opinion when a deal goes sideways, and grow alongside people who get it.",
    iconBg: "var(--lime-100)",
    iconSrc: "/assets/logos/icon-pine.svg",
  },
]

function WhyTailwindSection() {
  return (
    <section className="section" id="why">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <img className="star" src="/assets/logos/icon-fullcolour.svg" alt="" aria-hidden="true" />
            Why Tailwind
          </span>
          <h2 style={{ margin: "16px 0 0" }}>Not another growth tool.<br />A growth partner.</h2>
          <p>The platform and the person, working together, designed for businesses like yours.</p>
        </div>
        <div className="growth-why-grid">
          {WHY_CARDS.map((card) => (
            <div key={card.heading} className="growth-why-card">
              <div className="feature-ic" style={{ background: card.iconBg, marginBottom: 16 }} aria-hidden="true">
                <img src={card.iconSrc} alt="" style={{ width: 26, height: 26 }} />
              </div>
              <h4>{card.heading}</h4>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GrowthStepsSection() {
  const steps = [
    {
      n: "01",
      title: "Sign up & go live",
      body: "Create your account in a minute. In parallel, we handle all the customisation for you — you don't touch a thing.",
      iconBg: "var(--indigo-050)",
      numColor: "var(--indigo)",
    },
    {
      n: "02",
      title: "Growth strategy session",
      body: "A focused session to co-create your growth strategy, set goals and markers, and design the plan to embed it.",
      iconBg: "var(--pine-100)",
      numColor: "var(--pine)",
    },
    {
      n: "03",
      title: "Monthly accountability",
      body: "We meet to work active opportunities, review your pipeline, share learnings and stay on track. Your growth partner, on call.",
      iconBg: "var(--lime-100)",
      numColor: "var(--pine)",
    },
  ]
  return (
    <section className="section tint" id="how">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <img className="star" src="/assets/logos/icon-fullcolour.svg" alt="" aria-hidden="true" />
            Your journey
          </span>
          <h2 style={{ margin: "16px 0 0" }}>It&apos;s as easy as.</h2>
        </div>
        <div className="growth-why-grid growth-why-grid--three">
          {steps.map((s) => (
            <div key={s.n} className="growth-why-card">
              <div
                className="feature-ic"
                style={{ background: s.iconBg, marginBottom: 16 }}
                aria-hidden="true"
              >
                <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: s.numColor, lineHeight: 1 }}>
                  {s.n}
                </span>
              </div>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FounderSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="growth-founder-card">
          <div className="growth-founder-photo-wrap">
            <img
              src="/assets/images/founder-baidy.jpg"
              alt="Baidy, Founder of Tailwind Growth"
            />
          </div>
          <div>
            <span className="founder-role">Founder and Fractional Growth Leader</span>
            <h4>Baidy Barton</h4>
            <p>
              15 years building revenue for B2B businesses as a Commercialisation Director, Chief Revenue Officer, Investor and Partner at a global professional services firm. Baidy works fast and gets in the trenches with you. She is an embedded member of your team every month, working in your pipeline with you and executing the bespoke strategy that an AI-powered system alone cannot deliver.
            </p>
            <p style={{ marginTop: 16 }}>
              <strong style={{ color: "var(--midnight)" }}>Her investment in your success is not a sales pitch. It is how the model works.</strong>
            </p>
            <a href="/fractional-cro/" className="growth-journey-cta" style={{ marginTop: 16 }}>
              Learn more about your fractional CRO &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Bottom CTA ───────────────────────────────────────────────────────────────

function BottomCtaSection() {
  return (
    <section className="growth-bottom-cta" id="get-started">
      <img
        src="/assets/vectors/vector-2-lime.svg"
        alt=""
        aria-hidden="true"
        style={{ position: "absolute", width: 200, height: 200, left: -40, bottom: -40, opacity: 0.15, pointerEvents: "none" }}
      />
      <div className="container" style={{ position: "relative" }}>
        <h2 className="disp" style={{ fontSize: 60, color: "#fff", marginBottom: 20 }}>
          Grow on your<br />
          <span style={{ color: "var(--lime)" }}>terms today.</span>
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: "var(--fg-invert-2)", maxWidth: 460, margin: "0 auto 36px" }}>
          The system and the person, ready to go. Click below and let&apos;s get started.
        </p>
        <Suspense
          fallback={
            <a
              className="btn btn-accent"
              href="https://calendar.app.google/x2YHKEPb5wzDa4JY6"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 17, padding: "17px 40px" }}
            >
              Let&apos;s get growing
            </a>
          }
        >
          <CtaButton size="lg" />
        </Suspense>
        <Suspense
          fallback={
            <a
              href="https://calendar.app.google/x2YHKEPb5wzDa4JY6"
              target="_blank"
              rel="noopener noreferrer"
              className="growth-secondary-cta"
              style={{ marginTop: 24, display: "block", fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.55)", textDecoration: "underline", textDecorationColor: "rgba(255,255,255,0.25)" }}
            >
              Join a community of founders harnessing their tailwind
            </a>
          }
        >
          <CtaButton variant="link" />
        </Suspense>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function GrowthPage() {
  return (
    <>
      <GrowthNav />
      <main>
        <HeroSection />
        <FeelsLike />
        <FeaturesGridSection />
        <WhyTailwindSection />
        <GrowthStepsSection />
        <FounderSection />
        <BottomCtaSection />
      </main>
      <Footer />
    </>
  )
}
