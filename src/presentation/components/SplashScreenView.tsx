import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ms, scale, verticalScale } from '../../core/responsive';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo, ScreenGlow } from './BrandLogo';

export const SplashScreenView = () => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenGlow />
      <BrandLogo size={scale(104)} glow style={styles.logo} />
      <Text style={[styles.appName, { color: colors.textPrimary }]}>
        Gig<Text style={{ color: colors.primary }}>Task</Text>
      </Text>
      <Text style={[styles.tagline, { color: colors.textSecondary }]}>
        Organize your daily gigs
      </Text>
      <ActivityIndicator
        size="small"
        color={colors.primary}
        style={{ marginTop: verticalScale(32) }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { marginBottom: scale(18) },
  appName: {
    fontSize: ms(32),
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: ms(14),
    marginTop: 4,
    fontWeight: '500',
  },
});