export interface ImpactMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  role: string;
  date: string;
  description: string;
  problem: string;
  solution: string;
  impactMetric: ImpactMetric;
  tags: string[];
  category: string;
  link: string;
  thumb: string;
  initials: string;
  keyResults: string[];
  deliverables: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'hiking-mode',
    num: '01',
    title: 'Google Maps Hiking Mode',
    subtitle: 'Native Maps mode for multi-day trail continuity',
    role: 'UX Designer',
    date: 'Concept project · 2026',
    description: 'Unsolicited concept, not affiliated with Google. A Hiking travel mode for multi-day trips: trail-first map, corridor, day plan, offline pack, and bailout points, built as a clickable React prototype.',
    problem: 'The concept assumes hikers lose trust in Maps once the trail turns to dirt, and switch to a specialty app for junctions, offline maps, water, and bailouts. That assumption has not been tested with hikers yet.',
    solution: 'Designed Hiking as a travel mode in Google Maps patterns: trail-first map, multi-day corridor, day plan, elevation, offline pack, and safety share, with a lighter Day/Weekend preset.',
    impactMetric: {
      value: '8 screens',
      label: 'Clickable prototype',
    },
    tags: ['Concept Project', 'Research Plan', 'React Prototype'],
    category: 'Maps & Outdoor UX',
    link: '/hiking-mode',
    thumb: '/assets/hiking-mode-thumb.png',
    initials: 'HM',
    keyResults: [
      'Four hypothetical clusters from a designed online interview party with five coded seats. Not fieldwork. The survey has not been fielded.',
      '8 low-fi wireframes and an 8-screen clickable React prototype covering three key paths.',
      'A lighter Day/Weekend preset so day hikers are not blocked by multi-day density.',
    ],
    deliverables: ['Research Plan', 'Hypothetical Interview Party', 'Interview Guide and Survey', 'Low-fi Wireframes WF01–08', 'Hi-Fi React Prototype', 'Narrative Case Study Site'],
  },
  {
    id: 'youscent-saas',
    num: '02',
    title: 'YouScent SaaS',
    subtitle: 'Digital Perfume Atelier & Perfumer Marketplace',
    role: 'Product Designer',
    date: 'Feb 2026 – Present',
    description: 'A four-step compose flow turns a memory into a formula, and a perfumer can claim the brief.',
    problem: 'Custom fragrance sat behind perfumery jargon and a closed atelier. People could describe a memory, but they could not turn it into a formula a perfumer could claim.',
    solution: 'Designed two doors into one atelier: a four-step compose flow (memory, archetypes, setting, formula) and a brief marketplace with published perfumer plans.',
    impactMetric: {
      value: '4 steps',
      label: 'Memory to formula',
    },
    tags: ['Interaction Design', 'Prototype', 'Marketplace'],
    category: 'AI & Emotion SaaS',
    link: '/youscent-saas',
    thumb: '/assets/youscent-saas-thumb.png',
    initials: 'YS',
    keyResults: [
      'Four-step compose flow: memory, up to three archetype colors, then season, occasion, and strength.',
      'Every formula states top, heart, and base shares and is sealed with a verification hash.',
      'Perfumer plans run from Freemium to Perfumery House, where custom IFRA export is included.',
    ],
    deliverables: ['Two-door Atelier Flows', 'Four-step Compose Prototype', 'Verification Hash Pattern', 'Perfumer Plan Matrix'],
  },
  {
    id: 'youscent',
    num: '03',
    title: 'YouScent',
    subtitle: 'AI Fragrance Discovery Platform (Consumer App)',
    role: 'Product Designer',
    date: 'Nov 2025 – Jan 2026',
    description: 'Emotion-led fragrance discovery, researched and tested with 12 participants.',
    problem: 'Fragrance jargon made discovery hard for shoppers who could describe a memory but not a note pyramid.',
    solution: 'Designed an emotion-driven discovery flow that turns memories into AI fragrance prompts, and tested it with a Figma prototype.',
    impactMetric: {
      value: '12',
      label: 'Participants interviewed and tested',
    },
    tags: ['User Interviews', 'Figma Prototype', '12 Participants'],
    category: 'AI & Emotion UX',
    link: '/youscent',
    thumb: '/assets/youscent-thumb.png',
    initials: 'YS',
    keyResults: [
      'Interviewed and tested with 12 participants across four user segments.',
      'Audited 4 competitors to find where fragrance discovery breaks down.',
      'Replaced fragrance jargon with memory-based prompts in the discovery flow.',
    ],
    deliverables: ['Figma Component Library', 'Interactive Consumer Prototype', 'Interview Notes', 'Competitor Audit'],
  },
  {
    id: 'tech4u',
    num: '04',
    title: 'Tech4U',
    subtitle: 'Adaptive Learning Platform for Irregular Schedules',
    role: 'Founder & UX Designer',
    date: 'Jun 2025 – Oct 2025',
    description: 'Soft Program lets a learner set up to 9 low-pressure days a month. On those days the home screen hides the countdown and the progress chart.',
    problem: 'In the research for this project, learners with irregular schedules had dropped out of fixed-pace courses.',
    solution: 'Soft Program lets a learner set up to 9 low-pressure days a month. On those days the home countdown and the progress chart are hidden.',
    impactMetric: {
      value: '9 days',
      label: 'Monthly cap in the prototype',
    },
    tags: ['User Research', 'Design Systems', 'Interactive Prototype'],
    category: 'EdTech & Inclusive UX',
    link: '/tech4u',
    thumb: '/assets/tech4u-thumb.png',
    initials: 'T4',
    keyResults: [
      'In the research for this project, learners with irregular schedules had dropped out of fixed-pace courses.',
      'Soft Program lets a learner set up to 9 low-pressure days a month. On those days the home countdown and the progress chart are hidden.',
      'Testing moved navigation to a bottom tab bar, and body text to white on near-black.',
    ],
    deliverables: ['Design System', 'Adaptive Pacing Flow', 'User Research', 'High-Fi Prototypes'],
  },
];
