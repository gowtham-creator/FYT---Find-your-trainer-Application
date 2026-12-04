import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { DEFAULT_CONFIG_PUBLIC, type SaveProfileRequest } from "@fyt/domain";
import { backend, BackendError } from "../../backend";
import { Button, Chip, Icon, Row, Screen, Segmented, TextField, TopBar, Txt } from "../../components";
import { AREAS, CORPORATE_TECH_STACKS, PREFERRED_BATCHES } from "../../fixtures";
import { messageFor } from "../../lib/messages";
import { useSessionStore } from "../../session/store";
import { useUiStore } from "../../session/uiStore";
import { font, radius, usePalette } from "../../theme";

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/**
 * S06 Details (+ v4-09 Corporate onboarding): step 2 of 2. Validation uses the
 * shared @fyt/domain rule, run again by saveProfileV1.
 */
export default function Details() {
  const p = usePalette();
  const router = useRouter();
  const user = useSessionStore((s) => s.userDoc);
  const taxonomy = useSessionStore((s) => s.config?.taxonomy) ?? DEFAULT_CONFIG_PUBLIC.taxonomy;
  const student = user?.segment !== "corporate";
  const preferredBatch = useUiStore((s) => s.preferredBatch);
  const setPreferredBatch = useUiStore((s) => s.setPreferredBatch);

  const [name, setName] = useState(user?.name ?? "");
  const [institution, setInstitution] = useState(user?.institution ?? "");
  const [area, setArea] = useState(user?.area ?? (student ? "Ameerpet" : "Madhapur"));
  const [areaSheet, setAreaSheet] = useState(false);
  const [currentRole, setCurrentRole] = useState(user?.currentRole ?? "");
  const [years, setYears] = useState(user?.yearsExperience?.toString() ?? "");
  const [interests, setInterests] = useState<string[]>(user?.interests ?? []);
  const [skills, setSkills] = useState<string[]>(user?.skillsToLearn ?? []);
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const techChoices = student
    ? taxonomy.techStacks
    : Array.from(new Set([...CORPORATE_TECH_STACKS, ...taxonomy.techStacks]));

  const save = useMutation({
    mutationFn: (req: SaveProfileRequest) => backend().saveProfile(req),
    onError: (e) => setErrors(e instanceof BackendError && e.fieldErrors ? e.fieldErrors : { _: [messageFor(e instanceof BackendError ? e.code : undefined)] }),
  });

  const submit = () => {
    setErrors({});
    const yearsNum = years.trim() === "" ? undefined : Number.parseInt(years, 10);
    save.mutate(
      student
        ? { step: "details", name, institution, area, interests, skillsToLearn: skills }
        : { step: "details", name, area, currentRole, yearsExperience: Number.isNaN(yearsNum) ? undefined : yearsNum, skillsToLearn: skills },
    );
  };
  const err = (k: string) => errors[k]?.[0] ?? null;

  return (
    <Screen
      header={<TopBar onBack={() => router.replace("/onboarding/segment")} />}
      footer={<Button label={student ? "Show my batches" : "Show evening and weekend batches"} onPress={submit} loading={save.isPending} />}
    >
      <View style={styles.head}>
        <Txt variant="caption" tone="ink3">
          {student ? "2 of 2 · Student details" : "2 of 2 · Working professional"}
        </Txt>
        <Txt variant="h1" accessibilityRole="header">
          {student ? "A few details" : "Your work background"}
        </Txt>
      </View>

      <TextField
        label="Your name"
        value={name}
        onChangeText={setName}
        placeholder={student ? "Ananya Sharma" : "Rohan Deshmukh"}
        autoComplete="name"
        textContentType="name"
        error={err("name")}
      />

      {student ? (
        <TextField label="College" value={institution} onChangeText={setInstitution} placeholder="CBIT, Gandipet" error={err("institution")} />
      ) : (
        <>
          <TextField label="Current role" value={currentRole} onChangeText={setCurrentRole} placeholder="QA Engineer" error={err("currentRole")} />
          <TextField
            label="Experience"
            value={years}
            onChangeText={(t) => setYears(t.replace(/\D/g, "").slice(0, 2))}
            placeholder="4 yrs"
            keyboardType="number-pad"
            error={err("yearsExperience")}
            mono
          />
          <View style={styles.group}>
            <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
              Preferred batch
            </Txt>
            <Segmented
              options={PREFERRED_BATCHES}
              value={(PREFERRED_BATCHES.includes(preferredBatch as (typeof PREFERRED_BATCHES)[number]) ? preferredBatch : "Weekends") as (typeof PREFERRED_BATCHES)[number]}
              onChange={setPreferredBatch}
            />
          </View>
        </>
      )}

      <View style={styles.group}>
        <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
          {student ? "Area for classroom batches" : "Workplace area"}
        </Txt>
        <Pressable
          onPress={() => setAreaSheet(true)}
          accessibilityRole="button"
          accessibilityLabel={`${student ? "Area for classroom batches" : "Workplace area"}: ${area}`}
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
            What do you want to learn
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

      <View style={styles.group}>
        <Txt variant="meta" style={{ fontFamily: font.sansMedium, color: p.ink }}>
          {student ? "Tech skills you want" : "Tech stack to learn"}
        </Txt>
        <View style={styles.chips}>
          {techChoices.map((c) => (
            <Chip key={c} label={c} selected={skills.includes(c)} onPress={() => setSkills((l) => toggle(l, c))} />
          ))}
        </View>
        {err("skillsToLearn") ? (
          <Txt variant="caption" tone="bad">
            {err("skillsToLearn")}
          </Txt>
        ) : null}
      </View>

      {err("_") ? (
        <Txt variant="caption" tone="bad">
          {err("_")}
        </Txt>
      ) : null}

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
              {student ? "Area for classroom batches" : "Workplace area"}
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
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  head: { gap: 6, paddingTop: 8, paddingBottom: 6 },
  group: { gap: 8 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  selectField: {
    height: 52,
    borderRadius: radius.control,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 10,
  },
  scrim: { flex: 1, justifyContent: "flex-end" },
  sheet: { borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingTop: 10, paddingBottom: 28 },
  grab: { width: 36, height: 5, borderRadius: 3, alignSelf: "center", marginBottom: 12 },
  sheetTitle: { paddingHorizontal: 20, paddingBottom: 8 },
});
