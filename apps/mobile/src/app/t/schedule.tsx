import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import {
  Banner,
  FadeUp,
  Hairline,
  LargeTitle,
  Page,
  SectionTitle,
  Segmented,
  Toggle,
  Txt,
} from "../../components";
import { useUiStore } from "../../session/uiStore";
import { font, useColumn, useLayout } from "../../theme";

const MODES = ["Online", "Classroom", "Both"] as const;

/** T04 Trainer Availability: recurring weekly windows, batch overlap alert, and date blocks. */
export default function TrainerScheduleScreen() {
  const { gutter } = useLayout();
  const column = useColumn(720);
  const pad = { paddingHorizontal: gutter };
  const [modeFilter, setModeFilter] = useState<(typeof MODES)[number]>("Both");
  const trainerSlots = useUiStore((s) => s.trainerSlots);
  const toggleTrainerSlot = useUiStore((s) => s.toggleTrainerSlot);
  const trainerOverrides = useUiStore((s) => s.trainerOverrides);
  const addTrainerOverride = useUiStore((s) => s.addTrainerOverride);
  const removeTrainerOverride = useUiStore((s) => s.removeTrainerOverride);

  const visibleSlots = trainerSlots.filter((slot) => modeFilter === "Both" || slot.mode === modeFilter || slot.mode === "Both");

  const addQuickBlock = () => {
    const label = "Sun 29 Nov · 10:00 am";
    if (!trainerOverrides.some((o) => o.dateTimeLabel === label)) {
      addTrainerOverride(label, "Blocked, Personal leave override");
    }
  };

  return (
    <Page>
      <LargeTitle
        title="Availability"
        actions={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Block off a date"
            onPress={addQuickBlock}
            hitSlop={10}
          >
            <Txt variant="label" tone="accent">
              + Block off
            </Txt>
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={[column, styles.pb]}>
        <FadeUp index={0} style={pad}>
          <Segmented options={MODES} value={modeFilter} onChange={setModeFilter} />
        </FadeUp>

        <FadeUp index={1} style={[pad, styles.mt14]}>
          <Banner tone="bad" icon="info">
            Thu 19 Nov, 7:00 pm overlaps with your MERN batch. 1-on-1 demo slots are paused at that hour.
          </Banner>
        </FadeUp>

        <FadeUp index={2}>
          <SectionTitle title="Weekly recurring slots" />
          <Hairline />
          {visibleSlots.map((slot, i) => (
            <View key={slot.id}>
              <View style={[styles.slotRow, pad]}>
                <View style={styles.flex}>
                  <Txt variant="label">{slot.daysLabel}</Txt>
                  <Txt variant="meta" tone="ink2">
                    {slot.windowLabel}
                  </Txt>
                  <Txt variant="caption" tone="ink3" style={styles.regular}>
                    {slot.modeLabel}
                  </Txt>
                </View>
                <Toggle label={`${slot.daysLabel} availability`} value={slot.enabled} onChange={() => toggleTrainerSlot(slot.id)} />
              </View>
              {i < visibleSlots.length - 1 ? <Hairline inset={gutter} /> : null}
            </View>
          ))}
          <Hairline />
        </FadeUp>

        <FadeUp index={3}>
          <SectionTitle title="Date overrides" />
          <Hairline />
          {trainerOverrides.length === 0 ? (
            <Txt variant="meta" tone="ink3" style={[pad, styles.emptyText]}>
              No date overrides active.
            </Txt>
          ) : (
            trainerOverrides.map((ov, i) => (
              <View key={ov.id}>
                <View style={[styles.slotRow, pad]}>
                  <View style={styles.flex}>
                    <Txt variant="label">{ov.dateTimeLabel}</Txt>
                    <Txt variant="caption" tone="ink3" style={styles.regular}>
                      {ov.reasonLabel}
                    </Txt>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remove block for ${ov.dateTimeLabel}`}
                    onPress={() => removeTrainerOverride(ov.id)}
                    hitSlop={10}
                  >
                    <Txt variant="label" tone="accent">
                      Remove
                    </Txt>
                  </Pressable>
                </View>
                {i < trainerOverrides.length - 1 ? <Hairline inset={gutter} /> : null}
              </View>
            ))
          )}
          <Hairline />
        </FadeUp>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0, gap: 2 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 110 },
  mt14: { marginTop: 14 },
  slotRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 14, gap: 12 },
  emptyText: { paddingVertical: 16 },
});
