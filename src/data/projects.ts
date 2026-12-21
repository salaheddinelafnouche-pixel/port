import { YOUSCENT_ATELIER, YOUSCENT_CONSUMER } from './youscentScan';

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
  thumbFit?: 'cover' | 'contain';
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
    description: 'Hikers leave Maps at the trailhead and need a trail, a day plan, and a bailout. Not affiliated with Google.',
    problem: 'The concept assumes hikers lose trust in Maps once the trail turns to dirt, and switch to a specialty app for junctions, offline maps, water, and bailouts. That assumption has not been tested with hikers yet.',
    solution: 'Designed Hiking as a travel mode in Google Maps patterns: trail-first map, multi-day corridor, day plan, elevation, offline pack, and safety share, with a lighter Day/Weekend preset.',
    impactMetric: {
      value: '7 screens',
      label: 'Built a clickable React prototype covering three hiking paths.',
    },
    tags: ['Concept Project', 'Research Plan', 'React Prototype'],
    category: 'Maps & Outdoor UX',
    link: '/hiking-mode',
    thumb: '/assets/hiking-mode-ui.png',
    thumbFit: 'contain',
    initials: 'HM',
    keyResults: [
      'Research artifacts are simulated, not fielded: a scripted five-seat interview party (P1–P5), four hypothetical clusters (C1–C4), and a written survey that has not been run.',
      '8 low-fi wireframes and an 8-screen clickable React prototype covering three key paths. Corridor ready is a demo UI state.',
      'A lighter Day/Weekend preset (cluster C4) so day hikers are not blocked by multi-day density.',
    ],
    deliverables: ['Research Plan', 'Scripted Interview Party (simulated, not run)', 'Interview Guide and Survey', 'Low-fi Wireframes WF01–08', 'Hi-Fi React Prototype', 'Narrative Case Study Site'],
  },
  {
    id: 'youscent-saas',
    num: '02',
    title: 'YouScent SaaS',
    subtitle: 'Digital Perfume Atelier & Perfumer Marketplace',
    role: YOUSCENT_ATELIER.role,
    date: YOUSCENT_ATELIER.date,
    description: YOUSCENT_ATELIER.description,
    problem: 'Custom fragrance sat behind perfumery jargon and a closed atelier. People could describe a memory, but they could not turn it into a formula a perfumer could claim.',
    solution: 'Designed two doors into one atelier: a four-step compose flow (memory, archetypes, setting, formula) and a brief marketplace with published perfumer plans.',
    impactMetric: {
      value: '4 steps',
      label: 'Compose flow scope',
    },
    tags: ['Interaction Design', 'Shipped', 'Marketplace'],
    category: 'AI & Emotion SaaS',
    link: '/youscent-saas',
    thumb: '/youscent-saas/screenshots/feature-perfumer.png',
    initials: 'YS',
    keyResults: [
      'Four-step compose flow: memory, up to three archetype colors, then season, occasion, and strength.',
      'Usability follow-up with 8 of the original 12 participants against the shipped compose flow (second round, not 20 people).',
      'Every formula states top, heart, and base shares and is sealed with a verification hash. Credits and plan limits are product facts, not outcome lifts.',
    ],
    deliverables: ['Two-door Atelier Flows', 'Four-step Compose Prototype', 'Verification Hash Pattern', 'Perfumer Plan Matrix'],
  },
  {
    id: 'youscent',
    num: '03',
    title: 'YouScent',
    subtitle: 'AI Fragrance Discovery Platform (Consumer App)',
    role: YOUSCENT_CONSUMER.role,
    date: YOUSCENT_CONSUMER.date,
    description: YOUSCENT_CONSUMER.description,
    problem: 'Fragrance jargon made discovery hard for shoppers who could describe a memory but not a note pyramid.',
    solution: 'Designed an emotion-driven discovery flow that turns memories into AI fragrance prompts, and tested it with a Figma prototype.',
    impactMetric: {
      value: '12',
      label: 'Participants interviewed and tested',
    },
    tags: ['User Interviews', 'Figma Prototype', '12 Participants'],
    category: 'AI & Emotion UX',
    link: '/youscent',
    thumb: '/assets/youscent-emotion-thumb.png',
    initials: 'YS',
    keyResults: [
      'Interviewed and tested with 12 participants across four user segments (task success fractions are not published as lab rates).',
      'Audited 4 competitors to find where fragrance discovery breaks down.',
      'Replaced fragrance jargon with memory-based prompts; XAI and note-% editing were validation focus on the Figma flow.',
    ],
    deliverables: ['Figma Component Library', 'Interactive Consumer Prototype', 'Composite Interview Notes (3 sheets)', 'Competitor Audit'],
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
      label: 'Soft Mode slider max (scope)',
    },
    tags: ['User Research', 'Design Systems', 'Interactive Prototype'],
    category: 'EdTech & Inclusive UX',
    link: '/tech4u',
    thumb: '/tech4u/assets/lo-fi/lo-fi-prototype.png',
    thumbFit: 'contain',
    initials: 'T4',
    keyResults: [
      'Research with learners who had left fixed-pace courses; findings kept qualitative (no participant count in the notes).',
      'Soft Mode toggle hides countdown and progress chart; calendar auto-enable and hard 9-day enforcement remain a design proposal in the prototype.',
      'Usability sessions moved navigation to a bottom tab bar and body text to white on near-black.',
    ],
    deliverables: ['Design System', 'Adaptive Pacing Flow', 'User Research', 'High-Fi Prototypes'],
  },
];
