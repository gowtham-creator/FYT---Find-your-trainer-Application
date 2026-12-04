import { forwardRef, useState, type ComponentRef, type ReactNode } from "react";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";
import { font, radius, usePalette } from "../theme";
import { Txt } from "./Txt";

interface Props extends TextInputProps {
  label: string;
  error?: string | null;
  hint?: string;
  prefix?: ReactNode;
  mono?: boolean;
}

/** Label above, sunken fill, error below. The focus ring is azure. */
export const TextField = forwardRef<ComponentRef<typeof TextInput>, Props>(function TextField({ label, error, hint, prefix, mono, style, onFocus, onBlur, ...rest }, ref) {
  const p = usePalette();
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.wrap}>
      <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
        {label}
      </Txt>
      <View
        style={[
          styles.box,
          { backgroundColor: p.surface, borderColor: error ? p.bad : focused ? p.accent : p.lineField, borderWidth: focused || error ? 1.5 : 1 },
        ]}
      >
        {prefix}
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          placeholderTextColor={p.ink3}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[styles.input, { color: p.ink, fontFamily: mono ? font.mono : font.sans }, style]}
          {...rest}
        />
      </View>
      {error ? (
        <Txt variant="caption" tone="bad" accessibilityLiveRegion="polite">
          {error}
        </Txt>
      ) : hint ? (
        <Txt variant="caption" tone="ink3">
          {hint}
        </Txt>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  box: { minHeight: 52, borderRadius: radius.control, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, gap: 10 },
  input: { flex: 1, fontSize: 16, lineHeight: 22, includeFontPadding: false, paddingVertical: 14 },
});
