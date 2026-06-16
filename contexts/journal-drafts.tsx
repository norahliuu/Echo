import { PropsWithChildren, createContext, useContext, useMemo, useState } from 'react';

import { TodayPromptId } from '@/constants/today-prompts';

type Drafts = Record<TodayPromptId, string>;

type JournalDraftsContextValue = {
  drafts: Drafts;
  setDraft: (id: TodayPromptId, text: string) => void;
};

const initialDrafts: Drafts = {
  happiest: '',
  mind: '',
  bothered: '',
};

const JournalDraftsContext = createContext<JournalDraftsContextValue | undefined>(
  undefined
);

export function JournalDraftsProvider({ children }: PropsWithChildren) {
  const [drafts, setDrafts] = useState<Drafts>(initialDrafts);

  const value = useMemo(
    () => ({
      drafts,
      setDraft: (id: TodayPromptId, text: string) => {
        setDrafts((current) => ({
          ...current,
          [id]: text,
        }));
      },
    }),
    [drafts]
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
