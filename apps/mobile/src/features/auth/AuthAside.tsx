import { StyleSheet, View } from "react-native";
import { FadeUp, Icon, Kicker, RailItem, Txt } from "../../components";
import { OPEN_DEMOS } from "../../fixtures";
import { usePalette } from "../../theme";

/** "Demos with seats this week": uses the v3 TimeRail on sign-in before an account exists. */
export function OpenDemos({ title = true }: { title?: boolean }) {
  return (
    <View style={styles.wrap}>
      {title ? <Kicker>Demos with seats this week</Kicker> : null}
      <View style={styles.rail}>
        {OPEN_DEMOS.map((d, i) => (
          <FadeUp key={d.title} index={i + 2}>
            <RailItem time={d.time} sub={d.when} first={i === 0} last={i === OPEN_DEMOS.length - 1} insetPadding={false}>
              <Txt variant="label">{d.title}</Txt>
              <Txt variant="meta" tone="ink2" numberOfLines={2}>
                {d.who}
              </Txt>
            </RailItem>
          </FadeUp>
        ))}
      </View>
    </View>
  );
}

/** What happens after the code: the real next steps, so the wait for an SMS has context. */
export function NextSteps({ step }: { step: 1 | 2 }) {
  const p = usePalette();
  const steps = [
    ["Confirm your number", "One code, no password."],
    ["Tell us where you are", "Student or working, and your area, so batch timings make sense."],
    ["Book a free demo", "Pick a trainer and a time. The Meet link arrives in the app."],
  ];
  return (
    <View style={styles.wrap}>
      <Kicker>What happens next</Kicker>
      {steps.map(([t, d], i) => {
        const done = i < step - 1;
        const now = i === step - 1;
        return (
          <FadeUp key={t} index={i + 1} style={styles.step}>
            <View style={[styles.num, { backgroundColor: now ? p.accent : done ? p.accentSoft : "transparent", borderColor: now ? p.accent : p.lineStrong }]}>
              {done ? <Icon name="check" size={16} weight="bold" color={p.onAccentSoft} /> : <Txt variant="mono" style={{ color: now ? p.accentInk : p.ink2 }}>{String(i + 1)}</Txt>}
            </View>
            <View style={styles.flex}>
              <Txt variant="label" tone={now ? "ink" : "ink2"}>
                {t}
              </Txt>
              <Txt variant="meta" tone="ink3">
                {d}
              </Txt>
            </View>
          </FadeUp>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  rail: { paddingTop: 2 },
  flex: { flex: 1, minWidth: 0, gap: 2 },
  step: { flexDirection: "row", gap: 14, alignItems: "flex-start", paddingVertical: 6 },
  num: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, alignItems: "center", justifyContent: "center" },
});
