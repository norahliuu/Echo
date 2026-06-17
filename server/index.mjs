import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const PORT = Number(process.env.API_PORT ?? 8787);
const HOST = process.env.API_HOST ?? '127.0.0.1';
const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';
const CHARACTER_STRENGTHS = [
  'Creativity',
  'Curiosity',
  'Judgment',
  'Love of learning',
  'Perspective',
  'Bravery',
  'Honesty',
  'Perseverance',
  'Zest',
  'Kindness',
  'Love',
  'Social Intelligence',
  'Fairness',
  'Leadership',
  'Teamwork',
  'Forgiveness',
  'Humility',
  'Prudence',
  'Self-regulation',
  'Appreciation of beauty',
  'Gratitude',
  'Hope',
  'Humor',
  'Spirituality',
];

loadEnvFile('.env.local');
loadEnvFile('.env');

const server = createServer(async (request, response) => {
  setCorsHeaders(response);

  if (request.method === 'OPTIONS') {
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method === 'GET' && request.url === '/health') {
    sendJson(response, 200, { ok: true });
    return;
  }

  if (request.method === 'POST' && request.url === '/api/analyze-journal') {
    try {
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        sendJson(response, 500, {
          error: 'Missing GEMINI_API_KEY. Add it to .env.local.',
        });
        return;
      }

      const body = await readJsonBody(request);
      const result = await analyzeJournal(body, apiKey);
      sendJson(response, 200, result);
    } catch (error) {
      console.error(error);
      sendJson(response, 500, {
        error: error instanceof Error ? error.message : 'Analysis failed',
      });
    }
    return;
  }

  sendJson(response, 404, { error: 'Not found' });
});

server.listen(PORT, HOST, () => {
  console.log(`Echo API listening at http://${HOST}:${PORT}`);
});

async function analyzeJournal(body, apiKey) {
  const journal = {
    concern: body?.mind ?? '',
    happiest: body?.happiest ?? '',
    thoughts: body?.bothered ?? '',
  };
  const model = process.env.GEMINI_MODEL ?? 'gemini-2.0-flash';
  const geminiUrl = `${GEMINI_API_BASE_URL}/models/${model}:generateContent?key=${apiKey}`;

  const geminiResponse = await fetch(geminiUrl, {
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: [
                'You analyze private journal reflections and identify VIA character strengths.',
                'Choose 1 or 2 strengths only.',
                'Only choose from the supplied strength list.',
                'Be warm, concise, non-clinical, and age-appropriate.',
                'Do not diagnose, give therapy, or overstate certainty.',
                'Use the journal as evidence, but do not quote long private passages.',
                'Return JSON that matches the schema.',
                '',
                JSON.stringify({
                characterStrengths: CHARACTER_STRENGTHS,
                journal,
              }),
              ].join('\n'),
            },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'object',
          properties: {
            displaySummary: {
              type: 'string',
            },
            strengths: {
              type: 'array',
              minItems: 1,
              maxItems: 2,
              items: {
                type: 'object',
                properties: {
                  name: {
                    type: 'string',
                    enum: CHARACTER_STRENGTHS,
                  },
                  confidence: {
                    type: 'number',
                  },
                  evidence: {
                    type: 'string',
                  },
                  note: {
                    type: 'string',
                  },
                },
                required: ['name', 'confidence', 'evidence', 'note'],
              },
            },
          },
          required: ['strengths', 'displaySummary'],
        },
      },
    }),
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });

  const payload = await geminiResponse.json();

  if (!geminiResponse.ok) {
    throw new Error(payload?.error?.message ?? 'Gemini request failed');
  }

  const text = extractGeminiText(payload);

  if (!text) {
    throw new Error('Gemini returned no analysis text');
  }

  return JSON.parse(text);
}

function extractGeminiText(payload) {
  for (const candidate of payload.candidates ?? []) {
    for (const part of candidate.content?.parts ?? []) {
      if (typeof part.text === 'string') {
        return part.text;
      }
    }
  }

  return null;
}

function readJsonBody(request) {
  return new Promise((resolveBody, reject) => {
    let raw = '';

    request.on('data', (chunk) => {
      raw += chunk;
    });

    request.on('end', () => {
      try {
        resolveBody(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });

    request.on('error', reject);
  });
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json',
  });
  response.end(JSON.stringify(payload));
}

function setCorsHeaders(response) {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  response.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
}

function loadEnvFile(fileName) {
  const path = resolve(process.cwd(), fileName);

  if (!existsSync(path)) {
    return;
  }

  const contents = readFileSync(path, 'utf8');

  contents.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      return;
    }

    const separator = trimmed.indexOf('=');

    if (separator === -1) {
      return;
    }

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^"|"$/g, '');

    if (!process.env[key]) {
      process.env[key] = value;
    }
  });
}
