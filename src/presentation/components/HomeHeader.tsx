import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ms, scale } from '../../core/responsive';
import { brandGradient, radius, spacing } from '../../core/theme';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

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
  const progress = totalCount > 0 ? completedCount / totalCount : 0;
  const pct = Math.round(progress * 100);
  const firstName = (displayName || 'Worker').trim().split(' ')[0];

  return (
    <View
      style={[
        styles.header,
        { backgroundColor: colors.surface, borderBottomColor: colors.border },
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.brandRow}>
          <BrandLogo size={scale(44)} />
          <View style={styles.textCol}>
            <Text style={[styles.greeting, { color: colors.textPrimary }]} numberOfLines={1}>
              Hi, {firstName}
            </Text>
            <Text style={[styles.stats, { color: colors.textSecondary }]}>
              {completedCount} of {totalCount} tasks completed
            </Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={toggleTheme}
            hitSlop={6}
            style={({ pressed }) => [
              styles.headerBtn,
              {
                backgroundColor: colors.surfaceMuted,
                transform: [{ scale: pressed ? 0.94 : 1 }],
              },
            ]}
          >
            <Ionicons
              name={isDark ? 'sunny-outline' : 'moon-outline'}
              size={ms(20)}
              color={colors.textPrimary}
            />
          </Pressable>
          <Pressable
            onPress={onLogout}
            hitSlop={6}
            style={({ pressed }) => [
              styles.headerBtn,
              {
                backgroundColor: colors.errorLight,
                transform: [{ scale: pressed ? 0.94 : 1 }],
              },
            ]}
          >
            <Ionicons name="log-out-outline" size={ms(20)} color={colors.error} />
          </Pressable>
        </View>
      </View>

      <View style={styles.progressRow}>
        <View style={[styles.track, { backgroundColor: colors.surfaceMuted }]}>
          {pct > 0 && (
            <LinearGradient
              colors={brandGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.fill, { width: `${pct}%` as `${number}%` }]}
            />
          )}
        </View>
        <Text style={[styles.pct, { color: colors.textSecondary }]}>{pct}%</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, marginRight: 8 },
  textCol: { flexShrink: 1 },
  greeting: { fontSize: ms(17), fontWeight: '800' },
  stats: { fontSize: ms(12), marginTop: 1, fontWeight: '500' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerBtn: {
    width: scale(40),
    height: scale(40),
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: spacing.md,
  },
  track: { flex: 1, height: ms(6), borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
  pct: { fontSize: ms(11), fontWeight: '700', minWidth: scale(30), textAlign: 'right' },
});