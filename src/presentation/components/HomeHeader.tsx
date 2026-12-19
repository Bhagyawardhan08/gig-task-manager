import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing } from '../../core/theme';
import { useTheme } from '../context/ThemeContext';

interface HomeHeaderProps {
  displayName?: string | null;
  completedCount: number;
  totalCount: number;
  onLogout: () => void;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  displayName,
  completedCount,
  totalCount,
  onLogout,
}) => {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: colors.surface, borderBottomColor: colors.border },
      ]}
    >
      <View style={styles.brandRow}>
        <View style={[styles.logoBox, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="briefcase" size={20} color={colors.primary} />
        </View>
        <View>
          <Text style={[styles.greeting, { color: colors.textPrimary }]}>
            Hi, {displayName || 'Worker'}
          </Text>
          <Text style={[styles.stats, { color: colors.textSecondary }]}>
            {completedCount} of {totalCount} tasks completed
          </Text>
        </View>
      </View>

      <View style={styles.headerActions}>
        <TouchableOpacity
          onPress={toggleTheme}
          style={[styles.headerBtn, { backgroundColor: colors.surfaceMuted }]}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isDark ? 'sunny-outline' : 'moon-outline'}
            size={20}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onLogout}
          style={[styles.headerBtn, { backgroundColor: colors.errorLight }]}
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: { fontSize: 19, fontWeight: '700' },
  stats: { fontSize: 12, marginTop: 1 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});