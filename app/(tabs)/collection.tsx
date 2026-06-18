import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BadgeInfoButton, StrengthDefinitionModal } from '@/components/strength-definition-modal';
import { strengthBadges, StrengthBadge } from '@/constants/strength-badges';
import { useJournalDrafts } from '@/contexts/journal-drafts';

const DESIGN_WIDTH = 572;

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
  const { badgeCounts, credits } = useJournalDrafts();
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [activeBadge, setActiveBadge] = useState<StrengthBadge | null>(null);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>My collection</Text>
          <Text style={styles.credits}>{credits} credits</Text>
        </View>

        <View style={styles.grid}>
          {strengthBadges.map((badge) => (
            <BadgeCard
              count={badgeCounts[badge.name] ?? 0}
              key={badge.name}
              badge={badge}
              onInfoPress={() => setActiveBadge(badge)}
              styles={styles}
            />
          ))}
        </View>

        <Text style={styles.summary}>
          {strengthBadges.filter((badge) => (badgeCounts[badge.name] ?? 0) > 0).length} of 24 character strengths unlocked
        </Text>
      </ScrollView>
      <StrengthDefinitionModal
        badge={activeBadge}
        onClose={() => setActiveBadge(null)}
      />
    </SafeAreaView>
  );
}

function BadgeCard({
  badge,
  count,
  onInfoPress,
  styles,
}: {
  badge: StrengthBadge;
  count: number;
  onInfoPress: () => void;
  styles: ReturnType<typeof makeStyles>;
}) {
  const unlocked = count > 0;
  const tileStyle = unlocked
    ? [styles.tile, styles.unlockedTile, styles[`tile_${badge.tone}`]]
    : [styles.tile, styles.lockedTile];
  const iconColor = unlocked
    ? colors[`icon${capitalize(badge.tone)}` as keyof typeof colors]
    : colors.lockedLabel;

  return (
    <View style={styles.badgeItem}>
      <View style={tileStyle}>
        <BadgeInfoButton
          color={iconColor}
          onPress={onInfoPress}
          size={styles.infoIconSize}
          style={styles.infoButton}
        />
        <MaterialCommunityIcons
          name={badge.icon}
          size={styles.iconSize}
          color={iconColor}
        />
        {unlocked ? (
          <Text style={[styles.count, { color: iconColor }]}>x{count}</Text>
        ) : null}
      </View>
      <Text
        numberOfLines={2}
        style={[styles.badgeName, !unlocked && styles.lockedName]}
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
    infoIconSize: Math.max(18, Math.round(tile * 0.25)),
    ...StyleSheet.create({
      screen: {
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        paddingHorizontal: pagePadding,
        paddingTop: scale(24),
        paddingBottom: scale(32),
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
        position: 'relative',
        width: tile,
      },
      infoButton: {
        position: 'absolute',
        right: scale(5),
        top: scale(5),
        zIndex: 2,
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
        marginTop: scale(20),
        textAlign: 'center',
      },
    }),
  };
}
