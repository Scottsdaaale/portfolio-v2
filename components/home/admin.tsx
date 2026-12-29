"use client";

import { useState } from "react";
import s from "./admin.module.css";

// Screens follow the real admin app's pages and fields. Every name and number here is made up.

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Stats({ items }: { items: [label: string, value: string, note?: string][] }) {
  return (
    <dl className={s.stats}>
      {items.map(([label, value, note]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            {note && <small>{note}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Choices({ label, options, value, onPick }: { label: string; options: string[]; value: number; onPick: (i: number) => void }) {
  return (
    <div role="group" aria-label={label} className={s.choices}>
      {options.map((option, i) => (
        <button key={option} type="button" aria-pressed={i === value} onClick={() => onPick(i)}>
          {option}
        </button>
      ))}
    </div>
  );
}

/** Mean, median, and max drawn to one shared scale, in hours. */
function Times({ title, hours, max }: { title: string; hours: [number, number, number]; max: number }) {
  return (
    <section>
      <h5>{title}</h5>
      <ul className={s.bars}>
        {["Median", "Mean", "Max"].map((name, i) => (
          <li key={name}>
            <span>{name}</span>
            <i>
              <b style={{ width: `${(hours[i] / max) * 100}%` }} />
            </i>
            <em>{hours[i] < 1 ? `${Math.round(hours[i] * 60)} min` : `${hours[i]} hr`}</em>
          </li>
        ))}
      </ul>
    </section>
  );
}

const WEEKS = [
  { name: "Feb 9", b2c: 27, revenue: 12300, b2b: 2, tickets: 71, reply: [0.8, 1.7, 9], close: [6, 13, 48] },
  { name: "Feb 16", b2c: 33, revenue: 16850, b2b: 3, tickets: 66, reply: [0.7, 1.5, 9], close: [6, 12, 44] },
  { name: "Feb 23", b2c: 29, revenue: 14900, b2b: 2, tickets: 69, reply: [0.6, 1.5, 8], close: [5, 12, 47] },
  { name: "Mar 2", b2c: 31, revenue: 18400, b2b: 3, tickets: 64, reply: [0.6, 1.4, 9], close: [5, 11, 46] },
  { name: "Mar 9", b2c: 38, revenue: 24150, b2b: 4, tickets: 57, reply: [0.5, 1.1, 7], close: [4, 9, 38] },
  { name: "Mar 16", b2c: 44, revenue: 21900, b2b: 5, tickets: 49, reply: [0.4, 0.9, 6], close: [3, 8, 31] },
] as const;

const change = (now: number, before: number | undefined, show: (n: number) => string = String) => {
  if (before === undefined) return undefined;
  if (now === before) return "same as last week";
  return `${now > before ? "up" : "down"} ${show(Math.abs(now - before))}`;
};

/** Percent across and percent down, leaving room for the value above and the date below. */
const spot = (i: number) => [6 + (i / (WEEKS.length - 1)) * 88, 78 - ((WEEKS[i].revenue - 12000) / 12500) * 56];

function Weekly() {
  const [at, setAt] = useState(WEEKS.length - 1);
  const week = WEEKS[at];
  const last = at ? WEEKS[at - 1] : undefined;
  const line = WEEKS.map((_, i) => spot(i).join(" ")).join("L");
  return (
    <>
      <h5 style={{ marginTop: 0 }}>New company revenue by week. Pick one.</h5>
      <div role="group" aria-label="Week" className={s.trend}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className={s.area} d={`M6 88L${line}L94 88Z`} />
          <path d={`M${line}`} />
        </svg>
        {WEEKS.map((w, i) => {
          const [x, y] = spot(i);
          return (
            <div key={w.name}>
              <button
                type="button"
                aria-label={`Week of ${w.name}, ${money(w.revenue)}`}
                aria-pressed={i === at}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => setAt(i)}
              >
                {i === at && <span>{money(w.revenue)}</span>}
              </button>
              <em aria-hidden="true" style={{ left: `${x}%` }}>
                {w.name}
              </em>
            </div>
          );
        })}
      </div>
      <Stats
        items={[
          ["Individual customers", String(week.b2c), change(week.b2c, last?.b2c)],
          ["Company customers", String(week.b2b), change(week.b2b, last?.b2b)],
          ["Company revenue", money(week.revenue), change(week.revenue, last?.revenue, money)],
          ["Support tickets", String(week.tickets), change(week.tickets, last?.tickets)],
        ]}
      />
      <div className={s.pair}>
        <Times title="Time to first reply" hours={[...week.reply]} max={10} />
        <Times title="Time to close" hours={[...week.close]} max={50} />
      </div>
    </>
  );
}

const FLOW = [
  ["Oct", 42, 31],
  ["Nov", 47, 35],
  ["Dec", 39, 36],
  ["Jan", 55, 38],
  ["Feb", 61, 41],
  ["Mar", 66, 43],
] as const;

const DEALS = [
  ["Harbor Point Services", "Proposal sent", 60, 14500],
  ["Bright Path Living", "Demo booked", 30, 9200],
  ["Maple Grove Support", "Contract out", 80, 21800],
  ["Northside Care Group", "Qualified", 20, 6400],
] as const;

const INVOICES = [
  ["Bright Path Living", "Due in 6 days", 4200],
  ["Harbor Point Services", "Due in 12 days", 2850],
  ["Northside Care Group", "3 days late", 1900],
] as const;

function Finance() {
  const [tab, setTab] = useState(0);
  const [net, setNet] = useState(0);
  return (
    <>
      <Choices label="Account" options={["Stripe", "Mercury", "Pipeline"]} value={tab} onPick={setTab} />
      {tab === 0 && (
        <>
          <Stats
            items={[
              [net ? "Net sales" : "Gross sales", net ? "$61,870" : "$66,240", net ? "up 8% from $57,290" : "up 9% from $60,770"],
              ["Payments that went through", "412", "up 6% from 389"],
            ]}
          />
          <Choices label="Sales shown as" options={["Gross", "Net of fees"]} value={net} onPick={setNet} />
          <h5>Open invoices</h5>
          <ul className={s.rows}>
            {INVOICES.map(([name, due, amount]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{due}</span>
                <em>{money(amount)}</em>
              </li>
            ))}
          </ul>
        </>
      )}
      {tab === 1 && (
        <>
          <Stats
            items={[
              ["Operating", "$148,200"],
              ["Payroll", "$52,600"],
              ["Savings", "$210,000"],
            ]}
          />
          <h5>
            Money <span className={s.in}>in</span> and <span className={s.out}>out</span>, in thousands
          </h5>
          <ul className={s.columns}>
            {FLOW.map(([month, inflow, outflow]) => (
              <li key={month}>
                <div>
                  <i style={{ height: `${inflow * 1.35}%` }}>
                    <span>{inflow}</span>
                  </i>
                  <b style={{ height: `${outflow * 1.35}%` }}>
                    <span>{outflow}</span>
                  </b>
                </div>
                {month}
              </li>
            ))}
          </ul>
        </>
      )}
      {tab === 2 && (
        <>
          <Stats
            items={[
              ["Active deals", String(DEALS.length)],
              ["Total deal value", money(DEALS.reduce((sum, deal) => sum + deal[3], 0))],
            ]}
          />
          <ul className={s.rows}>
            {DEALS.map(([name, stage, chance, value]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>
                  {stage}, {chance}% likely
                </span>
                <em>{money(value)}</em>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

const TICKETS = [
  { name: "Login and access", tickets: [["Can't reset my password", 97], ["New hire needs an account", 91], ["Locked out after 3 tries", 95]] },
  { name: "Certificates", tickets: [["Certificate shows the wrong name", 94], ["Need a copy from last year", 88]] },
  { name: "Billing", tickets: [["Charged twice for one course", 96], ["Need a W-9 for our records", 82]] },
  { name: "Course content", tickets: [["Video stops at 12 minutes", 90]] },
] as const;
const COUNTS = [23, 14, 8, 4];

function Support() {
  const [at, setAt] = useState(0);
  return (
    <>
      <p className={s.hint}>AI read 49 tickets and sorted them. Pick a category.</p>
      <div role="group" aria-label="Ticket category" className={s.categories}>
        {TICKETS.map((category, i) => (
          <button key={category.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <span>{category.name}</span>
            <i>
              <b style={{ width: `${(COUNTS[i] / COUNTS[0]) * 100}%` }} />
            </i>
            <em>{COUNTS[i]}</em>
          </button>
        ))}
      </div>
      <h5>A few from {TICKETS[at].name.toLowerCase()}</h5>
      <ul className={s.rows}>
        {TICKETS[at].tickets.map(([subject, sure]) => (
          <li key={subject}>
            <strong>{subject}</strong>
            <em>{sure}% sure</em>
          </li>
        ))}
      </ul>
    </>
  );
}

const PEOPLE = [
  { name: "Dana Whitfield", bought: "Medication Safety", sent: 1, status: "Active" },
  { name: "Luis Ortega", bought: "CPR Basics, First Aid", sent: 2, status: "Active" },
  { name: "Priya Nair", bought: "Person-Centered Planning", sent: 3, status: "Completed" },
  { name: "Tom Becker", bought: "Fire Safety", sent: 1, status: "Failed" },
  { name: "Renee Clark", bought: "Direct Support 101", sent: 3, status: "Completed" },
];
const STATUSES = ["All", "Active", "Completed", "Failed"];

function Sequences() {
  const [filter, setFilter] = useState(0);
  const shown = PEOPLE.filter((person) => !filter || person.status === STATUSES[filter]);
  return (
    <>
      <Choices label="Status" options={STATUSES} value={filter} onPick={setFilter} />
      <ul className={s.people}>
        {shown.map((person) => (
          <li key={person.name}>
            <div>
              <strong>{person.name}</strong>
              <span>{person.bought}</span>
            </div>
            <ol aria-label={`${person.sent} of 3 emails sent`} data-failed={person.status === "Failed" || undefined}>
              {["Day 0", "Day 5", "Day 15"].map((day, i) => (
                <li key={day} data-sent={i < person.sent || undefined}>
                  {day}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
      <p className={s.hint}>
        Emails go out at 8 AM Eastern.{(filter === 0 || filter === 3) && " A red dot means the send failed and needs a look."}
      </p>
    </>
  );
}

const ITEMS = [
  { name: "Annual training, per person", price: 48, by: 5 },
  { name: "CPR and first aid, per person", price: 35, by: 5 },
  { name: "Setup and onboarding", price: 350, by: 1 },
];

function Invoices() {
  const [quote, setQuote] = useState(0);
  const [amounts, setAmounts] = useState([25, 10, 1]);
  const total = ITEMS.reduce((sum, item, i) => sum + item.price * amounts[i], 0);
  const change = (i: number, by: number) =>
    setAmounts(amounts.map((n, j) => (i === j ? Math.min(500, Math.max(0, n + by)) : n)));
  return (
    <>
      <Choices label="Document" options={["Invoice", "Quote"]} value={quote} onPick={setQuote} />
      <dl className={s.stats} aria-live="polite">
        <div>
          <dt>Maple Grove Support</dt>
          <dd>
            {money(total)}
            <small>{quote ? "Good for 30 days" : "Due in 30 days"}</small>
          </dd>
        </div>
      </dl>
      <div className={s.items}>
        <h5>What&apos;s on it</h5>
        <ul>
          {ITEMS.map((item, i) => (
            <li key={item.name}>
              <span>
                {item.name}
                <small>{money(item.price)} each</small>
              </span>
              <span className={s.stepper}>
                <button type="button" aria-label={`Fewer: ${item.name}`} onClick={() => change(i, -item.by)}>
                  −
                </button>
                <b>{amounts[i]}</b>
                <button type="button" aria-label={`More: ${item.name}`} onClick={() => change(i, item.by)}>
                  +
                </button>
              </span>
              <em>{money(item.price * amounts[i])}</em>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const PROVIDERS = [
  { name: "Harbor Point Services", score: 92, gaps: ["Fire safety refresher"] },
  { name: "Bright Path Living", score: 71, gaps: ["CPR renewal", "Medication safety", "Abuse and neglect reporting"] },
  { name: "Northside Care Group", score: 48, gaps: ["CPR renewal", "First aid", "Person-centered planning", "Medication safety", "Fire safety refresher"] },
];

function Gaps() {
  const [at, setAt] = useState(1);
  return (
    <>
      <p className={s.hint}>Upload a spreadsheet and each provider gets a score and a PDF report. Pick a provider.</p>
      <div role="group" aria-label="Provider" className={s.categories} data-scores>
        {PROVIDERS.map((provider, i) => (
          <button key={provider.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <span>{provider.name}</span>
            <i>
              <b style={{ width: `${provider.score}%`, background: provider.score >= 80 ? "#3fd6c0" : provider.score >= 60 ? "#ffc93c" : "#ff7a6b" }} />
            </i>
            <em>{provider.score}%</em>
          </button>
        ))}
      </div>
      <h5>Training {PROVIDERS[at].name} is missing</h5>
      <ul className={s.missing}>
        {PROVIDERS[at].gaps.map((gap) => (
          <li key={gap}>{gap}</li>
        ))}
      </ul>
    </>
  );
}

const SCREENS = [
  { name: "Weekly review", from: "Data from Stripe, Freshdesk, and the CRM", Screen: Weekly },
  { name: "Finance", from: "Data from Stripe, Mercury, and the CRM", Screen: Finance },
  { name: "Support tickets", from: "Data from Freshdesk", Screen: Support },
  { name: "Email sequences", from: "Follow-up emails after a purchase", Screen: Sequences },
  { name: "Invoices and quotes", from: "Created in Stripe", Screen: Invoices },
  { name: "Training gaps", from: "Data from an uploaded spreadsheet", Screen: Gaps },
];

export function AdminApp() {
  const [open, setOpen] = useState(0);
  const { name, from, Screen } = SCREENS[open];
  return (
    <div className={s.app}>
      <div role="group" aria-label="Screens in the admin app" className={s.menu}>
        {SCREENS.map((screen, i) => (
          <button key={screen.name} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>
            {screen.name}
          </button>
        ))}
      </div>
      <div className={s.screen}>
        <div className={s.head}>
          <h4>{name}</h4>
          <p>{from}</p>
        </div>
        <Screen key={name} />
      </div>
    </div>
  );
}
