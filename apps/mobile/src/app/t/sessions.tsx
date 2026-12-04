import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import {
  Avatar,
  Button,
  Card,
  FadeUp,
  Hairline,
  LargeTitle,
  Page,
  SectionTitle,
  Segmented,
  Txt,
} from "../../components";
import { TRAINER_SCHEDULE_RAIL } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, radius, useColumn, useLayout, usePalette } from "../../theme";

const TABS = ["Upcoming", "Attendance", "Requests"] as const;

/** T03 Trainer Sessions: MERN class attendance marking, 1-on-1 demos, and mentorship/freelance requests. */
export default function TrainerSessionsScreen() {
  const p = usePalette();
  const { gutter } = useLayout();
  const column = useColumn(720);
  const pad = { paddingHorizontal: gutter };
  const [seg, setSeg] = useState<(typeof TABS)[number]>("Upcoming");
  const attendance = useUiStore((s) => s.trainerAttendance);
  const setAttendanceStatus = useUiStore((s) => s.setAttendanceStatus);
  const requests = useUiStore((s) => s.mentorshipRequests);
  const respondMentorshipRequest = useUiStore((s) => s.respondMentorshipRequest);

  const attendedCount = attendance.filter((a) => a.status === "Attended").length;

  return (
    <Page>
      <LargeTitle title="Sessions" />
      <ScrollView contentContainerStyle={[column, styles.pb]}>
        <FadeUp index={0} style={pad}>
          <Segmented options={TABS} value={seg} onChange={setSeg} />
        </FadeUp>

        {seg === "Upcoming" || seg === "Attendance" ? (
          <FadeUp index={1} style={[pad, styles.mt16]}>
            <Card>
              <View style={styles.cardHead}>
                <Txt variant="label">MERN Class 7 · Attendance</Txt>
                <Txt variant="mono" tone="ink2">
                  {15 + attendedCount}/22
                </Txt>
              </View>
              <Hairline />
              {attendance.map((entry, i) => (
                <View key={entry.id}>
                  <View style={styles.attRow}>
                    <Avatar name={entry.learnerName} size={40} />
                    <Txt variant="meta" style={styles.flex}>
                      {entry.learnerName}
                    </Txt>
                    <View style={styles.attActions}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Mark ${entry.learnerName} attended`}
                        onPress={() => setAttendanceStatus(entry.id, "Attended")}
                        style={[
                          styles.statusPill,
                          { backgroundColor: entry.status === "Attended" ? p.okSoft : p.sunken },
                        ]}
                      >
                        <Txt variant="caption" style={{ color: entry.status === "Attended" ? p.ok : p.ink2 }}>
                          Attended
                        </Txt>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Mark ${entry.learnerName} missed`}
                        onPress={() => setAttendanceStatus(entry.id, "Missed")}
                        style={[
                          styles.statusPill,
                          { backgroundColor: entry.status === "Missed" ? p.badSoft : p.sunken },
                        ]}
                      >
                        <Txt variant="caption" style={{ color: entry.status === "Missed" ? p.bad : p.ink2 }}>
                          Missed
                        </Txt>
                      </Pressable>
                    </View>
                  </View>
                  {i < attendance.length - 1 ? <Hairline /> : null}
                </View>
              ))}
            </Card>
          </FadeUp>
        ) : null}

        {seg === "Upcoming" ? (
          <FadeUp index={2}>
            <SectionTitle title="1-on-1 demos" caption="2 upcoming" />
            <Hairline />
            {TRAINER_SCHEDULE_RAIL.slice(0, 2).map((d, i) => (
              <View key={d.id}>
                <View style={[styles.demoRow, pad]}>
                  <View style={styles.timeCol}>
                    <Txt variant="monoSm">{d.time}</Txt>
                    <Txt variant="caption" tone="ink3" style={styles.regular}>
                      {d.sub}
                    </Txt>
                  </View>
                  <View style={styles.flex}>
                    <Txt variant="label">{d.title}</Txt>
                    <Txt variant="caption" tone="ink2" style={styles.regular}>
                      {d.meta}
                    </Txt>
                  </View>
                </View>
                {i === 0 ? <Hairline inset={gutter} /> : null}
              </View>
            ))}
            <Hairline />
          </FadeUp>
        ) : null}

        {seg === "Upcoming" || seg === "Requests" ? (
          <FadeUp index={3}>
            <SectionTitle title="Mentorship requests" caption={`${requests.filter((r) => r.status === "pending").length} pending`} />
            <Hairline />
            {requests.map((req, i) => (
              <View key={req.id}>
                <View style={[styles.reqRow, pad]}>
                  <View style={styles.flex}>
                    <Txt variant="label">{req.title}</Txt>
                    <Txt variant="caption" tone="ink3" style={styles.regular}>
                      {req.meta}
                    </Txt>
                  </View>
                  <Button
                    label={req.status === "pending" ? req.actionLabel : req.status === "accepted" ? "Accepted" : "Reviewed"}
                    variant={req.actionLabel === "Accept" && req.status === "pending" ? "primary" : "secondary"}
                    size="sm"
                    block={false}
                    disabled={req.status !== "pending"}
                    onPress={() => respondMentorshipRequest(req.id, req.actionLabel === "Accept" ? "accepted" : "reviewed")}
                  />
                </View>
                {i < requests.length - 1 ? <Hairline inset={gutter} /> : null}
              </View>
            ))}
            <Hairline />
          </FadeUp>
        ) : null}
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 110 },
  mt16: { marginTop: 16 },
  cardHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 6 },
  attRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10 },
  attActions: { flexDirection: "row", gap: 6 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill },
  demoRow: { flexDirection: "row", gap: 12, paddingVertical: 14, alignItems: "flex-start" },
  timeCol: { width: 72, gap: 2 },
  reqRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14 },
});
