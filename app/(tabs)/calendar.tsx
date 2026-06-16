import {
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import { useMemo, useState } from 'react';
import {
  Modal,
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
const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const chartPoints = [
  { x: 20, y: 108 },
  { x: 92, y: 86 },
  { x: 164, y: 52 },
  { x: 236, y: 72 },
  { x: 308, y: 27 },
  { x: 380, y: 42 },
  { x: 416, y: 0 },
];
const colors = {
  cream: '#fcf8e8',
  panel: '#fbeed9',
  brown: '#3b1f05',
  deepBrown: '#4b2600',
  gold: '#ffc970',
  orange: '#e25d35',
  red: '#f29578',
  mutedText: '#a1a2a0',
  divider: '#f0d7bd',
};

export default function CalendarScreen() {
  const today = useMemo(() => new Date(), []);
  const { allEntries, drafts } = useJournalDrafts();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [picker, setPicker] = useState<'month' | 'year' | null>(null);
  const { width } = useWindowDimensions();
  const styles = useMemo(() => makeStyles(width), [width]);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
  });
  const entryMethodByDate = useMemo(
    () =>
      new Map(
        allEntries
          .filter((entry) => entry.badges.length > 0)
          .map((entry) => [entry.id, entry.badgeMethod] as const)
      ),
    [allEntries]
  );
  const calendarDays = useMemo(
    () => getCalendarDays(selectedYear, selectedMonth, today),
    [selectedMonth, selectedYear, today]
  );
  const yearOptions = useMemo(
    () => getYearOptions(today.getFullYear()),
    [today]
  );
  const hasTodayDraft = Object.values(drafts).some(
    (draft) => draft.trim().length > 0
  );
  const streakDays = useMemo(
    () => getCurrentStreak(today, hasTodayDraft, allEntries),
    [allEntries, hasTodayDraft, today]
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
          <Pressable
            accessibilityRole="button"
            onPress={() => shiftMonth(-1, selectedYear, selectedMonth, setSelectedYear, setSelectedMonth)}
            style={styles.arrowButton}
          >
            <Text style={styles.arrow}>‹</Text>
          </Pressable>
          <View style={styles.monthPickerRow}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setPicker('month')}
            >
              <Text style={styles.monthTitle}>{monthNames[selectedMonth]}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setPicker('year')}
            >
              <Text style={styles.monthTitle}>{selectedYear}</Text>
            </Pressable>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => shiftMonth(1, selectedYear, selectedMonth, setSelectedYear, setSelectedMonth)}
            style={styles.arrowButton}
          >
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>

        <View style={styles.weekdayRow}>
          {weekdays.map((day, index) => (
            <Text key={`${day}-${index}`} style={styles.weekday}>
              {day}
            </Text>
          ))}
        </View>

        <View style={styles.dayGrid}>
          {calendarDays.map((item) => (
            <View
              key={item.key}
              style={[
                styles.dayTile,
                item.day ? styles.day_default : styles.day_empty,
                item.dateKey && entryMethodByDate.get(item.dateKey) === 'manual'
                  ? styles.day_manual
                  : null,
                item.dateKey && entryMethodByDate.get(item.dateKey) === 'ai'
                  ? styles.day_ai
                  : null,
                item.isFuture && styles.day_future,
              ]}
            >
              {item.day ? (
                <Text
                  style={[
                    styles.dayText,
                    item.isFuture && styles.dayTextMuted,
                  ]}
                >
                  {item.day}
                </Text>
              ) : null}
            </View>
          ))}
        </View>

        <Text style={styles.streak}>{streakDays}-day streak</Text>
      </ScrollView>

      <PickerModal
        onClose={() => setPicker(null)}
        onSelectMonth={(month) => {
          setSelectedMonth(month);
          setPicker(null);
        }}
        onSelectYear={(year) => {
          setSelectedYear(year);
          setPicker(null);
        }}
        picker={picker}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        styles={styles}
        years={yearOptions}
      />
    </SafeAreaView>
  );
}

type CalendarDay = {
  dateKey?: string;
  day?: number;
  isFuture?: boolean;
  key: string;
};

function getCalendarDays(year: number, month: number, today: Date): CalendarDay[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: CalendarDay[] = Array.from({ length: firstDay }, (_, index) => ({
    key: `empty-${year}-${month}-${index}`,
  }));

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dateKey = formatDateKey(date);

    cells.push({
      dateKey,
      day,
      isFuture: startOfDay(date).getTime() > startOfDay(today).getTime(),
      key: dateKey,
    });
  }

  while (cells.length % 7 !== 0) {
    cells.push({ key: `trailing-${year}-${month}-${cells.length}` });
  }

  return cells;
}

function getYearOptions(currentYear: number) {
  return Array.from({ length: 9 }, (_, index) => currentYear - 4 + index);
}

function getCurrentStreak(
  today: Date,
  hasTodayDraft: boolean,
  entries: { id: string }[]
) {
  const entryDates = new Set(entries.map((entry) => entry.id));
  const todayKey = formatDateKey(today);

  if (hasTodayDraft) {
    entryDates.add(todayKey);
  }

  let streak = 0;
  const cursor = startOfDay(today);

  while (entryDates.has(formatDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function shiftMonth(
  amount: number,
  year: number,
  month: number,
  setYear: (year: number) => void,
  setMonth: (month: number) => void
) {
  const next = new Date(year, month + amount, 1);
  setYear(next.getFullYear());
  setMonth(next.getMonth());
}

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function PickerModal({
  onClose,
  onSelectMonth,
  onSelectYear,
  picker,
  selectedMonth,
  selectedYear,
  styles,
  years,
}: {
  onClose: () => void;
  onSelectMonth: (month: number) => void;
  onSelectYear: (year: number) => void;
  picker: 'month' | 'year' | null;
  selectedMonth: number;
  selectedYear: number;
  styles: ReturnType<typeof makeStyles>;
  years: number[];
}) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={picker !== null}
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.pickerPanel}>
          <Text style={styles.pickerTitle}>
            Select {picker === 'month' ? 'month' : 'year'}
          </Text>
          <ScrollView
            contentContainerStyle={styles.pickerList}
            showsVerticalScrollIndicator={false}
          >
            {picker === 'month'
              ? monthNames.map((month, index) => (
                  <Pressable
                    accessibilityRole="button"
                    key={month}
                    onPress={() => onSelectMonth(index)}
                    style={[
                      styles.pickerOption,
                      selectedMonth === index && styles.pickerOptionActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pickerOptionText,
                        selectedMonth === index && styles.pickerOptionTextActive,
                      ]}
                    >
                      {month}
                    </Text>
                  </Pressable>
                ))
              : years.map((year) => (
                  <Pressable
                    accessibilityRole="button"
                    key={year}
                    onPress={() => onSelectYear(year)}
                    style={[
                      styles.pickerOption,
                      selectedYear === year && styles.pickerOptionActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pickerOptionText,
                        selectedYear === year && styles.pickerOptionTextActive,
                      ]}
                    >
                      {year}
                    </Text>
                  </Pressable>
                ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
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
      arrowButton: {
        alignItems: 'center',
        height: scale(44),
        justifyContent: 'center',
        width: scale(44),
      },
      arrow: {
        color: '#965310',
        fontSize: scale(30),
        fontWeight: '900',
        lineHeight: scale(36),
      },
      monthPickerRow: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: scale(11),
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
      day_empty: {
        opacity: 0,
      },
      day_default: {
        backgroundColor: '#fff4e4',
      },
      day_manual: {
        backgroundColor: colors.gold,
      },
      day_ai: {
        backgroundColor: colors.red,
      },
      day_future: {
        backgroundColor: '#fff4e4',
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
      modalBackdrop: {
        alignItems: 'center',
        backgroundColor: 'rgba(59, 31, 5, 0.28)',
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: scale(36),
      },
      pickerPanel: {
        backgroundColor: colors.cream,
        borderRadius: scale(18),
        maxHeight: scale(430),
        paddingHorizontal: scale(18),
        paddingVertical: scale(18),
        width: '100%',
      },
      pickerTitle: {
        color: colors.brown,
        fontFamily: 'PlayfairDisplay_700Bold',
        fontSize: scale(28),
        letterSpacing: 0,
        lineHeight: scale(35),
        marginBottom: scale(12),
        textAlign: 'center',
      },
      pickerList: {
        gap: scale(8),
        paddingBottom: scale(4),
      },
      pickerOption: {
        alignItems: 'center',
        borderRadius: scale(12),
        minHeight: scale(49),
        justifyContent: 'center',
      },
      pickerOptionActive: {
        backgroundColor: colors.deepBrown,
      },
      pickerOptionText: {
        color: colors.brown,
        fontSize: scale(23),
        fontWeight: '800',
        letterSpacing: 0,
      },
      pickerOptionTextActive: {
        color: '#fff8eb',
      },
    }),
  };
}
