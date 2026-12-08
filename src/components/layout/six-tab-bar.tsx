import { useEffect, useRef, useState } from 'react';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { type LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { SambayanIcons } from '@/constants/icons';
import { SambayanPalette } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const TAB_ICONS = {
  '(home)': SambayanIcons.navHome,
  services: SambayanIcons.navServices,
  explore: SambayanIcons.navExplore,
  announcements: SambayanIcons.navAnnouncements,
  reports: SambayanIcons.navReports,
  profile: SambayanIcons.navProfile,
} as const;

const DOCK_INNER_PADDING = 6;
const INDICATOR_HEIGHT = 48;

const SPRING_CONFIG = {
  damping: 22,
  stiffness: 260,
  mass: 0.75,
};

interface AnimatedTabButtonProps {
  routeName: string;
  accessibilityLabel: string;
  isFocused: boolean;
  activeTint: string;
  inactiveTint: string;
  reducedMotion: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

function AnimatedTabButton({
  routeName,
  accessibilityLabel,
  isFocused,
  activeTint,
  inactiveTint,
  reducedMotion,
  onPress,
  onLongPress,
}: AnimatedTabButtonProps) {
  const theme = useTheme();
  const pressScale = useSharedValue(1);
  const IconComponent =
    TAB_ICONS[routeName as keyof typeof TAB_ICONS] ?? SambayanIcons.navHome;

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const handlePressIn = () => {
    if (reducedMotion) return;
    pressScale.set(withSpring(0.9, SPRING_CONFIG));
  };

  const handlePressOut = () => {
    if (reducedMotion) return;
    pressScale.set(withSpring(1, SPRING_CONFIG));
  };

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={styles.tabItem}>
      <Animated.View style={animatedIconStyle}>
        <IconComponent
          size={theme.iconography.navSize}
          strokeWidth={
            isFocused
              ? theme.iconography.navActiveStroke
              : theme.iconography.navInactiveStroke
          }
          color={isFocused ? activeTint : inactiveTint}
        />
      </Animated.View>
    </Pressable>
  );
}

export function SixTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const [trackWidth, setTrackWidth] = useState(0);
  const hasInitializedIndicatorRef = useRef(false);
  const indicatorTranslateX = useSharedValue(0);

  const tabCount = state.routes.length;
  const slotWidth = trackWidth > 0 && tabCount > 0 ? trackWidth / tabCount : 0;
  const indicatorSize = slotWidth > 0 ? Math.min(slotWidth, INDICATOR_HEIGHT) : 0;
  const indicatorOffset = slotWidth > 0 ? (slotWidth - indicatorSize) / 2 : 0;

  useEffect(() => {
    if (slotWidth <= 0) return;

    const targetX = state.index * slotWidth;
    if (!hasInitializedIndicatorRef.current || reducedMotion) {
      hasInitializedIndicatorRef.current = true;
      indicatorTranslateX.set(withTiming(targetX, { duration: 0 }));
      return;
    }

    indicatorTranslateX.set(withSpring(targetX, SPRING_CONFIG));
  }, [indicatorTranslateX, reducedMotion, slotWidth, state.index]);

  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorTranslateX.value }],
  }));

  const handleTrackLayout = (event: LayoutChangeEvent) => {
    const nextWidth = event.nativeEvent.layout.width;
    if (nextWidth > 0 && nextWidth !== trackWidth) {
      setTrackWidth(nextWidth);
    }
  };

  const isLight = theme.mode === 'light';
  const dockBackground = isLight
    ? theme.colors.surface.level1
    : theme.colors.surface.dock;
  const dockBorder = isLight
    ? theme.colors.border.hairline
    : theme.colors.border.subtle;

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        {
          paddingBottom:
            Math.max(insets.bottom, theme.spacing.md) + theme.spacing.sm,
        },
      ]}>
      <View
        role="tablist"
        style={[
          styles.dock,
          isLight && styles.dockLightElevation,
          {
            backgroundColor: dockBackground,
            borderColor: dockBorder,
          },
        ]}>
        <View style={styles.track} onLayout={handleTrackLayout}>
          {slotWidth > 0 ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.activeIndicator,
                {
                  width: indicatorSize,
                  height: indicatorSize,
                  left: indicatorOffset,
                  top: (INDICATOR_HEIGHT - indicatorSize) / 2,
                  backgroundColor: theme.colors.green.accent,
                },
                indicatorAnimatedStyle,
              ]}
            />
          ) : null}

          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label =
              typeof options.tabBarLabel === 'string'
                ? options.tabBarLabel
                : (options.title ?? route.name);
            const isFocused = state.index === index;

            const onPress = () => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            };

            const onLongPress = () => {
              emitter.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <AnimatedTabButton
                key={route.key}
                routeName={route.name}
                accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
                isFocused={isFocused}
                activeTint={theme.colors.green.onAccent}
                inactiveTint={theme.colors.ink.secondary}
                reducedMotion={reducedMotion}
                onPress={onPress}
                onLongPress={onLongPress}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingHorizontal: SambayanPalette.spacing.xl,
  },
  dock: {
    width: '100%',
    maxWidth: 420,
    borderRadius: SambayanPalette.radii.pill,
    borderWidth: 1,
    padding: DOCK_INNER_PADDING,
  },
  dockLightElevation: {
    elevation: 6,
    shadowColor: SambayanPalette.light.ink.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
  },
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: INDICATOR_HEIGHT,
    borderRadius: SambayanPalette.radii.pill,
  },
  tabItem: {
    flex: 1,
    height: INDICATOR_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
