import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ms, scale } from '../../core/responsive';
import { brandGradient, radius, spacing } from '../../core/theme';
import { useTheme } from '../context/ThemeContext';

interface TaskToolbarProps {
  taskCount: number;
  sortLabel: string;
  hasActiveFilter: boolean;
  searchQuery: string;
  onSearchChange: (text: string) => void;
  onOpenFilter: () => void;
  onOpenSort: () => void;
}

export const TaskToolbar: React.FC<TaskToolbarProps> = ({
  taskCount,
  sortLabel,
  hasActiveFilter,
  searchQuery,
  onSearchChange,
  onOpenFilter,
  onOpenSort,
}) => {
  const { colors, isDark } = useTheme();

  // High-contrast colors for dark mode so text/icons stay crisp
  const accentText = isDark ? '#C7D2FE' : colors.primary;
  const accentIcon = isDark ? '#A5B4FC' : colors.primary;
  const accentBorder = isDark ? '#6366F180' : colors.primary + '55';
  const placeholderColor = isDark ? '#94A3B8' : colors.primary + '99';

  return (
    <View style={[styles.toolbar, { backgroundColor: colors.background }]}>
      {/* Search Bar */}
      <View
        style={[
          styles.searchBar,
          { backgroundColor: colors.primaryLight, borderColor: accentBorder },
        ]}
      >
        <Ionicons name="search-outline" size={ms(17)} color={accentIcon} />
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search tasks..."
          placeholderTextColor={placeholderColor}
          style={[styles.searchInput, { color: colors.textPrimary }]}
          returnKeyType="search"
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <Pressable
            onPress={() => onSearchChange('')}
            hitSlop={8}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          >
            <Ionicons name="close-circle" size={ms(17)} color={accentIcon} />
          </Pressable>
        )}
      </View>

      {/* Count + Filter & Sort Buttons */}
      <View style={styles.controlsRow}>
        <Text style={[styles.countText, { color: colors.textPrimary }]}>
          {taskCount} {taskCount === 1 ? 'Task' : 'Tasks'}
        </Text>

        <View style={styles.toolbarActions}>
          <Pressable
            onPress={onOpenFilter}
            hitSlop={6}
            style={({ pressed }) => [
              styles.toolBtnWrap,
              hasActiveFilter && styles.activeShadow,
              { transform: [{ scale: pressed ? 0.96 : 1 }] },
            ]}
          >
            {hasActiveFilter ? (
              <LinearGradient
                colors={brandGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.toolBtn}
              >
                <Ionicons name="funnel" size={ms(15)} color="#FFFFFF" />
                <Text style={[styles.toolBtnText, { color: '#FFFFFF' }]}>Filter</Text>
                <View style={styles.dot} />
              </LinearGradient>
            ) : (
              <View
                style={[
                  styles.toolBtn,
                  { backgroundColor: colors.primaryLight, borderColor: accentBorder },
                ]}
              >
                <Ionicons name="funnel-outline" size={ms(15)} color={accentIcon} />
                <Text style={[styles.toolBtnText, { color: accentText }]}>Filter</Text>
              </View>
            )}
          </Pressable>

          <Pressable
            onPress={onOpenSort}
            hitSlop={6}
            style={({ pressed }) => [
              styles.toolBtnWrap,
              { transform: [{ scale: pressed ? 0.96 : 1 }] },
            ]}
          >
            <View
              style={[
                styles.toolBtn,
                { backgroundColor: colors.primaryLight, borderColor: accentBorder },
              ]}
            >
              <Ionicons name="swap-vertical-outline" size={ms(15)} color={accentIcon} />
              <Text style={[styles.toolBtnText, { color: accentText }]} numberOfLines={1}>
                {sortLabel}
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  toolbar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
    gap: spacing.sm + 2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: scale(40),
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: ms(14),
    paddingVertical: 0,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  countText: { fontSize: ms(16), fontWeight: '800' },
  toolbarActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  toolBtnWrap: { borderRadius: radius.pill },
  activeShadow: {
    shadowColor: '#A855F7',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    backgroundColor: '#4F46E5',
  },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  toolBtnText: { fontSize: ms(12), fontWeight: '700' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFFFFF' },
});