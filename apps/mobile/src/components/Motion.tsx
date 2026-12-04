/**
 * Motion primitives (docs/MOBILE-DESIGN.md §6). Everything runs on the UI
 * thread and animates only transform and opacity. Reduce Motion turns
 * entrances into short fades and drops scale and translation.
 */
import { useEffect, type ReactNode } from "react";
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring, withTiming } from "react-native-reanimated";
import { dur, ease, RISE, spring, STAGGER, STAGGER_MAX } from "../theme/motion";

/** Fades content up 8 pt once on mount. `index` staggers siblings 40 ms apart (max 6). */
export function FadeUp({ children, index = 0, delay = 0, style, rise = RISE }: { children: ReactNode; index?: number; delay?: number; style?: StyleProp<ViewStyle>; rise?: number }) {
  const reduced = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    const wait = delay + Math.min(index, STAGGER_MAX) * STAGGER;
    t.value = withDelay(reduced ? 0 : wait, withTiming(1, { duration: reduced ? 120 : dur.base, easing: ease.enter }));
  }, [delay, index, reduced, t]);
  const a = useAnimatedStyle(() => ({ opacity: t.value, transform: [{ translateY: reduced ? 0 : (1 - t.value) * rise }] }));
  return <Animated.View style={[style, a]}>{children}</Animated.View>;
}

/** Directional sliding entrance for horizontal cards, banners, and sheet sections. */
export function SlideIn({
  children,
  from = "right",
  distance = 20,
  index = 0,
  style,
}: {
  children: ReactNode;
  from?: "left" | "right" | "up" | "down";
  distance?: number;
  index?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    const wait = Math.min(index, STAGGER_MAX) * STAGGER;
    progress.value = withDelay(
      reduced ? 0 : wait,
      withSpring(1, { damping: 18, stiffness: 190 }),
    );
  }, [index, progress, reduced]);

  const anim = useAnimatedStyle(() => {
    if (reduced) return { opacity: progress.value };
    const delta = (1 - progress.value) * distance;
    const x = from === "right" ? delta : from === "left" ? -delta : 0;
    const y = from === "down" ? delta : from === "up" ? -delta : 0;
    return {
      opacity: progress.value,
      transform: [{ translateX: x }, { translateY: y }],
    };
  });

  return <Animated.View style={[style, anim]}>{children}</Animated.View>;
}

const APressable = Animated.createAnimatedComponent(Pressable);

/**
 * Pressable with the app's press feedback: scale to 0.97 (controls) or 0.985
 * (rows and panels) in 90 ms, released on a no-overshoot spring.
 */
export function PressScale({
  children,
  scaleTo = 0.97,
  style,
  accessibilityRole,
  accessibilityLabel,
  ...rest
}: Omit<PressableProps, "style"> & { scaleTo?: number; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const reduced = useReducedMotion();
  const s = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  const resolvedRole = accessibilityRole ?? (rest.onPress ? "button" : undefined);
  return (
    <APressable
      {...rest}
      accessibilityRole={resolvedRole}
      accessibilityLabel={accessibilityLabel}
      onPressIn={(e) => {
        if (!reduced) s.set(withTiming(scaleTo, { duration: dur.instant, easing: ease.standard }));
        rest.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        s.set(withSpring(1, spring.press));
        rest.onPressOut?.(e);
      }}
      style={[style, a]}
    >
      {children}
    </APressable>
  );
}
