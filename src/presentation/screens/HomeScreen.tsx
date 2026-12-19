import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { ms, scale } from '../../core/responsive';
import { brandGradient, spacing } from '../../core/theme';
import { SortOption, Task } from '../../domain/types';
import { FilterModal } from '../components/FilterModal';
import { HomeHeader } from '../components/HomeHeader';
import { SORT_SHORT_LABELS, SortModal } from '../components/SortModal';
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

  const [sortBy, setSortBy] = useState<SortOption>('due');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVisible, setFilterVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);

  useEffect(() => {
    if (user?.uid) dispatch(loadTasks(user.uid));
  }, [dispatch, user?.uid]);

  const filteredAndSortedTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = items.filter((task) => {
      const matchesStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'completed'
          ? task.isCompleted
          : !task.isCompleted;
      const matchesPriority =
        priorityFilter === 'all' ? true : task.priority === priorityFilter;
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        (task.description && task.description.toLowerCase().includes(query));

      return matchesStatus && matchesPriority && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'due') return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      return b.title.localeCompare(a.title);
    });
  }, [items, statusFilter, priorityFilter, sortBy, searchQuery]);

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
          sortLabel={SORT_SHORT_LABELS[sortBy]}
          hasActiveFilter={hasActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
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
            keyboardShouldPersistTaps="handled"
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
                <Ionicons
                  name={searchQuery.trim() ? 'search-outline' : 'clipboard-outline'}
                  size={ms(48)}
                  color={colors.textSecondary}
                />
                <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                  No tasks found
                </Text>
                <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                  {searchQuery.trim()
                    ? `No matches for "${searchQuery.trim()}". Try another keyword.`
                    : hasActiveFilter
                    ? 'Try resetting your filters to see all tasks.'
                    : 'Tap the + button below to add your first task.'}
                </Text>
              </View>
            }
          />
        )}

        <Pressable
          onPress={() => navigation.navigate('TaskForm')}
          style={({ pressed }) => [
            styles.fabWrap,
            { transform: [{ scale: pressed ? 0.94 : 1 }] },
          ]}
        >
          <LinearGradient
            colors={brandGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fab}
          >
            <Ionicons name="add" size={ms(28)} color="#FFFFFF" />
          </LinearGradient>
        </Pressable>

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
  emptyTitle: { fontSize: ms(18), fontWeight: '700', marginTop: 12 },
  emptySubtitle: { fontSize: ms(14), textAlign: 'center', marginTop: 6 },
  fabWrap: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    borderRadius: scale(16),
    shadowColor: '#A855F7',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  fab: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
});