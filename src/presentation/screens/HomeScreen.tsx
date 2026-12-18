import React, { useEffect, useMemo } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Chip, FAB, IconButton, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { colors, radius, spacing } from '../../core/theme';
import { PriorityFilter, StatusFilter, Task } from '../../domain/types';
import { TaskCard } from '../components/TaskCard';
import { signOutUser } from '../store/authSlice';
import { AppDispatch, RootState } from '../store/store';
import {
  clearTasks,
  editTask,
  loadTasks,
  removeTask,
  setPriorityFilter,
  setStatusFilter,
} from '../store/tasksSlice';

export const HomeScreen = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { items, loading, statusFilter, priorityFilter } = useSelector(
    (state: RootState) => state.tasks
  );

  useEffect(() => {
    if (user?.uid) {
      dispatch(loadTasks(user.uid));
    }
  }, [user?.uid, dispatch]);

  const filteredTasks = useMemo(() => {
    return items.filter((task) => {
      const matchesStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'completed'
          ? task.isCompleted
          : !task.isCompleted;

      const matchesPriority =
        priorityFilter === 'all' ? true : task.priority === priorityFilter;

      return matchesStatus && matchesPriority;
    });
  }, [items, statusFilter, priorityFilter]);

  const completedCount = items.filter((t) => t.isCompleted).length;

  const handleToggleComplete = (task: Task) => {
    dispatch(editTask({ taskId: task.id, updates: { isCompleted: !task.isCompleted } }));
  };

  const handleDelete = (taskId: string) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch(removeTask(taskId)) },
    ]);
  };

  const handleLogout = () => {
    dispatch(clearTasks());
    dispatch(signOutUser());
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi, {user?.displayName || 'Worker'}</Text>
          <Text style={styles.stats}>
            {completedCount} of {items.length} tasks completed
          </Text>
        </View>
        <IconButton icon="logout" iconColor={colors.textPrimary} onPress={handleLogout} />
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {(['all', 'incomplete', 'completed'] as StatusFilter[]).map((status) => (
            <Chip
              key={status}
              selected={statusFilter === status}
              onPress={() => dispatch(setStatusFilter(status))}
              style={[styles.chip, statusFilter === status && styles.chipSelected]}
              textStyle={[styles.chipText, statusFilter === status && styles.chipTextSelected]}
            >
              {status === 'all' ? 'All' : status === 'incomplete' ? 'Pending' : 'Done'}
            </Chip>
          ))}
          {(['high', 'medium', 'low'] as PriorityFilter[]).map((priority) => (
            <Chip
              key={priority}
              selected={priorityFilter === priority}
              onPress={() =>
                dispatch(setPriorityFilter(priorityFilter === priority ? 'all' : priority))
              }
              style={[styles.chip, priorityFilter === priority && styles.chipSelected]}
              textStyle={[styles.chipText, priorityFilter === priority && styles.chipTextSelected]}
            >
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </Chip>
          ))}
        </ScrollView>
      </View>

      {loading && items.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onToggleComplete={handleToggleComplete}
              onEdit={(task) => navigation.navigate('TaskForm', { task })}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No tasks found</Text>
              <Text style={styles.emptySubtitle}>
                Tap the + button below to add your first task.
              </Text>
            </View>
          }
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        color="#FFFFFF"
        onPress={() => navigation.navigate('TaskForm')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl + 16,
    paddingBottom: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  stats: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  filtersContainer: {
    paddingVertical: spacing.sm + 2,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  chipRow: {
    paddingHorizontal: spacing.lg,
    gap: 8,
  },
  chip: {
    backgroundColor: '#F1F5F9',
    borderRadius: radius.pill,
  },
  chipSelected: {
    backgroundColor: colors.primaryLight,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  chipTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: 96,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    marginTop: 80,
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    backgroundColor: colors.primary,
    borderRadius: 16,
  },
});