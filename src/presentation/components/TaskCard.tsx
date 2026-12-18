import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { colors, priorityColors, radius, spacing } from '../../core/theme';
import { Task } from '../../domain/types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const pStyle = priorityColors[task.priority];
  const formattedDate = new Date(task.dueDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <View style={[styles.card, task.isCompleted && styles.completedCard]}>
      <TouchableOpacity
        style={styles.checkboxArea}
        onPress={() => onToggleComplete(task)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, task.isCompleted && styles.checkboxChecked]}>
          {task.isCompleted && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[styles.title, task.isCompleted && styles.completedText]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          <View style={[styles.badge, { backgroundColor: pStyle.bg }]}>
            <Text style={[styles.badgeText, { color: pStyle.text }]}>{pStyle.label}</Text>
          </View>
        </View>

        {!!task.description && (
          <Text
            style={[styles.description, task.isCompleted && styles.completedText]}
            numberOfLines={2}
          >
            {task.description}
          </Text>
        )}

        <View style={styles.bottomRow}>
          <Text style={styles.dateText}>Due: {formattedDate}</Text>
          <View style={styles.actions}>
            <IconButton
              icon="pencil-outline"
              size={18}
              iconColor={colors.textSecondary}
              onPress={() => onEdit(task)}
              style={styles.iconBtn}
            />
            <IconButton
              icon="trash-can-outline"
              size={18}
              iconColor={colors.error}
              onPress={() => onDelete(task.id)}
              style={styles.iconBtn}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  completedCard: {
    opacity: 0.72,
    backgroundColor: '#F1F5F9',
  },
  checkboxArea: {
    paddingRight: spacing.md,
    justifyContent: 'flex-start',
    paddingTop: 2,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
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
    color: colors.textPrimary,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  dateText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    margin: 0,
    width: 30,
    height: 30,
  },
});