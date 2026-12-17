import { CONTACT, IDENTITY, SITE_URL } from '../src/data/contact.ts';
import { PROJECTS } from '../src/data/projects.ts';

export const MCP_SITE = SITE_URL;
export const MCP_SERVER_NAME = 'salaheddinelafnouche-portfolio';
export const MCP_SERVER_VERSION = '1.0.0';
export const MCP_PROTOCOL_VERSION = '2025-06-18';

export const mcpProfile = {
  name: IDENTITY.name,
  role: IDENTITY.title,
  location: IDENTITY.location,
  url: MCP_SITE,
  sameAs: [
    CONTACT.linkedInUrl,
    CONTACT.behanceUrl,
    CONTACT.dribbbleUrl,
    CONTACT.credlyUrl,
  ],
};

export const mcpProjects = PROJECTS.map((project) => ({
  id: project.id,
  title: project.title,
  role: project.role,
  summary: project.description,
  url: `${MCP_SITE}${project.link}`,
}));

export const mcpContact = {
  email: CONTACT.email,
  telephone: CONTACT.phoneTel,
  linkedIn: CONTACT.linkedInUrl,
  contactUrl: `${MCP_SITE}/contact`,
};

export const mcpTools = [
  {
    name: 'get_profile',
    description: `Returns ${IDENTITY.name}'s name, role, location, and profile links.`,
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'list_projects',
    description: 'Returns featured case studies with summaries and URLs.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_contact',
    description: 'Returns email, phone, LinkedIn, and contact page URL.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
];

function mcpToolResult(data: unknown) {
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
  };
}

export function executeMcpTool(name: string) {
  switch (name) {
    case 'get_profile':
      return mcpToolResult(mcpProfile);
    case 'list_projects':
      return mcpToolResult({ projects: mcpProjects });
    case 'get_contact':
      return mcpToolResult(mcpContact);
    default:
      return null;
  }
}

export type McpJsonRpcBody = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
};

export function handleMcpJsonRpc(body: McpJsonRpcBody) {
  const id = body.id ?? null;
  const method = body.method;

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: {
          name: MCP_SERVER_NAME,
          version: MCP_SERVER_VERSION,
        },
      },
    };
  }

  if (method === 'notifications/initialized' || method === 'initialized') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: { tools: mcpTools },
    };
  }

  if (method === 'tools/call') {
    const params = body.params || {};
    const name = typeof params.name === 'string' ? params.name : '';
    const result = executeMcpTool(name);
    if (!result) {
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: `Unknown tool: ${name}` },
      };
    }
    return { jsonrpc: '2.0', id, result };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method ?? 'undefined'}` },
  };
}

export function mcpDescriptor() {
  return {
    name: MCP_SERVER_NAME,
    version: MCP_SERVER_VERSION,
    protocolVersion: MCP_PROTOCOL_VERSION,
    transport: 'streamable-http',
    tools: mcpTools.map((t) => t.name),
    documentationUrl: `${MCP_SITE}/llms.txt`,
    serverCard: `${MCP_SITE}/.well-known/mcp/server-card.json`,
  };
}

export function handleMcpHttpBody(body: unknown) {
  if (Array.isArray(body)) {
    return { status: 200 as const, payload: body.map((item) => handleMcpJsonRpc(item || {})) };
  }

  if (body && typeof body === 'object') {
    return { status: 200 as const, payload: handleMcpJsonRpc(body as McpJsonRpcBody) };
  }

  return {
    status: 400 as const,
    payload: {
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: expected JSON-RPC object or batch' },
    },
  };
}
