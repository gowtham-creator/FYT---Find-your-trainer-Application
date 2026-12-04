import { useRouter } from "expo-router";
import { Linking, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Button, Card, FadeUp, FeaturedAdsCarousel, GlassIconButton, Hairline, Icon, Page, Progress, RailItem, SectionTitle, SlideIn, Ticket, Txt } from "../../components";
import { CourseRow } from "../../features/catalog/CourseRow";
import { BATCH, COURSES, HOME_BANNERS, LEARNER, MENTORS, NOTIFICATIONS } from "../../fixtures";
import { useSessionStore } from "../../session/store";
import { useUiStore } from "../../session/uiStore";
import { font, radius, useLayout, usePalette, useTwoPane } from "../../theme";

/**
 * S07 Home (v3/v4): `{first}, your week` over `Tuesday 17 Nov`.
 * Perforated Azure Ticket for tonight's session, TimeRail for later this week,
 * `Your batch` progress card, corporate segment feed priority, and dismissible
 * floating bottom workshop banner (v4-01).
 */
export default function Home() {
  const p = usePalette();
  const router = useRouter();
  const { gutter, leadWidth, paneGap } = useLayout();
  const split = useTwoPane();
  const segment = useSessionStore((s) => s.userDoc?.segment);
  const first = useSessionStore((s) => s.userDoc?.name?.split(" ")[0]) || LEARNER.first;
  const sessions = useUiStore((s) => s.sessions);
  const readIds = useUiStore((s) => s.readNotificationIds);
  const shortlistCount = useUiStore((s) => s.shortlistItems.length);
  const dismissedBannerIds = useUiStore((s) => s.dismissedBannerIds);
  const dismissBanner = useUiStore((s) => s.dismissBanner);
  const preferredBatch = useUiStore((s) => s.preferredBatch);
  const unreadCount = NOTIFICATIONS.filter((n) => !readIds.includes(n.id)).length;
  const [tonight, ...later] = sessions;
  const corporate = segment === "corporate";

  const activeBanner = HOME_BANNERS.find(
    (b) => !dismissedBannerIds.includes(b.id) && (b.segment === "all" || b.segment === (segment ?? "student")),
  );

  const featuredCourses = corporate
    ? COURSES.filter((c) => c.whenTags.includes("Weekends") || c.isSpecialisation).slice(0, 3)
    : COURSES.slice(0, 3);

  const joinMeet = () => {
    if (tonight?.meetCode) {
      void Linking.openURL(`https://meet.google.com/${tonight.meetCode}`).catch(() => undefined);
    } else if (tonight) {
      router.push(`/bookings/${tonight.id}` as never);
    }
  };

  const schedule = (
    <View>
      <FadeUp index={0} style={[styles.head, { paddingHorizontal: gutter }]}>
        <View style={styles.flex}>
          <Txt variant="meta" tone="ink3">
            {corporate ? `${first}, your week · ${preferredBatch}` : `${first}, your week`}
          </Txt>
          <Txt variant="h1" accessibilityRole="header" numberOfLines={2}>
            Tuesday 17 Nov
          </Txt>
        </View>
        <View style={styles.headActions}>
          <View>
            <GlassIconButton
              name="bookmark"
              label={shortlistCount > 0 ? `Shortlist, ${shortlistCount} queued` : "Shortlist"}
              onPress={() => router.push("/shortlist" as never)}
            />
            {shortlistCount > 0 ? (
              <View style={[styles.countBadge, { backgroundColor: p.accent, borderColor: p.paper }]}>
                <Txt variant="caption" style={[styles.badgeText, { color: p.accentInk }]}>
                  {shortlistCount}
                </Txt>
              </View>
            ) : null}
          </View>
          <View>
            <GlassIconButton
              name="bell"
              label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
              onPress={() => router.push("/notifications" as never)}
            />
            {unreadCount > 0 ? <View style={[styles.dot, { backgroundColor: p.accent, borderColor: p.paper }]} /> : null}
          </View>
        </View>
      </FadeUp>

      {tonight ? (
        <FadeUp index={1} style={{ paddingHorizontal: gutter }}>
          <Ticket
            variant="azure"
            top={
              <View accessibilityLabel={`Tonight at ${tonight.time}: ${tonight.title}, ${tonight.context}, with ${tonight.with} on ${tonight.where}`}>
                <View style={styles.heroStatus}>
                  <View style={[styles.liveDot, { backgroundColor: p.bandLive }]} />
                  <Txt variant="caption" tone="bandMuted">
                    {tonight.day} · {tonight.status === "Link ready" ? "Meet link ready" : tonight.status}
                  </Txt>
                </View>
                <View style={styles.heroTime}>
                  <Txt variant="monoTicket" tone="onBand">
                    {tonight.timeShort}
                  </Txt>
                  <Txt variant="mono" tone="bandMuted" style={styles.period}>
                    {tonight.period}
                  </Txt>
                </View>
                <Txt variant="h2" tone="onBand" style={styles.heroTitle}>
                  {tonight.title}
                </Txt>
                <Txt variant="meta" tone="bandMuted" style={styles.heroSub}>
                  {tonight.context} · {tonight.with}
                </Txt>
              </View>
            }
            bottom={
              <View style={styles.heroFoot}>
                <Button label="Join on Google Meet" variant="inverse" size="md" block={false} icon="video" onPress={joinMeet} />
                <View style={styles.flex} />
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`Session details for ${tonight.title}`}
                  hitSlop={12}
                  onPress={() => router.push(`/bookings/${tonight.id}` as never)}
                  style={styles.details}
                >
                  <Txt variant="label" tone="onBand">
                    Details
                  </Txt>
                </Pressable>
              </View>
            }
          />
        </FadeUp>
      ) : null}

      <FadeUp index={2}>
        <SectionTitle title="Later this week" action="All bookings" onAction={() => router.push("/bookings" as never)} />
        {later.slice(0, 2).map((s, i) => (
          <RailItem
            key={s.id}
            time={s.time}
            sub={s.dayLabel.slice(0, 6)}
            first={i === 0}
            last={i === Math.min(later.length, 2) - 1}
            onPress={() => router.push(`/bookings/${s.id}` as never)}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View style={styles.flex}>
                <Txt variant="label">{s.title}</Txt>
                <Txt variant="meta" tone="ink2">
                  {s.kind === "Mentor call" ? `${s.batchLabel} · ${s.with}` : s.context}
                </Txt>
              </View>
              <Avatar name={s.with} size={40} />
            </View>
          </RailItem>
        ))}
      </FadeUp>

      <FadeUp index={3} style={[styles.batchWrap, { paddingHorizontal: gutter }]}>
        <Card>
          <View style={styles.batchTop}>
            <View style={styles.flex}>
              <Txt variant="caption" tone="ink3">
                Your batch
              </Txt>
              <Txt variant="label" style={styles.mt2}>
                {BATCH.course}
              </Txt>
            </View>
            <View style={styles.batchCount} accessible accessibilityLabel={`${BATCH.attended} of ${BATCH.of} classes attended`}>
              <Txt variant="monoLg" style={styles.batchNum}>
                {BATCH.attended}
              </Txt>
              <Txt variant="mono" tone="ink3">
                /{BATCH.of}
              </Txt>
            </View>
          </View>
          <View style={styles.mt4}>
            <Progress value={BATCH.attended} of={BATCH.of} />
          </View>
          <Txt variant="caption" tone="ink3" style={styles.regular}>
            Week {BATCH.week} of {BATCH.weeks} · {BATCH.module}
          </Txt>
        </Card>
      </FadeUp>
    </View>
  );

  const batchesSection = (
    <FadeUp index={split ? 1 : 4}>
      <SectionTitle
        title={corporate ? "Weekend batches for working people" : "Batches starting soon"}
        action="See all"
        onAction={() => router.push("/explore" as never)}
      />
      {featuredCourses.map((c, i) => (
        <CourseRow key={c.id} course={c} last={i === featuredCourses.length - 1} onPress={() => router.push(`/courses/${c.id}` as never)} />
      ))}
    </FadeUp>
  );

  const mentorsSection = (
    <FadeUp index={split ? 2 : 5}>
      <SectionTitle title="Ask someone in the job" caption="45-minute calls with working engineers. Free." />
      {MENTORS.map((m, i) => (
        <View key={m.id}>
          <View style={[styles.mentor, { paddingHorizontal: gutter }]}>
            <Avatar name={m.name} />
            <View style={styles.flex}>
              <Txt variant="label">{m.name}</Txt>
              <Txt variant="meta" tone="ink2" numberOfLines={1}>
                {m.line}
              </Txt>
              <Txt variant="caption" tone="ink3" style={styles.regular} numberOfLines={1}>
                {m.topic}
              </Txt>
            </View>
            <Button label="Book" variant="tonal" size="sm" block={false} onPress={() => router.push(`/book/${COURSES[0].id}` as never)} />
          </View>
          {i < MENTORS.length - 1 ? <Hairline inset={gutter + 52} /> : null}
        </View>
      ))}
    </FadeUp>
  );

  const picks = (
    <View style={split ? styles.pt8 : undefined}>
      <SlideIn from="right" index={2}>
        <FeaturedAdsCarousel />
      </SlideIn>
      {corporate ? (
        <>
          {mentorsSection}
          {batchesSection}
        </>
      ) : (
        <>
          {batchesSection}
          {mentorsSection}
        </>
      )}
    </View>
  );

  const scrollPad = activeBanner ? styles.pbBanner : styles.pb;

  return (
    <Page>
      {split ? (
        <ScrollView contentContainerStyle={[styles.row, scrollPad]}>
          <View style={{ width: leadWidth }}>{schedule}</View>
          <View style={{ width: paneGap }} />
          <View style={styles.flex}>{picks}</View>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={scrollPad}>
          {schedule}
          {picks}
        </ScrollView>
      )}

      {activeBanner ? (
        <View
          style={[
            styles.floatingBanner,
            {
              left: gutter,
              right: gutter,
              backgroundColor: p.surface,
              borderColor: p.lineStrong,
              shadowColor: p.shadow,
            },
          ]}
        >
          <View style={styles.flex}>
            <Txt variant="label" numberOfLines={1}>
              {activeBanner.title}
            </Txt>
            <Txt variant="caption" tone="ink2" style={styles.regular} numberOfLines={1}>
              {activeBanner.subtitle}
            </Txt>
          </View>
          <Button
            label={activeBanner.ctaLabel}
            variant="tonal"
            size="sm"
            block={false}
            onPress={() => router.push(activeBanner.targetRoute as never)}
          />
          {activeBanner.dismissible ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Dismiss ${activeBanner.title}`}
              hitSlop={8}
              onPress={() => dismissBanner(activeBanner.id)}
              style={styles.dismissBtn}
            >
              <Icon name="close" size={16} color={p.ink3} />
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  row: { flexDirection: "row" },
  pb: { paddingBottom: 110 },
  pbBanner: { paddingBottom: 174 },
  pt8: { paddingTop: 8 },
  mt2: { marginTop: 2 },
  mt4: { marginTop: 4 },
  head: { flexDirection: "row", alignItems: "flex-start", gap: 8, paddingTop: 8, paddingBottom: 18 },
  headActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { position: "absolute", top: 6, right: 6, width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
  countBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 20,
    minHeight: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  badgeText: { fontSize: 12, lineHeight: 16, fontFamily: font.monoMedium },
  heroStatus: { flexDirection: "row", alignItems: "center", gap: 8 },
  liveDot: { width: 6, height: 6, borderRadius: 3 },
  heroTime: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 10 },
  period: { fontSize: 15, lineHeight: 20 },
  heroTitle: { marginTop: 10 },
  heroSub: { marginTop: 2 },
  heroFoot: { flexDirection: "row", alignItems: "center", gap: 12 },
  details: { minHeight: 40, justifyContent: "center", paddingHorizontal: 4 },
  batchWrap: { paddingTop: 22 },
  batchTop: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  batchCount: { flexDirection: "row", alignItems: "baseline" },
  batchNum: { fontSize: 20, lineHeight: 24 },
  mentor: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14 },
  floatingBanner: {
    position: "absolute",
    bottom: 92,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radius.r20,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 5,
  },
  dismissBtn: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
});
