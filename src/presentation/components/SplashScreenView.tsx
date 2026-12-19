import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { ms, scale } from '../../core/responsive';
import { useTheme } from '../context/ThemeContext';

export const SplashScreenView = () => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <View style={styles.logoCircle}>
        {/* Agar assets/icon.png ready ho toh Image use kar */}
        <Image
          source={require('../../../assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.appName}>GigTask</Text>
      <Text style={styles.tagline}>Organize your daily gigs</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: scale(96),
    height: scale(96),
    borderRadius: scale(24),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: scale(16),
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  logo: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(14),
  },
  appName: {
    fontSize: ms(28),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: ms(13),
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
});