import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getTodayPrompt } from '@/constants/today-prompts';
import { useJournalDrafts } from '@/contexts/journal-drafts';

const DESIGN_WIDTH = 572;

const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  deepBrown: '#4b2600',
  credit: '#965310',
  placeholder: '#777b80',
};

export default function JournalPromptScreen() {
  const { prompt: promptId } = useLocalSearchParams<{ prompt: string }>();
  const router = useRouter();
  const { drafts, setDraft } = useJournalDrafts();
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
  });
  const prompt = getTodayPrompt(promptId);
  const value = drafts[prompt.id];
  const goHome = () => router.replace('/(tabs)');

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.content}>
        <Pressable
          accessibilityLabel="Back to today"
          accessibilityRole="button"
          hitSlop={12}
          onPress={goHome}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backText}>Back to today</Text>
        </Pressable>

        <Text style={styles.title}>{prompt.title}</Text>
        <Text style={styles.subtitle}>{prompt.subtitle}</Text>

        <TextInput
          multiline
          onChangeText={(text) => setDraft(prompt.id, text)}
          placeholder={prompt.placeholder}
          placeholderTextColor={colors.placeholder}
          style={styles.input}
          textAlignVertical="top"
          value={value}
        />

        <View style={styles.footer}>
          <View />
          <Pressable
            accessibilityRole="button"
            onPress={goHome}
            style={styles.doneButton}
          >
            <Text style={styles.doneText}>Done</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(width: number) {
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);

  return {
    ...StyleSheet.create({
      screen: {
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        flex: 1,
        paddingHorizontal: scale(13),
        paddingTop: scale(45),
        paddingBottom: scale(16),
      },
      backButton: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        flexDirection: 'row',
        gap: scale(19),
        marginBottom: scale(28),
      },
      backArrow: {
        color: colors.brown,
        fontSize: scale(34),
        fontWeight: '900',
        lineHeight: scale(34),
      },
      backText: {
        color: colors.credit,
        fontSize: scale(27),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(34),
      },
      title: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(38),
        fontWeight: '700',
        letterSpacing: 0,
        lineHeight: scale(48),
      },
      subtitle: {
        color: colors.credit,
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(31),
        marginTop: scale(9),
      },
      input: {
        backgroundColor: colors.panel,
        borderRadius: scale(18),
        color: colors.brown,
        flex: 1,
        fontSize: scale(29),
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(38),
        marginTop: scale(30),
        minHeight: scale(485),
        paddingHorizontal: scale(27),
        paddingTop: scale(29),
        width: '100%',
      },
      footer: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        minHeight: scale(67),
        paddingTop: scale(19),
      },
      doneButton: {
        alignItems: 'center',
        backgroundColor: colors.deepBrown,
        borderRadius: scale(14),
        height: scale(67),
        justifyContent: 'center',
        minWidth: scale(145),
        paddingHorizontal: scale(29),
      },
      doneText: {
        color: '#fff8eb',
        fontSize: scale(29),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(35),
      },
    }),
  };
}
