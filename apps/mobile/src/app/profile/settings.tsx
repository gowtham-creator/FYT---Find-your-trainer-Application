import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { backend } from "../../backend";
import { appearanceIconFor, Eyebrow, Hairline, Icon, Page, Row, Toggle, TopBar, Txt } from "../../components";
import { appVersion } from "../../config/app-info";
import { appEnv } from "../../config/env";
import { useSessionStore } from "../../session/store";
import { useUiStore, type AppearancePref } from "../../session/uiStore";
import { radius, useColumn, usePalette } from "../../theme";

const APPEARANCE_OPTIONS: readonly { pref: AppearancePref; sub: string }[] = [
  { pref: "System", sub: "Match device appearance" },
  { pref: "Light", sub: "Warm paper · Daylight clarity" },
  { pref: "Dark", sub: "Obsidian · Low-light comfort" },
];

/** S22 Settings: Reminders toggles, App rows (Appearance, Help, Terms), Sign out, and version footer. */
export default function SettingsScreen() {
  const p = usePalette();
  const router = useRouter();
  const column = useColumn(640);
  const setSession = useSessionStore((s) => s.set);
  const userDoc = useSessionStore((s) => s.userDoc);
  const canSwitchTrainer = userDoc?.role === "provider" || appEnv.authBypass;
  const reminders = useUiStore((s) => s.reminders);
  const setReminder = useUiStore((s) => s.setReminder);
  const appearance = useUiStore((s) => s.appearance);
  const setAppearance = useUiStore((s) => s.setAppearance);
  const [appearanceSheet, setAppearanceSheet] = useState(false);

  const signOut = () => {
    if (Platform.OS === "web") return void backend().signOut();
    Alert.alert("Sign out of FYT?", undefined, [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: () => void backend().signOut() },
    ]);
  };

  return (
    <Page bottom>
      <TopBar title="Settings" />
      <ScrollView contentContainerStyle={[styles.scroll, column]}>
        <Eyebrow style={styles.firstEyebrow}>Reminders</Eyebrow>
        <Hairline />
        <Row
          label="Class reminders"
          sub="10 minutes before, when the Meet link is ready"
          chevron={false}
          right={<Toggle label="Class reminders" value={reminders.classReminders} onChange={(v) => setReminder("classReminders", v)} />}
        />
        <Row
          label="New batches near you"
          sub="At most one a week"
          chevron={false}
          right={<Toggle label="New batches near you" value={reminders.newBatchesNearYou} onChange={(v) => setReminder("newBatchesNearYou", v)} />}
        />
        <Row
          label="SMS for bookings"
          sub="In case notifications are off"
          chevron={false}
          last
          right={<Toggle label="SMS for bookings" value={reminders.smsForBookings} onChange={(v) => setReminder("smsForBookings", v)} />}
        />
        <Hairline />

        <Eyebrow>App</Eyebrow>
        <Hairline />
        <Row icon={appearanceIconFor(appearance)} label="Appearance" value={appearance} onPress={() => setAppearanceSheet(true)} />
        {canSwitchTrainer ? (
          <Row
            icon="trainer"
            label="Switch to Trainer workspace"
            sub={userDoc?.role === "provider" ? "Open your daily classes, schedule, and Meet controls" : "Preview Trainer schedule, attendance, and conversion view"}
            onPress={() => setSession({ workspaceMode: "trainer" })}
          />
        ) : null}
        <Row label="Help and support" onPress={() => undefined} />
        <Row label="Terms and privacy" last onPress={() => undefined} />
        <Hairline />

        <View style={styles.signOutGroup}>
          <Hairline />
          <Row icon="logout" iconColor={p.bad} label="Sign out" labelTone="bad" chevron={false} onPress={signOut} />
          <Row icon="lock" iconColor={p.bad} label="Delete account" sub="Permanently remove your profile and bookings" labelTone="bad" last onPress={() => router.push("/profile/delete" as never)} />
          <Hairline />
        </View>

        {appEnv.authBypass ? <DevGates /> : null}

        <Txt variant="monoSm" tone="ink3" style={styles.version}>
          FYT {appVersion()} (42)
          {appEnv.env !== "prod" ? ` · ${appEnv.env}` : ""}
        </Txt>
      </ScrollView>

      <Modal visible={appearanceSheet} transparent animationType="fade" onRequestClose={() => setAppearanceSheet(false)}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close appearance picker"
          style={[styles.scrim, { backgroundColor: p.scrim }]}
          onPress={() => setAppearanceSheet(false)}
        >
          <Pressable
            accessible={false}
            accessibilityRole="none"
            accessibilityLabel="Appearance picker"
            style={[styles.sheet, { backgroundColor: p.surface, borderColor: p.lineStrong }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={[styles.grab, { backgroundColor: p.lineStrong }]} />
            <Txt variant="h2" style={styles.sheetTitle}>
              Appearance
            </Txt>
            {APPEARANCE_OPTIONS.map(({ pref, sub }, i) => {
              const selected = appearance === pref;
              return (
                <Row
                  key={pref}
                  icon={appearanceIconFor(pref)}
                  iconColor={selected ? p.accent : p.ink2}
                  label={pref}
                  sub={sub}
                  chevron={false}
                  last={i === APPEARANCE_OPTIONS.length - 1}
                  right={selected ? <Icon name="check" size={20} weight="bold" color={p.accent} /> : null}
                  onPress={() => {
                    setAppearance(pref);
                    setAppearanceSheet(false);
                  }}
                />
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </Page>
  );
}

/** Bypass-only: preview the maintenance and update gates without touching config/public. */
function DevGates() {
  const b = backend() as ReturnType<typeof backend> & { setConfig?: (patch: object) => void };
  const config = useSessionStore((s) => s.config);
  if (!b.setConfig || !config) return null;
  return (
    <View>
      <Eyebrow>Dev gate preview</Eyebrow>
      <Row
        label="Show maintenance for 10 seconds"
        onPress={() => {
          b.setConfig!({ maintenance: { on: true, message: "Preview of the maintenance gate.", until: Date.now() + 10_000 } });
          setTimeout(() => b.setConfig!({ maintenance: { on: false } }), 10_000);
        }}
      />
      <Row
        label="Show update required for 10 seconds"
        last
        onPress={() => {
          b.setConfig!({ minAppVersion: { android: "999.0.0", ios: "999.0.0" } });
          setTimeout(() => b.setConfig!({ minAppVersion: config.minAppVersion }), 10_000);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingBottom: 32 },
  firstEyebrow: { paddingTop: 8 },
  signOutGroup: { marginTop: 22 },
  version: { fontSize: 12, lineHeight: 16, textAlign: "center", marginTop: "auto", paddingTop: 32, paddingBottom: 8 },
  scrim: { flex: 1, justifyContent: "flex-end" },
  sheet: { borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, borderTopWidth: 1, paddingTop: 10, paddingBottom: 28 },
  grab: { width: 36, height: 5, borderRadius: 3, alignSelf: "center", marginBottom: 12 },
  sheetTitle: { paddingHorizontal: 20, paddingBottom: 8 },
});
