import { useLocalSearchParams, useRouter } from "expo-router";
import { Share, StyleSheet, View } from "react-native";
import Animated, { useAnimatedScrollHandler, useSharedValue } from "react-native-reanimated";
import { heroPhotos } from "../../assetsMap";
import { Avatar, Button, FactStrip, FadeUp, GlassIconButton, Hairline, HeroPhotoHeader, Page, PressScale, SectionTitle, StickyBar, Txt } from "../../components";
import { inr, trainerById } from "../../fixtures";
import { font, useColumn, useLayout } from "../../theme";

/** S11 Trainer detail: identity, FactStrip, bio, batches she teaches, and 1-on-1 demo CTA. */
export default function TrainerScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const trainer = trainerById(id);
  const { gutter } = useLayout();
  const column = useColumn(680);
  const pad = { paddingHorizontal: gutter };
  const primaryCourseId = trainer.batches[0]?.courseId ?? "mern-vidyarth";
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const onShare = () => {
    void Share.share({ message: `${trainer.name}, ${trainer.role}. Book a free demo on FYT.` }).catch(() => undefined);
  };

  return (
    <Page bottom bleedTop>
      <HeroPhotoHeader
        source={heroPhotos.trainerMentoring}
        alt={`${trainer.name} mentoring learners`}
        height={156}
        badge="Verified Trainer"
        scrollY={scrollY}
        leftAction={
          <GlassIconButton
            name="back"
            label="Back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/home" as never))}
          />
        }
        rightActions={<GlassIconButton name="share" label="Share trainer" onPress={onShare} />}
      />
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} contentContainerStyle={[styles.scroll, column]}>
        <FadeUp index={0} style={pad}>
          <View style={styles.head}>
            <Avatar name={trainer.name} size={64} />
            <View style={styles.flex}>
              <Txt variant="h1" accessibilityRole="header">
                {trainer.name}
              </Txt>
              <Txt variant="meta" tone="ink2">
                {trainer.role}
              </Txt>
            </View>
          </View>
          <FactStrip
            style={styles.strip}
            facts={[
              { value: `${trainer.yearsTeaching} yrs`, label: "Teaching" },
              { value: trainer.learnersCount, label: "Learners" },
              { value: trainer.rating.toFixed(1), label: `${trainer.reviewsCount} reviews` },
            ]}
          />
        </FadeUp>

        <FadeUp index={1}>
          <SectionTitle title="About" />
          <Txt variant="body" tone="ink2" style={pad}>
            {trainer.bio}
          </Txt>

          <SectionTitle title="Batches she teaches" />
          {trainer.batches.map((b, i) => {
            const [dayNum = "", mon = ""] = b.nextBatch.split(" ");
            return (
              <View key={b.courseId}>
                <PressScale
                  onPress={() => router.push(`/courses/${b.courseId}` as never)}
                  style={[styles.batchRow, pad]}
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
                    <Txt variant="h3">{b.title}</Txt>
                    <Txt variant="meta" tone="ink2">
                      {b.schedule}
                    </Txt>
                    <View style={styles.facts}>
                      <Txt variant="monoSm" tone="ink2">
                        {b.seatsLeft} of {b.capacity} seats left
                      </Txt>
                      <Txt variant="mono" tone="ink">
                        {inr(b.fee)}
                      </Txt>
                    </View>
                  </View>
                </PressScale>
                {i < trainer.batches.length - 1 ? <Hairline inset={gutter} /> : null}
              </View>
            );
          })}
        </FadeUp>
      </Animated.ScrollView>
      <StickyBar
        left={
          <View>
            <Txt variant="label">1-on-1 demo</Txt>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              Free, 60 min
            </Txt>
          </View>
        }
        right={<Button label="Book a free 1-on-1 demo" size="lg" block={false} onPress={() => router.push(`/book/${primaryCourseId}` as never)} />}
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  scroll: { paddingBottom: 32 },
  head: { flexDirection: "row", alignItems: "center", gap: 16, paddingTop: 4 },
  strip: { marginTop: 20 },
  batchRow: { flexDirection: "row", gap: 14, paddingVertical: 16, alignItems: "flex-start" },
  dateCol: { width: 44, alignItems: "flex-start" },
  dayNum: { fontSize: 20, lineHeight: 24, fontFamily: font.monoMedium },
  month: { fontSize: 12, lineHeight: 16 },
  facts: { flexDirection: "row", justifyContent: "space-between", marginTop: 6, gap: 12 },
});
