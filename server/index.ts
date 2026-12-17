import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PROJECTS } from '../src/data/projects.ts';
import {
  ALLOWED_ORIGINS,
  buildContactEmailHtml,
  createMailTransporter,
  isRateLimited,
  oneLine,
  parseContactBody,
  trustedClientIp,
} from '../lib/contact.ts';
import { handleMcpHttpBody, mcpDescriptor } from '../lib/mcp.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

app.set('trust proxy', 1);

app.use(cors({
  origin(origin, callback) {
    if (!origin || ALLOWED_ORIGINS.has(origin)) {
      callback(null, true);
      return;
    }
    callback(null, false);
  },
}));
app.use(express.json({ limit: '20kb' }));

const TARGET_EMAIL = process.env.TARGET_EMAIL || 'portfolio@salaheddinelafnouche.com';

function clientIp(req: Request): string {
  // Prefer platform headers (Vercel); fall back to Express trust-proxy IP / socket.
  return trustedClientIp(req.headers, req.ip || req.socket.remoteAddress);
}

// API Routes
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Backend Node.js/Express server is operational' });
});

app.get('/api/projects', (_req: Request, res: Response) => {
  res.json(PROJECTS);
});

app.post('/api/contact', async (req: Request, res: Response) => {
  if (isRateLimited(clientIp(req))) {
    return res.status(429).json({
      success: false,
      error: 'Too many messages. Please email directly or try again later.',
    });
  }

  const parsed = parseContactBody(req.body);
  if (!parsed.ok) {
    return res.status(400).json({ success: false, error: parsed.error });
  }

  const { fields } = parsed;
  const submittedAt = new Date();
  console.log('Contact submission accepted');

  const mail = createMailTransporter();
  if (!mail) {
    console.warn('Email transporter is not configured.');
    return res.status(503).json({
      success: false,
      error: 'Email delivery is not configured.',
    });
  }

  try {
    await mail.transporter.sendMail({
      from: `"${oneLine(fields.name)} (via Portfolio)" <${mail.senderUser}>`,
      replyTo: oneLine(fields.email),
      to: TARGET_EMAIL,
      subject: `Portfolio inquiry from ${oneLine(fields.name)}`,
      html: buildContactEmailHtml(fields, submittedAt.toLocaleString()),
    });
    console.log(`Contact email sent to ${TARGET_EMAIL}`);
    return res.json({
      success: true,
      message: "Thanks! I'll be in touch within 24 hours.",
    });
  } catch (err) {
    console.error('Failed to send contact email', err);
    return res.status(502).json({
      success: false,
      error: 'The message could not be sent right now.',
    });
  }
});

// --- MCP (SEP-1649 / streamable-http JSON-RPC surface) ---
app.get('/api/mcp', (_req: Request, res: Response) => {
  res.json(mcpDescriptor());
});

app.post('/api/mcp', (req: Request, res: Response) => {
  const result = handleMcpHttpBody(req.body);
  return res.status(result.status).json(result.payload);
});

app.listen(PORT, () => {
  console.log(`🚀 Express Backend server running on http://localhost:${PORT}`);
});

