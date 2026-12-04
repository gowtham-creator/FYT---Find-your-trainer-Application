import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Share, StyleSheet, View } from "react-native";
import Animated, { useAnimatedScrollHandler, useSharedValue } from "react-native-reanimated";
import { heroPhotos } from "../../assetsMap";
import { Banner, FadeUp, GlassIconButton, Hairline, HeroPhotoHeader, Icon, Page, PressScale, Segmented, Txt } from "../../components";
import { inr, instituteById } from "../../fixtures";
import { font, radius, useColumn, useLayout, usePalette } from "../../theme";

const TABS = ["Courses", "About", "Location"] as const;

/** S12 Institute detail: header badge, Courses/About/Location segmented view, address banner, and date-lead course rows. */
export default function InstituteScreen() {
  const p = usePalette();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const inst = instituteById(id);
  const { gutter } = useLayout();
  const column = useColumn(680);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Courses");
  const pad = { paddingHorizontal: gutter };
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const onShare = () => {
    void Share.share({ message: `${inst.name} (${inst.area}) on FYT.` }).catch(() => undefined);
  };

  return (
    <Page bottom bleedTop>
      <HeroPhotoHeader
        source={heroPhotos.vidyarthCampus}
        alt={`${inst.name} campus`}
        height={156}
        badge={`Since ${inst.since} · ${inst.area}`}
        scrollY={scrollY}
        leftAction={
          <GlassIconButton
            name="back"
            label="Back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/home" as never))}
          />
        }
        rightActions={<GlassIconButton name="share" label="Share institute" onPress={onShare} />}
      />
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} contentContainerStyle={[styles.scroll, column]}>
        <FadeUp index={0} style={pad}>
          <View style={styles.head}>
            <View style={[styles.badge, { backgroundColor: p.surface, borderColor: p.line }]}>
              <Icon name="institute" size={24} color={p.ink} />
            </View>
            <View style={styles.flex}>
              <Txt variant="h1" accessibilityRole="header">
                {inst.name}
              </Txt>
              <Txt variant="meta" tone="ink2">
                {inst.area} · since {inst.since}
              </Txt>
            </View>
          </View>

          <View style={styles.segWrap}>
            <Segmented options={TABS} value={tab} onChange={setTab} />
          </View>

          <Banner tone="info" icon="pin" style={styles.banner}>
            {inst.address}
          </Banner>
        </FadeUp>

        {tab === "Courses" ? (
          <FadeUp index={1} style={styles.courses}>
            <View style={[pad, styles.feeNoteWrap]}>
              <Txt variant="caption" tone="ink3" style={styles.regular}>
                Course fees paid at institute · Demo is free
              </Txt>
            </View>
            {inst.courses.map((c, i) => {
              const [dayNum = "", mon = ""] = c.nextBatch.split(" ");
              return (
                <View key={c.courseId}>
                  <PressScale
                    onPress={() => router.push(`/courses/${c.courseId}` as never)}
                    accessibilityRole="button"
                    accessibilityLabel={`${c.title}, ${c.meta}, ${c.weeks} weeks, course fee ${inr(c.fee)} paid at institute, demo is free`}
                    style={[styles.courseRow, pad]}
                  >
                    <View style={styles.dateCol}>
                      <Txt variant="monoLg" style={styles.dayNum}>
                        {dayNum}
                      </Txt>
                      <Txt variant="caption" tone="ink3" style={styles.month}>
                        {mon}
                      </Txt>
                    </View>
                    <View style={styles.flex}>
                      <Txt variant="h3">{c.title}</Txt>
                      <Txt variant="meta" tone="ink2">
                        {c.meta}
                      </Txt>
                      <View style={styles.facts}>
                        <Txt variant="monoSm" tone="ink2">
                          {c.weeks} weeks
                        </Txt>
                        <Txt variant="mono" tone="ink">
                          {inr(c.fee)}
                        </Txt>
                      </View>
                    </View>
                  </PressScale>
                  {i < inst.courses.length - 1 ? <Hairline inset={gutter} /> : null}
                </View>
              );
            })}
          </FadeUp>
        ) : tab === "About" ? (
          <FadeUp index={1} style={[pad, styles.aboutWrap]}>
            <Txt variant="h2">About {inst.name}</Txt>
            <Txt variant="body" tone="ink2">
              {inst.about}
            </Txt>
          </FadeUp>
        ) : (
          <FadeUp index={1} style={[pad, styles.aboutWrap]}>
            <Txt variant="h2">Getting there</Txt>
            <Txt variant="body" tone="ink2">
              {inst.address}
            </Txt>
            <Txt variant="meta" tone="ink3">
              Classroom demos include a quick tour of the lab and meeting the trainer in person.
            </Txt>
          </FadeUp>
        )}
      </Animated.ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  feeNoteWrap: { paddingTop: 14 },
  scroll: { paddingBottom: 32 },
  head: { flexDirection: "row", alignItems: "center", gap: 16, paddingTop: 4 },
  badge: { width: 64, height: 64, borderRadius: radius.r14, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  segWrap: { marginTop: 20 },
  banner: { marginTop: 16 },
  courses: { marginTop: 4 },
  courseRow: { flexDirection: "row", gap: 14, paddingVertical: 16, alignItems: "flex-start" },
  dateCol: { width: 44, alignItems: "flex-start" },
  dayNum: { fontSize: 20, lineHeight: 24, fontFamily: font.monoMedium },
  month: { fontSize: 12, lineHeight: 16 },
  facts: { flexDirection: "row", justifyContent: "space-between", marginTop: 6, gap: 12 },
  aboutWrap: { paddingTop: 20, gap: 8 },
});
