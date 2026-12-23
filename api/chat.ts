/* Controller: POST /api/chat. See docs/features/chatbot.md */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { findAnswer } from './_lib/matcher.js';
import { isRateLimited } from './_lib/rate-limit.js';

const MAX_MESSAGE_LENGTH = 300;

function fail(res: VercelResponse, status: number, message: string) {
  return res.status(status).json({ success: false, message });
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return fail(res, 405, 'Method not allowed');

  const ip = String(req.headers['x-forwarded-for'] ?? 'unknown').split(',')[0].trim();
  const wait = isRateLimited(ip);
  if (wait) {
    res.setHeader('Retry-After', String(wait));
    const when = wait > 60 ? 'later today' : `in ${wait} seconds`;
    return fail(res, 429, `You're sending messages too fast. Please try again ${when}.`);
  }

  const message = (req.body as { message?: unknown } | undefined)?.message;
  if (typeof message !== 'string' || !message.trim() || message.length > MAX_MESSAGE_LENGTH) {
    return fail(res, 400, `Please ask a question of up to ${MAX_MESSAGE_LENGTH} characters.`);
  }

  return res.status(200).json({ success: true, answer: findAnswer(message) });
}
