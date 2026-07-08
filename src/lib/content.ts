// Shared, structured site content. Anything marked PLACEHOLDER below was
// generated as realistic sample copy per project brief and should be
// reviewed/replaced with real content before launch.

export const siteConfig = {
  name: "Tom Smyth Mentoring",
  tagline: "The business can only grow as far as the person leading it.",
};

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Work With Tom", href: "/work-with-tom" },
  { label: "Programmes", href: "/programmes" },
  { label: "Client Stories", href: "/client-stories" },
  { label: "Meet Tom", href: "/meet-tom" },
  { label: "The Method", href: "/the-method" },
  { label: "Events", href: "/events" },
  { label: "TS Social", href: "/ts-social" },
];

// PLACEHOLDER — replace with real, verifiable figures.
export const stats = [
  { value: 12, suffix: "+", label: "Years mentoring founders & leaders" },
  { value: 340, suffix: "+", label: "Business owners mentored" },
  { value: 68, suffix: "M", prefix: "£", label: "Combined client revenue growth" },
  { value: 94, suffix: "%", label: "Would recommend Tom to a peer" },
];

// PLACEHOLDER — swap logos in /public/logos when available.
export const proofLogos = [
  "Northfield Group",
  "Harlow & Vance",
  "Bright Cedar",
  "Marlin Studios",
  "Kestrel Partners",
  "Foster & Rowe",
];

export type MethodStage = {
  order: string;
  title: string;
  description: string;
};

export const methodStages: MethodStage[] = [
  {
    order: "01",
    title: "Person",
    description:
      "Before the business changes, the person leading it does. We start with mindset, identity, and the habits quietly capping your ceiling.",
  },
  {
    order: "02",
    title: "Performance",
    description:
      "Sharper decisions, better energy management, and the discipline to operate at a level the business hasn't seen from you yet.",
  },
  {
    order: "03",
    title: "Business",
    description:
      "Structure, team, and systems that no longer depend on you being in every room — built to scale beyond your personal capacity.",
  },
  {
    order: "04",
    title: "Freedom",
    description:
      "A business that gives you options — time, income, and impact — instead of one that owns you.",
  },
];

export type Programme = {
  slug: string;
  name: string;
  format: string;
  description: string;
  bestFor: string;
};

// PLACEHOLDER — real programme names, pricing tiers, and enrolment details
// should be confirmed with Tom before this goes live.
export const programmes: Programme[] = [
  {
    slug: "one-to-one",
    name: "1:1 Mentoring",
    format: "Private, ongoing",
    description:
      "Direct, personal mentoring built around your business and your specific ceiling. The closest thing to having Tom in the room.",
    bestFor: "Established owners ready for focused, individual attention.",
  },
  {
    slug: "mastermind",
    name: "The Mastermind",
    format: "Small group, quarterly",
    description:
      "A closed room of serious operators, held to a high standard, working through the same growth constraints in parallel.",
    bestFor: "Leaders who grow faster around other capable people.",
  },
  {
    slug: "group-programme",
    name: "Group Programme",
    format: "Cohort-based, 12 weeks",
    description:
      "A structured walk through the Tom Smyth Method with a cohort of peers — the method, in order, with accountability built in.",
    bestFor: "Owners who want the full framework with structure and pace.",
  },
];

export type Story = {
  slug: string;
  clientName: string;
  clientRole: string;
  challenge: string;
  observations: string;
  change: string;
  results: string;
  reflection: string;
};

// PLACEHOLDER — sample stories written in the correct Challenge → Change →
// Results format. Replace with real, permissioned client stories.
export const stories: Story[] = [
  {
    slug: "sarah-mitchell",
    clientName: "Sarah Mitchell",
    clientRole: "Founder, a 40-person design & build firm",
    challenge:
      "Sarah was the bottleneck in her own business — every decision, every client, every hire routed through her. Growth had stalled at the exact point it depended entirely on her time.",
    observations:
      "Tom identified a pattern: Sarah equated being needed with being valuable. Every system she'd tried to build quietly protected her own indispensability.",
    change:
      "Over nine months, Sarah rebuilt her leadership team, handed over three functions she'd never let go of, and changed how she defined her own role in the business.",
    results:
      "Revenue up 34% with Sarah working four fewer days a week in the business.",
    reflection:
      "“Tom didn't just help me delegate. He helped me understand why I couldn't.”",
  },
  {
    slug: "james-okafor",
    clientName: "James Okafor",
    clientRole: "CEO, logistics & fulfilment company",
    challenge:
      "A fast-growing operation was outrunning James's ability to lead it. He was reactive, exhausted, and quietly worried the business had outgrown him.",
    observations:
      "Tom pointed to a performance gap, not a business one — James's own operating rhythm hadn't scaled with his headcount.",
    change:
      "James restructured his week around decision-making rather than doing, and rebuilt his leadership meetings from status updates into real accountability.",
    results:
      "Leadership team now runs day-to-day operations independently; James re-entered the business as a strategic operator, not a firefighter.",
    reflection:
      "“I stopped being the smartest person in every room, and the business got stronger for it.”",
  },
  {
    slug: "priya-anand",
    clientName: "Priya Anand",
    clientRole: "Founder, DTC wellness brand",
    challenge:
      "Priya had built a seven-figure brand on instinct and hustle, but couldn't see a path past her own energy ceiling — and was starting to resent the business she'd built.",
    observations:
      "Tom named the real constraint: Priya had never separated her identity from the brand, so every business problem became a personal one.",
    change:
      "Through the Mastermind, Priya built her first real leadership layer and set boundaries around her own time for the first time in six years.",
    results:
      "First full month off without checking in — with revenue holding steady in her absence.",
    reflection:
      "“The business didn't fall apart without me. That told me everything.”",
  },
];

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  location: string;
  type: "Speaking" | "Live Event" | "Workshop";
  description: string;
};

// PLACEHOLDER — confirm real dates/venues before publishing.
export const events: EventItem[] = [
  {
    slug: "leadership-summit",
    title: "The Leadership Ceiling — Keynote",
    date: "2026-09-17",
    location: "London",
    type: "Speaking",
    description:
      "A keynote on why most businesses stop growing at the exact point their leader does.",
  },
  {
    slug: "quarterly-mastermind-intensive",
    title: "Mastermind Quarterly Intensive",
    date: "2026-10-08",
    location: "Manchester",
    type: "Live Event",
    description:
      "A closed-door session for current Mastermind members working through Q4 planning.",
  },
  {
    slug: "founder-workshop",
    title: "Person, Performance, Business, Freedom — Workshop",
    date: "2026-11-12",
    location: "Online",
    type: "Workshop",
    description:
      "A half-day working session walking through the first two stages of the Tom Smyth Method.",
  },
];
