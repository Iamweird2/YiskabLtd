import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseCliFlag(flag: string): string | undefined {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === flag && args[i + 1]) return args[i + 1];
    if (arg.startsWith(`${flag}=`)) return arg.slice(flag.length + 1);
  }
  return undefined;
}

const IS_PROD = process.env.NODE_ENV === 'production';
const PORT =
  Number(parseCliFlag('--port')) ||
  (IS_PROD ? Number(process.env.PORT) : 0) ||
  3000;
const HOST = parseCliFlag('--host') || '0.0.0.0';
const ENQUIRY_TO_EMAIL = process.env.ENQUIRY_TO_EMAIL?.trim() || 'yiskabltd@gmail.com';
const SIGNING_SECRET =
  process.env.ENQUIRY_SIGNING_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const CHALLENGE_TTL_MS = 1000 * 60 * 30; // 30 minutes
const MIN_FILL_MS = 1800; // Basic anti-bot submit speed gate
const RATE_LIMIT_WINDOW_MS = 1000 * 60 * 15; // 15 minutes
const RATE_LIMIT_MAX = 5;

const ipSubmissions = new Map<string, number[]>();

function pruneRateLimit(ip: string, now: number): number[] {
  const existing = ipSubmissions.get(ip) ?? [];
  const active = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (active.length === 0) {
    ipSubmissions.delete(ip);
  } else {
    ipSubmissions.set(ip, active);
  }
  return active;
}

function signPayload(payload: string): string {
  return crypto.createHmac('sha256', SIGNING_SECRET).update(payload).digest('hex');
}

function safeCompareHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
}

function hasSmtpConfig(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

function createChallengeToken(expectedAnswer: number, issuedAt: number): string {
  const payload = `${expectedAnswer}.${issuedAt}`;
  const sig = signPayload(payload);
  return Buffer.from(`${payload}.${sig}`, 'utf8').toString('base64url');
}

function verifyChallengeToken(
  token: string,
  submittedAnswerRaw: string,
  now: number
): { ok: boolean; reason?: string } {
  let decoded = '';
  try {
    decoded = Buffer.from(token, 'base64url').toString('utf8');
  } catch {
    return { ok: false, reason: 'Invalid verification token. Please refresh the check.' };
  }

  const parts = decoded.split('.');
  if (parts.length !== 3) {
    return { ok: false, reason: 'Invalid verification token. Please refresh the check.' };
  }

  const [expectedStr, issuedStr, sig] = parts;
  const payload = `${expectedStr}.${issuedStr}`;
  const expectedSig = signPayload(payload);

  if (!safeCompareHex(sig, expectedSig)) {
    return { ok: false, reason: 'Verification failed. Please refresh and try again.' };
  }

  const issuedAt = Number(issuedStr);
  if (!Number.isFinite(issuedAt) || now - issuedAt > CHALLENGE_TTL_MS) {
    return { ok: false, reason: 'Verification expired. Please answer the new check.' };
  }

  if (now - issuedAt < MIN_FILL_MS) {
    return { ok: false, reason: 'Please take a moment to review your message before sending.' };
  }

  const expectedAnswer = Number(expectedStr);
  const submittedAnswer = Number(String(submittedAnswerRaw).trim());
  if (!Number.isFinite(submittedAnswer) || submittedAnswer !== expectedAnswer) {
    return { ok: false, reason: 'Incorrect spam-check answer. Please try again.' };
  }

  return { ok: true };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      smtpConfigured: hasSmtpConfig(),
    });
  });

  app.get('/api/enquiry-challenge', (_req: Request, res: Response) => {
    const a = crypto.randomInt(2, 10);
    const b = crypto.randomInt(1, 9);
    const issuedAt = Date.now();
    const token = createChallengeToken(a + b, issuedAt);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      question: `What is ${a} + ${b}?`,
      token,
    });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const now = Date.now();
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const recent = pruneRateLimit(clientIp, now);

    if (recent.length >= RATE_LIMIT_MAX) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please try again in a few minutes or email us directly.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // Honeypot check: bots fill hidden fields; return quiet success without sending mail
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true, delivery: 'accepted' });
      return;
    }

    const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
    const company = typeof body.company === 'string' ? stripHeaderBreaks(body.company) : '';
    const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
    const phone = typeof body.phone === 'string' ? stripHeaderBreaks(body.phone) : '';
    const category =
      typeof body.category === 'string' ? stripHeaderBreaks(body.category) : 'General Enquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const challengeToken = typeof body.challengeToken === 'string' ? body.challengeToken : '';
    const challengeAnswer =
      typeof body.challengeAnswer === 'string' || typeof body.challengeAnswer === 'number'
        ? String(body.challengeAnswer)
        : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({ ok: false, error: 'Please enter your full name (2–100 characters).' });
      return;
    }

    if (company.length > 120) {
      res.status(400).json({ ok: false, error: 'Company name must be under 120 characters.' });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (phone.length > 40) {
      res.status(400).json({ ok: false, error: 'Phone number must be under 40 characters.' });
      return;
    }

    if (category.length > 80) {
      res.status(400).json({ ok: false, error: 'Invalid enquiry category.' });
      return;
    }

    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a message describing your requirement (10–3000 characters).',
      });
      return;
    }

    const challengeResult = verifyChallengeToken(challengeToken, challengeAnswer, now);
    if (!challengeResult.ok) {
      res.status(400).json({ ok: false, error: challengeResult.reason });
      return;
    }

    recent.push(now);
    ipSubmissions.set(clientIp, recent);

    const referenceId = `YSK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const subject = stripHeaderBreaks(`[Website Enquiry ${referenceId}] ${category} – ${name}`);
    const textBody = [
      `New website enquiry for Yiskab Distinctive Nigeria Limited`,
      `Reference: ${referenceId}`,
      `Category: ${category}`,
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      '',
      'Message:',
      message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    if (hasSmtpConfig()) {
      try {
        const port = Number(process.env.SMTP_PORT) || 587;
        const secure = process.env.SMTP_SECURE === 'true' || port === 465;
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST!.trim(),
          port,
          secure,
          auth: {
            user: process.env.SMTP_USER!.trim(),
            pass: process.env.SMTP_PASS!.trim(),
          },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM?.trim() || process.env.SMTP_USER!.trim(),
          to: ENQUIRY_TO_EMAIL,
          replyTo: email,
          subject,
          text: textBody,
        });

        res.status(200).json({
          ok: true,
          delivery: 'emailed',
          referenceId,
        });
        return;
      } catch (err) {
        console.error('SMTP delivery error:', err instanceof Error ? err.message : 'unknown error');
        res.status(502).json({
          ok: false,
          error:
            'We could not forward your message automatically right now. Please use the direct email option below to reach yiskabltd@gmail.com.',
          referenceId,
        });
        return;
      }
    }

    // SMTP not configured yet: log metadata only (avoid printing secrets) and return clear fallback state
    console.info(`Enquiry ${referenceId} validated (SMTP not configured). Category: ${category}`);
    res.status(200).json({
      ok: true,
      delivery: 'pending_smtp',
      referenceId,
      toEmail: ENQUIRY_TO_EMAIL,
    });
  });

  const httpServer = http.createServer(app);

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  httpServer.listen(PORT, HOST, () => {
    console.log(`Yiskab server listening on http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
