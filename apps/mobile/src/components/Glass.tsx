import { BlurView } from "expo-blur";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import type { Tabs } from "expo-router";
import type { ComponentProps, ReactNode } from "react";
import { Platform, Pressable, StyleSheet, View, type ViewStyle } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  type SharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { computeDockMetrics, font, glassSurfaces, radius, useLayout, usePalette } from "../theme";
import { Icon, type IconName } from "./Icon";
import { Txt } from "./Txt";

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>["tabBar"]>>[0];

/** Circular 44x44 frosted Liquid Glass action button used over hero photos and headers. */
export function GlassIconButton({
  name,
  label,
  onPress,
  color,
  weight = "regular",
  style,
}: {
  name: IconName;
  label: string;
  onPress?: () => void;
  color?: string;
  weight?: "regular" | "fill" | "bold";
  style?: ViewStyle;
}) {
  const p = usePalette();
  const isDark = p.paper === "#0B0F19";
  const glass = isDark ? glassSurfaces.dark : glassSurfaces.light;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.circleBtn,
        { borderColor: glass.dockBorder, opacity: pressed ? 0.78 : 1 },
        style,
      ]}
    >
      <BlurView intensity={isDark ? 32 : 42} tint={isDark ? "dark" : "light"} style={StyleSheet.absoluteFill} />
      <LinearGradient colors={glass.iconBtn} style={StyleSheet.absoluteFill} />
      <Icon name={name} size={22} weight={weight} color={color ?? p.ink} />
    </Pressable>
  );
}

export { computeDockMetrics } from "../theme";

/** Floating frosted Liquid Glass bottom dock synchronized with FYT Figma capsule TabBars. */
export function FloatingGlassDock({ state, descriptors, emitter, navigateToTab, insets: tabInsets }: TabBarProps) {
  const p = usePalette();
  const { width } = useLayout();
  const safeInsets = useSafeAreaInsets();
  const insets = tabInsets ?? safeInsets;
  const isDark = p.paper === "#0B0F19";
  const glass = isDark ? glassSurfaces.dark : glassSurfaces.light;
  const bottomOffset = Math.max(insets.bottom, 12);
  const dockMetrics = computeDockMetrics(width, Platform.OS);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.dockWrap,
        { bottom: bottomOffset, left: dockMetrics.horizontalMargin, right: dockMetrics.horizontalMargin },
      ]}
    >
      <View
        style={[
          styles.dock,
          { maxWidth: dockMetrics.maxWidth, borderColor: glass.dockBorder, shadowColor: p.shadow },
        ]}
      >
        <BlurView intensity={isDark ? 36 : 45} tint={isDark ? "dark" : "light"} style={StyleSheet.absoluteFill} />
        <LinearGradient colors={glass.dock} style={StyleSheet.absoluteFill} />
        <View style={[styles.dockRow, { paddingHorizontal: width < 360 ? 4 : 8, gap: width < 360 ? 2 : 4 }]}>
          {state.routes.map((route, index) => {
            const descriptor = descriptors[route.key];
            const options = descriptor?.options ?? {};
            const focused = state.index === index;
            const rawLabel = options.tabBarLabel ?? options.title ?? route.name;
            const label = typeof rawLabel === "string" ? rawLabel : route.name;
            const color = focused ? p.accent : p.ink2;

            const onPress = () => {
              const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
              if (!focused && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            };

            return (
              <Pressable
                key={route.key}
                accessibilityRole="tab"
                accessibilityState={focused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
                onPress={onPress}
                onLongPress={() => emitter.emit({ type: "tabLongPress", target: route.key })}
                style={[
                  styles.tabItem,
                  { minHeight: dockMetrics.tabMinHeight, paddingHorizontal: width < 360 ? 2 : 4 },
                  focused && { backgroundColor: glass.activeTabPill },
                ]}
              >
                {options.tabBarIcon
                  ? options.tabBarIcon({ focused, color, size: 22 })
                  : null}
                <Txt
                  variant="tab"
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.25}
                  style={{
                    color,
                    fontFamily: focused ? font.sansSemi : font.sansMedium,
                    fontSize: 12,
                    lineHeight: 16,
                  }}
                >
                  {label}
                </Txt>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

/**
 * Edge-to-edge top hero photograph with dark gradient scrim + floating glass chrome
 * before a rising alabaster sheet. Supports optional `scrollY` for vertical parallax
 * & overscroll zoom when connected to an Animated.ScrollView.
 */
export function HeroPhotoHeader({
  source,
  alt,
  height = 200,
  leftAction,
  rightActions,
  badge,
  scrollY,
}: {
  source: ImageSource;
  alt: string;
  height?: number;
  leftAction?: ReactNode;
  rightActions?: ReactNode;
  badge?: string;
  scrollY?: SharedValue<number>;
}) {
  const p = usePalette();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const isDark = p.paper === "#0B0F19";
  const glass = isDark ? glassSurfaces.dark : glassSurfaces.light;
  const totalHeight = height + insets.top;

  const imgMotion = useAnimatedStyle(() => {
    if (!scrollY || reduced) return {};
    const y = scrollY.value;
    const scale = interpolate(y, [-80, 0, 120], [1.14, 1, 1], Extrapolation.CLAMP);
    const translateY = interpolate(y, [-80, 0, 140], [16, 0, -28], Extrapolation.CLAMP);
    const opacity = interpolate(y, [0, 140], [1, 0.72], Extrapolation.CLAMP);
    return { opacity, transform: [{ translateY }, { scale }] };
  });

  return (
    <View style={[styles.heroBox, { height: totalHeight }]}>
      <Animated.View style={[StyleSheet.absoluteFill, imgMotion]}>
        <Image source={source} accessibilityLabel={alt} contentFit="cover" transition={220} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <LinearGradient
        colors={["rgba(15,27,61,0.58)", "rgba(15,27,61,0.14)", "rgba(15,27,61,0.34)"]}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.heroNav, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <View style={styles.heroNavSide}>{leftAction}</View>
        {badge ? (
          <View style={[styles.heroBadge, { backgroundColor: glass.clearBadge, borderColor: "rgba(255,255,255,0.62)" }]}>
            <Txt variant="micro" style={{ color: "#FFFFFF" }}>
              {badge}
            </Txt>
          </View>
        ) : null}
        <View style={[styles.heroNavSide, styles.heroNavRight]}>{rightActions}</View>
      </View>
      <View style={[styles.sheetCap, { backgroundColor: p.paper }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0F1B3D",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 3,
  },
  dockWrap: {
    position: "absolute",
    left: 16,
    right: 16,
    alignItems: "center",
  },
  dock: {
    width: "100%",
    maxWidth: 440,
    minHeight: 64,
    borderRadius: 32,
    borderWidth: 1,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 6,
  },
  dockRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    gap: 4,
  },
  tabItem: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 6,
    borderRadius: radius.r24,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  heroBox: {
    width: "100%",
    position: "relative",
    overflow: "hidden",
  },
  heroNav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  heroNavSide: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minWidth: 44,
  },
  heroNavRight: {
    justifyContent: "flex-end",
  },
  heroBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  sheetCap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -1,
    height: 28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
});
