import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FytLogo, Txt } from "../components";
import { usePalette } from "../theme";

/**
 * S01 Splash / boot: waits for auth, config/public and the user doc.
 * White surface with the stacked Converge logo and a subtle loading indicator
 * after 600 ms.
 */
export default function Splash() {
  const p = usePalette();
  const dark = useColorScheme() === "dark";
  const insets = useSafeAreaInsets();
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSlow(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={[styles.wrap, { backgroundColor: p.surface, paddingBottom: Math.max(insets.bottom, 24) }]}>
      <StatusBar style={dark ? "light" : "dark"} />
      <View style={styles.center}>
        <FytLogo layout="stacked" height={96} />
      </View>
      <View style={styles.spin}>{slow ? <ActivityIndicator color={p.accent} accessibilityLabel="Loading" /> : null}</View>
      <Txt variant="caption" tone="ink3" style={styles.tagline}>
        Demo classes from Hyderabad institutes
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: "center", justifyContent: "space-between", paddingTop: 64 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 40 },
  spin: { position: "absolute", bottom: 112, height: 32 },
  tagline: { paddingBottom: 24, textAlign: "center" },
});
