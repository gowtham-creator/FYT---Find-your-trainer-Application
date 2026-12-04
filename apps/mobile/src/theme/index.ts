import { useColorScheme, useWindowDimensions } from "react-native";
import { useUiStore } from "../session/uiStore";
import { computeLayout, type Layout } from "./responsive";
import { dark, light, type Palette } from "./tokens";

export * from "./fonts";
export * from "./motion";
export * from "./responsive";
export * from "./tokens";
export * from "./typography";

/** The active palette, following the user's Appearance setting (System / Light / Dark). */
export function usePalette(): Palette {
  const sys = useColorScheme();
  const pref = useUiStore((s) => s.appearance);
  const darkActive = pref === "Dark" || (pref === "System" && sys === "dark");
  return darkActive ? dark : light;
}

/**
 * Style for a single reading column. On a wide landscape window it fills the
 * leading pane so no input or text runs through the centre fold; otherwise it
 * is centred and capped at `max`.
 */
export function useColumn(max: number) {
  const { width, height, split, leadWidth } = useLayout();
  if (split && width > height) return { width: leadWidth, alignSelf: "flex-start" as const };
  return { width: "100%" as const, maxWidth: max, alignSelf: "center" as const };
}

/** Width-based layout, re-read on every resize (fold, rotate, Split View). */
export function useLayout(): Layout {
  const { width, height } = useWindowDimensions();
  return computeLayout(width, height);
}

/**
 * Two side-by-side panes for pushed screens (course, pick a time, confirmed,
 * sign-in): only on a wide landscape window such as the iPhone Duo inner
 * display, where each half is phone-shaped and the fold runs down the middle.
 */
export function useTwoPane(): boolean {
  const { split, width, height } = useLayout();
  return split && width > height;
}
