import { ComponentProps } from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type BadgeTone =
  | 'blue'
  | 'pink'
  | 'gold'
  | 'lavender'
  | 'coral'
  | 'green'
  | 'mint';

export type StrengthBadge = {
  name: string;
  definition: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  tone: BadgeTone;
  count?: number;
  unlocked: boolean;
};

export const strengthBadges: StrengthBadge[] = [
  { name: 'Creativity', definition: 'Thinking of novel and productive ways to approach situations, problems, or opportunities.', icon: 'lightbulb-outline', tone: 'blue', count: 2, unlocked: true },
  { name: 'Curiosity', definition: 'Taking an active interest in ongoing experience and seeking new knowledge or understanding.', icon: 'compass-outline', tone: 'pink', count: 4, unlocked: true },
  { name: 'Judgment', definition: 'Thinking things through carefully and examining situations from multiple perspectives before reaching conclusions.', icon: 'scale-balance', tone: 'gold', unlocked: false },
  { name: 'Love of learning', definition: 'Seeking, practicing, and mastering new skills, topics, or bodies of knowledge.', icon: 'book-open-page-variant-outline', tone: 'lavender', unlocked: false },
  { name: 'Perspective', definition: 'Seeing the bigger picture and offering thoughtful insight that helps make sense of experience.', icon: 'telescope', tone: 'blue', unlocked: false },
  { name: 'Bravery', definition: 'Facing fear, difficulty, uncertainty, or social risk in order to do what matters.', icon: 'shield-outline', tone: 'coral', count: 3, unlocked: true },
  { name: 'Honesty', definition: 'Being truthful, authentic, and responsible in words, actions, and self-presentation.', icon: 'bullseye-arrow', tone: 'coral', unlocked: false },
  { name: 'Perseverance', definition: 'Continuing effort toward a worthwhile goal despite obstacles, boredom, delay, or difficulty.', icon: 'terrain', tone: 'pink', unlocked: false },
  { name: 'Zest', definition: 'Approaching life with energy, enthusiasm, vitality, and full-hearted engagement.', icon: 'fire', tone: 'coral', unlocked: false },
  { name: 'Kindness', definition: 'Doing helpful, generous, considerate, or compassionate acts for others.', icon: 'hand-heart-outline', tone: 'green', count: 1, unlocked: true },
  { name: 'Love', definition: 'Valuing close relationships and showing mutual care, warmth, trust, and commitment.', icon: 'heart-outline', tone: 'gold', unlocked: false },
  { name: 'Social Intelligence', definition: 'Understanding emotions, motives, social cues, and what different people may need in a situation.', icon: 'account-group-outline', tone: 'green', unlocked: false },
  { name: 'Fairness', definition: 'Treating people equitably and making decisions without favoritism or unfair bias.', icon: 'scale-balance', tone: 'lavender', count: 1, unlocked: true },
  { name: 'Leadership', definition: 'Guiding, organizing, or encouraging people toward a shared purpose while supporting the group.', icon: 'medal-outline', tone: 'lavender', unlocked: false },
  { name: 'Teamwork', definition: 'Contributing responsibly to a group and working cooperatively toward shared goals.', icon: 'anchor', tone: 'mint', unlocked: false },
  { name: 'Forgiveness', definition: 'Letting go of excessive resentment and responding to harm with mercy, boundaries, or a willingness to move forward.', icon: 'gift-outline', tone: 'pink', unlocked: false },
  { name: 'Humility', definition: 'Having an accurate, grounded view of oneself without needing excessive attention or superiority.', icon: 'sprout-outline', tone: 'mint', unlocked: false },
  { name: 'Prudence', definition: 'Making careful, future-aware choices and avoiding unnecessary risks or impulsive harm.', icon: 'cog-outline', tone: 'mint', unlocked: false },
  { name: 'Self-regulation', definition: 'Managing emotions, impulses, habits, attention, or behavior in service of values and goals.', icon: 'check-circle-outline', tone: 'mint', unlocked: false },
  { name: 'Appreciation of beauty', definition: 'Noticing and valuing beauty, excellence, skill, goodness, or wonder in everyday life.', icon: 'flower-outline', tone: 'gold', count: 2, unlocked: true },
  { name: 'Gratitude', definition: 'Recognizing and appreciating benefits, kindness, opportunities, or good moments one has received.', icon: 'leaf', tone: 'mint', count: 1, unlocked: true },
  { name: 'Hope', definition: 'Expecting that a better future is possible and taking or imagining pathways toward it.', icon: 'white-balance-sunny', tone: 'gold', unlocked: false },
  { name: 'Humor', definition: 'Bringing playfulness, lightness, or appropriate laughter to self, others, or difficult moments.', icon: 'emoticon-happy-outline', tone: 'coral', unlocked: false },
  { name: 'Spirituality', definition: 'Connecting experiences to meaning, purpose, faith, values, or something larger than oneself.', icon: 'hands-pray', tone: 'green', unlocked: false },
];
