import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme as NavLight, DarkTheme as NavDark } from '@react-navigation/native';
import { PaperProvider, MD3LightTheme, MD3DarkTheme, adaptNavigationTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

const { LightTheme, DarkTheme } = adaptNavigationTheme({
  reactNavigationLight: NavLight,
  reactNavigationDark: NavDark,
});

const paperLight = { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: '#2E7D5B' } };
const paperDark = { ...MD3DarkTheme, colors: { ...MD3DarkTheme.colors, primary: '#7FD1AA' } };

function Root() {
  const { settings } = useApp();
  const dark = settings.darkMode;
  return (
    <PaperProvider theme={dark ? paperDark : paperLight}>
      <NavigationContainer theme={dark ? DarkTheme : LightTheme}>
        <AppNavigator />
        <StatusBar style={dark ? 'light' : 'dark'} />
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <Root />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
