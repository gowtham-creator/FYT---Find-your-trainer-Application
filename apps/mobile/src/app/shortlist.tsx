import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Banner, Button, Card, EmptyState, Eyebrow, Hairline, Page, Pill, StickyBar, TextLink, TopBar, Txt } from "../components";
import { inr, type ShortlistEntry } from "../fixtures";
import { useUiStore } from "../session/uiStore";
import { font, useColumn, useLayout, usePalette } from "../theme";

const nextShortlistRef = (index: number) => `FYT-${(Date.now() + index).toString(36).slice(-6).toUpperCase()}`;

/**
 * v4-07 Shortlist (Phase 1 Demo Queue): collects courses, inquiries, and
 * counselling sessions to book free demos. Zero in-app checkout; ₹0 due today.
 */
export default function ShortlistScreen() {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(680);
  const items = useUiStore((s) => s.shortlistItems);
  const removeItem = useUiStore((s) => s.removeShortlistItem);
  const clearAll = useUiStore((s) => s.clearShortlist);
  const addBooking = useUiStore((s) => s.addBooking);

  const totalInstituteFees = items.reduce((sum, item) => sum + item.instituteFee, 0);

  const confirmAllFreeBookings = () => {
    items.forEach((item, index) => {
      const ref = nextShortlistRef(index);
      addBooking({
        id: `sl-${item.id}-${index}`,
        day: "Thu 19 Nov",
        dayLabel: "Thu 19 Nov",
        time: "7:00 pm",
        timeShort: "7:00",
        period: "pm to 8:00",
        end: "8:00 pm",
        title: item.title,
        context: `${item.kindLabel} · ${item.orgLine}`,
        batchLabel: item.kindLabel,
        with: item.orgLine.split(",")[0] ?? "FYT Advisor",
        kind: item.kindLabel === "Counselling" ? "Mentor call" : "Free demo",
        where: "Google Meet",
        roomOpens: "10 min before",
        prepNote: "Demo bookings are free. Course fees are paid at the institute only if you join.",
        status: "Requested",
        ref,
        courseId: item.courseId,
      });
    });
    clearAll();
    router.replace("/bookings" as never);
  };

  return (
    <Page bottom={items.length === 0}>
      <TopBar
        title="Shortlist"
        actions={
          items.length > 0 ? (
            <View style={styles.clearWrap}>
              <TextLink label="Clear all" onPress={clearAll} />
            </View>
          ) : null
        }
      />
      <ScrollView contentContainerStyle={[styles.scroll, column]}>
        <View style={{ paddingHorizontal: gutter }}>
          <Banner tone="info" icon="info">
            Demo bookings are free now. Course fees are paid at the institute only after you decide to join.
          </Banner>
        </View>

        {items.length === 0 ? (
          <View style={[styles.emptyWrap, { paddingHorizontal: gutter }]}>
            <EmptyState
              icon="bookmark"
              title="Your shortlist is empty"
              body="Bookmark any course, project, or counselling session to queue free demo bookings here."
            />
            <Button label="Browse courses" variant="tonal" size="sm" block={false} onPress={() => router.push("/explore" as never)} />
          </View>
        ) : (
          <>
            <Eyebrow>{`Queued items (${items.length})`}</Eyebrow>
            {items.map((item, i) => (
              <ShortlistRow
                key={item.id}
                item={item}
                last={i === items.length - 1}
                gutter={gutter}
                onBook={() => router.push(item.targetRoute as never)}
                onRemove={() => removeItem(item.id)}
              />
            ))}

            <View style={[styles.summaryWrap, { paddingHorizontal: gutter }]}>
              <Card>
                <View style={styles.kvRow}>
                  <Txt variant="meta" tone="ink2">
                    Due today ({items.length} free {items.length === 1 ? "booking" : "bookings"})
                  </Txt>
                  <Txt variant="monoLg" style={{ color: p.ok }}>
                    ₹0
                  </Txt>
                </View>
                <Hairline />
                <View style={styles.kvRow}>
                  <Txt variant="caption" tone="ink3" style={styles.regular}>
                    Course fees (paid at institute if you join)
                  </Txt>
                  <Txt variant="mono" tone="ink2">
                    {inr(totalInstituteFees)}
                  </Txt>
                </View>
              </Card>
            </View>
          </>
        )}
      </ScrollView>

      {items.length > 0 ? (
        <StickyBar
          left={
            <View>
              <Txt variant="monoLg">₹0 due today</Txt>
              <Txt variant="caption" tone="ink3" style={styles.regular} numberOfLines={1}>
                {items.length} free {items.length === 1 ? "demo" : "demos"} queued
              </Txt>
            </View>
          }
          right={
            <Button
              label={`Confirm ${items.length} free ${items.length === 1 ? "booking" : "bookings"}`}
              size="lg"
              block={false}
              onPress={confirmAllFreeBookings}
            />
          }
        />
      ) : null}
    </Page>
  );
}

function ShortlistRow({
  item,
  last,
  gutter,
  onBook,
  onRemove,
}: {
  item: ShortlistEntry;
  last: boolean;
  gutter: number;
  onBook: () => void;
  onRemove: () => void;
}) {
  const p = usePalette();
  const tone = item.kindLabel === "Free demo" ? "teal" : item.kindLabel === "Counselling" ? "info" : "neutral";
  return (
    <View>
      <View style={[styles.row, { paddingHorizontal: gutter }]}>
        <View style={styles.rowHead}>
          <Pill label={item.kindLabel} tone={tone} />
          <Txt variant="monoSm" tone="ink3" numberOfLines={1} style={styles.flexRight}>
            {item.whenLabel}
          </Txt>
        </View>
        <Txt variant="h3">{item.title}</Txt>
        <Txt variant="meta" tone="ink2">
          {item.orgLine}
        </Txt>
        <View style={styles.rowFoot}>
          <Txt variant="caption" tone="ink3" style={[styles.regular, styles.flex]}>
            {item.feeNote}
          </Txt>
          <View style={styles.rowActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item.title} from shortlist`}
              onPress={onRemove}
              hitSlop={8}
              style={styles.removeBtn}
            >
              <Txt variant="caption" style={{ color: p.bad }}>
                Remove
              </Txt>
            </Pressable>
            <Button label="Pick slot" variant="tonal" size="sm" block={false} onPress={onBook} />
          </View>
        </View>
      </View>
      {last ? null : <Hairline inset={gutter} />}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  flexRight: { flexShrink: 1, textAlign: "right" },
  regular: { fontFamily: font.sans },
  clearWrap: { paddingHorizontal: 8 },
  scroll: { paddingTop: 8, paddingBottom: 32 },
  emptyWrap: { paddingTop: 24, gap: 14, alignItems: "flex-start" },
  row: { paddingVertical: 16, gap: 6 },
  rowHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  rowFoot: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 6 },
  rowActions: { flexDirection: "row", alignItems: "center", gap: 12 },
  removeBtn: { minHeight: 36, justifyContent: "center", paddingHorizontal: 4 },
  summaryWrap: { paddingTop: 20 },
  kvRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingVertical: 4 },
});
