import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useJournalDrafts } from '@/contexts/journal-drafts';

const DESIGN_WIDTH = 572;

const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  credit: '#965310',
};

export default function ProfileEntryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { allEntries } = useJournalDrafts();
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });
  const entry = allEntries.find((item) => item.id === id) ?? allEntries[0];

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityLabel="Back"
            accessibilityRole="button"
            hitSlop={12}
            onPress={() => router.back()}
          >
            <Text style={styles.back}>←</Text>
          </Pressable>
          <Text style={styles.date}>{entry.date}</Text>
        </View>

        <Section
          body={entry.happiest}
          styles={styles}
          title="3 things that made you happiest today"
        />
        <Section
          body={entry.mind}
          styles={styles}
          title="What concern has been on your mind today?"
        />
        <Section
          body={entry.bothered}
          styles={styles}
          title="Some thoughts ..."
        />

        <Text style={styles.sectionTitle}>Badges earned today</Text>
        <View style={styles.badgeGrid}>
          {entry.badges.map((badge) => (
            <View
              key={badge.name}
              style={[styles.earnedBadge, { backgroundColor: badge.tileColor }]}
            >
              <MaterialCommunityIcons
                name={badge.icon}
                size={styles.scale(35)}
                color={badge.iconColor}
              />
              <Text style={[styles.earnedBadgeText, { color: badge.iconColor }]}>
                {badge.name}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Your notes</Text>
        <View style={styles.notes}>
          {entry.badges.map((badge) => (
            <View key={`${badge.name}-note`} style={styles.noteCard}>
              <Text style={[styles.noteTitle, { color: badge.iconColor }]}>
                {badge.name}
              </Text>
              <Text style={styles.noteBody}>{badge.note}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({
  body,
  styles,
  title,
}: {
  body?: string;
  styles: ReturnType<typeof makeStyles>;
  title: string;
}) {
  if (!body?.trim()) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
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
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        paddingHorizontal: scale(14),
        paddingTop: scale(72),
        paddingBottom: scale(28),
      },
      header: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: scale(23),
        marginBottom: scale(25),
      },
      back: {
        color: colors.brown,
        fontSize: scale(36),
        fontWeight: '900',
        lineHeight: scale(36),
      },
      date: {
        color: colors.brown,
        fontSize: scale(29),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(36),
      },
      section: {
        marginBottom: scale(36),
      },
      sectionTitle: {
        color: colors.credit,
        fontSize: scale(23),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(30),
        marginBottom: scale(8),
      },
      body: {
        color: colors.brown,
        fontSize: scale(29),
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(43),
      },
      badgeGrid: {
        flexDirection: 'row',
        gap: scale(20),
        marginBottom: scale(35),
      },
      earnedBadge: {
        alignItems: 'center',
        borderRadius: scale(15),
        flex: 1,
        height: scale(126),
        justifyContent: 'center',
      },
      earnedBadgeText: {
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
        marginTop: scale(8),
      },
      notes: {
        gap: scale(18),
      },
      noteCard: {
        backgroundColor: colors.panel,
        borderRadius: scale(17),
        paddingHorizontal: scale(24),
        paddingVertical: scale(23),
      },
      noteTitle: {
        fontSize: scale(24),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(31),
        marginBottom: scale(10),
      },
      noteBody: {
        color: colors.brown,
        fontSize: scale(26),
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(37),
      },
    }),
  };
}
