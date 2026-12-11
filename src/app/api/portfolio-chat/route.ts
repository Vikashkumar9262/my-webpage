import { NextRequest, NextResponse } from 'next/server';

import {
  getLocalAnswer,
  buildKnowledge,
  isPrivateQuestion
} from '@/lib/hybrid-knowledge';

import {
  configuredProviders,
  generateAnswer
} from '@/lib/hybrid-providers';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const MAX_BODY_BYTES = 8192;

let minuteWindow = 0;
let minuteCalls = 0;
let dailyWindow = '';
let dailyCalls = 0;

const visitorCalls = new Map<string, number>();

function allowCloudCall(ip: string) {
  const now = Math.floor(Date.now() / 60000);
  const today = new Date().toISOString().slice(0, 10);

  if (minuteWindow !== now) {
    minuteWindow = now;
    minuteCalls = 0;
    visitorCalls.clear();
  }

  if (dailyWindow !== today) {
    dailyWindow = today;
    dailyCalls = 0;
  }

  const calls = visitorCalls.get(ip) || 0;

  // Per-instance limits, not distributed quotas.
  if (
    calls >= 3 ||
    minuteCalls >= 8 ||
    dailyCalls >= 60
  ) {
    return false;
  }

  visitorCalls.set(ip, calls + 1);
  minuteCalls++;
  dailyCalls++;

  return true;
}

async function readBody(request: NextRequest) {
  const declared = Number(request.headers.get('content-length') || 0);

  if (declared > MAX_BODY_BYTES) {
    throw new Error('Request too large');
  }

  const reader = request.body?.getReader();

  if (!reader) throw new Error('Missing body');

  const decoder = new TextDecoder();

  let size = 0;
  let text = '';

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    size += value.byteLength;

    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error('Request too large');
    }

    text += decoder.decode(value, { stream: true });
  }

  text += decoder.decode();

  return JSON.parse(text);
}

function json(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store'
    }
  });
}

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get('origin');

    if (origin && origin !== request.nextUrl.origin) {
      return json({ error: 'Origin not allowed.' }, 403);
    }

    if (!request.headers.get('content-type')?.includes('application/json')) {
      return json({ error: 'JSON required.' }, 415);
    }

    const body = await readBody(request);

    if (!body || typeof body !== 'object') {
      return json({ error: 'Invalid request.' }, 400);
    }

    if (
      typeof body.question !== 'string' ||
      body.question.trim().length === 0 ||
      body.question.length > 600
    ) {
      return json({
        error: 'Enter a question between 1 and 600 characters.'
      }, 400);
    }

    const question = body.question.trim();

    const previousQuestion =
      typeof body.previousQuestion === 'string'
        ? body.previousQuestion.slice(0, 600)
        : '';

    const allowCloud = body.allowCloud === true;

    // Local retrieval always runs first.
    const local = getLocalAnswer(question, previousQuestion);

    if (
      !local.needsAI ||
      !local.related ||
      !allowCloud ||
      isPrivateQuestion(question) ||
      isPrivateQuestion(previousQuestion)
    ) {
      return json(local.result);
    }

    // Avoid sending obvious email addresses or phone
    // numbers supplied by visitors to cloud providers.
    const combined = `${question} ${previousQuestion}`;

    if (
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(combined) ||
      /(?:\d[\s()+.-]*){10,}/.test(combined)
    ) {
      return json(local.result);
    }

    const providers = configuredProviders();

    const ip = (
      request.headers.get('x-vercel-forwarded-for') ||
      request.headers.get('x-forwarded-for') ||
      'unknown'
    ).split(',')[0].trim().slice(0, 100);

    const knowledge = buildKnowledge(
      question,
      previousQuestion
    );

    for (const provider of providers) {
      if (!allowCloudCall(ip)) break;

      try {
        const answer = await generateAnswer(
          provider,
          question,
          knowledge,
          previousQuestion
        );

        return json({
          answer,
          sources: local.result.sources,
          mode: provider
        });

      } catch {
        // Never expose provider responses or API keys.
        console.warn(`JARVIS provider unavailable: ${provider}`);
      }
    }

    // API missing, disabled, exhausted or unavailable.
    return json(local.result);

  } catch {
    return json({
      error: 'Unable to process the request.'
    }, 400);
  }
}