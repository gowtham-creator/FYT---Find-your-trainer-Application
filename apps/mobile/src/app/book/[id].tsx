import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState, type ReactNode } from "react";
import { Platform, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Avatar, Banner, Button, FadeUp, Hairline, Page, PressScale, RadioDot, Segmented, SplitView, StickyBar, TopBar, Txt } from "../../components";
import { buildSlotTakenFallback, findAvailableTrainersForSlot, slotKey, type SlotFallbackResult } from "../../features/booking/slotHelpers";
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

const nextBookingId = () => `b-${Date.now()}`;
const nextBookingRef = () => `FYT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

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
  const [pickTimeFirst, setPickTimeFirst] = useState(false);
  const [selectedFallbackId, setSelectedFallbackId] = useState<string | null>(null);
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
  const primaryUnavailable = Boolean(slot && (TAKEN.has(slot) || extraTaken.has(slotKey(day, slot)) || slotTaken || pickTimeFirst));
  const altTrainers = slot && primaryUnavailable ? findAvailableTrainersForSlot(slot, course.trainerId) : [];
  const chosenFallback = altTrainers.find((t) => t.id === selectedFallbackId) ?? (primaryUnavailable && altTrainers.length > 0 ? altTrainers[0] : undefined);
  const activeTrainerName = chosenFallback ? chosenFallback.name : course.trainer;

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

    const bookingId = nextBookingId();
    const ref = nextBookingRef();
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
      with: activeTrainerName,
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
        <Avatar name={activeTrainerName} />
        <View style={styles.flex}>
          <Txt variant="label">{course.title}</Txt>
          <Txt variant="meta" tone="ink2" numberOfLines={1}>
            {activeTrainerName}, 60 min free demo · {course.institute}
          </Txt>
        </View>
      </View>
      <View style={styles.modeSwitchWrap}>
        <Segmented
          options={["Book with trainer", "Pick a time first"] as const}
          value={pickTimeFirst ? "Pick a time first" : "Book with trainer"}
          onChange={(v) => {
            tick();
            const next = v === "Pick a time first";
            setPickTimeFirst(next);
            if (!next) setSelectedFallbackId(null);
          }}
        />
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
              <Txt variant="caption" style={{ color: on ? p.onInk : p.ink3, fontSize: 12, lineHeight: 16 }}>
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
    const isPrimaryTaken = TAKEN.has(t) || extraTaken.has(slotKey(dayKey, t)) || slotTaken?.takenKey === slotKey(dayKey, t);
    const hasFallback = findAvailableTrainersForSlot(t, course.trainerId).length > 0;
    const isBlocked = isPrimaryTaken && (!pickTimeFirst || !hasFallback);
    const on = day === dayKey && slot === t && !isBlocked;
    return (
      <PressScale
        key={`${dayKey}-${t}`}
        disabled={isBlocked}
        onPress={() => {
          tick();
          setDay(dayKey);
          setSlot(t);
        }}
        accessibilityRole="radio"
        accessibilityState={{ selected: on, disabled: isBlocked }}
        accessibilityLabel={`${t}${isBlocked ? ", full" : isPrimaryTaken ? ", alternative trainers available" : ""}`}
        style={[
          styles.slot,
          {
            width: `${100 / cols - 2.2}%`,
            borderColor: on ? p.ink : isBlocked ? p.line : p.lineStrong,
            backgroundColor: on ? p.ink : isBlocked ? "transparent" : p.surface,
          },
        ]}
      >
        <Txt
          variant="mono"
          style={{
            color: on ? p.onInk : isBlocked ? p.ink3 : p.ink,
            textDecorationLine: isBlocked ? "line-through" : "none",
          }}
        >
          {t}
        </Txt>
      </PressScale>
    );
  };

  const fallbackStrip =
    altTrainers.length > 0 && slot ? (
      <View style={[styles.fallbackWrap, pad]}>
        <Banner tone="info" icon="info">
          {course.trainer} is booked at {slot} on {chosen.dow} {chosen.date}. {altTrainers.length}{" "}
          {altTrainers.length === 1 ? "trainer is" : "trainers are"} free at this exact time.
        </Banner>
        <Txt variant="caption" tone="ink3" style={styles.fallbackTitle}>
          Available at {slot} · {chosen.label.replace(",", "")}
        </Txt>
        <View style={[styles.fallbackCard, { backgroundColor: p.surface, borderColor: p.line }]}>
          {altTrainers.map((t, i) => {
            const on = chosenFallback?.id === t.id;
            return (
              <View key={t.id}>
                <PressScale
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  accessibilityLabel={`${t.name}, ${t.yearsTeaching} years, ${t.modeLabel}, rating ${t.rating.toFixed(1)}`}
                  onPress={() => {
                    tick();
                    setSelectedFallbackId(t.id);
                  }}
                  style={styles.fallbackRow}
                >
                  <Avatar name={t.name} size={40} />
                  <View style={styles.flex}>
                    <Txt variant="label">{t.name}</Txt>
                    <Txt variant="meta" tone="ink2">
                      {t.yearsTeaching} yrs, {t.modeLabel} · {t.rating.toFixed(1)}
                    </Txt>
                  </View>
                  <RadioDot selected={on} />
                </PressScale>
                {i < altTrainers.length - 1 ? <Hairline inset={52} /> : null}
              </View>
            );
          })}
        </View>
      </View>
    ) : null;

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
      {fallbackStrip}
    </FadeUp>
  );

  const bar = (
    <StickyBar
      left={
        slot ? (
          <View>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              {chosen.label.replace(",", "")} · {slot}
            </Txt>
            <Txt variant="label" numberOfLines={1}>
              {activeTrainerName}
            </Txt>
          </View>
        ) : (
          <Txt variant="meta" tone="ink3">
            Pick a day and a time
          </Txt>
        )
      }
      right={<Button label={slot ? `Book ${slot}` : "Confirm demo"} size="lg" block={false} disabled={!slot} onPress={confirmDemo} />}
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
  summary: { paddingTop: 4, paddingBottom: 18, gap: 12 },
  trainer: { flexDirection: "row", alignItems: "center", gap: 12 },
  modeSwitchWrap: { marginTop: 2 },
  fallbackWrap: { paddingTop: 18, gap: 10 },
  fallbackTitle: { fontFamily: font.sansMedium, marginTop: 2 },
  fallbackCard: { borderRadius: radius.r14, borderWidth: 1, paddingHorizontal: 14 },
  fallbackRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12 },
  block: { gap: 8 },
  monthLabel: { fontFamily: font.sansMedium, paddingTop: 22 },
  days: { gap: 6, paddingTop: 10, paddingBottom: 20 },
  dayGrid: { flexDirection: "row", flexWrap: "wrap" },
  day: { width: 64, height: 64, borderRadius: radius.r12, borderWidth: 1, alignItems: "center", justifyContent: "center", gap: 4 },
  dayClosed: { opacity: 0.4 },
  takenBanner: { marginBottom: 18 },
  part: { gap: 8, paddingBottom: 18 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  slot: { minHeight: 44, paddingVertical: 8, paddingHorizontal: 6, borderRadius: radius.r10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
});
