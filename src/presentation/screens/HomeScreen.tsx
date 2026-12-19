import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { spacing } from '../../core/theme';
import { SortOption, Task } from '../../domain/types';
import { FilterModal } from '../components/FilterModal';
import { HomeHeader } from '../components/HomeHeader';
import { SORT_LABELS, SortModal } from '../components/SortModal';
import { TaskCard } from '../components/TaskCard';
import { TaskToolbar } from '../components/TaskToolbar';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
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
  const { colors } = useTheme();
  const { showToast } = useToast();

  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [filterVisible, setFilterVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);

  useEffect(() => {
    if (user?.uid) dispatch(loadTasks(user.uid));
  }, [dispatch, user?.uid]);

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = items.filter((task) => {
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

    return [...filtered].sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      return b.title.localeCompare(a.title);
    });
  }, [items, statusFilter, priorityFilter, sortBy]);

  const completedCount = items.filter((t) => t.isCompleted).length;
  const hasActiveFilter = statusFilter !== 'all' || priorityFilter !== 'all';

  const handleToggleComplete = async (task: Task) => {
    try {
      await dispatch(editTask({ taskId: task.id, updates: { isCompleted: !task.isCompleted } })).unwrap();
      showToast(!task.isCompleted ? 'Task completed!' : 'Task pending.', 'success');
    } catch {
      showToast('Could not update task.', 'error');
    }
  };

  const handleDelete = (taskId: string) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await dispatch(removeTask(taskId)).unwrap();
            showToast('Task deleted.', 'info');
          } catch {
            showToast('Could not delete task.', 'error');
          }
        },
      },
    ]);
  };

  const handleLogout = () => {
    dispatch(clearTasks());
    dispatch(signOutUser());
    showToast('Logged out successfully.', 'info');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.surface }]} edges={['top']}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <HomeHeader
          displayName={user?.displayName}
          completedCount={completedCount}
          totalCount={items.length}
          onLogout={handleLogout}
        />

        <TaskToolbar
          taskCount={filteredAndSortedTasks.length}
          sortLabel={SORT_LABELS[sortBy]}
          hasActiveFilter={hasActiveFilter}
          onOpenFilter={() => setFilterVisible(true)}
          onOpenSort={() => setSortVisible(true)}
        />

        {loading && items.length === 0 ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <FlatList
            data={filteredAndSortedTasks}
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
                <Ionicons name="clipboard-outline" size={48} color={colors.textSecondary} />
                <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>No tasks found</Text>
                <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                  {hasActiveFilter
                    ? 'Try resetting your filters to see all tasks.'
                    : 'Tap the + button below to add your first task.'}
                </Text>
              </View>
            }
          />
        )}

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.fab, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('TaskForm')}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <FilterModal
          visible={filterVisible}
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onSelectStatus={(s) => dispatch(setStatusFilter(s))}
          onSelectPriority={(p) => dispatch(setPriorityFilter(p))}
          onReset={() => {
            dispatch(setStatusFilter('all'));
            dispatch(setPriorityFilter('all'));
          }}
          onClose={() => setFilterVisible(false)}
        />

        <SortModal
          visible={sortVisible}
          sortBy={sortBy}
          onSelectSort={setSortBy}
          onClose={() => setSortVisible(false)}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1 },
  listContent: { padding: spacing.lg, paddingBottom: 96 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyBox: { alignItems: 'center', marginTop: 80, paddingHorizontal: spacing.xl },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginTop: 12 },
  emptySubtitle: { fontSize: 14, textAlign: 'center', marginTop: 6 },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});