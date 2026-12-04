import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import {
  Button,
  Card,
  FadeUp,
  GlassIconButton,
  Icon,
  LiveDot,
  Page,
  RailItem,
  SectionTitle,
  Ticket,
  Txt,
} from "../../components";
import { TRAINER_SCHEDULE_RAIL } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, useColumn, useLayout, usePalette } from "../../theme";

/** T02 Trainer Home: active class ticket with Start Google Meet, 1-on-1 demos rail, and prep notes. */
export default function TrainerHomeScreen() {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(720);
  const pad = { paddingHorizontal: gutter };
  const unreadCount = useUiStore((s) => 4 - s.readNotificationIds.length);
  const [prepUploaded, setPrepUploaded] = useState(false);

  const launchMeet = () => {
    if (Platform.OS === "web") return;
    Alert.alert("Meet link active", "Google Meet room opened for 18 confirmed learners.");
  };

  return (
    <Page>
      <ScrollView contentContainerStyle={[column, styles.pb]}>
        <FadeUp index={0} style={[pad, styles.topRow]}>
          <View style={styles.flex}>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              Priya Raman · Vidyarth
            </Txt>
            <Txt variant="h1" accessibilityRole="header">
              Tuesday 17 Nov
            </Txt>
          </View>
          <View>
            <GlassIconButton name="bell" label="Notifications" onPress={() => router.push("/notifications" as never)} />
            {unreadCount > 0 ? <View style={[styles.dot, { backgroundColor: p.accent, borderColor: p.paper }]} /> : null}
          </View>
        </FadeUp>

        <FadeUp index={0} style={pad}>
          <Ticket
            variant="azure"
            top={
              <View>
                <View style={styles.kicker}>
                  <LiveDot color={p.bandLive} />
                  <Txt variant="caption" tone="bandMuted">
                    Up next · 18 of 22 learners confirmed
                  </Txt>
                </View>
                <View style={styles.when}>
                  <Txt variant="monoTicket" tone="onBand">
                    7:00
                  </Txt>
                  <Txt variant="mono" tone="bandMuted" style={styles.period}>
                    pm to 8:30
                  </Txt>
                </View>
                <Txt variant="h2" tone="onBand" style={styles.mt10}>
                  useEffect and custom hooks
                </Txt>
                <Txt variant="meta" tone="bandMuted" style={styles.mt2}>
                  MERN evening batch · class 7 of 48
                </Txt>
              </View>
            }
            bottom={
              <View style={styles.ticketFoot}>
                <Button label="Start Google Meet" variant="inverse" size="md" block={false} icon="video" onPress={launchMeet} />
                <View style={styles.flex} />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Open class roster"
                  onPress={() => router.push("/t/sessions" as never)}
                  hitSlop={10}
                >
                  <Txt variant="label" tone="onBand">
                    Roster
                  </Txt>
                </Pressable>
              </View>
            }
          />
        </FadeUp>

        <FadeUp index={1}>
          <SectionTitle title="Today and Thursday" action="All sessions" onAction={() => router.push("/t/sessions" as never)} />
          {TRAINER_SCHEDULE_RAIL.map((item, i) => (
            <RailItem
              key={item.id}
              time={item.time}
              sub={item.sub}
              first={i === 0}
              last={i === TRAINER_SCHEDULE_RAIL.length - 1}
              active={item.active}
              onPress={() => router.push("/t/sessions" as never)}
            >
              <Txt variant="label">{item.title}</Txt>
              <Txt variant="meta" tone="ink2">
                {item.meta}
              </Txt>
            </RailItem>
          ))}
        </FadeUp>

        <FadeUp index={2} style={[pad, styles.prepWrap]}>
          <Card>
            <View style={styles.prepRow}>
              <Icon name="book-open" size={20} color={p.accent} />
              <View style={styles.flex}>
                <Txt variant="label">Class 7 prep notes</Txt>
                <Txt variant="caption" tone="ink3" style={styles.regular}>
                  {prepUploaded ? "Starter repo shared with MERN evening cohort" : "Share starter repo before class starts"}
                </Txt>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={prepUploaded ? "Prep repo shared" : "Add notes and starter repo"}
                onPress={() => setPrepUploaded((v) => !v)}
                hitSlop={10}
              >
                <Txt variant="label" tone={prepUploaded ? "ok" : "accent"}>
                  {prepUploaded ? "Shared" : "Add notes"}
                </Txt>
              </Pressable>
            </View>
          </Card>
        </FadeUp>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 110 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 10, paddingBottom: 14, gap: 12 },
  dot: { position: "absolute", top: 9, right: 10, width: 8, height: 8, borderRadius: 4, borderWidth: 2 },
  kicker: { flexDirection: "row", alignItems: "center", gap: 6 },
  when: { flexDirection: "row", alignItems: "flex-end", gap: 8, marginTop: 10 },
  period: { marginBottom: 4 },
  mt10: { marginTop: 10 },
  mt2: { marginTop: 2 },
  ticketFoot: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  prepWrap: { paddingTop: 22 },
  prepRow: { flexDirection: "row", alignItems: "center", gap: 12 },
});
