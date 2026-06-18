import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BadgeInfoButton, StrengthDefinitionModal } from '@/components/strength-definition-modal';
import { StrengthBadge, strengthBadges } from '@/constants/strength-badges';
import { useJournalDrafts } from '@/contexts/journal-drafts';

const DESIGN_WIDTH = 572;
const MAX_SELECTED = 2;

const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  deepBrown: '#4b2600',
  credit: '#965310',
  textMuted: '#8b8278',
  input: '#fff9eb',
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

export default function PickBadgesScreen() {
  const router = useRouter();
  const { saveManualBadgeEntry } = useJournalDrafts();
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [activeBadge, setActiveBadge] = useState<StrengthBadge | null>(null);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
  });
  const selectedBadges = strengthBadges.filter((badge) =>
    selectedNames.includes(badge.name)
  );

  const toggleBadge = (badge: StrengthBadge) => {
    setSelectedNames((current) => {
      if (current.includes(badge.name)) {
        return current.filter((name) => name !== badge.name);
      }

      if (current.length >= MAX_SELECTED) {
        return current;
      }

      return [...current, badge.name];
    });
  };

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Pressable
            accessibilityLabel="Back"
            accessibilityRole="button"
            hitSlop={12}
            onPress={() => router.back()}
          >
            <Text style={styles.back}>←</Text>
          </Pressable>
          <Text style={styles.title}>Which strengths showed up today?</Text>
        </View>

        <Text style={styles.subtitle}>Pick up to 2 — based on what you wrote</Text>

        <View style={styles.badgeGrid}>
          {strengthBadges.map((badge) => (
            <BadgeOption
              badge={badge}
              disabled={
                selectedNames.length >= MAX_SELECTED &&
                !selectedNames.includes(badge.name)
              }
              key={badge.name}
              onInfoPress={() => setActiveBadge(badge)}
              onPress={() => toggleBadge(badge)}
              selected={selectedNames.includes(badge.name)}
              styles={styles}
            />
          ))}
        </View>

        {selectedBadges.length > 0 ? (
          <View style={styles.notesPanel}>
            {selectedBadges.map((badge, index) => (
              <View key={`${badge.name}-note`} style={styles.noteBlock}>
                <View style={styles.noteHeader}>
                  <View
                    style={[
                      styles.noteIconBubble,
                      { backgroundColor: toneColor(badge.tone) },
                    ]}
                  >
                    <MaterialCommunityIcons
                      color={toneIconColor(badge.tone)}
                      name={badge.icon}
                      size={styles.scale(19)}
                    />
                  </View>
                  <Text style={styles.noteTitle}>{badge.name}</Text>
                  <Text style={styles.notePrompt}>why this one?</Text>
                </View>
                <TextInput
                  multiline
                  onChangeText={(text) =>
                    setNotes((current) => ({
                      ...current,
                      [badge.name]: text,
                    }))
                  }
                  placeholder={
                    index === 0
                      ? "e.g. I tried a recipe I'd never made..."
                      : 'optional note...'
                  }
                  placeholderTextColor="#777b80"
                  style={styles.noteInput}
                  textAlignVertical="top"
                  value={notes[badge.name] ?? ''}
                />
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>{selectedNames.length} selected</Text>
          <Text style={styles.summaryText}>+{selectedNames.length * 10} credits</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            if (selectedNames.length === 0) {
              return;
            }

            saveManualBadgeEntry(selectedNames, notes);
            router.replace('/(tabs)/collection');
          }}
          style={[
            styles.addButton,
            selectedNames.length === 0 && styles.addButtonDisabled,
          ]}
        >
          <Text style={styles.addButtonText}>Add to collection</Text>
        </Pressable>
      </ScrollView>
      <StrengthDefinitionModal
        badge={activeBadge}
        onClose={() => setActiveBadge(null)}
      />
    </SafeAreaView>
  );
}

function BadgeOption({
  badge,
  disabled,
  onInfoPress,
  onPress,
  selected,
  styles,
}: {
  badge: StrengthBadge;
  disabled: boolean;
  onInfoPress: () => void;
  onPress: () => void;
  selected: boolean;
  styles: ReturnType<typeof makeStyles>;
}) {
  const iconColor = selected ? toneIconColor(badge.tone) : '#8b8278';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      onPress={onPress}
      style={[
        styles.badgeOption,
        { backgroundColor: toneColor(badge.tone) },
        selected && {
          borderColor: toneBorderColor(badge.tone),
          borderWidth: styles.scale(3),
        },
        disabled && styles.badgeDisabled,
      ]}
    >
      <BadgeInfoButton
        color={iconColor}
        onPress={onInfoPress}
        size={styles.scale(28)}
        style={styles.infoButton}
      />
      <View style={styles.optionTopRow}>
        <MaterialCommunityIcons
          color={iconColor}
          name={badge.icon}
          size={styles.scale(32)}
        />
        {selected ? <Text style={styles.check}>✓</Text> : null}
      </View>
      <Text
        numberOfLines={2}
        style={[styles.badgeName, selected && styles.badgeNameSelected]}
      >
        {badge.name}
      </Text>
    </Pressable>
  );
}

function toneColor(tone: StrengthBadge['tone']) {
  return colors[tone];
}

function toneIconColor(tone: StrengthBadge['tone']) {
  return colors[`icon${capitalize(tone)}` as keyof typeof colors];
}

function toneBorderColor(tone: StrengthBadge['tone']) {
  const borderColors: Record<StrengthBadge['tone'], string> = {
    blue: '#4b87ba',
    pink: '#d24d85',
    gold: '#d18a13',
    lavender: '#8276d7',
    coral: '#d85f3d',
    green: '#5c9933',
    mint: '#2f9d83',
  };

  return borderColors[tone];
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function makeStyles(width: number) {
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);
  const gap = scale(18);
  const cardWidth = Math.floor((width - scale(44) - gap) / 2);

  return {
    scale,
    ...StyleSheet.create({
      screen: {
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        paddingHorizontal: scale(22),
        paddingTop: scale(44),
        paddingBottom: scale(28),
      },
      headerRow: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        gap: scale(24),
      },
      back: {
        color: colors.brown,
        fontSize: scale(35),
        fontWeight: '900',
        lineHeight: scale(42),
      },
      title: {
        color: colors.brown,
        flex: 1,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(36),
        letterSpacing: 0,
        lineHeight: scale(43),
      },
      subtitle: {
        color: colors.credit,
        fontSize: scale(24),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(31),
        marginTop: scale(18),
      },
      badgeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap,
        marginTop: scale(21),
      },
      badgeOption: {
        borderColor: 'transparent',
        borderRadius: scale(16),
        borderWidth: stylesHairlineWidth(scale),
        height: scale(128),
        justifyContent: 'space-between',
        paddingHorizontal: scale(20),
        paddingVertical: scale(21),
        position: 'relative',
        width: cardWidth,
      },
      infoButton: {
        position: 'absolute',
        right: scale(10),
        top: scale(10),
        zIndex: 2,
      },
      badgeDisabled: {
        opacity: 0.54,
      },
      optionTopRow: {
        alignItems: 'flex-start',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingRight: scale(30),
      },
      check: {
        color: colors.brown,
        fontSize: scale(29),
        fontWeight: '500',
        lineHeight: scale(32),
      },
      badgeName: {
        color: colors.textMuted,
        fontSize: scale(23),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(29),
      },
      badgeNameSelected: {
        color: colors.brown,
      },
      notesPanel: {
        backgroundColor: colors.panel,
        borderRadius: scale(18),
        gap: scale(25),
        marginTop: scale(24),
        paddingHorizontal: scale(22),
        paddingTop: scale(24),
        paddingBottom: scale(22),
      },
      noteBlock: {
        gap: scale(13),
      },
      noteHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: scale(13),
      },
      noteIconBubble: {
        alignItems: 'center',
        borderRadius: scale(19),
        height: scale(38),
        justifyContent: 'center',
        width: scale(38),
      },
      noteTitle: {
        color: colors.brown,
        flex: 1,
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(31),
      },
      notePrompt: {
        color: colors.credit,
        fontSize: scale(18),
        fontWeight: '900',
        letterSpacing: 0,
      },
      noteInput: {
        backgroundColor: colors.input,
        borderRadius: scale(14),
        color: colors.brown,
        fontSize: scale(23),
        fontWeight: '400',
        lineHeight: scale(31),
        minHeight: scale(123),
        paddingHorizontal: scale(16),
        paddingTop: scale(13),
      },
      summaryRow: {
        alignItems: 'center',
        backgroundColor: colors.panel,
        borderRadius: scale(14),
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: scale(20),
        minHeight: scale(57),
        paddingHorizontal: scale(22),
      },
      summaryText: {
        color: colors.credit,
        fontSize: scale(24),
        fontWeight: '900',
        letterSpacing: 0,
      },
      addButton: {
        alignItems: 'center',
        backgroundColor: colors.deepBrown,
        borderRadius: scale(13),
        height: scale(62),
        justifyContent: 'center',
        marginTop: scale(15),
      },
      addButtonDisabled: {
        opacity: 0.58,
      },
      addButtonText: {
        color: '#fff8eb',
        fontSize: scale(26),
        fontWeight: '900',
        letterSpacing: 0,
      },
    }),
  };
}

function stylesHairlineWidth(scale: (value: number) => number) {
  return Math.max(1, scale(1));
}
