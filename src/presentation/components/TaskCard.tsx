import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../../core/theme';
import { Priority, Task } from '../../domain/types';
import { useTheme } from '../context/ThemeContext';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const PRIORITY_ICONS: Record<Priority, keyof typeof Ionicons.glyphMap> = {
  high: 'flame',
  medium: 'remove-circle',
  low: 'arrow-down-circle',
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const { colors, priorityColors } = useTheme();
  const pStyle = priorityColors[task.priority];
  const pIcon = PRIORITY_ICONS[task.priority];

  const formattedDate = new Date(task.dueDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: task.isCompleted ? colors.surfaceMuted : colors.surface,
          borderColor: colors.border,
      
        },
      ]}
    >
      <TouchableOpacity
        style={styles.checkboxArea}
        onPress={() => onToggleComplete(task)}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.checkbox,
            {
              borderColor: task.isCompleted ? colors.success : colors.border,
              backgroundColor: task.isCompleted ? colors.success : 'transparent',
            },
          ]}
        >
          {task.isCompleted && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
        </View>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[
              styles.title,
              { color: task.isCompleted ? colors.textSecondary : colors.textPrimary },
              task.isCompleted && styles.completedText,
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>

          {task.isCompleted ? (
            <View style={[styles.badge, { backgroundColor: colors.successLight }]}>
              <Ionicons name="checkmark-circle" size={12} color={colors.success} />
              <Text style={[styles.badgeText, { color: colors.success }]}>Done</Text>
            </View>
          ) : (
            <View style={[styles.badge, { backgroundColor: pStyle.bg }]}>
              <Ionicons name={pIcon} size={12} color={pStyle.text} />
              <Text style={[styles.badgeText, { color: pStyle.text }]}>{pStyle.label}</Text>
            </View>
          )}
        </View>

        {!!task.description && (
          <Text
            style={[
              styles.description,
              { color: colors.textSecondary },
              task.isCompleted && styles.completedText,
            ]}
            numberOfLines={2}
          >
            {task.description}
          </Text>
        )}

        <View style={styles.bottomRow}>
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={13} color={colors.textSecondary} />
            <Text style={[styles.dateText, { color: colors.textSecondary }]}>
              {formattedDate}
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => onEdit(task)}
              style={[styles.iconBtn, { backgroundColor: colors.surfaceMuted }]}
              activeOpacity={0.7}
            >
              <Ionicons name="create-outline" size={16} color={colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onDelete(task.id)}
              style={[styles.iconBtn, { backgroundColor: colors.errorLight }]}
              activeOpacity={0.7}
            >
              <Ionicons name="trash-outline" size={16} color={colors.error} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
    borderWidth: 1,
    //borderLeftWidth: 4,
  },
  checkboxArea: {
    paddingRight: spacing.md,
    justifyContent: 'center',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});