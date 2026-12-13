import { CONTACT as CONTACT_DATA, IDENTITY, SITE_URL } from '../data/contact';

const SITE = SITE_URL;

const PROFILE = {
  name: IDENTITY.name,
  role: IDENTITY.title,
  location: IDENTITY.location,
  url: SITE,
  sameAs: [
    CONTACT_DATA.linkedInUrl,
    CONTACT_DATA.behanceUrl,
    CONTACT_DATA.dribbbleUrl,
    CONTACT_DATA.credlyUrl,
  ],
};

const PROJECTS = [
  {
    id: 'hiking-mode',
    title: 'Google Maps Hiking Mode',
    role: 'UX Designer',
    summary:
      'Unsolicited concept, not affiliated with Google. A Hiking travel mode for multi-day trips: trail-first map, corridor, day plan, offline pack, and bailout points, built as a clickable React prototype.',
    url: `${SITE}/hiking-mode`,
  },
  {
    id: 'youscent-saas',
    title: 'YouScent SaaS',
    role: 'Product Designer',
    summary:
      'A four-step compose flow turns a memory into a formula, and a perfumer can claim the brief.',
    url: `${SITE}/youscent-saas`,
  },
  {
    id: 'youscent',
    title: 'YouScent',
    role: 'Product Designer',
    summary:
      'Emotion-led fragrance discovery, researched and tested with 12 participants.',
    url: `${SITE}/youscent`,
  },
  {
    id: 'tech4u',
    title: 'Tech4U',
    role: 'Founder & UX Designer',
    summary:
      'Soft Program lets a learner set up to 9 low-pressure days a month. On those days the home screen hides the countdown and the progress chart.',
    url: `${SITE}/tech4u`,
  },
];

const CONTACT = {
  email: CONTACT_DATA.email,
  telephone: CONTACT_DATA.phoneTel,
  linkedIn: CONTACT_DATA.linkedInUrl,
  contactUrl: `${SITE}/contact`,
};

type ToolExecuteResult = { content: Array<{ type: 'text'; text: string }> };

type ModelContextTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<ToolExecuteResult> | ToolExecuteResult;
};

type ModelContextAPI = {
  registerTool: (tool: ModelContextTool) => void | Promise<void>;
};

function textResult(data: unknown): ToolExecuteResult {
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
  };
}

export function registerWebMcpTools(): void {
  const nav = navigator as Navigator & { modelContext?: ModelContextAPI };
  if (!nav.modelContext || typeof nav.modelContext.registerTool !== 'function') {
    return;
  }

  const tools: ModelContextTool[] = [
    {
      name: 'get_profile',
      description: "Returns Salaheddine Lafnouche's name, role, location, and profile links.",
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: () => textResult(PROFILE),
    },
    {
      name: 'list_projects',
      description: 'Returns featured case studies with summaries and URLs.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: () => textResult({ projects: PROJECTS }),
    },
    {
      name: 'get_contact',
      description: 'Returns email, phone, LinkedIn, and contact page URL.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: () => textResult(CONTACT),
    },
  ];

  for (const tool of tools) {
    try {
      void nav.modelContext.registerTool(tool);
    } catch (err) {
      console.warn('[WebMCP] Failed to register tool', tool.name, err);
    }
  }
}
