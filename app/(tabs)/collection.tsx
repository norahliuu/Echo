import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ComponentProps, useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DESIGN_WIDTH = 572;

type BadgeTone = 'blue' | 'pink' | 'gold' | 'lavender' | 'coral' | 'green' | 'mint';
type Badge = {
  name: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  tone: BadgeTone;
  count?: number;
  unlocked: boolean;
};

const badges: Badge[] = [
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
const unlockedCount = badges.filter((badge) => badge.unlocked).length;

const colors = {
  cream: '#fcf8e8',
  brown: '#3b1f05',
  credit: '#965310',
  label: '#6f6f6a',
  lockedLabel: '#b9b7ad',
  lockedBorder: '#d8d2c5',
  lockedTile: '#fff8ea',
  blue: '#add0f2',
  pink: '#edb1cf',
  gold: '#ffc970',
  lavender: '#c7c0f4',
  coral: '#f29578',
  green: '#bfe09a',
  mint: '#93ddc9',
  iconBlue: '#113d66',
  iconPink: '#842248',
  iconGold: '#4d2a05',
  iconLavender: '#272068',
  iconCoral: '#50210f',
  iconGreen: '#274f12',
  iconMint: '#0a4c3d',
};

export default function CollectionScreen() {
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>My collection</Text>
          <Text style={styles.credits}>340 credits</Text>
        </View>

        <View style={styles.grid}>
          {badges.map((badge) => (
            <BadgeCard key={badge.name} badge={badge} styles={styles} />
          ))}
        </View>

        <Text style={styles.summary}>
          {unlockedCount} of 24 character strengths unlocked
        </Text>
      </View>
    </SafeAreaView>
  );
}

function BadgeCard({
  badge,
  styles,
}: {
  badge: Badge;
  styles: ReturnType<typeof makeStyles>;
}) {
  const tileStyle = badge.unlocked
    ? [styles.tile, styles.unlockedTile, styles[`tile_${badge.tone}`]]
    : [styles.tile, styles.lockedTile];
  const iconColor = badge.unlocked
    ? colors[`icon${capitalize(badge.tone)}` as keyof typeof colors]
    : colors.lockedLabel;

  return (
    <View style={styles.badgeItem}>
      <View style={tileStyle}>
        <MaterialCommunityIcons
          name={badge.icon}
          size={styles.iconSize}
          color={iconColor}
        />
        {badge.unlocked && badge.count ? (
          <Text style={[styles.count, { color: iconColor }]}>x{badge.count}</Text>
        ) : null}
      </View>
      <Text
        numberOfLines={2}
        style={[styles.badgeName, !badge.unlocked && styles.lockedName]}
      >
        {badge.name}
      </Text>
    </View>
  );
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function makeStyles(width: number) {
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);
  const pagePadding = scale(16);
  const columnGap = scale(8);
  const rowGap = scale(3);
  const itemWidth = Math.floor((width - pagePadding * 2 - columnGap * 3) / 4);
  const tile = Math.min(itemWidth, scale(96));

  return {
    scale,
    iconSize: Math.round(tile * 0.52),
    ...StyleSheet.create({
      screen: {
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        flex: 1,
        paddingHorizontal: pagePadding,
        paddingTop: scale(24),
        paddingBottom: scale(14),
      },
      header: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: scale(23),
      },
      title: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(38),
        letterSpacing: 0,
        lineHeight: scale(46),
      },
      credits: {
        color: colors.credit,
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(32),
      },
      grid: {
        columnGap,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap,
      },
      badgeItem: {
        alignItems: 'center',
        minHeight: tile + scale(29),
        width: itemWidth,
      },
      tile: {
        alignItems: 'center',
        borderRadius: scale(18),
        height: tile,
        justifyContent: 'center',
        width: tile,
      },
      unlockedTile: {
        elevation: 4,
        shadowColor: '#3b1f05',
        shadowOffset: {
          width: 0,
          height: scale(5),
        },
        shadowOpacity: 0.13,
        shadowRadius: scale(8),
      },
      lockedTile: {
        backgroundColor: colors.lockedTile,
        borderColor: colors.lockedBorder,
        borderStyle: 'dashed',
        borderWidth: 2,
      },
      tile_blue: {
        backgroundColor: colors.blue,
      },
      tile_pink: {
        backgroundColor: colors.pink,
      },
      tile_gold: {
        backgroundColor: colors.gold,
      },
      tile_lavender: {
        backgroundColor: colors.lavender,
      },
      tile_coral: {
        backgroundColor: colors.coral,
      },
      tile_green: {
        backgroundColor: colors.green,
      },
      tile_mint: {
        backgroundColor: colors.mint,
      },
      count: {
        fontSize: scale(12),
        fontWeight: '900',
        letterSpacing: 0,
        marginTop: scale(1),
      },
      badgeName: {
        color: colors.label,
        fontSize: scale(11),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(13),
        marginTop: scale(4),
        textAlign: 'center',
      },
      lockedName: {
        color: colors.lockedLabel,
      },
      summary: {
        color: colors.label,
        fontSize: scale(18),
        fontWeight: '900',
        letterSpacing: 0,
        marginTop: 'auto',
        paddingTop: scale(4),
        textAlign: 'center',
      },
    }),
  };
}
