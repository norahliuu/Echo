import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { todayPrompts, TodayPrompt } from '@/constants/today-prompts';
import { useJournalDrafts } from '@/contexts/journal-drafts';
import { analyzeJournalWithAi } from '@/services/ai-reveal';

const DESIGN_WIDTH = 572;

const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  deepBrown: '#4b2600',
  gold: '#c97913',
  peach: '#ffc970',
  placeholder: '#777b80',
};

export default function HomeScreen() {
  const router = useRouter();
  const {
    drafts,
    failAiReveal,
    setPendingAiReveal,
    startAiReveal,
  } = useJournalDrafts();
  const [isRevealing, setIsRevealing] = useState(false);
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
  });
  const today = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
      }).format(new Date()),
    []
  );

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
          <Text style={styles.date}>{today}</Text>
        </View>

        {todayPrompts.map((prompt) => (
          <PromptBlock
            key={prompt.id}
            draft={drafts[prompt.id]}
            inputHeight={170}
            onPress={() => router.push(`/journal/${prompt.id}`)}
            prompt={prompt}
            styles={styles}
          />
        ))}

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/badges/pick')}
            style={[styles.actionButton, styles.pickButton]}
          >
            <Text style={styles.pickButtonText}>Pick badges{'\n'}myself</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={isRevealing}
            onPress={async () => {
              startAiReveal();
              router.push('/ai-reveal' as Parameters<typeof router.push>[0]);

              try {
                setIsRevealing(true);
                const result = await analyzeJournalWithAi(drafts);
                setPendingAiReveal(result);
              } catch (error) {
                failAiReveal(
                  error instanceof Error ? error.message : 'Please try again.'
                );
              } finally {
                setIsRevealing(false);
              }
            }}
            style={[
              styles.actionButton,
              styles.revealButton,
              isRevealing && styles.disabledButton,
            ]}
          >
            <Text style={styles.sparkle}>✣</Text>
            <Text style={styles.revealButtonText}>
              {isRevealing ? 'Revealing' : 'AI reveal'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PromptBlock({
  draft,
  inputHeight,
  onPress,
  prompt,
  styles,
}: {
  draft: string;
  inputHeight: number;
  onPress: () => void;
  prompt: TodayPrompt;
  styles: ReturnType<typeof makeStyles>;
}) {
  const hasDraft = draft.trim().length > 0;

  return (
    <View style={styles.promptBlock}>
      <Text style={styles.promptTitle}>{prompt.title}</Text>
      <Pressable
        accessibilityLabel={`Write about ${prompt.title}`}
        accessibilityRole="button"
        onPress={onPress}
        style={[styles.inputShadow, { height: styles.scale(inputHeight) }]}
      >
        <Text
          numberOfLines={4}
          style={[styles.previewText, hasDraft && styles.draftText]}
        >
          {hasDraft ? draft : 'Type here...'}
        </Text>
        {hasDraft ? <View pointerEvents="none" style={styles.fadeOverlay} /> : null}
      </Pressable>
    </View>
  );
}

function makeStyles(width: number) {
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);

  return {
    scale,
    ...StyleSheet.create({
      screen: {
        flex: 1,
        backgroundColor: colors.cream,
      },
      content: {
        paddingTop: scale(31),
        paddingHorizontal: scale(21),
        paddingBottom: scale(31),
      },
      header: {
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: scale(24),
      },
      date: {
        color: colors.brown,
        fontSize: scale(32),
        fontWeight: '800',
        letterSpacing: 0,
        lineHeight: scale(40),
      },
      promptBlock: {
        marginBottom: scale(31),
      },
      promptTitle: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(34),
        fontWeight: '700',
        letterSpacing: 0,
        lineHeight: scale(42),
        marginBottom: scale(22),
      },
      inputShadow: {
        backgroundColor: colors.panel,
        borderRadius: scale(16),
        elevation: 7,
        shadowColor: '#3b1f05',
        shadowOffset: {
          width: 0,
          height: scale(9),
        },
        shadowOpacity: 0.12,
        shadowRadius: scale(16),
        width: '100%',
      },
      previewText: {
        backgroundColor: colors.panel,
        borderRadius: scale(16),
        color: colors.placeholder,
        flex: 1,
        fontSize: scale(29),
        fontWeight: '400',
        lineHeight: scale(36),
        paddingHorizontal: scale(22),
        paddingTop: scale(21),
        width: '100%',
      },
      draftText: {
        color: '#767676',
        opacity: 0.76,
      },
      fadeOverlay: {
        backgroundColor: 'rgba(251, 238, 217, 0.82)',
        borderBottomLeftRadius: scale(16),
        borderBottomRightRadius: scale(16),
        bottom: 0,
        height: scale(42),
        left: 0,
        position: 'absolute',
        right: 0,
      },
      actions: {
        flexDirection: 'row',
        gap: scale(17),
        marginTop: scale(3),
      },
      actionButton: {
        alignItems: 'center',
        borderRadius: scale(14),
        flex: 1,
        height: scale(86),
        justifyContent: 'center',
      },
      pickButton: {
        backgroundColor: colors.peach,
      },
      revealButton: {
        backgroundColor: colors.deepBrown,
        flexDirection: 'row',
        gap: scale(13),
      },
      disabledButton: {
        opacity: 0.64,
      },
      pickButtonText: {
        color: colors.brown,
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(30),
        textAlign: 'center',
      },
      revealButtonText: {
        color: '#fff8eb',
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
      },
      sparkle: {
        color: '#fff8eb',
        fontSize: scale(29),
        fontWeight: '900',
        lineHeight: scale(33),
      },
    }),
  };
}
