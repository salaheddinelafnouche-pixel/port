import { CONTACT as CONTACT_DATA, IDENTITY, SITE_URL } from '../data/contact';
import { PROJECTS as portfolioProjects } from '../data/projects';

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

const PROJECTS = portfolioProjects.map((project) => ({
  id: project.id,
  title: project.title,
  role: project.role,
  summary: project.description,
  url: `${SITE}${project.link}`,
}));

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
