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
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  tone: BadgeTone;
  count?: number;
  unlocked: boolean;
};

export const strengthBadges: StrengthBadge[] = [
  { name: 'Creativity', icon: 'lightbulb-outline', tone: 'blue', count: 2, unlocked: true },
  { name: 'Curiosity', icon: 'compass-outline', tone: 'pink', count: 4, unlocked: true },
  { name: 'Judgment', icon: 'scale-balance', tone: 'gold', unlocked: false },
  { name: 'Love of learning', icon: 'book-open-page-variant-outline', tone: 'lavender', unlocked: false },
  { name: 'Perspective', icon: 'telescope', tone: 'blue', unlocked: false },
  { name: 'Bravery', icon: 'shield-outline', tone: 'coral', count: 3, unlocked: true },
  { name: 'Honesty', icon: 'bullseye-arrow', tone: 'coral', unlocked: false },
  { name: 'Perseverance', icon: 'terrain', tone: 'pink', unlocked: false },
  { name: 'Zest', icon: 'fire', tone: 'coral', unlocked: false },
  { name: 'Kindness', icon: 'hand-heart-outline', tone: 'green', count: 1, unlocked: true },
  { name: 'Love', icon: 'heart-outline', tone: 'gold', unlocked: false },
  { name: 'Social Intelligence', icon: 'account-group-outline', tone: 'green', unlocked: false },
  { name: 'Fairness', icon: 'scale-balance', tone: 'lavender', count: 1, unlocked: true },
  { name: 'Leadership', icon: 'medal-outline', tone: 'lavender', unlocked: false },
  { name: 'Teamwork', icon: 'anchor', tone: 'mint', unlocked: false },
  { name: 'Forgiveness', icon: 'gift-outline', tone: 'pink', unlocked: false },
  { name: 'Humility', icon: 'sprout-outline', tone: 'mint', unlocked: false },
  { name: 'Prudence', icon: 'cog-outline', tone: 'mint', unlocked: false },
  { name: 'Self-regulation', icon: 'check-circle-outline', tone: 'mint', unlocked: false },
  { name: 'Appreciation of beauty', icon: 'flower-outline', tone: 'gold', count: 2, unlocked: true },
  { name: 'Gratitude', icon: 'leaf', tone: 'mint', count: 1, unlocked: true },
  { name: 'Hope', icon: 'white-balance-sunny', tone: 'gold', unlocked: false },
  { name: 'Humor', icon: 'emoticon-happy-outline', tone: 'coral', unlocked: false },
  { name: 'Spirituality', icon: 'hands-pray', tone: 'green', unlocked: false },
];
