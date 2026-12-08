import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SambayanPalette } from '@/constants/theme';
import { LanguageProvider } from '@/hooks/use-language';
import { SambayanThemeProvider, useTheme } from '@/hooks/use-theme';

const SambayanDarkNavTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: SambayanPalette.dark.green.accent,
    background: SambayanPalette.dark.surface.canvas,
    card: SambayanPalette.dark.surface.level1,
    text: SambayanPalette.dark.ink.primary,
    border: SambayanPalette.dark.border.hairline,
    notification: SambayanPalette.dark.civic.accent,
  },
};

const SambayanLightNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: SambayanPalette.light.green.accent,
    background: SambayanPalette.light.surface.canvas,
    card: SambayanPalette.light.surface.level1,
    text: SambayanPalette.light.ink.primary,
    border: SambayanPalette.light.border.hairline,
    notification: SambayanPalette.light.civic.accent,
  },
};

function RootNavigator() {
  const theme = useTheme();
  const isDark = theme.mode === 'dark';

  return (
    <ThemeProvider value={isDark ? SambayanDarkNavTheme : SambayanLightNavTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.surface.canvas },
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(app)" />
        <Stack.Screen
          name="(auth)"
          options={{
            presentation: 'transparentModal',
            animation: 'none',
            contentStyle: { backgroundColor: 'transparent' },
          }}
        />
        <Stack.Screen name="+not-found" options={{ headerShown: true, title: 'Not Found' }} />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SambayanThemeProvider>
        <LanguageProvider>
          <RootNavigator />
        </LanguageProvider>
      </SambayanThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
