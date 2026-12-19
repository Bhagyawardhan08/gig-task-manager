import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { ms, scale, verticalScale } from '../../core/responsive';
import { getCardShadow, radius, spacing } from '../../core/theme';
import { BrandLogo, ScreenGlow } from '../components/BrandLogo';
import { ErrorBanner, FormInput, FormInputRef } from '../components/FormInput';
import { GradientButton } from '../components/GradientButton';
import { useTheme } from '../context/ThemeContext';
import { clearAuthError, loginUser } from '../store/authSlice';
import { AppDispatch, RootState } from '../store/store';

export const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const passwordRef = useRef<FormInputRef>(null);

  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const { colors, isDark } = useTheme();

  const handleLogin = () => {
    setLocalError('');
    dispatch(clearAuthError());

    if (!email.trim() || !password) {
      setLocalError('Please enter both email and password.');
      return;
    }

    dispatch(loginUser({ email, password }));
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScreenGlow />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <BrandLogo size={scale(84)} glow style={styles.logo} />
            <Text style={[styles.appName, { color: colors.textPrimary }]}>
              Gig<Text style={{ color: colors.primary }}>Task</Text>
            </Text>
            <Text style={[styles.tagline, { color: colors.textSecondary }]}>
              Welcome back — manage your daily gigs
            </Text>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
              getCardShadow(isDark),
            ]}
          >
            <FormInput
              label="Email"
              icon="mail-outline"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />

            <FormInput
              ref={passwordRef}
              label="Password"
              icon="lock-closed-outline"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleLogin}
            />

            {!!(localError || error) && <ErrorBanner message={(localError || error) as string} />}

            <GradientButton label="Sign In" icon="log-in-outline" onPress={handleLogin} loading={loading} />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              Don't have an account?{' '}
            </Text>
            <Pressable
              onPress={() => {
                dispatch(clearAuthError());
                navigation.navigate('Register');
              }}
              hitSlop={10}
              style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.96 : 1 }] })}
            >
              <Text style={[styles.link, { color: colors.primary }]}>Create Account</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  hero: {
    alignItems: 'center',
    marginBottom: verticalScale(28),
  },
  logo: { marginBottom: scale(14) },
  appName: {
    fontSize: ms(30),
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: ms(14),
    marginTop: 4,
    fontWeight: '500',
  },
  card: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  footerText: { fontSize: ms(14) },
  link: { fontWeight: '700', fontSize: ms(14) },
});