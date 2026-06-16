import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DESIGN_WIDTH = 572;
const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
type DayTone = 'coral' | 'gold' | 'cream' | 'muted' | 'dark';
const chartPoints = [
  { x: 20, y: 108 },
  { x: 92, y: 86 },
  { x: 164, y: 52 },
  { x: 236, y: 72 },
  { x: 308, y: 27 },
  { x: 380, y: 42 },
  { x: 416, y: 0 },
];
const days: { day: string; tone: DayTone }[] = [
  { day: '1', tone: 'coral' },
  { day: '2', tone: 'coral' },
  { day: '3', tone: 'gold' },
  { day: '4', tone: 'cream' },
  { day: '5', tone: 'coral' },
  { day: '6', tone: 'coral' },
  { day: '7', tone: 'gold' },
  { day: '8', tone: 'coral' },
  { day: '9', tone: 'gold' },
  { day: '10', tone: 'coral' },
  { day: '11', tone: 'coral' },
  { day: 'flame', tone: 'dark' },
  { day: '13', tone: 'cream' },
  { day: '14', tone: 'cream' },
  { day: '15', tone: 'cream' },
  { day: '16', tone: 'muted' },
  { day: '17', tone: 'muted' },
  { day: '18', tone: 'muted' },
  { day: '19', tone: 'muted' },
  { day: '20', tone: 'muted' },
  { day: '21', tone: 'muted' },
  { day: '22', tone: 'muted' },
  { day: '23', tone: 'muted' },
  { day: '24', tone: 'muted' },
  { day: '25', tone: 'muted' },
  { day: '26', tone: 'muted' },
  { day: '27', tone: 'muted' },
  { day: '28', tone: 'muted' },
  { day: '29', tone: 'muted' },
  { day: '30', tone: 'muted' },
];

const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  deepBrown: '#4b2600',
  gold: '#ffc970',
  orange: '#e25d35',
  coral: '#f29578',
  mutedText: '#a1a2a0',
  divider: '#f0d7bd',
};

export default function CalendarScreen() {
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return <SafeAreaView edges={['top']} style={styles.screen} />;
  }

  const dayToneStyles = {
    coral: styles.day_coral,
    gold: styles.day_gold,
    cream: styles.day_cream,
    muted: styles.day_muted,
    dark: styles.day_dark,
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Text style={styles.title}>Your growth</Text>
          <View style={styles.segment}>
            <View style={styles.segmentActive}>
              <Text style={styles.segmentActiveText}>Week</Text>
            </View>
            <Text style={styles.segmentText}>Month</Text>
            <Text style={styles.segmentText}>Year</Text>
          </View>
        </View>

        <View style={styles.creditRow}>
          <Text style={styles.creditText}>Credits this week</Text>
          <Text style={styles.creditText}>340 total</Text>
        </View>

        <View style={styles.chartCard}>
          <View style={[styles.gridLine, { top: styles.scale(45) }]} />
          <View style={[styles.gridLine, { top: styles.scale(101) }]} />
          <View style={[styles.gridLine, { top: styles.scale(157) }]} />
          <View style={styles.chartArea}>
            {chartPoints.slice(0, -1).map((point, index) => (
              <ChartLine
                key={`${point.x}-${point.y}`}
                from={point}
                to={chartPoints[index + 1]}
                scale={styles.scale}
              />
            ))}
            {chartPoints.map((point) => (
              <View
                key={`${point.x}-${point.y}`}
                style={[
                  styles.chartDot,
                  {
                    left: styles.scale(point.x),
                    top: styles.scale(point.y),
                  },
                ]}
              />
            ))}
          </View>
          <View style={styles.chartLabels}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <Text key={day} style={styles.chartLabel}>
                {day}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.monthHeader}>
          <Text style={styles.arrow}>‹</Text>
          <Text style={styles.monthTitle}>June 2026</Text>
          <Text style={styles.arrow}>›</Text>
        </View>

        <View style={styles.weekdayRow}>
          {weekdays.map((day, index) => (
            <Text key={`${day}-${index}`} style={styles.weekday}>
              {day}
            </Text>
          ))}
        </View>

        <View style={styles.dayGrid}>
          {days.map((item) => (
            <View
              key={item.day}
              style={[styles.dayTile, dayToneStyles[item.tone]]}
            >
              <Text
                style={[
                  styles.dayText,
                  item.tone === 'dark' && styles.dayTextDark,
                  item.tone === 'muted' && styles.dayTextMuted,
                ]}
              >
                {item.day === 'flame' ? '♨' : item.day}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.streak}>12-day streak this month</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ChartLine({
  from,
  to,
  scale,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  scale: (value: number) => number;
}) {
  const dx = scale(to.x - from.x);
  const dy = scale(to.y - from.y);
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = `${Math.atan2(dy, dx)}rad`;

  return (
    <View
      style={{
        backgroundColor: colors.orange,
        borderRadius: scale(3),
        height: scale(5),
        left: scale(from.x + 5),
        position: 'absolute',
        top: scale(from.y + 5),
        transform: [{ rotate: angle }],
        transformOrigin: 'left center',
        width: length,
      }}
    />
  );
}

function makeStyles(width: number) {
  const s = Math.min(width / DESIGN_WIDTH, 1);
  const scale = (value: number) => Math.round(value * s);
  const tile = scale(61);
  const gap = scale(10);

  return {
    scale,
    ...StyleSheet.create({
      screen: {
        backgroundColor: colors.cream,
        flex: 1,
      },
      content: {
        paddingHorizontal: scale(24),
        paddingTop: scale(80),
        paddingBottom: scale(48),
      },
      topRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      title: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(31),
        letterSpacing: 0,
        lineHeight: scale(39),
      },
      segment: {
        alignItems: 'center',
        backgroundColor: '#fff5e8',
        borderRadius: scale(11),
        flexDirection: 'row',
        gap: scale(16),
        height: scale(40),
        paddingHorizontal: scale(6),
      },
      segmentActive: {
        alignItems: 'center',
        backgroundColor: colors.deepBrown,
        borderRadius: scale(9),
        height: scale(34),
        justifyContent: 'center',
        paddingHorizontal: scale(10),
      },
      segmentActiveText: {
        color: '#fff8eb',
        fontSize: scale(19),
        fontWeight: '900',
        letterSpacing: 0,
      },
      segmentText: {
        color: '#9b5516',
        fontSize: scale(18),
        fontWeight: '900',
        letterSpacing: 0,
      },
      creditRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: scale(13),
      },
      creditText: {
        color: '#965310',
        fontSize: scale(21),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(27),
      },
      chartCard: {
        backgroundColor: colors.panel,
        borderRadius: scale(22),
        height: scale(219),
        marginTop: scale(8),
        overflow: 'hidden',
        paddingHorizontal: scale(19),
        paddingTop: scale(30),
      },
      gridLine: {
        backgroundColor: colors.divider,
        height: 1,
        left: scale(19),
        position: 'absolute',
        right: scale(19),
      },
      chartArea: {
        height: scale(122),
        marginHorizontal: scale(17),
        position: 'relative',
      },
      chartDot: {
        backgroundColor: colors.orange,
        borderRadius: scale(6),
        height: scale(12),
        position: 'absolute',
        width: scale(12),
      },
      chartLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: scale(19),
      },
      chartLabel: {
        color: '#965310',
        fontSize: scale(16),
        fontWeight: '900',
        letterSpacing: 0,
      },
      monthHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: scale(38),
      },
      arrow: {
        color: '#965310',
        fontSize: scale(30),
        fontWeight: '900',
        lineHeight: scale(36),
      },
      monthTitle: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(31),
        letterSpacing: 0,
        lineHeight: scale(39),
      },
      weekdayRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: scale(17),
        paddingHorizontal: scale(18),
      },
      weekday: {
        color: '#965310',
        fontSize: scale(17),
        fontWeight: '900',
        letterSpacing: 0,
        textAlign: 'center',
        width: tile,
      },
      dayGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap,
        marginTop: scale(14),
      },
      dayTile: {
        alignItems: 'center',
        borderRadius: scale(16),
        height: tile,
        justifyContent: 'center',
        width: tile,
      },
      day_coral: {
        backgroundColor: colors.coral,
      },
      day_gold: {
        backgroundColor: colors.gold,
      },
      day_cream: {
        backgroundColor: '#fff4e4',
      },
      day_muted: {
        backgroundColor: '#fff4e4',
      },
      day_dark: {
        backgroundColor: colors.deepBrown,
      },
      dayText: {
        color: colors.brown,
        fontSize: scale(22),
        fontWeight: '900',
        letterSpacing: 0,
      },
      dayTextDark: {
        color: '#fff8eb',
        fontSize: scale(28),
      },
      dayTextMuted: {
        color: colors.mutedText,
      },
      streak: {
        color: '#965310',
        fontSize: scale(22),
        fontWeight: '900',
        letterSpacing: 0,
        marginTop: scale(19),
        textAlign: 'center',
      },
    }),
  };
}
