import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Link } from 'expo-router';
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

import { JournalEntry } from '@/constants/journal-entries';
import { useJournalDrafts } from '@/contexts/journal-drafts';

const DESIGN_WIDTH = 572;

const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  credit: '#965310',
};

export default function ProfileScreen() {
  const { allEntries } = useJournalDrafts();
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
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Your journals</Text>
        <Text style={styles.subtitle}>Tap an entry to revisit it</Text>

        <View style={styles.entries}>
          {allEntries.map((entry) => (
            <JournalCard key={entry.id} entry={entry} styles={styles} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function JournalCard({
  entry,
  styles,
}: {
  entry: JournalEntry;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <Link href={`/profile-entry/${entry.id}`} asChild>
      <Pressable style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardDate}>{entry.date}</Text>
          <Text style={styles.chevron}>›</Text>
        </View>
        <Text style={styles.preview}>{entry.preview}</Text>
        <View style={styles.badgeRow}>
          {entry.badges.map((badge) => (
            <View
              key={`${entry.id}-${badge.name}`}
              style={[styles.badgeBubble, { backgroundColor: badge.tileColor }]}
            >
              <MaterialCommunityIcons
                name={badge.icon}
                size={styles.scale(24)}
                color={badge.iconColor}
              />
            </View>
          ))}
        </View>
      </Pressable>
    </Link>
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
        paddingHorizontal: scale(24),
        paddingTop: scale(91),
        paddingBottom: scale(28),
      },
      title: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(38),
        letterSpacing: 0,
        lineHeight: scale(46),
      },
      subtitle: {
        color: colors.credit,
        fontSize: scale(25),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(31),
        marginTop: scale(7),
      },
      entries: {
        gap: scale(20),
        marginTop: scale(27),
      },
      card: {
        backgroundColor: colors.panel,
        borderRadius: scale(18),
        minHeight: scale(218),
        paddingHorizontal: scale(24),
        paddingTop: scale(24),
        paddingBottom: scale(21),
      },
      cardHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      cardDate: {
        color: colors.brown,
        fontSize: scale(28),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(36),
      },
      chevron: {
        color: colors.credit,
        fontSize: scale(43),
        fontWeight: '500',
        lineHeight: scale(43),
      },
      preview: {
        color: colors.credit,
        fontSize: scale(25),
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(34),
        marginTop: scale(11),
      },
      badgeRow: {
        flexDirection: 'row',
        gap: scale(12),
        marginTop: scale(18),
      },
      badgeBubble: {
        alignItems: 'center',
        borderRadius: scale(24),
        height: scale(48),
        justifyContent: 'center',
        width: scale(48),
      },
    }),
  };
}
