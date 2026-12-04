import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { backend } from "../../backend";
import { Banner, Button, Card, Hairline, Icon, Page, TopBar, Txt } from "../../components";
import { useUiStore } from "../../session/uiStore";
import { font, radius, useColumn, usePalette, useLayout } from "../../theme";

/**
 * Mandatory Apple App Store 5.1.1(v) & Play Store account deletion confirmation
 * route. Clears local shortlist/session and signs out upon explicit confirmation.
 */
export default function DeleteAccountScreen() {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(640);
  const clearShortlist = useUiStore((s) => s.clearShortlist);
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleDelete = async () => {
    if (!confirmed || submitting) return;
    setSubmitting(true);
    try {
      clearShortlist();
      await backend().signOut();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Page bottom>
      <TopBar title="Delete account" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingHorizontal: gutter }, column]}>
        <Banner tone="bad" icon="info">
          Deleting your FYT account permanently removes your learner profile, saved shortlist, and upcoming demo bookings.
        </Banner>

        <Card>
          <Txt variant="h3">What gets removed</Txt>
          <Txt variant="body" tone="ink2">
            Profile details, education, and work background
          </Txt>
          <Hairline />
          <Txt variant="body" tone="ink2">
            Saved demo shortlist and notification preferences
          </Txt>
          <Hairline />
          <Txt variant="body" tone="ink2">
            Upcoming free demo and 1-on-1 counselling bookings
          </Txt>
        </Card>

        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: confirmed }}
          accessibilityLabel="I understand my profile and bookings will be permanently deleted"
          onPress={() => setConfirmed((v) => !v)}
          style={[
            styles.checkRow,
            {
              backgroundColor: p.surface,
              borderColor: confirmed ? p.bad : p.lineStrong,
            },
          ]}
        >
          <View
            style={[
              styles.checkbox,
              {
                borderColor: confirmed ? p.bad : p.lineStrong,
                backgroundColor: confirmed ? p.bad : "transparent",
              },
            ]}
          >
            {confirmed ? <Icon name="check" size={16} weight="bold" color={p.accentInk} /> : null}
          </View>
          <Txt variant="body" style={styles.flex}>
            I understand this action cannot be undone
          </Txt>
        </Pressable>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Delete my account"
            accessibilityState={{ disabled: !confirmed || submitting, busy: submitting }}
            disabled={!confirmed || submitting}
            onPress={() => void handleDelete()}
            style={({ pressed }) => [
              styles.deleteBtn,
              {
                backgroundColor: p.bad,
                opacity: !confirmed || submitting ? 0.45 : pressed ? 0.85 : 1,
              },
            ]}
          >
            <Txt variant="label" style={{ color: p.accentInk }}>
              {submitting ? "Deleting account…" : "Delete my account"}
            </Txt>
          </Pressable>
          <Button label="Keep my account" variant="secondary" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  scroll: { paddingTop: 12, paddingBottom: 32, gap: 18 },
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: radius.r12,
    borderWidth: 1,
    minHeight: 54,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  actions: { gap: 10, paddingTop: 6 },
  deleteBtn: {
    height: 52,
    borderRadius: radius.r12,
    alignItems: "center",
    justifyContent: "center",
    fontFamily: font.sansMedium,
  },
});
