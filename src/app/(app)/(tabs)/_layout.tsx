import { Tabs } from 'expo-router/js-tabs';
import { StatusBar } from 'expo-status-bar';
import { useReducedMotion } from 'react-native-reanimated';

import { SixTabBar } from '@/components/layout/six-tab-bar';
import { navigationCopy } from '@/constants/copy/navigation';
import { useLanguage } from '@/hooks/use-language';
import { useTheme } from '@/hooks/use-theme';

export default function MainTabsLayout() {
  const { language } = useLanguage();
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const tabLabels = navigationCopy[language].tabs;

  return (
    <>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
      <Tabs
        tabBar={(props) => <SixTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          animation: reducedMotion ? 'none' : 'shift',
        }}>
        <Tabs.Screen name="(home)" options={{ title: tabLabels.home }} />
        <Tabs.Screen name="services" options={{ title: tabLabels.services }} />
        <Tabs.Screen name="explore" options={{ title: tabLabels.explore }} />
        <Tabs.Screen name="announcements" options={{ title: tabLabels.announcements }} />
        <Tabs.Screen name="reports" options={{ title: tabLabels.reports }} />
        <Tabs.Screen name="profile" options={{ title: tabLabels.profile }} />
      </Tabs>
    </>
  );
}
