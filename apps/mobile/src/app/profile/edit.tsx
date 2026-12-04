import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { DEFAULT_CONFIG_PUBLIC, formatIndianPhone, type SaveProfileRequest } from "@fyt/domain";
import { backend, BackendError } from "../../backend";
import { Chip, Icon, Page, Row, TextField, TextLink, TopBar, Txt } from "../../components";
import { AREAS, LEARNER } from "../../fixtures";
import { messageFor } from "../../lib/messages";
import { useSessionStore } from "../../session/store";
import { font, radius, useColumn, useLayout, usePalette } from "../../theme";

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/**
 * S21 Edit details: X close left, Save link right, disabled mobile number
 * field, College / Degree + Passing year (or corporate fields), Area selector,
 * and Interests chips saved through `backend().saveProfile({ step: "edit", ... })`.
 */
export default function EditProfile() {
  const p = usePalette();
  const router = useRouter();
  const { gutter } = useLayout();
  const column = useColumn(640);
  const user = useSessionStore((s) => s.userDoc);
  const phone = useSessionStore((s) => s.authUser?.phone);
  const taxonomy = useSessionStore((s) => s.config?.taxonomy) ?? DEFAULT_CONFIG_PUBLIC.taxonomy;
  const student = user?.segment !== "corporate";

  const [name, setName] = useState(user?.name || LEARNER.name);
  const [institution, setInstitution] = useState(user?.institution || LEARNER.college);
  const [degree, setDegree] = useState(user?.education?.[0]?.degree || LEARNER.degree);
  const [passingYear, setPassingYear] = useState(user?.education?.[0]?.endYear?.toString() || LEARNER.passingYear);
  const [currentRole, setCurrentRole] = useState(user?.currentRole || "QA engineer");
  const [years, setYears] = useState(user?.yearsExperience?.toString() || "3");
  const [area, setArea] = useState(user?.area || LEARNER.area);
  const [interests, setInterests] = useState<string[]>(user?.interests?.length ? user.interests : ["Software development"]);
  const [areaSheet, setAreaSheet] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const save = useMutation({
    mutationFn: (req: SaveProfileRequest) => backend().saveProfile(req),
    onSuccess: () => {
      if (router.canGoBack()) router.back();
      else router.replace("/profile" as never);
    },
    onError: (e) => setErrors(e instanceof BackendError && e.fieldErrors ? e.fieldErrors : { _: [messageFor(e instanceof BackendError ? e.code : undefined)] }),
  });

  const onSave = () => {
    setErrors({});
    const endYearNum = Number.parseInt(passingYear, 10);
    const yearsNum = Number.parseInt(years, 10);
    if (student) {
      save.mutate({
        step: "edit",
        name,
        institution,
        area,
        interests,
        education: degree.trim()
          ? [{ institution: institution.trim() || LEARNER.college, degree: degree.trim(), ...(Number.isFinite(endYearNum) ? { endYear: endYearNum } : {}) }]
          : undefined,
      });
    } else {
      save.mutate({
        step: "edit",
        name,
        area,
        currentRole,
        yearsExperience: Number.isFinite(yearsNum) ? yearsNum : 0,
      });
    }
  };

  const err = (k: string) => errors[k]?.[0] ?? null;

  return (
    <Page bottom>
      <TopBar
        title="Edit details"
        backIcon="close"
        backLabel="Close"
        actions={
          <View style={styles.saveAction}>
            <TextLink label={save.isPending ? "Saving…" : "Save"} onPress={save.isPending ? undefined : onSave} />
          </View>
        }
      />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingHorizontal: gutter }, column]} keyboardShouldPersistTaps="handled">
        <TextField label="Name" value={name} onChangeText={setName} error={err("name")} />

        <View style={styles.group}>
          <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
            Mobile number
          </Txt>
          <View style={[styles.disabledField, { backgroundColor: p.sunken }]}>
            <Txt variant="mono" tone="ink3">
              {phone ? formatIndianPhone(phone) : LEARNER.phone}
            </Txt>
          </View>
          <Txt variant="caption" tone="ink3" style={styles.regular}>
            To change it, sign in with the new number
          </Txt>
        </View>

        {student ? (
          <>
            <TextField label="College" value={institution} onChangeText={setInstitution} error={err("institution")} />
            <View style={styles.splitRow}>
              <View style={styles.flex}>
                <TextField label="Degree" value={degree} onChangeText={setDegree} />
              </View>
              <View style={styles.yearCol}>
                <TextField
                  label="Passing year"
                  value={passingYear}
                  onChangeText={(t) => setPassingYear(t.replace(/\D/g, "").slice(0, 4))}
                  keyboardType="number-pad"
                  mono
                />
              </View>
            </View>
          </>
        ) : (
          <View style={styles.splitRow}>
            <View style={styles.flex}>
              <TextField label="Current role" value={currentRole} onChangeText={setCurrentRole} error={err("currentRole")} />
            </View>
            <View style={styles.yearCol}>
              <TextField
                label="Years"
                value={years}
                onChangeText={(t) => setYears(t.replace(/\D/g, "").slice(0, 2))}
                keyboardType="number-pad"
                error={err("yearsExperience")}
                mono
              />
            </View>
          </View>
        )}

        <View style={styles.group}>
          <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
            Area
          </Txt>
          <Pressable
            onPress={() => setAreaSheet(true)}
            accessibilityRole="button"
            accessibilityLabel={`Area: ${area}`}
            style={[styles.selectField, { backgroundColor: p.surface, borderColor: p.lineStrong }]}
          >
            <Icon name="pin" size={16} color={p.ink3} />
            <Txt variant="bodyLg" style={styles.flex}>
              {area}
            </Txt>
            <Icon name="chevron-down" size={16} color={p.ink2} />
          </Pressable>
        </View>

        {student ? (
          <View style={styles.group}>
            <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
              Interests
            </Txt>
            <View style={styles.chips}>
              {taxonomy.categories.map((c) => (
                <Chip key={c} label={c} selected={interests.includes(c)} onPress={() => setInterests((l) => toggle(l, c))} />
              ))}
            </View>
            {err("interests") ? (
              <Txt variant="caption" tone="bad">
                {err("interests")}
              </Txt>
            ) : null}
          </View>
        ) : null}

        {err("_") ? (
          <Txt variant="caption" tone="bad">
            {err("_")}
          </Txt>
        ) : null}
      </ScrollView>

      <Modal visible={areaSheet} transparent animationType="fade" onRequestClose={() => setAreaSheet(false)}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close area picker"
          style={[styles.scrim, { backgroundColor: p.scrim }]}
          onPress={() => setAreaSheet(false)}
        >
          <Pressable
            accessible={false}
            accessibilityRole="none"
            accessibilityLabel="Area picker"
            style={[styles.sheet, { backgroundColor: p.surface }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={[styles.grab, { backgroundColor: p.lineStrong }]} />
            <Txt variant="h2" style={styles.sheetTitle}>
              Area
            </Txt>
            {AREAS.map((a, i) => (
              <Row
                key={a}
                label={a}
                icon="pin"
                chevron={false}
                last={i === AREAS.length - 1}
                right={area === a ? <Icon name="check" size={20} weight="bold" color={p.accent} /> : null}
                onPress={() => {
                  setArea(a);
                  setAreaSheet(false);
                }}
              />
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  regular: { fontFamily: font.sans },
  saveAction: { paddingHorizontal: 8 },
  scroll: { paddingTop: 8, paddingBottom: 40, gap: 18 },
  group: { gap: 8 },
  disabledField: { height: 52, borderRadius: radius.control, paddingHorizontal: 16, justifyContent: "center" },
  splitRow: { flexDirection: "row", gap: 12 },
  yearCol: { width: 120 },
  selectField: {
    height: 52,
    borderRadius: radius.control,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 10,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  scrim: { flex: 1, justifyContent: "flex-end" },
  sheet: { borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingTop: 10, paddingBottom: 28 },
  grab: { width: 36, height: 5, borderRadius: 3, alignSelf: "center", marginBottom: 12 },
  sheetTitle: { paddingHorizontal: 20, paddingBottom: 8 },
});
