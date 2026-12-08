import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import type { RegistrationModalStatus } from '@/features/auth/components/register-status-modal';
import { useTheme } from '@/hooks/use-theme';

export interface StatusEmblem3DProps {
  status: RegistrationModalStatus;
  active: boolean;
}

/** Generates a smooth, symmetric multi-lobe scalloped seal SVG path. */
function buildScallopedSealPath(
  cx: number,
  cy: number,
  lobes: number,
  meanRadius: number,
  amplitude: number,
  samples = 96
): string {
  const points: string[] = [];
  for (let i = 0; i < samples; i += 1) {
    const theta = (i / samples) * Math.PI * 2 - Math.PI / 2;
    const r = meanRadius + amplitude * Math.cos(lobes * theta);
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${points.join(' ')} Z`;
}

const SEAL_PATH = buildScallopedSealPath(50, 50, 8, 41.5, 4.2);
const SEAL_INNER_HIGHLIGHT = buildScallopedSealPath(50, 49, 8, 37.5, 3.6);

export function StatusEmblem3D({ status, active }: StatusEmblem3DProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const isSuccess = status === 'success';
  const isDark = theme.mode === 'dark';

  const floatY = useSharedValue(0);
  const sealRotate = useSharedValue(0);
  const shakeX = useSharedValue(0);
  const glyphScale = useSharedValue(1);
  const shadowScaleX = useSharedValue(1);
  const shadowOpacity = useSharedValue(0.42);

  useEffect(() => {
    const resetAll = () => {
      cancelAnimation(floatY);
      cancelAnimation(sealRotate);
      cancelAnimation(shakeX);
      cancelAnimation(glyphScale);
      cancelAnimation(shadowScaleX);
      cancelAnimation(shadowOpacity);
    };

    if (!active || reducedMotion) {
      resetAll();
      floatY.set(0);
      sealRotate.set(0);
      shakeX.set(0);
      glyphScale.set(1);
      shadowScaleX.set(1);
      shadowOpacity.set(0.38);
      return;
    }

    // Noticeable levitation + synced dynamic ground shadow
    floatY.set(
      withRepeat(
        withSequence(
          withTiming(-9, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 1000, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      )
    );
    shadowScaleX.set(
      withRepeat(
        withSequence(
          withTiming(0.74, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      )
    );
    shadowOpacity.set(
      withRepeat(
        withSequence(
          withTiming(0.18, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
          withTiming(0.44, { duration: 1000, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      )
    );

    if (isSuccess) {
      shakeX.set(0);
      // Continuous smooth spin of the scalloped seal while the check stays upright
      sealRotate.set(
        withRepeat(
          withTiming(360, { duration: 9000, easing: Easing.linear }),
          -1,
          false
        )
      );
      glyphScale.set(
        withRepeat(
          withSequence(
            withTiming(1.16, { duration: 500, easing: Easing.out(Easing.back(2)) }),
            withTiming(0.95, { duration: 480, easing: Easing.inOut(Easing.sin) }),
            withTiming(1, { duration: 1020, easing: Easing.inOut(Easing.sin) })
          ),
          -1,
          false
        )
      );
    } else {
      // Rhythmic horizontal shake + twist for unsuccessful state
      shakeX.set(
        withRepeat(
          withSequence(
            withTiming(-7, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(7, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(-5, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(5, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(0, { duration: 90, easing: Easing.out(Easing.cubic) }),
            withTiming(0, { duration: 1150 })
          ),
          -1,
          false
        )
      );
      sealRotate.set(
        withRepeat(
          withSequence(
            withTiming(-10, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(10, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(-6, { duration: 80, easing: Easing.inOut(Easing.sin) }),
            withTiming(0, { duration: 140, easing: Easing.out(Easing.cubic) }),
            withTiming(0, { duration: 1180 })
          ),
          -1,
          false
        )
      );
      glyphScale.set(
        withRepeat(
          withSequence(
            withTiming(1.12, { duration: 220, easing: Easing.out(Easing.cubic) }),
            withTiming(1, { duration: 240, easing: Easing.inOut(Easing.sin) }),
            withTiming(1, { duration: 1100 })
          ),
          -1,
          false
        )
      );
    }

    return resetAll;
  }, [
    active,
    floatY,
    glyphScale,
    isSuccess,
    reducedMotion,
    sealRotate,
    shadowOpacity,
    shadowScaleX,
    shakeX,
  ]);

  const wrapperMotionStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }, { translateY: floatY.value }],
  }));

  const sealSpinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${sealRotate.value}deg` }],
  }));

  const glyphMotionStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glyphScale.value }],
  }));

  const shadowStyle = useAnimatedStyle(() => ({
    opacity: shadowOpacity.value,
    transform: [{ scaleX: shadowScaleX.value }],
  }));

  // 3D sculpted scalloped seal colors harmonized with docs/design.md
  const sealTop = isSuccess ? '#BBF7D0' : '#FECACA';
  const sealMid = isSuccess ? '#4ADE80' : '#F87171';
  const sealBottom = isSuccess ? '#16A34A' : '#DC2626';
  const sealEdge = isSuccess ? '#DCFCE7' : '#FEE2E2';
  const glyphColor = '#FFFFFF';

  return (
    <View style={styles.stage}>
      <Animated.View
        style={[
          styles.floorShadow,
          { backgroundColor: isDark ? '#000000' : '#0D0F10' },
          shadowStyle,
        ]}
      />

      <Animated.View style={[styles.badgeWrapper, wrapperMotionStyle]}>
        {/* Rotating 3D scalloped seal */}
        <Animated.View style={[StyleSheet.absoluteFill, styles.centered, sealSpinStyle]}>
          <Svg width={98} height={98} viewBox="0 0 100 100" fill="none">
            <Defs>
              <LinearGradient
                id="seal3dGrad"
                x1="16"
                y1="8"
                x2="84"
                y2="94"
                gradientUnits="userSpaceOnUse">
                <Stop offset="0" stopColor={sealTop} />
                <Stop offset="0.48" stopColor={sealMid} />
                <Stop offset="1" stopColor={sealBottom} />
              </LinearGradient>
            </Defs>

            <Path
              d={SEAL_PATH}
              fill="url(#seal3dGrad)"
              stroke={sealEdge}
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <Path
              d={SEAL_INNER_HIGHLIGHT}
              fill="#FFFFFF"
              fillOpacity="0.14"
            />
          </Svg>
        </Animated.View>

        {/* Upright bold Check / X glyph */}
        <Animated.View style={[styles.centered, glyphMotionStyle]}>
          <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
            {isSuccess ? (
              <Path
                d="M11 23L18.5 30.5L33.5 14.5"
                stroke={glyphColor}
                strokeWidth="5.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <Path
                d="M13.5 13.5L30.5 30.5M30.5 13.5L13.5 30.5"
                stroke={glyphColor}
                strokeWidth="5.2"
                strokeLinecap="round"
              />
            )}
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    width: 112,
    height: 114,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floorShadow: {
    position: 'absolute',
    bottom: 2,
    width: 60,
    height: 10,
    borderRadius: 9999,
  },
  badgeWrapper: {
    width: 98,
    height: 98,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
