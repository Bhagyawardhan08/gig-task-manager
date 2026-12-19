import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../../core/theme';
import { SortOption } from '../../domain/types';
import { useTheme } from '../context/ThemeContext';

export const SORT_LABELS: Record<SortOption, string> = {
  newest: 'Newest First',
  oldest: 'Oldest First',
  az: 'Title (A → Z)',
  za: 'Title (Z → A)',
};

interface SortModalProps {
  visible: boolean;
  sortBy: SortOption;
  onSelectSort: (option: SortOption) => void;
  onClose: () => void;
}

export const SortModal: React.FC<SortModalProps> = ({
  visible,
  sortBy,
  onSelectSort,
  onClose,
}) => {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => {}}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Sort By</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => {
            const selected = sortBy === opt;
            return (
              <TouchableOpacity
                key={opt}
                onPress={() => {
                  onSelectSort(opt);
                  onClose();
                }}
                activeOpacity={0.7}
                style={[
                  styles.radioRow,
                  { borderColor: selected ? colors.primary : colors.border },
                  selected && { backgroundColor: colors.primaryLight },
                ]}
              >
                <Text
                  style={[
                    styles.radioLabel,
                    { color: selected ? colors.primary : colors.textPrimary },
                  ]}
                >
                  {SORT_LABELS[opt]}
                </Text>
                <Ionicons
                  name={selected ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={selected ? colors.primary : colors.textSecondary}
                />
              </TouchableOpacity>
            );
          })}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: { fontSize: 18, fontWeight: '700' },
  radioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    borderRadius: radius.sm,
    borderWidth: 1,
    marginBottom: 8,
  },
  radioLabel: { fontSize: 14, fontWeight: '600' },
});