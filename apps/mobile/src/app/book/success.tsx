import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring, withTiming } from "react-native-reanimated";
import { Button, FadeUp, Icon, KvRow, Page, SplitView, StatusTag, TextLink, Ticket, Txt } from "../../components";
import { courseById } from "../../fixtures";
import { ease, font, spring, useColumn, useLayout, usePalette, useTwoPane } from "../../theme";

/** Check badge: scales in cleanly on mount (okSoft circle + ok check). */
function Tick() {
  const p = usePalette();
  const reduced = useReducedMotion();
  const ring = useSharedValue(reduced ? 1 : 0.6);
  const mark = useSharedValue(0);
  useEffect(() => {
    if (Platform.OS !== "web") void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    ring.set(reduced ? 1 : withSpring(1, spring.pop));
    mark.set(withDelay(reduced ? 0 : 80, withTiming(1, { duration: reduced ? 120 : 260, easing: ease.enter })));
  }, [mark, reduced, ring]);
  const ringStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, (ring.value - 0.6) / 0.25), transform: [{ scale: ring.value }] }));
  const markStyle = useAnimatedStyle(() => ({ opacity: mark.value, transform: [{ scale: reduced ? 1 : 0.6 + mark.value * 0.4 }] }));
  return (
    <Animated.View style={[styles.tick, { backgroundColor: p.okSoft }, ringStyle]} accessibilityElementsHidden>
      <Animated.View style={markStyle}>
        <Icon name="check" size={24} weight="bold" color={p.ok} />
      </Animated.View>
    </Animated.View>
  );
}

/**
 * S14 Booking confirmed (v3): check badge, "Demo booked", light perforated
 * ticket with mono time, booking ref copy, Meet link status, and Demo fee.
 */
export default function BookingConfirmed() {
  const p = usePalette();
  const router = useRouter();
  const params = useLocalSearchParams<{
    course?: string;
    day?: string;
    slot?: string;
    mode?: string;
    ref?: string;
    bookingId?: string;
  }>();
  const course = courseById(params.course);
  const day = params.day ?? "Thu 19 Nov";
  const slot = params.slot ?? "7:00 pm";
  const mode = params.mode ?? "Online";
  const bookingRef = params.ref ?? "FYT-7K2M9Q";
  const bookingId = params.bookingId ?? "b2";
  const [timeShort = "7:00", ampm = "pm"] = slot.split(" ");
  const [copied, setCopied] = useState(false);

  const column = useColumn(600);
  const twoPane = useTwoPane();
  const { gutter } = useLayout();
  const pad = { paddingHorizontal: gutter };

  const copyRef = async () => {
    await Clipboard.setStringAsync(bookingRef).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const message = (
    <View style={[styles.head, pad]}>
      <Tick />
      <FadeUp delay={100} rise={12}>
        <Txt variant="display" accessibilityRole="header" accessibilityLiveRegion="polite">
          Demo booked
        </Txt>
      </FadeUp>
      <FadeUp delay={160}>
        <Txt variant="body" tone="ink2">
          {course.trainer} takes the class on {day}.{" "}
          {mode === "Online"
            ? "The Meet link lands in Bookings a few minutes from now."
            : `In person at ${course.institute}, ${course.area}.`}
        </Txt>
      </FadeUp>
    </View>
  );

  const ticket = (
    <FadeUp delay={220} rise={16} style={pad}>
      <Ticket
        variant="light"
        top={
          <View>
            <Txt variant="caption" tone="ink3">
              Free demo, 60 min · {mode === "Online" ? "Google Meet" : "Classroom"}
            </Txt>
            <View style={styles.when}>
              <Txt variant="monoTicket" tone="ink">
                {timeShort}
              </Txt>
              <Txt variant="mono" tone="ink2" style={styles.whenMeta}>
                {ampm} · {day}
              </Txt>
            </View>
            <Txt variant="h3" style={styles.mt8}>
              {course.title}
            </Txt>
            <Txt variant="meta" tone="ink2">
              {course.institute}
            </Txt>
          </View>
        }
        bottom={
          <View>
            <KvRow
              label="Booking ref"
              right={
                <Pressable onPress={copyRef} accessibilityRole="button" accessibilityLabel={`Copy booking reference ${bookingRef}`} style={styles.copyRow}>
                  <Txt variant="mono">{copied ? "Copied" : bookingRef}</Txt>
                  <Icon name={copied ? "check" : "copy"} size={16} color={copied ? p.ok : p.ink2} />
                </Pressable>
              }
            />
            <KvRow
              label={mode === "Online" ? "Meet link" : "Venue"}
              right={
                mode === "Online" ? (
                  <StatusTag label="Setting up" dotColor={p.accent} />
                ) : (
                  <Txt variant="meta">{course.area}</Txt>
                )
              }
            />
            <KvRow label="Demo fee" right={<Txt variant="mono">Free</Txt>} last />
          </View>
        }
      />
    </FadeUp>
  );

  const actions = (
    <FadeUp delay={380} style={[styles.footer, pad]}>
      <Button label="See booking" onPress={() => router.replace(`/bookings/${bookingId}` as never)} />
      <View style={styles.backLink}>
        <TextLink label="Back to home" onPress={() => router.replace("/home" as never)} />
      </View>
    </FadeUp>
  );

  if (twoPane) {
    return (
      <Page bottom>
        <SplitView
          lead={
            <View style={styles.leadPane}>
              <ScrollView contentContainerStyle={styles.pb}>{message}</ScrollView>
              {actions}
            </View>
          }
          detail={<ScrollView contentContainerStyle={[styles.pb, styles.pt40]}>{ticket}</ScrollView>}
        />
      </Page>
    );
  }

  return (
    <Page bottom>
      <View style={[styles.flex, column]}>
        <ScrollView contentContainerStyle={styles.pb}>
          {message}
          {ticket}
        </ScrollView>
        {actions}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pb: { paddingBottom: 24 },
  pt40: { paddingTop: 40 },
  mt8: { marginTop: 8 },
  leadPane: { flex: 1 },
  head: { gap: 10, paddingTop: 28, paddingBottom: 24 },
  tick: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  when: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 8 },
  whenMeta: { fontSize: 15, lineHeight: 20, fontFamily: font.mono },
  copyRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  footer: { gap: 16, paddingTop: 12, paddingBottom: 16 },
  backLink: { alignItems: "center" },
});
