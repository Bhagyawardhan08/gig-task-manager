import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { ms, scale, wp } from '../../core/responsive';
import { brandGradient, radius, spacing } from '../../core/theme';

export type ToastType = 'success' | 'error' | 'info';

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const DURATION = 2600;

const GRADIENTS = {
  success: brandGradient,
  info: brandGradient,
  error: ['#EF4444', '#EC4899'] as const,
};

const ICONS: Record<ToastType, keyof typeof Ionicons.glyphMap> = {
  success: 'checkmark-circle',
  info: 'information-circle',
  error: 'alert-circle',
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const insets = useContext(SafeAreaInsetsContext);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const progress = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sits above the FAB / bottom area on every screen.
  const bottom =
    (insets?.bottom ?? (Platform.OS === 'ios' ? 34 : 16)) + scale(90);

  const hide = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    Animated.timing(progress, {
      toValue: 0,
      duration: 200,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setToast(null);
    });
  }, [progress]);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info') => {
      if (timer.current) clearTimeout(timer.current);
      progress.stopAnimation();
      progress.setValue(0);
      setToast({ message, type });
      Animated.timing(progress, {
        toValue: 1,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
      timer.current = setTimeout(hide, DURATION);
    },
    [hide, progress]
  );

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  const type = toast?.type ?? 'info';
  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [scale(80), 0] });

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <View pointerEvents="box-none" style={[styles.layer, { bottom }]}>
          <Animated.View style={{ opacity: progress, transform: [{ translateY }] }}>
            <Pressable onPress={hide} style={styles.shadow}>
              <LinearGradient
                colors={GRADIENTS[type]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.toast}
              >
                <View style={styles.iconWrap}>
                  <Ionicons name={ICONS[type]} size={ms(18)} color="#FFFFFF" />
                </View>
                <Text style={styles.message} numberOfLines={3}>
                  {toast.message}
                </Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>
        </View>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
};

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 9999,
    elevation: 50,
  },
  shadow: {
    borderRadius: radius.pill,
    backgroundColor: '#4F46E5',
    shadowColor: '#A855F7',
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    maxWidth: wp(90),
    minWidth: wp(50),
    paddingVertical: spacing.sm + 2,
    paddingLeft: spacing.sm + 2,
    paddingRight: spacing.lg,
    borderRadius: radius.pill,
  },
  iconWrap: {
    width: scale(30),
    height: scale(30),
    borderRadius: scale(15),
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: { flexShrink: 1, color: '#FFFFFF', fontSize: ms(14), fontWeight: '700' },
});