import { useRouter } from "expo-router";
import { Fragment } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Eyebrow, Hairline, Icon, Page, TopBar, Txt } from "../components";
import { NOTIFICATIONS } from "../fixtures";
import { useUiStore } from "../session/uiStore";
import { font, useColumn, useLayout, usePalette } from "../theme";

/** S19 Notifications: Today and Earlier groups, unread azure dot, mono timestamps. */
export default function NotificationsScreen() {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(640);
  const readIds = useUiStore((s) => s.readNotificationIds);
  const markRead = useUiStore((s) => s.markNotificationRead);

  const groups = ["Today", "Earlier"] as const;

  return (
    <Page bottom>
      <TopBar title="Notifications" />
      <ScrollView contentContainerStyle={[styles.pb, column]}>
        {groups.map((grp) => {
          const items = NOTIFICATIONS.filter((n) => n.group === grp);
          return (
            <Fragment key={grp}>
              <Eyebrow style={grp === "Today" ? styles.firstEyebrow : undefined}>{grp}</Eyebrow>
              {items.map((n, i) => {
                const unread = !readIds.includes(n.id);
                return (
                  <View key={n.id}>
                    <Pressable
                      onPress={() => {
                        markRead(n.id);
                        if (n.href) router.push(n.href as never);
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`${n.title}. ${n.body}. ${n.time}${unread ? ", unread" : ""}`}
                      style={({ pressed }) => [
                        styles.row,
                        { paddingHorizontal: gutter, backgroundColor: pressed ? p.sunken : "transparent" },
                      ]}
                    >
                      <View style={[styles.dot, { backgroundColor: unread ? p.accent : "transparent" }]} />
                      {n.title.includes("Priya") || n.body.includes("Priya") ? (
                        <Avatar name="Priya Raman" size={40} />
                      ) : (
                        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: unread ? p.accentSoft : p.sunken, alignItems: "center", justifyContent: "center" }}>
                          <Icon name={n.title.toLowerCase().includes("meet") ? "video" : "calendar"} size={20} color={unread ? p.accent : p.ink2} />
                        </View>
                      )}
                      <View style={styles.flex}>
                        <Txt variant="label" tone={unread ? "ink" : "ink2"}>
                          {n.title}
                        </Txt>
                        <Txt variant="meta" tone="ink2">
                          {n.body}
                        </Txt>
                        <Txt variant="monoSm" tone="ink3" style={styles.time}>
                          {n.time}
                        </Txt>
                      </View>
                    </Pressable>
                    {i < items.length - 1 ? <Hairline inset={gutter + 18} /> : null}
                  </View>
                );
              })}
            </Fragment>
          );
        })}
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0, gap: 2 },
  pb: { paddingBottom: 32 },
  firstEyebrow: { paddingTop: 8 },
  row: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingVertical: 14 },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 8 },
  time: { fontSize: 12, lineHeight: 16, marginTop: 4, fontFamily: font.mono },
});
