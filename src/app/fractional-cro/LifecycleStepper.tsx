'use client'

import { useState } from 'react'

const STAGES = [
  {
    name: 'Awareness',
    covered: 'GTM strategy, marketing strategy, alignment between the two, launching new products.',
    problems: [
      "Marketing spend that's disconnected from real pipeline outcomes. Traffic without meetings.",
      'Launching a new product line with no capacity or playbook to run the launch',
      'You struggle to explain what you do in a way buyers get straight away',
      'Positioning a new offering as distinct from your core brand',
      'Messaging AI or automation capability honestly, without it reading as jargon or overclaiming',
    ],
  },
  {
    name: 'Acquisition',
    covered: 'Pipeline strategy, pre-qualification and qualification frameworks and playbooks, enablement, collateral and business cases.',
    problems: [
      'No structured pipeline. Reactive, feast or famine once referrals dry up',
      'No pre-qualification or qualification framework, so time gets spent on the wrong prospects',
      'No CRM or tracking system, and pipeline math never calculated',
      'No script for those first conversations, so you wing it',
      'No collateral or business case to support outreach',
      'Long enterprise deal cycles create dead zones with no interim offer to bridge cash flow',
    ],
  },
  {
    name: 'Conversion',
    covered: 'Pricing strategy, contract negotiation, closing, support calls.',
    problems: [
      'Pricing built on gut feel or historic under-charging, not a bottom-up cost base',
      'No tiered pricing structure exists for a new service line',
      'Discounting too readily to close deals, with no policy for when or how much',
      'Contract or payment terms exposing cash flow to risk. Backloaded terms, scope creep',
      "You worry you've underquoted, or feel you have to apologise for your rate",
    ],
  },
  {
    name: 'Onboarding',
    covered: 'Onboarding, customer success.',
    problems: [
      'New clients arrive with no formal onboarding sequence, inconsistent across customers',
      'Low early adoption discipline on a new platform or system',
      'Migrating from manual tools like spreadsheets to automated systems, without adding admin or implementation burden',
      'Too many tools already, and no appetite for entering things twice',
    ],
  },
  {
    name: 'Retention',
    covered: 'Customer success, account management, revenue retention, land and expand, stickiness.',
    problems: [
      'Utilisation running above 100% for consecutive months, no capacity buffer',
      'Revenue concentrated in one or two anchor clients, exposing your business to a large swing',
      'No system for delegating or upskilling the team so you can step back from delivery',
      'You know what to do, but it slips without someone keeping you to it',
      "You can't see the hours going into each client, so you don't know who's profitable",
    ],
  },
  {
    name: 'Advocacy',
    covered: 'Partnerships, referrals, customer insights feeding into product development, partner enablement.',
    problems: [
      'No channel partner strategy exists, even inside an otherwise mature playbook',
      'Partner messaging needs reframing to reduce channel conflict',
      'Existing case studies are too high level and lack real metrics',
      'Partner relationships are the single most effective source of new work, but managed informally',
      'A new product needs a distribution or channel partner motion designed from zero',
      'You know your network could open doors, but not how to ask',
    ],
  },
  {
    name: 'RevOps',
    covered: 'Data, tooling, process and systems, metrics, playbooks.',
    problems: [
      'Pipeline prioritisation logic exists only in your head, not systemised',
      'You know AI could save you hours, but not where to start',
      'Poor CRM or contact data hygiene. Target lists thin or stale',
      'Core admin tooling breaks under real use, forcing workarounds',
      'No capacity or utilisation forecasting tying pipeline to when you need to start winning new work',
      'No central knowledge base or playbook repository. Process knowledge lives in your head',
      'Billing or utilisation cadence mismatched to how your business actually runs',
    ],
  },
]

export default function LifecycleStepper() {
  const [active, setActive] = useState(0)
  const stage = STAGES[active]

  return (
    <div className="cro-stepper">
      <div className="cro-stepper-nav" role="tablist" aria-label="Customer lifecycle stages">
        {STAGES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={'cro-stepper-tab' + (active === i ? ' active' : '')}
            onClick={() => setActive(i)}
          >
            <span className="cro-stepper-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="cro-stepper-label">{s.name}</span>
          </button>
        ))}
      </div>
      <div className="cro-stepper-panel" role="tabpanel">
        <div className="cro-stepper-covered">
          <span className="cro-stepper-eyebrow">What&apos;s covered</span>
          <p>{stage.covered}</p>
        </div>
        <div className="cro-stepper-problems">
          <span className="cro-stepper-eyebrow">Problems we solve</span>
          <ul>
            {stage.problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
