import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../../core/theme';
import { useTheme } from '../context/ThemeContext';

interface TaskToolbarProps {
  taskCount: number;
  sortLabel: string;
  hasActiveFilter: boolean;
  onOpenFilter: () => void;
  onOpenSort: () => void;
}

export const TaskToolbar: React.FC<TaskToolbarProps> = ({
  taskCount,
  sortLabel,
  hasActiveFilter,
  onOpenFilter,
  onOpenSort,
}) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.toolbar,
        { backgroundColor: colors.surface, borderBottomColor: colors.border },
      ]}
    >
      <View style={styles.countRow}>
        <Text style={[styles.countText, { color: colors.textPrimary }]}>
          {taskCount} {taskCount === 1 ? 'Task' : 'Tasks'}
        </Text>
        <Text style={[styles.sortBadge, { color: colors.textSecondary }]}>
          • {sortLabel}
        </Text>
      </View>

      <View style={styles.toolbarActions}>
        <TouchableOpacity
          onPress={onOpenFilter}
          activeOpacity={0.7}
          style={[
            styles.toolBtn,
            {
              backgroundColor: hasActiveFilter ? colors.primaryLight : colors.surfaceMuted,
              borderColor: hasActiveFilter ? colors.primary : 'transparent',
            },
          ]}
        >
          <Ionicons
            name="funnel-outline"
            size={15}
            color={hasActiveFilter ? colors.primary : colors.textPrimary}
          />
          <Text
            style={[
              styles.toolBtnText,
              { color: hasActiveFilter ? colors.primary : colors.textPrimary },
            ]}
          >
            Filter
          </Text>
          {hasActiveFilter && <View style={[styles.dot, { backgroundColor: colors.primary }]} />}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onOpenSort}
          activeOpacity={0.7}
          style={[
            styles.toolBtn,
            { backgroundColor: colors.surfaceMuted, borderColor: 'transparent' },
          ]}
        >
          <Ionicons name="swap-vertical-outline" size={15} color={colors.textPrimary} />
          <Text style={[styles.toolBtnText, { color: colors.textPrimary }]}>Sort</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  countText: {
    fontSize: 13,
    fontWeight: '700',
  },
  sortBadge: {
    fontSize: 12,
    fontWeight: '500',
  },
  toolbarActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  toolBtnText: { fontSize: 12, fontWeight: '600' },
  dot: { width: 6, height: 6, borderRadius: 3 },
});