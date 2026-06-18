import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { JournalEntry, journalEntries, JournalBadge } from '@/constants/journal-entries';
import { strengthBadges } from '@/constants/strength-badges';
import { TodayPromptId } from '@/constants/today-prompts';
import { AiRevealResult } from '@/services/ai-reveal';

type Drafts = Record<TodayPromptId, string>;

type StoredJournalEntry = JournalEntry & {
  bothered?: string;
  creditsEarned?: number;
};

type StoredState = {
  badgeCounts: Record<string, number>;
  credits: number;
  drafts: Drafts;
  entries: StoredJournalEntry[];
};

type JournalDraftsContextValue = StoredState & {
  aiRevealError: string | null;
  aiRevealStatus: 'idle' | 'loading' | 'error';
  allEntries: StoredJournalEntry[];
  pendingAiReveal: AiRevealResult | null;
  failAiReveal: (message: string) => void;
  saveManualBadgeEntry: (
    selectedBadgeNames: string[],
    notes: Record<string, string>
  ) => void;
  saveAiBadgeEntry: (result: AiRevealResult) => void;
  startAiReveal: () => void;
  setPendingAiReveal: (result: AiRevealResult | null) => void;
  setDraft: (id: TodayPromptId, text: string) => void;
};

const STORAGE_KEY = 'echo.localJournalStore.v1';
const baseCredits = 340;
const initialDrafts: Drafts = {
  happiest: '',
  mind: '',
  bothered: '',
};
const initialBadgeCounts = Object.fromEntries(
  strengthBadges.map((badge) => [badge.name, badge.count ?? 0])
);
const initialState: StoredState = {
  badgeCounts: initialBadgeCounts,
  credits: baseCredits,
  drafts: initialDrafts,
  entries: [],
};

const JournalDraftsContext = createContext<JournalDraftsContextValue | undefined>(
  undefined
);

export function JournalDraftsProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<StoredState>(initialState);
  const [pendingAiReveal, setPendingAiReveal] = useState<AiRevealResult | null>(null);
  const [aiRevealStatus, setAiRevealStatus] =
    useState<JournalDraftsContextValue['aiRevealStatus']>('idle');
  const [aiRevealError, setAiRevealError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadState() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);

        if (!mounted || !stored) {
          return;
        }

        const parsed = JSON.parse(stored) as Partial<StoredState>;
        setState(normalizeStoredState(parsed));
      } catch (error) {
        console.warn('Unable to load local journal data', error);
      } finally {
        if (mounted) {
          setLoaded(true);
        }
      }
    }

    loadState();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((error) => {
      console.warn('Unable to save local journal data', error);
    });
  }, [loaded, state]);

  const value = useMemo(
    () => ({
      ...state,
      aiRevealError,
      aiRevealStatus,
      allEntries: mergeEntries(state.entries, state.drafts),
      failAiReveal: (message: string) => {
        setPendingAiReveal(null);
        setAiRevealError(message);
        setAiRevealStatus('error');
      },
      pendingAiReveal,
      saveManualBadgeEntry: (
        selectedBadgeNames: string[],
        notes: Record<string, string>
      ) => {
        setState((current) => {
          const entry = buildTodayEntry({
            badgeMethod: 'manual',
            drafts: current.drafts,
            notes,
            selectedBadgeNames,
          });
          const entries = [
            entry,
            ...current.entries.filter((item) => item.id !== entry.id),
          ];

          return {
            ...current,
            badgeCounts: deriveBadgeCounts(entries),
            credits: current.credits + selectedBadgeNames.length * 10,
            entries,
          };
        });
      },
      saveAiBadgeEntry: (result: AiRevealResult) => {
        setState((current) => {
          const selectedBadgeNames = result.strengths.map((strength) => strength.name);
          const notes = Object.fromEntries(
            result.strengths.map((strength) => [strength.name, strength.note])
          );
          const entry = buildTodayEntry({
            badgeMethod: 'ai',
            drafts: current.drafts,
            notes,
            selectedBadgeNames,
          });
          const entries = [
            {
              ...entry,
              preview: result.displaySummary || entry.preview,
            },
            ...current.entries.filter((item) => item.id !== entry.id),
          ];

          return {
            ...current,
            badgeCounts: deriveBadgeCounts(entries),
            credits: current.credits + selectedBadgeNames.length * 10,
            entries,
          };
        });
      },
      setDraft: (id: TodayPromptId, text: string) => {
        setState((current) => ({
          ...current,
          drafts: {
            ...current.drafts,
            [id]: text,
          },
        }));
      },
      setPendingAiReveal: (result: AiRevealResult | null) => {
        setPendingAiReveal(result);
        setAiRevealError(null);
        setAiRevealStatus(result ? 'idle' : 'idle');
      },
      startAiReveal: () => {
        setPendingAiReveal(null);
        setAiRevealError(null);
        setAiRevealStatus('loading');
      },
    }),
    [aiRevealError, aiRevealStatus, pendingAiReveal, state]
  );

  return (
    <JournalDraftsContext.Provider value={value}>
      {children}
    </JournalDraftsContext.Provider>
  );
}

export function useJournalDrafts() {
  const context = useContext(JournalDraftsContext);

  if (!context) {
    throw new Error('useJournalDrafts must be used within JournalDraftsProvider');
  }

  return context;
}

function mergeEntries(entries: StoredJournalEntry[], drafts: Drafts) {
  const draftEntry = buildDraftEntry(drafts);
  const savedDraftDateEntry = draftEntry
    ? entries.find((entry) => entry.id === draftEntry.id)
    : undefined;
  const localEntries =
    draftEntry && savedDraftDateEntry
      ? [
          {
            ...savedDraftDateEntry,
            bothered: draftEntry.bothered,
            happiest: draftEntry.happiest,
            mind: draftEntry.mind,
            preview: draftEntry.preview,
          },
          ...entries.filter((entry) => entry.id !== draftEntry.id),
        ]
      : draftEntry
        ? [
            draftEntry,
            ...entries.filter((entry) => entry.id !== draftEntry.id),
          ]
        : entries;
  const localIds = new Set(localEntries.map((entry) => entry.id));

  return [
    ...localEntries,
    ...journalEntries.filter((entry) => !localIds.has(entry.id)),
  ];
}

function normalizeStoredState(parsed: Partial<StoredState>): StoredState {
  const entries = parsed.entries ?? [];
  const derivedCounts = deriveBadgeCounts(entries);

  return {
    badgeCounts: mergeBadgeCounts(derivedCounts, parsed.badgeCounts ?? {}),
    credits: parsed.credits ?? baseCredits,
    drafts: {
      ...initialDrafts,
      ...(parsed.drafts ?? {}),
    },
    entries,
  };
}

function deriveBadgeCounts(entries: StoredJournalEntry[]) {
  const counts = {
    ...initialBadgeCounts,
  };

  entries.forEach((entry) => {
    entry.badges.forEach((badge) => {
      counts[badge.name] = (counts[badge.name] ?? 0) + 1;
    });
  });

  return counts;
}

function mergeBadgeCounts(
  derivedCounts: Record<string, number>,
  storedCounts: Record<string, number>
) {
  const counts = {
    ...derivedCounts,
  };

  Object.entries(storedCounts).forEach(([name, count]) => {
    counts[name] = Math.max(counts[name] ?? 0, count);
  });

  return counts;
}

function buildDraftEntry(drafts: Drafts): StoredJournalEntry | null {
  if (!hasDraftText(drafts)) {
    return null;
  }

  const date = new Date();

  return {
    badgeMethod: 'manual',
    badges: [],
    bothered: drafts.bothered,
    creditsEarned: 0,
    date: formatDisplayDate(date),
    happiest: drafts.happiest,
    id: formatDateKey(date),
    mind: drafts.mind,
    preview: getPreview(drafts),
  };
}

function buildTodayEntry({
  badgeMethod,
  drafts,
  notes,
  selectedBadgeNames,
}: {
  badgeMethod: 'manual' | 'ai';
  drafts: Drafts;
  notes: Record<string, string>;
  selectedBadgeNames: string[];
}): StoredJournalEntry {
  const date = new Date();
  const badges: JournalBadge[] = [];

  selectedBadgeNames.forEach((name) => {
    const badge = strengthBadges.find((item) => item.name === name);

    if (!badge) {
      return;
    }

    badges.push({
      icon: badge.icon,
      iconColor: toneIconColor(badge.tone),
      name: badge.name,
      note: notes[badge.name] ?? '',
      tileColor: toneColor(badge.tone),
    });
  });

  return {
    badgeMethod,
    badges,
    bothered: drafts.bothered,
    creditsEarned: selectedBadgeNames.length * 10,
    date: formatDisplayDate(date),
    happiest: drafts.happiest,
    id: formatDateKey(date),
    mind: drafts.mind,
    preview: getPreview(drafts),
  };
}

function hasDraftText(drafts: Drafts) {
  return Object.values(drafts).some((draft) => draft.trim().length > 0);
}

function getPreview(drafts: Drafts) {
  const text =
    drafts.happiest.trim() || drafts.mind.trim() || drafts.bothered.trim();

  if (!text) {
    return 'Today’s journal entry';
  }

  return text.length > 64 ? `${text.slice(0, 64)}...` : text;
}

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatDisplayDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function toneColor(tone: string) {
  const colors: Record<string, string> = {
    blue: '#add0f2',
    coral: '#f29578',
    gold: '#ffc970',
    green: '#bfe09a',
    lavender: '#c7c0f4',
    mint: '#93ddc9',
    pink: '#edb1cf',
  };

  return colors[tone] ?? '#ffc970';
}

function toneIconColor(tone: string) {
  const colors: Record<string, string> = {
    blue: '#113d66',
    coral: '#50210f',
    gold: '#4d2a05',
    green: '#274f12',
    lavender: '#272068',
    mint: '#0a4c3d',
    pink: '#842248',
  };

  return colors[tone] ?? '#4d2a05';
}
