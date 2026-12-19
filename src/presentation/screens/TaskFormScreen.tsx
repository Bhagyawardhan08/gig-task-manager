import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { radius, spacing } from '../../core/theme';
import { Priority, Task } from '../../domain/types';
import { AppDispatch, RootState } from '../store/store';
import { addTask, editTask } from '../store/tasksSlice';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';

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

  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { colors, priorityColors } = useTheme();
  const { showToast } = useToast();

  const handleSave = async () => {
    if (!title.trim()) {
      showToast('Task title is required.', 'error');
      return;
    }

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
        showToast('Task updated!', 'success');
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
        showToast('Task created!', 'success');
      }
      navigation.goBack();
    } catch (err: any) {
      showToast(typeof err === 'string' ? err : 'Could not save task.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.label, { color: colors.textPrimary }]}>Task Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="e.g., Deliver order at Baner"
        placeholderTextColor={colors.textSecondary}
        style={[
          styles.input,
          { backgroundColor: colors.surface, borderColor: colors.border, color: colors.textPrimary },
        ]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Description (optional)</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Add any notes or details..."
        placeholderTextColor={colors.textSecondary}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
        style={[
          styles.input,
          styles.textArea,
          { backgroundColor: colors.surface, borderColor: colors.border, color: colors.textPrimary },
        ]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Priority</Text>
      <View style={styles.priorityRow}>
        {(['low', 'medium', 'high'] as Priority[]).map((level) => {
          const pStyle = priorityColors[level];
          const isActive = priority === level;
          return (
            <TouchableOpacity
              key={level}
              onPress={() => setPriority(level)}
              activeOpacity={0.75}
              style={[
                styles.priorityBtn,
                {
                  backgroundColor: isActive ? pStyle.bg : colors.surface,
                  borderColor: isActive ? pStyle.text : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.priorityText,
                  { color: isActive ? pStyle.text : colors.textSecondary },
                ]}
              >
                {pStyle.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={[styles.label, { color: colors.textPrimary }]}>Due Date</Text>
      <TouchableOpacity
        style={[
          styles.dateBox,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
        onPress={() => setShowPicker(true)}
        activeOpacity={0.75}
      >
        <Ionicons name="calendar-outline" size={18} color={colors.primary} />
        <Text style={[styles.dateText, { color: colors.textPrimary }]}>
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

      <TouchableOpacity
        onPress={handleSave}
        disabled={saving}
        activeOpacity={0.85}
        style={[
          styles.saveBtn,
          { backgroundColor: colors.primary },
          saving && styles.disabled,
        ]}
      >
        {saving ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.saveBtnText}>
            {existingTask ? 'Update Task' : 'Create Task'}
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, marginTop: spacing.xs },
  input: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: spacing.md,
  },
  textArea: {
    minHeight: 92,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.lg,
  },
  priorityBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: radius.sm,
    borderWidth: 1,
    alignItems: 'center',
  },
  priorityText: { fontSize: 14, fontWeight: '600' },
  dateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  dateText: { fontSize: 15, fontWeight: '500' },
  saveBtn: {
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.7 },
  saveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});