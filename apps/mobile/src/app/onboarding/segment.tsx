import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import type { Segment } from "@fyt/domain";
import { backend, BackendError } from "../../backend";
import { Button, Icon, PressScale, RadioDot, Screen, Txt, type IconName } from "../../components";
import { messageFor } from "../../lib/messages";
import { ROUTES } from "../../session/state";
import { useSessionStore } from "../../session/store";
import { radius, usePalette } from "../../theme";

const OPTIONS: { segment: Segment; title: string; body: string; icon: IconName }[] = [
  {
    segment: "student",
    title: "Student or fresher",
    body: "Full courses with placement help, weekday evening and weekend batches",
    icon: "book-open",
  },
  {
    segment: "corporate",
    title: "Working professional",
    body: "Short upskilling batches, weekend slots and 1-on-1 mentor calls",
    icon: "briefcase",
  },
];

/** S05 Who's learning: step 1 of 2. */
export default function SegmentPicker() {
  const p = usePalette();
  const current = useSessionStore((s) => s.userDoc?.segment ?? null);
  const router = useRouter();
  const [selected, setSelected] = useState<Segment>(current ?? "student");

  const save = useMutation({
    mutationFn: (segment: Segment) => backend().saveProfile({ step: "segment", segment }),
    onSuccess: () => router.replace(ROUTES.details as never),
  });

  return (
    <Screen footer={<Button label="Continue" onPress={() => save.mutate(selected)} loading={save.isPending} />}>
      <View style={styles.head}>
        <Txt variant="caption" tone="ink3">
          1 of 2 · Your role
        </Txt>
        <Txt variant="h1" accessibilityRole="header">
          Which describes you
        </Txt>
        <Txt variant="body" tone="ink2">
          This decides which batches and timings you see first. You can change it later in Profile.
        </Txt>
      </View>
      <View style={styles.cards}>
        {OPTIONS.map((o) => {
          const on = selected === o.segment;
          return (
            <PressScale
              key={o.segment}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              disabled={save.isPending}
              onPress={() => setSelected(o.segment)}
              style={[
                styles.card,
                {
                  backgroundColor: p.surface,
                  borderColor: on ? p.accent : p.line,
                  borderWidth: on ? 1.5 : 1,
                },
              ]}
            >
              <Icon name={o.icon} size={24} color={on ? p.accent : p.ink2} />
              <View style={styles.text}>
                <Txt variant="h3">{o.title}</Txt>
                <Txt variant="meta" tone="ink2">
                  {o.body}
                </Txt>
              </View>
              <RadioDot selected={on} />
            </PressScale>
          );
        })}
      </View>
      {save.error ? (
        <Txt variant="caption" tone="bad">
          {messageFor(save.error instanceof BackendError ? save.error.code : undefined)}
        </Txt>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: 6, paddingTop: 16, paddingBottom: 12 },
  cards: { gap: 12 },
  card: { flexDirection: "row", alignItems: "flex-start", gap: 14, padding: 18, borderRadius: radius.r14 },
  text: { flex: 1, gap: 2 },
});
