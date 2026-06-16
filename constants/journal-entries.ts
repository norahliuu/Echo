import { ComponentProps } from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type JournalBadge = {
  name: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  tileColor: string;
  iconColor: string;
  note?: string;
};

export type JournalEntry = {
  id: string;
  date: string;
  badgeMethod: 'manual' | 'ai';
  preview: string;
  happiest: string;
  mind: string;
  bothered?: string;
  badges: JournalBadge[];
};

export const journalEntries: JournalEntry[] = [
  {
    id: '2026-06-15',
    date: 'June 15, 2026',
    badgeMethod: 'ai',
    preview: 'Today I felt happiest when I cooked dinner from scratch...',
    happiest:
      "Today I felt happiest when I cooked dinner from scratch, video-called my sister, and finally finished the book I’d been reading for weeks.",
    mind:
      'A bit anxious about an upcoming presentation, but trying to focus on preparation instead of worry.',
    badges: [
      {
        name: 'Curiosity',
        icon: 'compass-outline',
        tileColor: '#edb1cf',
        iconColor: '#842248',
        note: "I tried a recipe I’d never made before — felt good to experiment.",
      },
      {
        name: 'Bravery',
        icon: 'shield-outline',
        tileColor: '#f29578',
        iconColor: '#50210f',
        note: 'Said what was bothering me out loud instead of bottling it up.',
      },
    ],
  },
  {
    id: '2026-06-14',
    date: 'June 14, 2026',
    badgeMethod: 'manual',
    preview: 'A friend reached out after a long time, it made my whole day...',
    happiest:
      'A friend reached out after a long time, it made my whole day feel warmer and easier.',
    mind:
      'I noticed how much small check-ins matter, especially when the week feels busy.',
    badges: [
      {
        name: 'Kindness',
        icon: 'hand-heart-outline',
        tileColor: '#bfe09a',
        iconColor: '#274f12',
        note: 'Let myself receive care and sent a thoughtful message back.',
      },
    ],
  },
  {
    id: '2026-06-13',
    date: 'June 13, 2026',
    badgeMethod: 'ai',
    preview: 'Walked through the park and noticed how beautiful the light was...',
    happiest:
      'Walked through the park and noticed how beautiful the light was through the trees.',
    mind:
      'I want to make more space for slow walks without trying to optimize every minute.',
    badges: [
      {
        name: 'Love of beauty',
        icon: 'flower-outline',
        tileColor: '#ffc970',
        iconColor: '#4d2a05',
        note: 'Paused long enough to enjoy something beautiful.',
      },
      {
        name: 'Creativity',
        icon: 'lightbulb-outline',
        tileColor: '#add0f2',
        iconColor: '#113d66',
        note: 'Had a few new ideas after letting my mind wander.',
      },
    ],
  },
  {
    id: '2026-06-12',
    date: 'June 12, 2026',
    badgeMethod: 'manual',
    preview: 'Finished a project I had been putting off for weeks...',
    happiest:
      'Finished a project I had been putting off for weeks and felt lighter afterward.',
    mind:
      'I was worried it would be harder than it was. Starting was the hardest part.',
    badges: [
      {
        name: 'Bravery',
        icon: 'shield-outline',
        tileColor: '#f29578',
        iconColor: '#50210f',
        note: 'Faced a task that had been making me uncomfortable.',
      },
      {
        name: 'Zest',
        icon: 'fire',
        tileColor: '#edb1cf',
        iconColor: '#842248',
        note: 'Used the momentum from finishing to take care of one more small thing.',
      },
    ],
  },
];
