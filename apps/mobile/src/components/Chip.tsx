import { StyleSheet } from "react-native";
import { font, radius, usePalette } from "../theme";
import { Icon } from "./Icon";
import { PressScale } from "./Motion";
import { Txt } from "./Txt";

/** Selectable filter chip (v3: solid ink fill when active with check icon). */
export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const p = usePalette();
  return (
    <PressScale
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={6}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? p.ink : p.surface,
          borderColor: selected ? p.ink : p.lineStrong,
        },
      ]}
    >
      {selected ? <Icon name="check" size={16} weight="bold" color={p.onInk} /> : null}
      <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: selected ? p.onInk : p.ink2 }}>
        {label}
      </Txt>
    </PressScale>
  );
}

const styles = StyleSheet.create({
  chip: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 34, paddingVertical: 6, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1 },
});
