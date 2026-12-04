import { GlassIconButton } from "./Glass";
import { IconButton } from "./kit";
import { useUiStore, type AppearancePref } from "../session/uiStore";
import { usePalette } from "../theme";

const ORDER: readonly AppearancePref[] = ["System", "Light", "Dark"];

export function appearanceIconFor(pref: AppearancePref): "theme-system" | "sun" | "moon" {
  if (pref === "Dark") return "moon";
  if (pref === "Light") return "sun";
  return "theme-system";
}

/** Quick accessible theme switcher button cycling System -> Light -> Dark. */
export function ThemeToggleButton({ glass = false }: { glass?: boolean }) {
  const p = usePalette();
  const appearance = useUiStore((s) => s.appearance);
  const setAppearance = useUiStore((s) => s.setAppearance);
  const next = ORDER[(ORDER.indexOf(appearance) + 1) % ORDER.length];
  const iconName = appearanceIconFor(appearance);
  const label = `Appearance: ${appearance}. Tap to switch to ${next}`;

  const onPress = () => setAppearance(next);

  if (glass) {
    return <GlassIconButton name={iconName} label={label} onPress={onPress} />;
  }
  return <IconButton name={iconName} label={label} onPress={onPress} color={p.ink} />;
}
