import { TodayPromptId } from '@/constants/today-prompts';

export type JournalDrafts = Record<TodayPromptId, string>;

export type AiRevealResult = {
  displaySummary: string;
  strengths: {
    confidence: number;
    evidence: string;
    journalQuote: string;
    name: string;
    note: string;
  }[];
};

const API_BASE_URL =
  (process.env.EXPO_PUBLIC_ECHO_API_URL ?? 'http://localhost:8787').replace(
    /\/$/,
    ''
  );

export async function analyzeJournalWithAi(
  drafts: JournalDrafts
): Promise<AiRevealResult> {
  const response = await fetch(`${API_BASE_URL}/api/analyze-journal`, {
    body: JSON.stringify(drafts),
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload?.error ?? 'Unable to analyze journal');
  }

  return payload as AiRevealResult;
}
