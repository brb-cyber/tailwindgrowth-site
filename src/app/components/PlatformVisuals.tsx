// Illustrations of the platform for the feature run-throughs. Every name, company
// and number here is made up (the same made-up cast as public/assets/screenshots).
// They sit inside aria-hidden wrappers: the copy next to them says the same thing.
import type { ReactNode } from 'react';

function Chat({ children }: { children: ReactNode }) {
  return (
    <div className="pv-card">
      <div className="pv-bar">
        <span className="pv-dot" /> Claude <span className="pv-chip">Tailwind connected</span>
      </div>
      <div className="pv-chat">{children}</div>
    </div>
  );
}

const You = ({ children }: { children: ReactNode }) => <div className="pv-you">{children}</div>;
const Reply = ({ children }: { children: ReactNode }) => <div className="pv-reply">{children}</div>;

export function ChatFocus() {
  return (
    <Chat>
      <You>What should I focus on today?</You>
      <Reply>
        <p>Two things matter most today:</p>
        <ol>
          <li><strong>Call Marcus at Pinnacle Advisory.</strong> He has had the proposal for six days, so talk it through.</li>
          <li><strong>Get ready for Priya at Coastal Engineering.</strong> Your discovery call is tomorrow at 10am.</li>
        </ol>
      </Reply>
    </Chat>
  );
}

export function ChatTask() {
  return (
    <Chat>
      <You>Remind me to follow up with Sam next Friday.</You>
      <Reply>
        <p>I&apos;ll add this to Tailwind. OK to go ahead?</p>
        <div className="pv-row"><strong>Follow up with Sam</strong><span>Due next Friday</span></div>
      </Reply>
      <You>Yes</You>
      <Reply><p>Done. It&apos;s in your tasks.</p></Reply>
    </Chat>
  );
}

export function ChatCrm() {
  return (
    <Chat>
      <You>Check my CRM and update Tailwind.</You>
      <Reply>
        <p>I found three updates. Shall I make them?</p>
        <div className="pv-row"><strong>Priya Mehta</strong><span>Log yesterday&apos;s call</span></div>
        <div className="pv-row"><strong>Tom Nguyen</strong><span>Move to Proposal</span></div>
        <div className="pv-row"><strong>Lena Park</strong><span>Add as a new lead</span></div>
      </Reply>
      <You>Yes, all three</You>
    </Chat>
  );
}

export function ChatDeal() {
  return (
    <Chat>
      <You>Where are we up to with Redpoint Group?</You>
      <Reply>
        <p>Tom had his discovery call 12 days ago and two emails have gone unanswered. Time to pick up the phone.</p>
      </Reply>
      <You>Add a task to call him tomorrow</You>
      <Reply>
        <p>I&apos;ll add this to Tailwind. OK to go ahead?</p>
        <div className="pv-row"><strong>Call Tom Nguyen</strong><span>Due tomorrow</span></div>
      </Reply>
    </Chat>
  );
}

const KPIS = [
  { label: 'New leads', value: '4', status: 'On track' },
  { label: 'First meetings held', value: '3', status: 'On track' },
  { label: 'Proposals sent', value: '1', status: 'Watch' },
  { label: 'Deals won, last 4 weeks', value: '2', status: 'On track' },
];

export function WeeklyKpis() {
  return (
    <div className="pv-card">
      <div className="pv-bar">This week</div>
      <div className="pv-kpis">
        {KPIS.map((k) => (
          <div key={k.label}>
            <span className="pv-kpi-label">{k.label}</span>
            <span className="pv-kpi-value">{k.value}</span>
            <span className={'pv-status' + (k.status === 'Watch' ? ' watch' : '')}>{k.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TargetsList() {
  return (
    <div className="pv-card">
      <div className="pv-bar">Targets <span className="pv-chip">3 organisations</span></div>
      <div className="pv-chat">
        <div className="pv-row"><strong>Meridian Strategy Group</strong><span>Warm</span></div>
        <div className="pv-row"><strong>Apex Consulting</strong><span>Warm</span></div>
        <div className="pv-row"><strong>Northgate Co.</strong><span>Cold outbound</span></div>
        <div className="pv-alert">
          <strong>Someone at Apex Consulting emailed you.</strong> Has the conversation started? Move them to First Contact.
        </div>
      </div>
    </div>
  );
}
