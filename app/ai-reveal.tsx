import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Stack, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { strengthBadges } from '@/constants/strength-badges';
import { useJournalDrafts } from '@/contexts/journal-drafts';

const DESIGN_WIDTH = 572;

const colors = {
  cream: '#fcf8e8',
  card: '#fffdf8',
  brown: '#3b1f05',
  credit: '#965310',
  deepBrown: '#4b2600',
  panel: '#fbeed9',
  quote: '#f0a76f',
  border: '#ead8c1',
  muted: '#9d7b5f',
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

export default function AiRevealScreen() {
  const router = useRouter();
  const {
    aiRevealError,
    aiRevealStatus,
    drafts,
    pendingAiReveal,
    saveAiBadgeEntry,
    setPendingAiReveal,
  } = useJournalDrafts();
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const itemAnimations = useRef(
    Array.from({ length: 2 }, () => new Animated.Value(0))
  ).current;
  const footerAnimation = useRef(new Animated.Value(0)).current;
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });
  const today = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  useEffect(() => {
    if (!pendingAiReveal) {
      return;
    }

    itemAnimations.forEach((animation) => animation.setValue(0));
    footerAnimation.setValue(0);

    const itemSteps = pendingAiReveal.strengths.map((_, index) =>
      Animated.timing(itemAnimations[index], {
        delay: index * 1000,
        duration: 850,
        toValue: 1,
        useNativeDriver: true,
      })
    );

    Animated.sequence([
      ...itemSteps,
      Animated.timing(footerAnimation, {
        duration: 850,
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  }, [footerAnimation, itemAnimations, pendingAiReveal]);

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  if (!pendingAiReveal && aiRevealStatus === 'loading') {
    return (
      <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.emptyContent}>
          <Text style={styles.title}>Revealing your strengths</Text>
          <Text style={styles.stateText}>
            Looking through your journal reflection...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!pendingAiReveal && aiRevealStatus === 'error') {
    return (
      <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.emptyContent}>
          <Text style={styles.title}>AI reveal failed</Text>
          <Text style={styles.stateText}>
            {aiRevealError || 'Please check that the API server is running.'}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/(tabs)')}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Back to today</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (!pendingAiReveal) {
    return (
      <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.emptyContent}>
          <Text style={styles.title}>No reveal yet</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/(tabs)')}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Back to today</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/(tabs)')}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backText}>Back to today</Text>
        </Pressable>

        <Text style={styles.title}>Today you revealed</Text>
        <Text style={styles.date}>{today}</Text>

        <View style={styles.results}>
          {pendingAiReveal.strengths.map((strength, index) => {
            const badge = strengthBadges.find((item) => item.name === strength.name);
            const tone = badge?.tone ?? 'gold';

            return (
              <Animated.View
                key={`${strength.name}-${index}`}
                style={[
                  styles.resultGroup,
                  {
                    opacity: itemAnimations[index],
                    transform: [
                      {
                        translateY: itemAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [styles.scale(22), 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <View style={styles.quoteBlock}>
                  <Text style={styles.quoteLabel}>FROM YOUR JOURNAL</Text>
                  <Text style={styles.quoteText}>
                    “{formatJournalQuote(strength.journalQuote, drafts, index)}”
                  </Text>
                </View>

                <View style={styles.card}>
                  <View
                    style={[
                      styles.iconTile,
                      { backgroundColor: toneColor(tone) },
                    ]}
                  >
                    <MaterialCommunityIcons
                      color={toneIconColor(tone)}
                      name={badge?.icon ?? 'star-outline'}
                      size={styles.scale(32)}
                    />
                  </View>
                  <View style={styles.cardText}>
                    <Text style={styles.strengthName}>{strength.name}</Text>
                    <Text style={styles.analysis}>{rewriteToSecondPerson(strength.evidence)}</Text>
                  </View>
                </View>
              </Animated.View>
            );
          })}
        </View>

        <Animated.View
          style={{
            opacity: footerAnimation,
            transform: [
              {
                translateY: footerAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [styles.scale(22), 0],
                }),
              },
            ],
          }}
        >
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>
              {pendingAiReveal.strengths.length} revealed
            </Text>
            <Text style={styles.summaryText}>
              +{pendingAiReveal.strengths.length * 10} credits
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              saveAiBadgeEntry(pendingAiReveal);
              setPendingAiReveal(null);
              router.replace('/(tabs)/collection');
            }}
            style={styles.addButton}
          >
            <Text style={styles.addButtonText}>Add to collection</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

function formatJournalQuote(
  value: string | undefined,
  drafts: { happiest: string; mind: string; bothered: string },
  index: number
) {
  const quote = (value || '')
    .replace(/^["“]+|["”]+$/g, '')
    .trim();
  const fields = [drafts.happiest, drafts.mind, drafts.bothered]
    .map((field) => field.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  if (!fields.length) {
    return '';
  }

  const exactMatch = fields.find((field) => field.includes(quote));

  if (quote && exactMatch && !/\bthe user\b/i.test(quote)) {
    return shortenQuote(quote);
  }

  return shortenQuote(fields[index % fields.length]);
}

function shortenQuote(value: string) {
  const text = value.replace(/\s+/g, ' ').trim();

  if (text.length <= 80) {
    return text;
  }

  return `${text.slice(0, 38).trim()}.....${text.slice(-38).trim()}`;
}

function rewriteToSecondPerson(value: string) {
  return value
    .replace(/\bNorah,\s*/g, '')
    .replace(/\bNorah\b/g, 'you')
    .replace(/\b[Tt]he user\b/g, 'you')
    .replace(/\b[Tt]his user\b/g, 'you')
    .replace(/\b[Tt]heir\b/g, 'your')
    .replace(/\b[Tt]heirs\b/g, 'yours')
    .replace(/\b[Tt]hey are\b/g, 'you are')
    .replace(/\b[Tt]hey\b/g, 'you')
    .replace(/\b[Tt]hem\b/g, 'you');
}

function toneColor(tone: string) {
  return colors[tone as keyof typeof colors] ?? colors.gold;
}

function toneIconColor(tone: string) {
  return colors[`icon${capitalize(tone)}` as keyof typeof colors] ?? colors.iconGold;
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function makeStyles(width: number) {
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);

  return {
    scale,
    ...StyleSheet.create({
      screen: {
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        paddingHorizontal: scale(28),
        paddingTop: scale(23),
        paddingBottom: scale(38),
      },
      emptyContent: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: scale(28),
      },
      stateText: {
        color: colors.muted,
        fontSize: scale(18),
        fontWeight: '700',
        letterSpacing: 0,
        lineHeight: scale(27),
        marginBottom: scale(24),
        marginTop: scale(12),
      },
      backButton: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: colors.card,
        borderColor: colors.border,
        borderRadius: scale(9),
        borderWidth: 1,
        flexDirection: 'row',
        gap: scale(8),
        minHeight: scale(47),
        paddingHorizontal: scale(18),
      },
      backArrow: {
        color: colors.brown,
        fontSize: scale(24),
        fontWeight: '900',
        lineHeight: scale(28),
      },
      backText: {
        color: colors.brown,
        fontSize: scale(19),
        fontWeight: '900',
        letterSpacing: 0,
      },
      title: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(32),
        letterSpacing: 0,
        lineHeight: scale(39),
        marginTop: scale(20),
      },
      date: {
        color: colors.muted,
        fontSize: scale(18),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(24),
        marginTop: scale(2),
      },
      results: {
        gap: scale(22),
        marginTop: scale(23),
      },
      resultGroup: {
        gap: scale(14),
      },
      quoteBlock: {
        borderLeftColor: colors.quote,
        borderLeftWidth: scale(4),
        paddingLeft: scale(20),
        paddingVertical: scale(13),
      },
      quoteLabel: {
        color: colors.muted,
        fontSize: scale(13),
        fontWeight: '900',
        letterSpacing: scale(1),
        lineHeight: scale(18),
      },
      quoteText: {
        color: colors.brown,
        fontSize: scale(17),
        fontStyle: 'italic',
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(26),
        marginTop: scale(5),
      },
      card: {
        alignItems: 'flex-start',
        backgroundColor: colors.card,
        borderColor: colors.border,
        borderRadius: scale(18),
        borderWidth: 1,
        flexDirection: 'row',
        gap: scale(17),
        paddingHorizontal: scale(19),
        paddingVertical: scale(19),
      },
      iconTile: {
        alignItems: 'center',
        borderRadius: scale(15),
        height: scale(62),
        justifyContent: 'center',
        width: scale(62),
      },
      cardText: {
        flex: 1,
      },
      strengthName: {
        color: colors.brown,
        fontSize: scale(21),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(27),
      },
      analysis: {
        color: colors.brown,
        fontSize: scale(17),
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(25),
        marginTop: scale(5),
      },
      summaryRow: {
        alignItems: 'center',
        backgroundColor: colors.panel,
        borderRadius: scale(14),
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: scale(30),
        minHeight: scale(57),
        paddingHorizontal: scale(22),
      },
      summaryText: {
        color: colors.credit,
        fontSize: scale(20),
        fontWeight: '900',
        letterSpacing: 0,
      },
      primaryButton: {
        alignItems: 'center',
        backgroundColor: colors.card,
        borderColor: colors.border,
        borderRadius: scale(9),
        borderWidth: 1,
        minHeight: scale(47),
        justifyContent: 'center',
      },
      primaryButtonText: {
        color: colors.brown,
        fontSize: scale(18),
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
      addButtonText: {
        color: '#fff8eb',
        fontSize: scale(26),
        fontWeight: '900',
        letterSpacing: 0,
      },
    }),
  };
}
