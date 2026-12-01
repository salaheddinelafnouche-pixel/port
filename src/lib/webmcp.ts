const SITE = 'https://salaheddinelafnouche.com';

const PROFILE = {
  name: 'Salaheddine Lafnouche',
  role: 'Product Designer',
  location: 'Khemisset, Morocco',
  url: SITE,
  sameAs: [
    'https://www.linkedin.com/in/salah-eddine-lafnouche-66881525b',
    'https://www.behance.net/salah-elafnouc',
    'https://dribbble.com/salah-elafnouc',
    'https://www.credly.com/badges/aee2e68f-151f-4859-891a-6eafb2865cf8/public_url',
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
      'A Soft Program for learners on irregular schedules, with a design system designed to WCAG 2.1 AA.',
    url: `${SITE}/tech4u`,
  },
];

const CONTACT = {
  email: 'portfolio@salaheddinelafnouche.com',
  telephone: '+212629335434',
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
      description: 'Returns email, phone, and contact page URL.',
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
