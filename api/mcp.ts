import type { Request, Response } from 'express';
import { handleMcpHttpBody, mcpDescriptor } from '../lib/mcp.ts';

function applyCors(req: Request, res: Response) {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  if (
    origin === 'https://salaheddinelafnouche.com' ||
    origin === 'https://www.salaheddinelafnouche.com' ||
    origin.startsWith('http://localhost:') ||
    origin.startsWith('http://127.0.0.1:')
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
}

export default function handler(req: Request, res: Response) {
  applyCors(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json(mcpDescriptor());
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32600, message: 'Method not allowed' },
    });
  }

  const result = handleMcpHttpBody(req.body);
  return res.status(result.status).json(result.payload);
}
