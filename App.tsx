import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/presentation/navigation/AppNavigator';
import { store } from './src/presentation/store/store';
import { ThemeProvider } from './src/presentation/context/ThemeContext';
import { ToastProvider } from './src/presentation/context/ToastContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <ThemeProvider>
          <ToastProvider>
            <AppNavigator />
          </ToastProvider>
        </ThemeProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  );
}