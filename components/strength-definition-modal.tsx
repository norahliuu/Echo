import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import {
  Modal,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  useWindowDimensions,
  ViewStyle,
} from 'react-native';

import { StrengthBadge } from '@/constants/strength-badges';

const colors = {
  brown: '#3b1f05',
  overlay: 'rgba(59, 31, 5, 0.28)',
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

export function StrengthDefinitionModal({
  badge,
  onClose,
}: {
  badge: StrengthBadge | null;
  onClose: () => void;
}) {
  const { width } = useWindowDimensions();
  const styles = makeStyles(width);

  if (!badge) {
    return null;
  }

  const iconColor = toneIconColor(badge.tone);

  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={Boolean(badge)}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          accessibilityRole="summary"
          onPress={(event) => event.stopPropagation()}
          style={[styles.card, { backgroundColor: toneColor(badge.tone) }]}
        >
          <Pressable
            accessibilityLabel="Close definition"
            accessibilityRole="button"
            hitSlop={10}
            onPress={onClose}
            style={styles.closeButton}
          >
            <MaterialCommunityIcons color={iconColor} name="close" size={styles.closeSize} />
          </Pressable>

          <MaterialCommunityIcons
            color={iconColor}
            name={badge.icon}
            size={styles.badgeIconSize}
            style={styles.badgeIcon}
          />
          <Text style={[styles.title, { color: iconColor }]}>{badge.name}</Text>
          <Text style={[styles.definition, { color: iconColor }]}>
            {badge.definition}
          </Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function BadgeInfoButton({
  color,
  onPress,
  size = 24,
  style,
}: {
  color: string;
  onPress: () => void;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityLabel="Show strength definition"
      accessibilityRole="button"
      hitSlop={8}
      onPress={(event) => {
        event.stopPropagation();
        onPress();
      }}
      style={[styles.infoButton, { height: size, width: size }, style]}
    >
      <MaterialCommunityIcons color={color} name="information-outline" size={size} />
    </Pressable>
  );
}

function toneColor(tone: StrengthBadge['tone']) {
  return colors[tone];
}

function toneIconColor(tone: StrengthBadge['tone']) {
  return colors[`icon${capitalize(tone)}` as keyof typeof colors];
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function makeStyles(width: number) {
  const s = Math.min(width / 572, 1);
  const scale = (value: number) => Math.round(value * s);

  return {
    badgeIconSize: scale(118),
    closeSize: scale(31),
    ...StyleSheet.create({
      backdrop: {
        alignItems: 'center',
        backgroundColor: colors.overlay,
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: scale(40),
      },
      card: {
        alignItems: 'center',
        borderRadius: scale(76),
        maxWidth: scale(470),
        minHeight: scale(470),
        paddingHorizontal: scale(46),
        paddingTop: scale(78),
        paddingBottom: scale(54),
        width: '100%',
      },
      closeButton: {
        alignItems: 'center',
        height: scale(44),
        justifyContent: 'center',
        position: 'absolute',
        right: scale(28),
        top: scale(26),
        width: scale(44),
      },
      badgeIcon: {
        marginBottom: scale(34),
      },
      title: {
        fontSize: scale(40),
        fontWeight: '900',
        letterSpacing: 0,
        lineHeight: scale(48),
        marginBottom: scale(28),
        textAlign: 'center',
      },
      definition: {
        fontSize: scale(25),
        fontWeight: '400',
        letterSpacing: 0,
        lineHeight: scale(34),
        textAlign: 'center',
      },
    }),
  };
}

const styles = StyleSheet.create({
  infoButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
