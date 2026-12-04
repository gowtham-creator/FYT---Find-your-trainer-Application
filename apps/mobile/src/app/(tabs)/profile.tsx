import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { formatIndianPhone } from "@fyt/domain";
import { Avatar, Button, Card, Eyebrow, FadeUp, Hairline, IconButton, LargeTitle, Page, Progress, RailItem, Row, SectionTitle, SplitView, TextLink, Txt } from "../../components";
import { CourseRow } from "../../features/catalog/CourseRow";
import { BATCH, COURSES, LEARNER } from "../../fixtures";
import { useSessionStore } from "../../session/store";
import { useUiStore } from "../../session/uiStore";
import { font, useColumn, useLayout, useTwoPane } from "../../theme";

/** S20 Profile (v3): identity, completeness card, Learning and About you groups; Settings via top-right gear. */
export default function Profile() {
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(640);
  const twoPane = useTwoPane();
  const user = useSessionStore((s) => s.userDoc);
  const phone = useSessionStore((s) => s.authUser?.phone);
  const savedCourseIds = useUiStore((s) => s.savedCourseIds);
  const sessions = useUiStore((s) => s.sessions);

  const name = user?.name || LEARNER.name;
  const corporate = user?.segment === "corporate";
  const college = user?.institution || LEARNER.college;
  const area = user?.area || LEARNER.area;
  const roleLabel = corporate
    ? `Working professional · ${user?.currentRole ?? "QA engineer"}`
    : `Final-year student · ${college.split(",")[0]}`;

  const hasEducation = (user?.education?.length ?? 0) > 0;
  const pct = hasEducation ? 100 : 60;
  const savedCourses = COURSES.filter((c) => savedCourseIds.includes(c.id));
  const interestsSub = (user?.interests?.length ? user.interests : ["Full stack", "Java"]).join(", ");

  const list = (
    <ScrollView contentContainerStyle={[styles.pb, twoPane ? null : column]}>
      <LargeTitle
        title="Profile"
        actions={<IconButton name="settings" label="Settings" onPress={() => router.push("/profile/settings" as never)} />}
      />

      <FadeUp index={0} style={[styles.identity, { paddingHorizontal: gutter }]}>
        <Avatar name={name} size={64} />
        <View style={styles.flex}>
          <Txt variant="h2">{name}</Txt>
          <Txt variant="mono" tone="ink2">
            {phone ? formatIndianPhone(phone) : LEARNER.phone}
          </Txt>
          <Txt variant="caption" tone="ink3" style={[styles.regular, styles.mt2]}>
            {roleLabel}
          </Txt>
        </View>
        <Button label="Edit" variant="tonal" size="sm" block={false} onPress={() => router.push("/profile/edit" as never)} />
      </FadeUp>

      <FadeUp index={1} style={[styles.completeWrap, { paddingHorizontal: gutter }]}>
        <Card>
          <View style={styles.completeRow}>
            <Txt variant="label">Profile {pct}% done</Txt>
            <TextLink label={hasEducation ? "Edit education" : "Add education"} onPress={() => router.push("/profile/edit" as never)} />
          </View>
          <View style={styles.mt2}>
            <Progress value={pct} of={100} />
          </View>
          <Txt variant="caption" tone="ink3" style={styles.regular}>
            Institutes use your degree and passing year to place you in the right batch
          </Txt>
        </Card>
      </FadeUp>

      <FadeUp index={2}>
        <Eyebrow>Learning</Eyebrow>
        <Hairline />
        <Row icon="calendar" label="Bookings" value={String(sessions.length)} mono onPress={() => router.push("/bookings" as never)} />
        <Row icon="bookmark" label="Saved courses" value={String(savedCourses.length)} mono onPress={() => router.push("/explore" as never)} />
        <Row icon="book-open" label="Interests" sub={interestsSub} onPress={() => router.push("/profile/edit" as never)} last />
        <Hairline />

        <Eyebrow>About you</Eyebrow>
        <Hairline />
        {corporate ? (
          <>
            <Row icon="briefcase" label="Current role" value={user?.currentRole ?? "QA engineer"} onPress={() => router.push("/profile/edit" as never)} />
            <Row icon="clock" label="Experience" value={`${user?.yearsExperience ?? 3} yr`} mono onPress={() => router.push("/profile/edit" as never)} />
          </>
        ) : (
          <Row icon="institute" label="College" value={college} onPress={() => router.push("/profile/edit" as never)} />
        )}
        <Row icon="pin" label="Area" value={area} onPress={() => router.push("/profile/edit" as never)} last />
        <Hairline />
      </FadeUp>
    </ScrollView>
  );

  if (!twoPane) return <Page>{list}</Page>;

  return (
    <Page>
      <SplitView
        lead={list}
        detail={
          <ScrollView contentContainerStyle={styles.pb}>
            <FadeUp index={1}>
              <SectionTitle title="Your week" caption="Everything you've booked, in order" action="All bookings" onAction={() => router.push("/bookings" as never)} />
              {sessions.slice(0, 3).map((x, i) => (
                <RailItem key={x.id} time={x.time} sub={i === 0 ? "Today" : x.dayLabel.slice(0, 6)} first={i === 0} last={i === 2} active={i === 0} onPress={() => router.push(`/bookings/${x.id}` as never)}>
                  <Txt variant="label">{x.title}</Txt>
                  <Txt variant="meta" tone="ink2">
                    {x.context}
                  </Txt>
                </RailItem>
              ))}
            </FadeUp>
            <FadeUp index={2}>
              <SectionTitle title="Your batch" />
              <View style={[styles.batch, { paddingHorizontal: gutter }]}>
                <Txt variant="h3">{BATCH.course}</Txt>
                <Progress value={BATCH.attended} of={BATCH.of} />
                <Txt variant="caption" tone="ink3" style={styles.regular}>
                  Week {BATCH.week} of {BATCH.weeks} · {BATCH.module}
                </Txt>
              </View>
            </FadeUp>
            <FadeUp index={3}>
              <SectionTitle title="Saved courses" caption="Demos are free. Book one before the batch fills." />
              {savedCourses.map((c, i) => (
                <CourseRow key={c.id} course={c} last={i === savedCourses.length - 1} onPress={() => router.push(`/courses/${c.id}` as never)} />
              ))}
            </FadeUp>
          </ScrollView>
        }
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 32 },
  mt2: { marginTop: 2 },
  identity: { flexDirection: "row", alignItems: "center", gap: 14, paddingTop: 6 },
  completeWrap: { paddingTop: 20 },
  completeRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  batch: { gap: 10 },
});
