export type TodayPromptId = 'happiest' | 'mind' | 'bothered';

export type TodayPrompt = {
  id: TodayPromptId;
  title: string;
  subtitle: string;
  placeholder: string;
};

export const todayPrompts: TodayPrompt[] = [
  {
    id: 'happiest',
    title: '3 things that made you happiest today',
    subtitle: "Take your time — write as much or as little as you'd like",
    placeholder: 'Today I felt happiest when...',
  },
  {
    id: 'mind',
    title: 'What concern has been on your mind today?',
    subtitle: "Take your time — write as much or as little as you'd like",
    placeholder: "I've been concerned about...",
  },
  {
    id: 'bothered',
    title: 'Some thoughts ...',
    subtitle: "Take your time — write as much or as little as you'd like",
    placeholder: 'Some thoughts I want to write down...',
  },
];

export function getTodayPrompt(id: string | undefined) {
  return todayPrompts.find((prompt) => prompt.id === id) ?? todayPrompts[0];
}
