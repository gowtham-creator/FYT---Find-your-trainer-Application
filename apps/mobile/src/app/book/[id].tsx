import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState, type ReactNode } from "react";
import { Platform, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Avatar, Banner, Button, FadeUp, Page, PressScale, Segmented, SplitView, StickyBar, TopBar, Txt } from "../../components";
import { buildSlotTakenFallback, slotKey, type SlotFallbackResult } from "../../features/booking/slotHelpers";
import { courseById, DAYS, SLOTS, TAKEN } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, radius, useColumn, useLayout, usePalette, useTwoPane } from "../../theme";

function DayWrap({ twoPane, style, children }: { twoPane: boolean; style: StyleProp<ViewStyle>; children: ReactNode }) {
  if (twoPane) return <View style={style}>{children}</View>;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={style}>
      {children}
    </ScrollView>
  );
}

const tick = () => {
  if (Platform.OS !== "web") void Haptics.selectionAsync();
};

/**
 * S13 Pick a time + S15 Slot-just-taken error handling.
 * Solid ink fill (`p.ink`) marks active day and slot pills. If a chosen slot
 * is taken right before confirm (backend SLOT_FULL or `?taken=1`), shows the
 * `bad` Banner and closest available slots below.
 */
export default function PickTime() {
  const p = usePalette();
  const router = useRouter();
  const { id, taken: takenParam } = useLocalSearchParams<{ id: string; taken?: string }>();
  const course = courseById(id);
  const column = useColumn(680);
  const twoPane = useTwoPane();
  const { gutter, width, leadWidth } = useLayout();
  const addBooking = useUiStore((s) => s.addBooking);

  const initialDay = DAYS.find((d) => d.open && d.date === 19)?.key ?? DAYS.find((d) => d.open)!.key;
  const [mode, setMode] = useState<"Online" | "Classroom">("Online");
  const [day, setDay] = useState(initialDay);
  const [slot, setSlot] = useState<string | null>("7:00 pm");
  const [extraTaken, setExtraTaken] = useState<Set<string>>(() => new Set());
  const [slotTaken, setSlotTaken] = useState<SlotFallbackResult | null>(() =>
    takenParam === "1" ? buildSlotTakenFallback(initialDay, "7:00 pm", new Set()) : null,
  );

  const paneWidth = twoPane ? width - leadWidth : Math.min(width, 680);
  const cols = Math.min(3, Math.max(3, Math.floor((paneWidth - gutter * 2) / 96)));
  const chosen = DAYS[day] ?? DAYS[0];
  const pad = { paddingHorizontal: gutter };

  const triggerSlotTaken = (takenDay: number, takenSlot: string) => {
    const nextTaken = new Set(extraTaken);
    nextTaken.add(slotKey(takenDay, takenSlot));
    const fallback = buildSlotTakenFallback(takenDay, takenSlot, nextTaken);
    setExtraTaken(nextTaken);
    setSlotTaken(fallback);
    setDay(fallback.suggestedDayKey);
    setSlot(fallback.suggestedSlot);
  };

  const confirmDemo = () => {
    if (!slot) return;
    // Simulate a race if navigated with ?taken=1 and user hasn't picked a fresh fallback slot yet.
    if (takenParam === "1" && !extraTaken.has(slotKey(day, slot)) && slot === "7:00 pm") {
      triggerSlotTaken(day, slot);
      return;
    }

    const bookingId = `b-${Date.now()}`;
    const ref = `FYT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const [timeShort = slot, ampm = "pm"] = slot.split(" ");
    const endHour = ((Number.parseInt(timeShort.split(":")[0] ?? "7", 10) % 12) + 1) || 12;
    const endTime = `${endHour}:00 ${ampm}`;
    const cleanDay = chosen.label.replace(",", "");

    addBooking({
      id: bookingId,
      day: cleanDay,
      dayLabel: cleanDay,
      time: slot,
      timeShort,
      period: `${ampm} to ${endHour}:00`,
      end: endTime,
      title: course.title,
      context: `Free demo · ${course.institute}`,
      batchLabel: "60 min demo",
      with: course.trainer,
      kind: "Free demo",
      where: mode === "Online" ? "Google Meet" : `${course.institute}, ${course.area}`,
      roomOpens: "10 min before",
      prepNote: "Join a few minutes early so we can check audio and share the course syllabus.",
      status: mode === "Online" ? "Requested" : "Confirmed",
      ref,
      courseId: course.id,
    });

    router.push(
      `/book/success?course=${course.id}&day=${encodeURIComponent(cleanDay)}&slot=${encodeURIComponent(slot)}&mode=${encodeURIComponent(mode)}&ref=${encodeURIComponent(ref)}&bookingId=${encodeURIComponent(bookingId)}` as never,
    );
  };

  const who = (
    <FadeUp index={0} style={[styles.summary, pad]}>
      <View style={styles.trainer}>
        <Avatar name={course.trainer} />
        <View style={styles.flex}>
          <Txt variant="label">{course.title}</Txt>
          <Txt variant="meta" tone="ink2" numberOfLines={1}>
            {course.trainer} · 60 min demo
          </Txt>
        </View>
      </View>
    </FadeUp>
  );

  const how = (
    <FadeUp index={1} style={[styles.block, pad]}>
      <Segmented
        options={["Online", "Classroom"] as const}
        value={mode}
        onChange={(m) => {
          tick();
          setMode(m);
        }}
      />
      <Txt variant="caption" tone="ink3" style={styles.regular}>
        {mode === "Online"
          ? "On Google Meet. The link appears in Bookings 10 minutes before"
          : `At ${course.institute}, ${course.area}. Bring a laptop if you have one`}
      </Txt>
    </FadeUp>
  );

  const days = (
    <FadeUp index={2}>
      <Txt variant="meta" style={[pad, styles.monthLabel, { color: p.ink }]}>
        November
      </Txt>
      <DayWrap twoPane={twoPane} style={[styles.days, pad, twoPane && styles.dayGrid]}>
        {DAYS.slice(0, 5).map((d) => {
          const on = d.key === day;
          return (
            <PressScale
              key={d.key}
              disabled={!d.open}
              onPress={() => {
                tick();
                setDay(d.key);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: on, disabled: !d.open }}
              accessibilityLabel={`${d.label}${d.open ? "" : ", no slots"}`}
              style={[
                styles.day,
                !d.open && styles.dayClosed,
                {
                  borderColor: on ? p.ink : p.lineStrong,
                  backgroundColor: on ? p.ink : p.surface,
                },
              ]}
            >
              <Txt variant="caption" style={{ color: on ? p.onInk : p.ink3, fontSize: 12 }}>
                {d.dow}
              </Txt>
              <Txt variant="monoLg" style={{ color: on ? p.onInk : p.ink }}>
                {d.date}
              </Txt>
            </PressScale>
          );
        })}
      </DayWrap>
    </FadeUp>
  );

  const renderSlotButton = (dayKey: number, t: string) => {
    const isTaken = TAKEN.has(t) || extraTaken.has(slotKey(dayKey, t)) || slotTaken?.takenKey === slotKey(dayKey, t);
    const on = day === dayKey && slot === t && !isTaken;
    return (
      <PressScale
        key={`${dayKey}-${t}`}
        disabled={isTaken}
        onPress={() => {
          tick();
          setDay(dayKey);
          setSlot(t);
        }}
        accessibilityRole="radio"
        accessibilityState={{ selected: on, disabled: isTaken }}
        accessibilityLabel={`${t}${isTaken ? ", full" : ""}`}
        style={[
          styles.slot,
          {
            width: `${100 / cols - 2.2}%`,
            borderColor: on ? p.ink : isTaken ? p.line : p.lineStrong,
            backgroundColor: on ? p.ink : isTaken ? "transparent" : p.surface,
          },
        ]}
      >
        <Txt
          variant="mono"
          style={{
            color: on ? p.onInk : isTaken ? p.ink3 : p.ink,
            textDecorationLine: isTaken ? "line-through" : "none",
          }}
        >
          {t}
        </Txt>
      </PressScale>
    );
  };

  const slots = (
    <FadeUp index={3}>
      {slotTaken ? (
        <View style={pad}>
          <Banner tone="bad" icon="info" style={styles.takenBanner}>
            {slotTaken.message}
          </Banner>
          {slotTaken.groups.map((grp) => (
            <View key={grp.dayKey} style={styles.part}>
              <Txt variant="caption" tone="ink3">
                {grp.label}
              </Txt>
              <View style={styles.grid}>
                {SLOTS.Evening.map((t) => renderSlotButton(grp.dayKey, t))}
              </View>
            </View>
          ))}
        </View>
      ) : (
        <>
          {Object.entries(SLOTS).map(([part, times]) => (
            <View key={part} style={[styles.part, pad]}>
              <Txt variant="caption" tone="ink3">
                {part}
              </Txt>
              <View style={styles.grid}>{times.map((t) => renderSlotButton(day, t))}</View>
            </View>
          ))}
          <Txt variant="caption" tone="ink3" style={[pad, styles.regular]}>
            Crossed out times are full. Moving a demo is free
          </Txt>
        </>
      )}
    </FadeUp>
  );

  const bar = (
    <StickyBar
      left={
        slot ? (
          <View>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              Your demo
            </Txt>
            <Txt variant="mono" numberOfLines={1}>
              {chosen.label.replace(",", "")} · {slot}
            </Txt>
          </View>
        ) : (
          <Txt variant="meta" tone="ink3">
            Pick a day and a time
          </Txt>
        )
      }
      right={<Button label="Confirm demo" size="lg" block={false} disabled={!slot} onPress={confirmDemo} />}
    />
  );

  if (twoPane) {
    return (
      <Page>
        <SplitView
          lead={
            <ScrollView contentContainerStyle={styles.pb}>
              <TopBar title="Book a free demo" />
              {who}
              {how}
              {days}
            </ScrollView>
          }
          detail={
            <View style={styles.flex}>
              <ScrollView contentContainerStyle={styles.pb}>{slots}</ScrollView>
              {bar}
            </View>
          }
        />
      </Page>
    );
  }

  return (
    <Page>
      <View style={[styles.flex, column]}>
        <TopBar title="Book a free demo" />
        <ScrollView contentContainerStyle={styles.pb}>
          {who}
          {how}
          {days}
          {slots}
        </ScrollView>
      </View>
      {bar}
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 32 },
  summary: { paddingTop: 4, paddingBottom: 18 },
  trainer: { flexDirection: "row", alignItems: "center", gap: 12 },
  block: { gap: 8 },
  monthLabel: { fontFamily: font.sansMedium, paddingTop: 22 },
  days: { gap: 6, paddingTop: 10, paddingBottom: 20 },
  dayGrid: { flexDirection: "row", flexWrap: "wrap" },
  day: { width: 64, height: 64, borderRadius: radius.r12, borderWidth: 1, alignItems: "center", justifyContent: "center", gap: 4 },
  dayClosed: { opacity: 0.4 },
  takenBanner: { marginBottom: 18 },
  part: { gap: 8, paddingBottom: 18 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  slot: { height: 44, borderRadius: radius.r10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
});
