import { useRouter } from "expo-router";
import { Fragment, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Card, Eyebrow, LargeTitle, Page, Progress, RailItem, Segmented, SplitView, StatusTag, TextLink, Txt } from "../../components";
import { SessionDetail } from "../../features/bookings/SessionDetail";
import { BATCH, PAST } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, useLayout, usePalette } from "../../theme";

/** Pill text that says what the learner is waiting for, not the internal state. */
export const statusLabel = (status: string, who: string) =>
  status === "Requested"
    ? `Waiting for ${who.split(" ")[0]}`
    : status === "Link ready"
      ? "Meet link ready"
      : status;

/** S16 Upcoming + S17 Past Bookings: segmented control + sentence-case day groups on the TimeRail. */
export default function Bookings() {
  const p = usePalette();
  const router = useRouter();
  const { gutter, split } = useLayout();
  const sessions = useUiStore((s) => s.sessions);
  const [view, setView] = useState<"Upcoming" | "Past">("Upcoming");
  const [selected, setSelected] = useState(sessions[0]?.id ?? "b1");
  const open = (id: string) => (split ? setSelected(id) : router.push(`/bookings/${id}` as never));

  const days = [...new Set(sessions.map((s) => s.day))];
  const pastGroups = ["This week", "Earlier"] as const;

  const list = (
    <ScrollView contentContainerStyle={styles.pb}>
      <LargeTitle title="Bookings" />
      <View style={{ paddingHorizontal: gutter }}>
        <Segmented options={["Upcoming", "Past"] as const} value={view} onChange={setView} />
      </View>

      {view === "Upcoming" ? (
        <>
          <View style={[styles.batchWrap, { paddingHorizontal: gutter }]}>
            <Card>
              <Txt variant="caption" tone="ink3">
                Your batch
              </Txt>
              <Txt variant="label" style={styles.mt2}>
                {BATCH.course}
              </Txt>
              <Txt variant="meta" tone="ink2">
                {BATCH.days} at{" "}
                <Txt variant="meta" mono tone="ink2">
                  {BATCH.time}
                </Txt>
              </Txt>
              <View style={styles.mt8}>
                <Progress value={BATCH.attended} of={BATCH.of} />
              </View>
              <Txt variant="caption" tone="ink3" style={[styles.regular, styles.mt4]}>
                {BATCH.attended} of {BATCH.of} classes attended
              </Txt>
            </Card>
          </View>

          {days.map((d) => {
            const items = sessions.filter((s) => s.day === d);
            return (
              <Fragment key={d}>
                <Eyebrow>{d}</Eyebrow>
                {items.map((s, i) => {
                  const dotColor = s.status === "Requested" ? p.info : p.ok;
                  return (
                    <View key={s.id} style={split && s.id === selected ? { backgroundColor: p.accentSoft } : undefined}>
                      <RailItem
                        time={s.time}
                        sub={s.end}
                        first={i === 0}
                        last={i === items.length - 1}
                        active={s.status === "Link ready"}
                        onPress={() => open(s.id)}
                      >
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                          <View style={{ flex: 1, minWidth: 0 }}>
                            <Txt variant="label">{s.title}</Txt>
                            <Txt variant="meta" tone="ink2" numberOfLines={1}>
                              {s.context}
                            </Txt>
                            <StatusTag label={statusLabel(s.status, s.with)} dotColor={dotColor} />
                          </View>
                          <Avatar name={s.with} size={40} />
                        </View>
                      </RailItem>
                    </View>
                  );
                })}
              </Fragment>
            );
          })}
        </>
      ) : (
        <>
          {pastGroups.map((grp) => {
            const items = PAST.filter((x) => x.group === grp);
            return (
              <Fragment key={grp}>
                <Eyebrow>{grp}</Eyebrow>
                {items.map((item, i) => (
                  <RailItem
                    key={item.id}
                    time={item.time}
                    sub={item.dayShort}
                    first={i === 0}
                    last={i === items.length - 1}
                  >
                    <Txt variant="label">{item.title}</Txt>
                    <Txt variant="meta" tone="ink2">
                      {item.context}
                    </Txt>
                    <StatusTag
                      label={item.status}
                      dotColor={item.status === "Missed" ? p.ink3 : p.teal}
                    />
                    {item.status === "Missed" && item.courseId ? (
                      <View style={styles.mt6}>
                        <TextLink label="Book another time" onPress={() => router.push(`/book/${item.courseId}` as never)} />
                      </View>
                    ) : null}
                  </RailItem>
                ))}
              </Fragment>
            );
          })}
        </>
      )}
    </ScrollView>
  );

  const session = sessions.find((s) => s.id === selected) ?? sessions[0];
  return (
    <Page>
      <SplitView lead={list} detail={session ? <SessionDetail key={session.id} session={session} embedded /> : null} />
    </Page>
  );
}

const styles = StyleSheet.create({
  pb: { paddingBottom: 110 },
  regular: { fontFamily: font.sans },
  batchWrap: { paddingTop: 18 },
  mt2: { marginTop: 2 },
  mt4: { marginTop: 4 },
  mt6: { marginTop: 6 },
  mt8: { marginTop: 8 },
});
