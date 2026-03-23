import { Pressable, Text } from 'react-native';
import { styles } from '../theme/styles';

type BaseProps = {
  label: string;
  onPress: () => void;
  active?: boolean;
  destructive?: boolean;
};

export function TabButton({ label, active, onPress }: BaseProps) {
  return (
    <Pressable onPress={onPress} style={[styles.tabButton, active && styles.tabButtonActive]}>
      <Text style={[styles.tabButtonText, active && styles.tabButtonTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function SegmentButton({ label, active, onPress }: BaseProps) {
  return (
    <Pressable onPress={onPress} style={[styles.segmentButton, active && styles.segmentButtonActive]}>
      <Text style={[styles.segmentButtonText, active && styles.segmentButtonTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, active, onPress }: BaseProps) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function ActionButton({ label, destructive, onPress }: BaseProps) {
  return (
    <Pressable onPress={onPress} style={[styles.actionButton, destructive && styles.actionButtonDestructive]}>
      <Text style={[styles.actionButtonText, destructive && styles.actionButtonTextDestructive]}>{label}</Text>
    </Pressable>
  );
}

export function NavButton({ label, active, onPress }: BaseProps) {
  return (
    <Pressable onPress={onPress} style={[styles.navButton, active && styles.navButtonActive]}>
      <Text style={[styles.navButtonText, active && styles.navButtonTextActive]}>{label}</Text>
    </Pressable>
  );
}
