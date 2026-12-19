import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { ms, scale } from '../../core/responsive';
import { getCardShadow, radius, spacing } from '../../core/theme';
import { Priority, Task } from '../../domain/types';
import { BottomSheet } from '../components/BottomSheet';
import { BrandLogo, ScreenGlow } from '../components/BrandLogo';
import { FormInput } from '../components/FormInput';
import { GradientButton } from '../components/GradientButton';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { AppDispatch, RootState } from '../store/store';
import { addTask, editTask } from '../store/tasksSlice';

const PRIORITY_ICONS: Record<Priority, keyof typeof Ionicons.glyphMap> = {
  high: 'flame',
  medium: 'remove-circle',
  low: 'arrow-down-circle',
};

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
  const { colors, priorityColors, isDark } = useTheme();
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
    } catch {
      showToast('Could not save task.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const formattedDate = dueDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.surface, borderColor: colors.border },
    getCardShadow(isDark),
  ];

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]} edges={['top']}>
      <ScreenGlow />

      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={10}
          style={({ pressed }) => [
            styles.backBtn,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              transform: [{ scale: pressed ? 0.94 : 1 }],
            },
          ]}
        >
          <Ionicons name="arrow-back" size={ms(20)} color={colors.textPrimary} />
        </Pressable>
        <Text style={[styles.brand, { color: colors.textPrimary }]}>
          Gig<Text style={{ color: colors.primary }}>Task</Text>
        </Text>
        <View style={styles.topSpacer} />
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.banner}>
          <BrandLogo size={scale(46)} glow />
          <View style={styles.bannerText}>
            <Text style={[styles.bannerTitle, { color: colors.textPrimary }]}>
              {existingTask ? 'Edit Task' : 'New Task'}
            </Text>
            <Text style={[styles.bannerSub, { color: colors.textSecondary }]}>
              {existingTask ? 'Update the details below' : 'Plan your next gig'}
            </Text>
          </View>
        </View>

        <View style={cardStyle}>
          <FormInput
            label="Task Title"
            icon="document-text-outline"
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Deliver package to Baner"
            returnKeyType="next"
          />

          <Text style={[styles.label, { color: colors.textPrimary }]}>Due Date</Text>
          <Pressable
            onPress={() => setShowPicker(true)}
            style={({ pressed }) => [
              styles.dateRow,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.border,
                transform: [{ scale: pressed ? 0.98 : 1 }],
              },
            ]}
          >
            <Ionicons name="calendar-outline" size={ms(18)} color={colors.primary} />
            <Text style={[styles.dateText, { color: colors.textPrimary }]}>{formattedDate}</Text>
            <Ionicons name="chevron-down" size={ms(16)} color={colors.textSecondary} />
          </Pressable>
        </View>

        <View style={cardStyle}>
          <Text style={[styles.label, { color: colors.textPrimary }]}>Priority</Text>
          <View style={styles.priorityRow}>
            {(['low', 'medium', 'high'] as Priority[]).map((level) => {
              const pStyle = priorityColors[level];
              const isActive = priority === level;
              return (
                <Pressable
                  key={level}
                  onPress={() => setPriority(level)}
                  hitSlop={4}
                  style={({ pressed }) => [
                    styles.priorityBtn,
                    {
                      backgroundColor: isActive ? pStyle.bg : colors.surfaceMuted,
                      borderColor: isActive ? pStyle.text : 'transparent',
                      transform: [{ scale: pressed ? 0.95 : 1 }],
                    },
                  ]}
                >
                  <Ionicons
                    name={PRIORITY_ICONS[level]}
                    size={ms(18)}
                    color={isActive ? pStyle.text : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.priorityText,
                      { color: isActive ? pStyle.text : colors.textSecondary },
                    ]}
                  >
                    {pStyle.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={cardStyle}>
          <FormInput
            label="Note (Optional)"
            icon="reader-outline"
            value={description}
            onChangeText={setDescription}
            placeholder="Add details, contact, or delivery notes..."
            multiline
          />
        </View>

        <GradientButton
          label={existingTask ? 'Update Task' : 'Confirm Task'}
          icon="checkmark-circle-outline"
          onPress={handleSave}
          loading={saving}
          style={styles.saveBtn}
        />
      </ScrollView>

      {Platform.OS === 'android' && showPicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowPicker(false);
            if (event.type === 'set' && selectedDate) setDueDate(selectedDate);
          }}
        />
      )}

      {Platform.OS === 'ios' && (
        <BottomSheet visible={showPicker} title="Select Due Date" onClose={() => setShowPicker(false)}>
          <DateTimePicker
            value={dueDate}
            mode="date"
            display="spinner"
            themeVariant={isDark ? 'dark' : 'light'}
            textColor={colors.textPrimary}
            onChange={(_, selectedDate) => {
              if (selectedDate) setDueDate(selectedDate);
            }}
          />
          <GradientButton label="Done" onPress={() => setShowPicker(false)} />
        </BottomSheet>
      )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  backBtn: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { fontSize: ms(20), fontWeight: '800', letterSpacing: -0.4 },
  topSpacer: { width: scale(40) },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xl * 2 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: spacing.xs },
  bannerText: { flexShrink: 1 },
  bannerTitle: { fontSize: ms(22), fontWeight: '800', letterSpacing: -0.3 },
  bannerSub: { fontSize: ms(13), fontWeight: '500', marginTop: 1 },
  card: {
    borderRadius: radius.lg,
    padding: spacing.md,
    paddingBottom: 0,
    borderWidth: 1,
  },
  label: { fontSize: ms(13), fontWeight: '600', marginBottom: 6 },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    minHeight: scale(50),
    marginBottom: spacing.md,
  },
  dateText: { flex: 1, fontSize: ms(15), fontWeight: '600' },
  priorityRow: { flexDirection: 'row', gap: 8, marginBottom: spacing.md },
  priorityBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: ms(12),
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
  priorityText: { fontSize: ms(13), fontWeight: '700' },
  saveBtn: { marginTop: spacing.sm },
});