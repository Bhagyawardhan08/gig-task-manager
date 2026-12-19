import { ViewStyle } from 'react-native';
import { ms } from './responsive';
import { Priority } from '../domain/types';

export const lightColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#E2E8F0',
  primary: '#4F46E5',
  primaryLight: '#EEF2FF',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  overlay: 'rgba(2,6,23,0.55)',
};

export const darkColors = {
  background: '#0B0F19',
  surface: '#131B2E',
  surfaceMuted: '#1E293B',
  border: '#1E293B',
  primary: '#6366F1',
  primaryLight: '#1E1B4B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  error: '#F87171',
  errorLight: '#450A0A',
  success: '#34D399',
  successLight: '#064E3B',
  warning: '#FBBF24',
  warningLight: '#451A03',
  overlay: 'rgba(0,0,0,0.65)',
};

export type ThemeColors = typeof lightColors;

export const colors = lightColors;

/** Brand gradients (logo: indigo -> violet -> magenta) */
export const brandGradient = ['#4F46E5', '#A855F7', '#EC4899'] as const;
export const primaryGradient = ['#4F46E5', '#6366F1'] as const;

export const priorityColors = {
  high: { text: '#EF4444', bg: '#FEE2E2', label: 'High' },
  medium: { text: '#F59E0B', bg: '#FEF3C7', label: 'Medium' },
  low: { text: '#10B981', bg: '#D1FAE5', label: 'Low' },
};

export const getPriorityColors = (isDark: boolean): Record<Priority, { text: string; bg: string; label: string }> => {
  if (isDark) {
    return {
      high: { text: '#F87171', bg: '#450A0A', label: 'High' },
      medium: { text: '#FBBF24', bg: '#451A03', label: 'Medium' },
      low: { text: '#34D399', bg: '#064E3B', label: 'Low' },
    };
  }
  return priorityColors;
};

export const spacing = {
  xs: ms(4),
  sm: ms(8),
  md: ms(16),
  lg: ms(20),
  xl: ms(24),
};

export const radius = {
  sm: ms(8),
  md: ms(12),
  lg: ms(16),
  xl: ms(24),
  pill: 999,
};

/** Soft card shadow in light mode, flat in dark mode (borders carry the depth). */
export const getCardShadow = (isDark: boolean): ViewStyle =>
  isDark
    ? {}
    : {
        shadowColor: '#0F172A',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
      };