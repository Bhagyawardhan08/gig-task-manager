import React, { useEffect, useMemo, useState } from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { onAuthStateChanged } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { auth } from '../../core/firebaseConfig';
import { AppDispatch, RootState } from '../store/store';
import { setUser } from '../store/authSlice';
import { HomeScreen } from '../screens/HomeScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { TaskFormScreen } from '../screens/TaskFormScreen';
import { SplashScreenView } from '../components/SplashScreenView';
import { useTheme } from '../context/ThemeContext';

const Stack = createNativeStackNavigator();
const CACHED_USER_KEY = '@gigtask_cached_user';

export const AppNavigator = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { colors, isDark } = useTheme();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    // 1. Instantly restore cached user from AsyncStorage (no wait for Firebase network)
    AsyncStorage.getItem(CACHED_USER_KEY).then((raw) => {
      if (raw) {
        try {
          dispatch(setUser(JSON.parse(raw)));
        } catch {}
      }
      setAuthReady(true);
    });

    // 2. Sync with Firebase Auth in background
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const profile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
        };
        dispatch(setUser(profile));
        AsyncStorage.setItem(CACHED_USER_KEY, JSON.stringify(profile));
      } else {
        dispatch(setUser(null));
        AsyncStorage.removeItem(CACHED_USER_KEY);
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, [dispatch]);

  const navTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        notification: colors.primary,
      },
    };
  }, [isDark, colors]);

  if (!authReady) {
    return (
      <>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <SplashScreenView />
      </>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack.Navigator
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade_from_bottom',
        }}
      >
        {user ? (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="TaskForm"
              component={TaskFormScreen}
              options={{ headerShown: false }}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ headerShown: false }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};