import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ms, scale } from '../../core/responsive';
import { LinearGradient } from 'expo-linear-gradient';
import { brandGradient, getCardShadow, radius, spacing } from '../../core/theme';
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
  const { colors, priorityColors, isDark } = useTheme();
  const pStyle = priorityColors[task.priority];
  const pIcon = PRIORITY_ICONS[task.priority];
  const done = task.isCompleted;

  const due = new Date(task.dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue = !done && due.getTime() < today.getTime();

  const formattedDate = due.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        getCardShadow(isDark),
      ]}
    >
      <Pressable
        hitSlop={8}
        style={({ pressed }) => [
          styles.checkboxArea,
          { transform: [{ scale: pressed ? 0.92 : 1 }] },
        ]}
        onPress={() => onToggleComplete(task)}
      >
        {done ? (
          <LinearGradient
            colors={brandGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.checkbox}
          >
            <Ionicons name="checkmark" size={ms(16)} color="#FFFFFF" />
          </LinearGradient>
        ) : (
          <View style={[styles.checkbox, styles.checkboxEmpty, { borderColor: colors.primary }]} />
        )}
      </Pressable>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[
              styles.title,
              { color: colors.textPrimary, opacity: done ? 0.8 : 1 },
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>

          {done ? (
            <View style={[styles.badge, { backgroundColor: colors.successLight }]}>
              <Ionicons name="checkmark-circle" size={ms(12)} color={colors.success} />
              <Text style={[styles.badgeText, { color: colors.success }]}>Done</Text>
            </View>
          ) : (
            <View style={[styles.badge, { backgroundColor: pStyle.bg }]}>
              <Ionicons name={pIcon} size={ms(12)} color={pStyle.text} />
              <Text style={[styles.badgeText, { color: pStyle.text }]}>{pStyle.label}</Text>
            </View>
          )}
        </View>

        {!!task.description && (
          <Text
            style={[
              styles.description,
              { color: colors.textSecondary, opacity: done ? 0.8 : 1 },
            ]}
            numberOfLines={2}
          >
            {task.description}
          </Text>
        )}

        <View style={styles.bottomRow}>
          <View style={styles.dateRow}>
            <Ionicons
              name={isOverdue ? 'alert-circle-outline' : 'calendar-outline'}
              size={ms(14)}
              color={isOverdue ? colors.error : colors.textSecondary}
            />
            <Text
              style={[
                styles.dateText,
                { color: isOverdue ? colors.error : colors.textSecondary },
              ]}
            >
              {isOverdue ? `Overdue · ${formattedDate}` : formattedDate}
            </Text>
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={() => onEdit(task)}
              hitSlop={6}
              style={({ pressed }) => [
                styles.iconBtn,
                {
                  backgroundColor: colors.primaryLight,
                  transform: [{ scale: pressed ? 0.92 : 1 }],
                },
              ]}
            >
              <Ionicons name="create-outline" size={ms(16)} color={colors.primary} />
            </Pressable>
            <Pressable
              onPress={() => onDelete(task.id)}
              hitSlop={6}
              style={({ pressed }) => [
                styles.iconBtn,
                {
                  backgroundColor: colors.errorLight,
                  transform: [{ scale: pressed ? 0.92 : 1 }],
                },
              ]}
            >
              <Ionicons name="trash-outline" size={ms(16)} color={colors.error} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
    borderWidth: 1,
  },
  checkboxArea: {
    paddingRight: spacing.md,
    justifyContent: 'center',
  },
  checkbox: {
    width: scale(26),
    height: scale(26),
    borderRadius: scale(13),
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxEmpty: { borderWidth: 2 },
  content: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: { flex: 1, fontSize: ms(16), fontWeight: '700' },
  description: { fontSize: ms(13), marginTop: 4, lineHeight: ms(18) },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  badgeText: { fontSize: ms(11), fontWeight: '700' },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flexShrink: 1 },
  dateText: { fontSize: ms(12), fontWeight: '600' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  iconBtn: {
    width: scale(34),
    height: scale(34),
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});