import { useRouter } from "expo-router";
import { Pressable, ScrollView, Share, StyleSheet, View } from "react-native";
import Animated, { useAnimatedScrollHandler, useSharedValue } from "react-native-reanimated";
import { heroPhotos } from "../../assetsMap";
import { Avatar, Button, Card, FactStrip, FadeUp, GlassIconButton, Hairline, HeroPhotoHeader, Icon, Kicker, RailItem, Row, SectionTitle, SplitView, StickyBar, Txt } from "../../components";
import { inr, type Course } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, useColumn, useLayout, usePalette, useTwoPane } from "../../theme";

const SHADES_LIGHT = ["#C9D7F3", "#7F9EDC", "#3F6CC9", "#1E4FB8", "#0F1B3D"] as const;
const SHADES_DARK = ["#1E2E52", "#2D4782", "#3F6CC9", "#6FA0FF", "#F1F3F8"] as const;

/**
 * S10 Course detail (v3): kicker, title, institute link, FactStrip,
 * "N weeks at a glance" syllabus strip card, "You leave with" teal checks,
 * trainer + batches, and sticky fee + Book a free demo bar.
 */
export function CourseDetail({ course, embedded }: { course: Course; embedded?: boolean }) {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(720);
  const twoPane = useTwoPane() && !embedded;
  const pad = { paddingHorizontal: gutter };
  const savedIds = useUiStore((s) => s.savedCourseIds);
  const toggleSaved = useUiStore((s) => s.toggleSavedCourse);
  const saved = savedIds.includes(course.id);
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.x >= 0 ? e.contentOffset.y : e.contentOffset.y;
    },
  });
  const isDark = p.paper === "#0B0F19";
  const shades = isDark ? SHADES_DARK : SHADES_LIGHT;

  const weekBars = course.syllabusPhases.flatMap((phase) =>
    Array.from({ length: phase.weeks }, (_, idx) => ({
      key: `${phase.label}-${idx}`,
      color: shades[phase.shade],
    })),
  );

  const onShare = () => {
    void Share.share({
      message: `${course.title} at ${course.institute}, ${course.area} (${course.weeks} weeks, ${inr(course.fee)}). Free demo on FYT.`,
    }).catch(() => undefined);
  };

  const head = (
    <FadeUp index={0} style={[pad, styles.titleBlock]}>
      <Kicker>{`${course.category}, ${course.level} · ${course.isSpecialisation ? "Specialisation" : "Course"}`}</Kicker>
      <Txt variant="h1" accessibilityRole="header">
        {course.title}
      </Txt>
      <Pressable onPress={() => router.push(`/institutes/${course.instituteId}` as never)} accessibilityRole="link" style={styles.instLink}>
        <Txt variant="meta" tone="ink2">
          <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.onAccentSoft }}>
            {course.institute}
          </Txt>
          , {course.area}
        </Txt>
      </Pressable>
      <FactStrip
        style={styles.strip}
        facts={[
          { value: `${course.weeks} wk`, label: "Duration" },
          { value: String(course.sessions), label: "Live classes" },
          { value: course.rating.toFixed(1), label: `${course.reviewsCount} reviews` },
        ]}
      />
    </FadeUp>
  );

  const syllabus = (
    <FadeUp index={1}>
      <SectionTitle title={`${course.weeks} weeks at a glance`} />
      <View style={pad}>
        <Card>
          <View style={styles.weekStrip} accessibilityElementsHidden>
            {weekBars.map((b) => (
              <View key={b.key} style={[styles.weekCell, { backgroundColor: b.color }]} />
            ))}
          </View>
          <View style={styles.phaseRow}>
            {course.syllabusPhases.map((phase) => (
              <View key={`${phase.label}-${phase.shade}`} style={{ flex: phase.weeks }}>
                <Txt variant="caption" tone="ink2" style={styles.phaseText} numberOfLines={1}>
                  {phase.label}
                </Txt>
              </View>
            ))}
          </View>
          <Txt variant="caption" tone="ink3" style={[styles.regular, styles.mt4]}>
            {course.syllabusNote}
          </Txt>
        </Card>
      </View>

      <SectionTitle title="You leave with" />
      <View style={pad}>
        {course.outcomes.map((o, i) => (
          <View key={o}>
            <View style={styles.outcome}>
              <Icon name="check" size={16} weight="bold" color={p.teal} />
              <Txt variant="body" style={styles.flex}>
                {o}
              </Txt>
            </View>
            {i < course.outcomes.length - 1 ? <Hairline /> : null}
          </View>
        ))}
      </View>

      <SectionTitle title="About the course" />
      <Txt variant="body" tone="ink2" style={[pad, styles.reading]}>
        {course.summary}
      </Txt>

      <SectionTitle title="Who teaches it" />
      <Pressable onPress={() => router.push(`/trainers/${course.trainerId}` as never)} accessibilityRole="button" style={[pad, styles.trainer]}>
        <Avatar name={course.trainer} size={56} />
        <View style={styles.flex}>
          <Txt variant="h3">{course.trainer}</Txt>
          <Txt variant="meta" tone="ink2">
            {course.trainerLine}
          </Txt>
        </View>
        <Icon name="chevron" size={16} color={p.ink3} />
      </Pressable>
    </FadeUp>
  );

  const plan = (
    <FadeUp index={2}>
      <SectionTitle title="Week by week" caption={`${course.modules.length} modules over ${course.weeks} weeks`} />
      <View style={styles.railWrap}>
        {course.modules.map((m, i) => (
          <RailItem key={m.weeks} time={m.weeks} first={i === 0} last={i === course.modules.length - 1}>
            <Txt variant="label">{m.title}</Txt>
            <Txt variant="meta" tone="ink2">
              {m.detail}
            </Txt>
          </RailItem>
        ))}
      </View>

      <SectionTitle title="Fees and language" />
      <Hairline />
      <Row label="Demo class" value="Free, 60 min" chevron={false} />
      <Row label="Course fee" sub="You pay the institute directly if you join. FYT never takes a fee." value={inr(course.fee)} mono chevron={false} />
      {course.certificationIncluded ? (
        <Row label="Certificate" sub="Issued by the institute on completion" value={course.certificationTitle ?? "Included"} chevron={false} />
      ) : null}
      <Row label="Taught in" value="English, with Telugu where it helps" chevron={false} last />
      <Hairline />
    </FadeUp>
  );

  const bar = (
    <StickyBar
      left={
        <>
          <Txt variant="monoLg" numberOfLines={1}>
            {inr(course.fee)}
          </Txt>
          <Txt variant="caption" tone="ink3" style={styles.regular}>
            The demo class is free
          </Txt>
        </>
      }
      right={<Button label="Book a free demo" size="lg" block={false} onPress={() => router.push(`/book/${course.id}` as never)} />}
    />
  );

  const top = embedded ? null : (
    <HeroPhotoHeader
      source={heroPhotos.fullstackCohort}
      alt={`${course.title} cohort workspace`}
      height={156}
      badge={`${course.category} · ${course.level}`}
      scrollY={scrollY}
      leftAction={
        <GlassIconButton
          name="back"
          label="Back"
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/home" as never))}
        />
      }
      rightActions={
        <>
          <GlassIconButton name="share" label="Share course" onPress={onShare} />
          <GlassIconButton
            name="bookmark"
            label={saved ? "Remove from saved courses" : "Save course"}
            weight={saved ? "fill" : "regular"}
            color={saved ? p.accent : p.ink}
            onPress={() => toggleSaved(course.id)}
          />
        </>
      }
    />
  );

  if (twoPane) {
    return (
      <View style={styles.fill}>
        {top}
        <SplitView
          lead={
            <ScrollView contentContainerStyle={styles.scroll}>
              {head}
              {syllabus}
            </ScrollView>
          }
          detail={
            <View style={styles.fill}>
              <ScrollView contentContainerStyle={styles.scroll}>{plan}</ScrollView>
              {bar}
            </View>
          }
        />
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      {top}
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} contentContainerStyle={[styles.scroll, embedded ? null : column]}>
        {head}
        {syllabus}
        {plan}
      </Animated.ScrollView>
      {bar}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  mt4: { marginTop: 4 },
  scroll: { paddingBottom: 40 },
  titleBlock: { gap: 6, paddingTop: 6 },
  instLink: { alignSelf: "flex-start", paddingVertical: 2 },
  strip: { marginTop: 14 },
  weekStrip: { flexDirection: "row", gap: 3 },
  weekCell: { flex: 1, height: 28, borderRadius: 4 },
  phaseRow: { flexDirection: "row", gap: 3, marginTop: 4 },
  phaseText: { fontSize: 12, lineHeight: 16, fontFamily: font.sans },
  outcome: { flexDirection: "row", gap: 12, alignItems: "flex-start", paddingVertical: 10 },
  reading: { maxWidth: 600 },
  railWrap: { marginTop: 4 },
  trainer: { flexDirection: "row", gap: 14, alignItems: "center", paddingVertical: 6 },
  iconBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
});
