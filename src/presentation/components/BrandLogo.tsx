import React from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { hp } from '../../core/responsive';
import { useTheme } from '../context/ThemeContext';

interface BrandLogoProps {
  /** Already-scaled pixel size, e.g. scale(44) */
  size: number;
  glow?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Logo cropped full-bleed: the PNG has white padding, so we clip it
 * inside an overflow-hidden rounded box and zoom the image by 1.55.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size, glow = false, style }) => {
  const { colors, isDark } = useTheme();
  const borderRadius = size * 0.26;

  return (
    <View
      style={[
        { width: size, height: size, borderRadius },
        glow && {
          shadowColor: '#4F46E5',
          shadowOpacity: isDark ? 0.45 : 0.25,
          shadowRadius: size * 0.2,
          shadowOffset: { width: 0, height: size * 0.08 },
          elevation: 8,
          backgroundColor: colors.surface,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.clip,
          { borderRadius, borderColor: colors.border },
        ]}
      >
        <Image
          source={require('../../../assets/icon.png')}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </View>
  );
};

/** Soft indigo glow fading from the top of the screen. */
export const ScreenGlow: React.FC = () => {
  const { isDark } = useTheme();
  const from = isDark ? 'rgba(99,102,241,0.22)' : 'rgba(79,70,229,0.10)';
  const to = isDark ? 'rgba(99,102,241,0)' : 'rgba(79,70,229,0)';
  return (
    <LinearGradient
      pointerEvents="none"
      colors={[from, to]}
      style={{ position: 'absolute', top: 0, left: 0, right: 0, height: hp(40) }}
    />
  );
};

const styles = StyleSheet.create({
  clip: {
    flex: 1,
    overflow: 'hidden',
    borderWidth: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.55 }],
  },
});