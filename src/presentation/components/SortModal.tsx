import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ms, scale } from '../../core/responsive';
import { brandGradient, radius } from '../../core/theme';
import { SortOption } from '../../domain/types';
import { useTheme } from '../context/ThemeContext';
import { BottomSheet } from './BottomSheet';

export const SORT_LABELS: Record<SortOption, string> = {
  due: 'Due Date (Earliest)',
  newest: 'Newest First',
  oldest: 'Oldest First',
  az: 'Title (A → Z)',
  za: 'Title (Z → A)',
};

export const SORT_SHORT_LABELS: Record<SortOption, string> = {
  due: 'Due Earliest',
  newest: 'Newest',
  oldest: 'Oldest',
  az: 'A → Z',
  za: 'Z → A',
};

const SORT_ICONS: Record<SortOption, keyof typeof Ionicons.glyphMap> = {
  due: 'calendar-outline',
  newest: 'time-outline',
  oldest: 'hourglass-outline',
  az: 'arrow-down-outline',
  za: 'arrow-up-outline',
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
    <BottomSheet visible={visible} title="Sort By" onClose={onClose}>
      {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => {
        const selected = sortBy === opt;

        const content = (
          <>
            <View
              style={[
                styles.iconWrap,
                {
                  backgroundColor: selected ? 'rgba(255,255,255,0.22)' : colors.primaryLight,
                },
              ]}
            >
              <Ionicons
                name={SORT_ICONS[opt]}
                size={ms(16)}
                color={selected ? '#FFFFFF' : colors.primary}
              />
            </View>
            <Text
              style={[
                styles.label,
                { color: selected ? '#FFFFFF' : colors.textPrimary },
              ]}
            >
              {SORT_LABELS[opt]}
            </Text>
            {selected && <Ionicons name="checkmark-circle" size={ms(20)} color="#FFFFFF" />}
          </>
        );

        return (
          <Pressable
            key={opt}
            onPress={() => {
              onSelectSort(opt);
              onClose();
            }}
            style={({ pressed }) => [
              styles.rowWrap,
              selected && styles.rowShadow,
              { transform: [{ scale: pressed ? 0.98 : 1 }] },
            ]}
          >
            {selected ? (
              <LinearGradient
                colors={brandGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.row}
              >
                {content}
              </LinearGradient>
            ) : (
              <View
                style={[
                  styles.row,
                  { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
                ]}
              >
                {content}
              </View>
            )}
          </Pressable>
        );
      })}
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  rowWrap: { borderRadius: radius.md, marginBottom: 8 },
  rowShadow: {
    backgroundColor: '#4F46E5',
    shadowColor: '#A855F7',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  iconWrap: {
    width: scale(34),
    height: scale(34),
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { flex: 1, fontSize: ms(15), fontWeight: '700' },
});