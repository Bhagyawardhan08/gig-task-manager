import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../../core/theme';
import { PriorityFilter, StatusFilter } from '../../domain/types';
import { useTheme } from '../context/ThemeContext';

interface FilterModalProps {
  visible: boolean;
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
  onSelectStatus: (status: StatusFilter) => void;
  onSelectPriority: (priority: PriorityFilter) => void;
  onReset: () => void;
  onClose: () => void;
}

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

  const renderRadioRow = (
    label: string,
    selected: boolean,
    onPress: () => void,
    icon?: keyof typeof Ionicons.glyphMap,
    iconColor?: string
  ) => (
    <TouchableOpacity
      key={label}
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.radioRow,
        { borderColor: selected ? colors.primary : colors.border },
        selected && { backgroundColor: colors.primaryLight },
      ]}
    >
      <View style={styles.radioLeft}>
        {icon && <Ionicons name={icon} size={18} color={iconColor || colors.textSecondary} />}
        <Text
          style={[
            styles.radioLabel,
            { color: selected ? colors.primary : colors.textPrimary },
          ]}
        >
          {label}
        </Text>
      </View>
      <Ionicons
        name={selected ? 'radio-button-on' : 'radio-button-off'}
        size={20}
        color={selected ? colors.primary : colors.textSecondary}
      />
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => {}}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Filter Tasks</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>STATUS</Text>
          {(['all', 'incomplete', 'completed'] as StatusFilter[]).map((s) =>
            renderRadioRow(
              s === 'all' ? 'All Tasks' : s === 'incomplete' ? 'Pending' : 'Completed',
              statusFilter === s,
              () => onSelectStatus(s)
            )
          )}

          <Text style={[styles.sectionLabel, { color: colors.textSecondary, marginTop: spacing.md }]}>
            PRIORITY
          </Text>
          {(['all', 'high', 'medium', 'low'] as PriorityFilter[]).map((p) => {
            const iconMap: Record<PriorityFilter, keyof typeof Ionicons.glyphMap> = {
              all: 'layers-outline',
              high: 'flame',
              medium: 'remove-circle',
              low: 'arrow-down-circle',
            };
            const colorMap: Record<PriorityFilter, string> = {
              all: colors.textSecondary,
              high: colors.error,
              medium: colors.warning,
              low: colors.success,
            };
            return renderRadioRow(
              p === 'all' ? 'All Priorities' : p.charAt(0).toUpperCase() + p.slice(1),
              priorityFilter === p,
              () => onSelectPriority(p),
              iconMap[p],
              colorMap[p]
            );
          })}

          <View style={styles.footer}>
            <TouchableOpacity
              onPress={onReset}
              style={[styles.secondaryBtn, { borderColor: colors.border }]}
            >
              <Text style={{ color: colors.textSecondary, fontWeight: '600' }}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Apply</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: { fontSize: 18, fontWeight: '700' },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, marginBottom: 8 },
  radioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    borderRadius: radius.sm,
    borderWidth: 1,
    marginBottom: 8,
  },
  radioLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  radioLabel: { fontSize: 14, fontWeight: '600' },
  footer: { flexDirection: 'row', gap: 10, marginTop: spacing.md },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.sm,
    borderWidth: 1,
    alignItems: 'center',
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
});