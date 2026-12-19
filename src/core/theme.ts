export const lightColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#E2E8F0',
  primary: '#4F46E5',
  primaryLight: '#EEF2FF',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  error: '#DC2626',
  errorLight: '#FEE2E2',
  success: '#16A34A',
  successLight: '#DCFCE7',
  warning: '#D97706',
  warningLight: '#FEF3C7',
};

export const darkColors: typeof lightColors = {
  background: '#0B1120',
  surface: '#111827',
  surfaceMuted: '#1F2937',
  border: '#334155',
  primary: '#6366F1',
  primaryLight: '#1E1B4B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  error: '#F87171',
  errorLight: '#450A0A',
  success: '#4ADE80',
  successLight: '#052E16',
  warning: '#FBBF24',
  warningLight: '#451A03',
};

export type ThemeColors = typeof lightColors;

export const getPriorityColors = (isDark: boolean) => ({
  high: {
    text: isDark ? '#F87171' : '#DC2626',
    bg: isDark ? '#450A0A' : '#FEE2E2',
    label: 'High',
  },
  medium: {
    text: isDark ? '#FBBF24' : '#D97706',
    bg: isDark ? '#451A03' : '#FEF3C7',
    label: 'Medium',
  },
  low: {
    text: isDark ? '#4ADE80' : '#16A34A',
    bg: isDark ? '#052E16' : '#DCFCE7',
    label: 'Low',
  },
});

export const colors = lightColors;
export const priorityColors = getPriorityColors(false);

export const spacing = { xs: 4, sm: 8, md: 16, lg: 20, xl: 24 };
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 };