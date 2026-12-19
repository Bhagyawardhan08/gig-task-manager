import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ms } from '../../core/responsive';
import { brandGradient, radius, spacing } from '../../core/theme';
import { PriorityFilter, StatusFilter } from '../../domain/types';
import { useTheme } from '../context/ThemeContext';
import { BottomSheet } from './BottomSheet';
import { GradientButton } from './GradientButton';

interface FilterModalProps {
  visible: boolean;
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
  onSelectStatus: (status: StatusFilter) => void;
  onSelectPriority: (priority: PriorityFilter) => void;
  onReset: () => void;
  onClose: () => void;
}

type IconName = keyof typeof Ionicons.glyphMap;

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon: IconName;
  iconColor: string;
}

const Chip: React.FC<ChipProps> = ({ label, selected, onPress, icon, iconColor }) => {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.chipWrap,
        selected && styles.chipShadow,
        { transform: [{ scale: pressed ? 0.96 : 1 }] },
      ]}
    >
      {selected ? (
        <LinearGradient
          colors={brandGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.chip}
        >
          <Ionicons name={icon} size={ms(16)} color="#FFFFFF" />
          <Text style={[styles.chipText, { color: '#FFFFFF' }]}>{label}</Text>
        </LinearGradient>
      ) : (
        <View
          style={[
            styles.chip,
            { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
          ]}
        >
          <Ionicons name={icon} size={ms(16)} color={iconColor} />
          <Text style={[styles.chipText, { color: colors.textPrimary }]}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
};

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  statusFilter,
  priorityFilter,
  onSelectStatus,
  onSelectPriority,
  onReset,
  onClose,
}) => {
  const { colors } = useTheme();

  const statusOptions: { value: StatusFilter; label: string; icon: IconName; color: string }[] = [
    { value: 'all', label: 'All Tasks', icon: 'layers-outline', color: colors.primary },
    { value: 'incomplete', label: 'Pending', icon: 'time-outline', color: colors.warning },
    { value: 'completed', label: 'Completed', icon: 'checkmark-circle', color: colors.success },
  ];

  const priorityOptions: { value: PriorityFilter; label: string; icon: IconName; color: string }[] = [
    { value: 'all', label: 'All', icon: 'layers-outline', color: colors.primary },
    { value: 'high', label: 'High', icon: 'flame', color: colors.error },
    { value: 'medium', label: 'Medium', icon: 'remove-circle', color: colors.warning },
    { value: 'low', label: 'Low', icon: 'arrow-down-circle', color: colors.success },
  ];

  return (
    <BottomSheet visible={visible} title="Filter Tasks" onClose={onClose}>
      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>STATUS</Text>
      <View style={styles.chipRow}>
        {statusOptions.map((o) => (
          <Chip
            key={o.value}
            label={o.label}
            icon={o.icon}
            iconColor={o.color}
            selected={statusFilter === o.value}
            onPress={() => onSelectStatus(o.value)}
          />
        ))}
      </View>

      <Text style={[styles.sectionLabel, { color: colors.textSecondary, marginTop: spacing.md }]}>
        PRIORITY
      </Text>
      <View style={styles.chipRow}>
        {priorityOptions.map((o) => (
          <Chip
            key={o.value}
            label={o.label}
            icon={o.icon}
            iconColor={o.color}
            selected={priorityFilter === o.value}
            onPress={() => onSelectPriority(o.value)}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Pressable
          onPress={onReset}
          style={({ pressed }) => [
            styles.resetBtn,
            { borderColor: colors.border, transform: [{ scale: pressed ? 0.96 : 1 }] },
          ]}
        >
          <Text style={[styles.resetText, { color: colors.textSecondary }]}>Reset</Text>
        </Pressable>
        <GradientButton label="Apply" onPress={onClose} height={ms(48)} style={styles.applyBtn} />
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: ms(11),
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: spacing.sm + 2,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chipWrap: { borderRadius: radius.pill },
  chipShadow: {
    backgroundColor: '#4F46E5',
    shadowColor: '#A855F7',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chipText: { fontSize: ms(13), fontWeight: '700' },
  footer: { flexDirection: 'row', gap: 12, marginTop: spacing.lg },
  resetBtn: {
    flex: 1,
    height: ms(48),
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: { fontSize: ms(15), fontWeight: '700' },
  applyBtn: { flex: 1 },
});