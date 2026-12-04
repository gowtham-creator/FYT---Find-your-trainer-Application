import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Linking, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Banner, Button, FadeUp, Icon, KvRow, StickyBar, Ticket, TopBar, Txt } from "../../components";
import type { Session } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, useLayout, usePalette } from "../../theme";

/**
 * S18 Session detail (v3): TopBar with session context (`Class 7 of 48`),
 * perforated Azure Ticket, KvRow details (Trainer, Batch, Room opens, Meet code),
 * Before class prep + info Banner, and StickyBar (`Add to calendar` | `Can't make it`).
 */
export function SessionDetail({ session, embedded }: { session: Session; embedded?: boolean }) {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const cancelBooking = useUiStore((s) => s.cancelBooking);
  const [copied, setCopied] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);

  const online = session.where === "Google Meet";
  const pad = { paddingHorizontal: gutter };
  const topTitle = session.kind === "Batch class" ? session.context.replace(/^MERN batch · /, "").replace(/^class/, "Class") : session.kind;

  const joinMeet = () => {
    if (session.meetCode) {
      void Linking.openURL(`https://meet.google.com/${session.meetCode}`).catch(() => undefined);
    }
  };

  const copyMeetCode = async () => {
    if (!session.meetCode) return;
    await Clipboard.setStringAsync(session.meetCode).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const onCantMakeIt = () => {
    const cancelAndLeave = () => {
      cancelBooking(session.id);
      if (router.canGoBack()) router.back();
      else router.replace("/bookings" as never);
    };
    if (Platform.OS === "web") {
      cancelAndLeave();
      return;
    }
    Alert.alert("Can't make this session?", "Moving or cancelling a booking is free up to 2 hours before it starts.", [
      { text: "Keep booking", style: "cancel" },
      ...(session.courseId
        ? [
            {
              text: "Pick another time",
              onPress: () => router.push(`/book/${session.courseId}` as never),
            },
          ]
        : []),
      { text: "Cancel booking", style: "destructive", onPress: cancelAndLeave },
    ]);
  };

  return (
    <View style={styles.fill}>
      {embedded ? null : <TopBar title={topTitle} />}
      <ScrollView contentContainerStyle={styles.pb}>
        <FadeUp index={0} style={[pad, { paddingTop: embedded ? 20 : 4 }]}>
          <Ticket
            variant="azure"
            top={
              <View>
                <View style={styles.statusRow}>
                  <View style={[styles.dot, { backgroundColor: session.status === "Link ready" ? p.bandLive : p.bandMuted }]} />
                  <Txt variant="caption" tone="bandMuted">
                    {session.day} · {session.status === "Link ready" ? "Meet link ready" : session.status}
                  </Txt>
                </View>
                <View style={styles.timeRow}>
                  <Txt variant="monoTicket" tone="onBand">
                    {session.timeShort}
                  </Txt>
                  <Txt variant="mono" tone="bandMuted" style={styles.period}>
                    {session.period}
                  </Txt>
                </View>
                <Txt variant="h2" tone="onBand" style={styles.title}>
                  {session.title}
                </Txt>
              </View>
            }
            bottom={
              online ? (
                <Button
                  label={session.status === "Requested" ? "Meet link pending" : "Join on Google Meet"}
                  variant="inverse"
                  size="md"
                  icon="video"
                  disabled={session.status === "Requested"}
                  onPress={joinMeet}
                />
              ) : (
                <Txt variant="meta" tone="onBand">
                  In person · {session.where}
                </Txt>
              )
            }
          />
        </FadeUp>

        <FadeUp index={1} style={[pad, styles.kvSection]}>
          <KvRow label="Trainer" right={<Txt variant="body">{session.with}</Txt>} />
          <KvRow label="Batch" right={<Txt variant="body">{session.batchLabel}</Txt>} />
          {session.roomOpens ? <KvRow label="Room opens" right={<Txt variant="mono">{session.roomOpens}</Txt>} /> : null}
          {session.meetCode ? (
            <KvRow
              label="Meet code"
              last
              right={
                <Pressable onPress={copyMeetCode} accessibilityRole="button" accessibilityLabel={`Copy Meet code ${session.meetCode}`} style={styles.copyRow}>
                  <Txt variant="mono">{copied ? "Copied" : session.meetCode}</Txt>
                  <Icon name={copied ? "check" : "copy"} size={16} color={copied ? p.ok : p.ink2} />
                </Pressable>
              }
            />
          ) : (
            <KvRow label="Booking ref" last right={<Txt variant="mono">{session.ref}</Txt>} />
          )}
        </FadeUp>

        <FadeUp index={2} style={pad}>
          <Txt variant="h2" style={styles.prepHead}>
            Before class
          </Txt>
          <Txt variant="body" tone="ink2" style={styles.prepBody}>
            {session.prepNote ?? "Join 10 minutes early so you can test your audio before the session starts."}
          </Txt>
          <Banner tone="info" icon="info" style={styles.banner}>
            {online
              ? "No Meet app needed. The browser on your laptop works"
              : `In person at ${session.where}. Carry a photo ID for the front desk`}
          </Banner>
        </FadeUp>
      </ScrollView>

      <StickyBar
        left={
          <Button
            label={calendarAdded ? "Added to calendar" : "Add to calendar"}
            variant="secondary"
            size="lg"
            onPress={() => setCalendarAdded(true)}
          />
        }
        right={<Button label={"Can't make it"} variant="secondary" size="lg" onPress={onCantMakeIt} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  pb: { paddingBottom: 32 },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  timeRow: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 10 },
  period: { fontSize: 15, lineHeight: 20, fontFamily: font.mono },
  title: { marginTop: 10 },
  kvSection: { marginTop: 20 },
  copyRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  prepHead: { marginTop: 24 },
  prepBody: { marginTop: 6 },
  banner: { marginTop: 16 },
});
