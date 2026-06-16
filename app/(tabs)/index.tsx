import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/playfair-display';
import { useMemo } from 'react';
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

        <PromptBlock
          title="3 things that made you happiest today"
          inputHeight={170}
          styles={styles}
        />
        <PromptBlock
          title="What's been on your mind?"
          inputHeight={170}
          styles={styles}
        />
        <PromptBlock
          title="One thing that bothered you"
          inputHeight={170}
          styles={styles}
        />

        <View style={styles.actions}>
          <Pressable style={[styles.actionButton, styles.pickButton]}>
            <Text style={styles.pickButtonText}>Pick badges{'\n'}myself</Text>
          </Pressable>
          <Pressable style={[styles.actionButton, styles.revealButton]}>
            <Text style={styles.sparkle}>✣</Text>
            <Text style={styles.revealButtonText}>AI reveal</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PromptBlock({
  title,
  inputHeight,
  styles,
}: {
  title: string;
  inputHeight: number;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <View style={styles.promptBlock}>
      <Text style={styles.promptTitle}>{title}</Text>
      <View style={[styles.inputShadow, { height: styles.scale(inputHeight) }]}>
        <TextInput
          multiline
          placeholder="Type here..."
          placeholderTextColor={colors.placeholder}
          style={styles.input}
          textAlignVertical="top"
        />
      </View>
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
      input: {
        backgroundColor: colors.panel,
        borderRadius: scale(16),
        color: colors.brown,
        flex: 1,
        fontSize: scale(29),
        fontWeight: '700',
        lineHeight: scale(36),
        paddingHorizontal: scale(22),
        paddingTop: scale(21),
        width: '100%',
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
