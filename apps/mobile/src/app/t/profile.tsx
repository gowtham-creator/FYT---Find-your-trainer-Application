import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { backend } from "../../backend";
import {
  Avatar,
  Button,
  Card,
  Chip,
  Eyebrow,
  FactStrip,
  FadeUp,
  Hairline,
  IconButton,
  LargeTitle,
  Page,
  Progress,
  Row,
  ThemeToggleButton,
  Txt,
} from "../../components";
import { TRAINER_PROFILE_SUMMARY } from "../../fixtures";
import { useSessionStore } from "../../session/store";
import { font, useColumn, useLayout, usePalette } from "../../theme";

/** T05 Trainer Profile: studio avatar, November conversion progress, specialisations, and Learner workspace switcher. */
export default function TrainerProfileScreen() {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(720);
  const pad = { paddingHorizontal: gutter };
  const setSession = useSessionStore((s) => s.set);

  return (
    <Page>
      <LargeTitle
        title="Profile"
        actions={
          <>
            <ThemeToggleButton />
            <IconButton name="settings" label="Settings" onPress={() => router.push("/profile/settings" as never)} />
          </>
        }
      />
      <ScrollView contentContainerStyle={[column, styles.pb]}>
        <FadeUp index={0} style={[pad, styles.identity]}>
          <Avatar name={TRAINER_PROFILE_SUMMARY.name} size={64} />
          <View style={styles.flex}>
            <Txt variant="h2">{TRAINER_PROFILE_SUMMARY.name}</Txt>
            <Txt variant="meta" tone="ink2">
              {TRAINER_PROFILE_SUMMARY.roleLine}
            </Txt>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              {TRAINER_PROFILE_SUMMARY.instituteLine}
            </Txt>
          </View>
          <Button label="Edit" variant="tonal" size="sm" block={false} onPress={() => router.push("/profile/settings" as never)} />
        </FadeUp>

        <FadeUp index={1} style={pad}>
          <FactStrip
            style={styles.strip}
            facts={[
              { value: TRAINER_PROFILE_SUMMARY.demoToBatchPercent, label: "Demo to batch" },
              { value: TRAINER_PROFILE_SUMMARY.batchesCount, label: "Batches" },
              { value: TRAINER_PROFILE_SUMMARY.jobReferralsCount, label: "Job referrals" },
            ]}
          />
        </FadeUp>

        <FadeUp index={2} style={[pad, styles.mt16]}>
          <Card>
            <View style={styles.convRow}>
              <Txt variant="label">November demo conversion</Txt>
              <Txt variant="mono">
                {TRAINER_PROFILE_SUMMARY.monthCompletedDemos}/{TRAINER_PROFILE_SUMMARY.monthTotalDemos}
              </Txt>
            </View>
            <View style={styles.mt8}>
              <Progress value={TRAINER_PROFILE_SUMMARY.monthCompletedDemos} of={TRAINER_PROFILE_SUMMARY.monthTotalDemos} />
            </View>
            <Txt variant="caption" tone="ink3" style={[styles.regular, styles.mt8]}>
              {TRAINER_PROFILE_SUMMARY.monthCompletedDemos} learners enrolled from {TRAINER_PROFILE_SUMMARY.monthTotalDemos} demos taken this month
            </Txt>
          </Card>
        </FadeUp>

        <FadeUp index={3}>
          <Eyebrow>Specialisations</Eyebrow>
          <View style={[pad, styles.chips]}>
            {TRAINER_PROFILE_SUMMARY.specialisations.map((sp) => (
              <Chip key={sp} label={sp} selected={false} onPress={() => undefined} />
            ))}
          </View>

          <Eyebrow>Account and workspace</Eyebrow>
          <Hairline />
          <Row icon="calendar" label="Active batches" value="2" mono onPress={() => router.push("/t/sessions" as never)} />
          <Row icon="video" label="Google Meet defaults" value="Auto link" onPress={() => router.push("/t/schedule" as never)} />
          <Row icon="institute" label="Institute link" value="Vidyarth" onPress={() => undefined} />
          <Row
            icon="people"
            label="Switch to Learner app"
            sub="Browse courses and bookings as Student / Working Pro"
            onPress={() => setSession({ loginIntent: "learner", workspaceMode: "learner" })}
          />
          <Row icon="logout" iconColor={p.bad} label="Sign out" labelTone="bad" chevron={false} last onPress={() => void backend().signOut()} />
          <Hairline />
        </FadeUp>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0, gap: 2 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 110 },
  identity: { flexDirection: "row", alignItems: "center", gap: 14, paddingTop: 6 },
  strip: { marginTop: 18 },
  mt8: { marginTop: 8 },
  mt16: { marginTop: 16 },
  convRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, paddingBottom: 8 },
});
