import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Button, Text, TextInput } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { colors, priorityColors, radius, spacing } from '../../core/theme';
import { Priority, Task } from '../../domain/types';
import { AppDispatch, RootState } from '../store/store';
import { addTask, editTask } from '../store/tasksSlice';

export const TaskFormScreen = ({ navigation, route }: any) => {
  const existingTask: Task | undefined = route.params?.task;

  const [title, setTitle] = useState(existingTask?.title || '');
  const [description, setDescription] = useState(existingTask?.description || '');
  const [priority, setPriority] = useState<Priority>(existingTask?.priority || 'medium');
  const [dueDate, setDueDate] = useState<Date>(
    existingTask ? new Date(existingTask.dueDate) : new Date()
  );
  const [showPicker, setShowPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleSave = async () => {
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }

    setError('');
    setSaving(true);

    try {
      if (existingTask) {
        await dispatch(
          editTask({
            taskId: existingTask.id,
            updates: {
              title: title.trim(),
              description: description.trim(),
              priority,
              dueDate: dueDate.toISOString(),
            },
          })
        ).unwrap();
      } else if (user?.uid) {
        await dispatch(
          addTask({
            userId: user.uid,
            title,
            description,
            priority,
            dueDate: dueDate.toISOString(),
          })
        ).unwrap();
      }
      navigation.goBack();
    } catch (err: any) {
      setError(typeof err === 'string' ? err : 'Could not save task.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TextInput
        label="Task Title"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
        style={styles.input}
        outlineColor={colors.border}
        activeOutlineColor={colors.primary}
      />

      <TextInput
        label="Description (optional)"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        numberOfLines={3}
        style={styles.input}
        outlineColor={colors.border}
        activeOutlineColor={colors.primary}
      />

      <Text style={styles.label}>Priority</Text>
      <View style={styles.priorityRow}>
        {(['low', 'medium', 'high'] as Priority[]).map((level) => {
          const pStyle = priorityColors[level];
          const isActive = priority === level;
          return (
            <TouchableOpacity
              key={level}
              onPress={() => setPriority(level)}
              style={[
                styles.priorityBtn,
                isActive && { backgroundColor: pStyle.bg, borderColor: pStyle.text },
              ]}
            >
              <Text style={[styles.priorityText, isActive && { color: pStyle.text }]}>
                {pStyle.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.label}>Due Date</Text>
      <TouchableOpacity style={styles.dateBox} onPress={() => setShowPicker(true)}>
        <Text style={styles.dateText}>
          {dueDate.toLocaleDateString('en-IN', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, selectedDate) => {
            setShowPicker(Platform.OS === 'ios');
            if (selectedDate) setDueDate(selectedDate);
          }}
        />
      )}

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      <Button
        mode="contained"
        onPress={handleSave}
        loading={saving}
        disabled={saving}
        style={styles.saveBtn}
        contentStyle={styles.saveBtnContent}
      >
        {existingTask ? 'Update Task' : 'Create Task'}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  input: {
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.lg,
  },
  priorityBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  dateBox: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  dateText: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  errorText: {
    color: colors.error,
    fontSize: 13,
    marginBottom: spacing.sm,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    marginTop: spacing.sm,
  },
  saveBtnContent: {
    paddingVertical: 6,
  },
});