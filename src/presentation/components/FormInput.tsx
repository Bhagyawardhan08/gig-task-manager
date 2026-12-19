import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ms, scale } from '../../core/responsive';
import { radius, spacing } from '../../core/theme';
import { useTheme } from '../context/ThemeContext';

interface FormInputProps extends TextInputProps {
  label?: string;
  icon: keyof typeof Ionicons.glyphMap;
}

/** Minimal ref handle, so it works across React Native typing versions. */
export type FormInputRef = { focus: () => void; blur: () => void };

export const FormInput = React.forwardRef<FormInputRef, FormInputProps>(function FormInput(
  { label, icon, secureTextEntry, multiline, style, onFocus, onBlur, ...rest },
  ref
) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.group}>
      {!!label && <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>}
      <View
        style={[
          styles.wrap,
          {
            backgroundColor: colors.surfaceMuted,
            borderColor: focused ? colors.primary : colors.border,
            alignItems: multiline ? 'flex-start' : 'center',
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={ms(18)}
          color={focused ? colors.primary : colors.textSecondary}
          style={multiline ? styles.multilineIcon : undefined}
        />
        <TextInput
          {...rest}
          ref={ref as React.Ref<any>}
          multiline={multiline}
          secureTextEntry={secureTextEntry && hidden}
          placeholderTextColor={colors.textSecondary}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            { color: colors.textPrimary },
            multiline && styles.inputMultiline,
            style,
          ]}
        />
        {secureTextEntry && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={12}
            style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.92 : 1 }] })}
          >
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={ms(18)}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
});

export const ErrorBanner: React.FC<{ message: string }> = ({ message }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.banner, { backgroundColor: colors.errorLight }]}>
      <Ionicons name="alert-circle" size={ms(16)} color={colors.error} />
      <Text style={[styles.bannerText, { color: colors.error }]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  group: { marginBottom: spacing.md },
  label: { fontSize: ms(13), fontWeight: '600', marginBottom: 6 },
  wrap: {
    flexDirection: 'row',
    gap: 10,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    minHeight: scale(50),
  },
  input: { flex: 1, fontSize: ms(15), paddingVertical: ms(10) },
  inputMultiline: { minHeight: scale(84), textAlignVertical: 'top', paddingTop: ms(14) },
  multilineIcon: { marginTop: ms(15) },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
  },
  bannerText: { flex: 1, fontSize: ms(13), fontWeight: '500' },
});