import { StyleSheet, View } from "react-native";
import { Hairline, PressScale, Txt } from "../../components";
import { inr, type Course } from "../../fixtures";
import { font, radius, useLayout, usePalette } from "../../theme";

/**
 * Date-lead CourseRow (v3/v4): next batch day & month in a 44 px left column,
 * title, institute + area, optional specialisation/certification tags, and mono
 * facts with fee right.
 */
export function CourseRow({ course, onPress, selected, last }: { course: Course; onPress: () => void; selected?: boolean; last?: boolean }) {
  const p = usePalette();
  const { gutter, width } = useLayout();
  const [dayNum = "", month = ""] = course.nextBatch.split(" ");
  const modeText = course.mode === "Online + Class" ? "online or class" : course.mode.toLowerCase();
  const tags: string[] = [];
  if (course.isSpecialisation) tags.push("Specialisation");
  if (course.certificationIncluded) tags.push("Certification included");

  return (
    <View style={{ backgroundColor: selected ? p.accentSoft : "transparent" }}>
      <PressScale
        onPress={onPress}
        scaleTo={0.985}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        accessibilityLabel={`${course.title}, ${course.level}, ${course.institute}, ${course.area}. ${course.mode}. ${course.weeks} weeks, next batch ${course.nextBatch}. Course fee ${inr(course.fee)} paid at institute, demo is free.`}
        style={[styles.row, { paddingHorizontal: gutter, gap: width < 360 ? 10 : 14 }]}
      >
        <View style={styles.date} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Txt variant="monoLg" style={styles.dayNum}>
            {dayNum}
          </Txt>
          <Txt variant="caption" tone="ink3" style={styles.month}>
            {month}
          </Txt>
        </View>
        <View style={styles.body}>
          <Txt variant="h3" numberOfLines={2}>
            {course.title}
          </Txt>
          <Txt variant="meta" tone="ink2" numberOfLines={1}>
            {course.institute}, {course.area}
          </Txt>
          {tags.length > 0 ? (
            <View style={styles.tags}>
              {tags.map((tag) => (
                <View key={tag} style={[styles.tagPill, { backgroundColor: tag === "Specialisation" ? p.accentSoft : p.sunken }]}>
                  <Txt variant="micro" style={{ color: tag === "Specialisation" ? p.onAccentSoft : p.ink2 }}>
                    {tag}
                  </Txt>
                </View>
              ))}
            </View>
          ) : null}
          <View style={styles.facts}>
            <Txt variant="monoSm" tone="ink2" style={styles.flex}>
              {course.level}, {course.weeks} weeks · {modeText}
            </Txt>
            <Txt variant="mono" tone="ink" numberOfLines={1} style={styles.fee}>
              {inr(course.fee)}
            </Txt>
          </View>
        </View>
      </PressScale>
      {last ? null : <Hairline inset={gutter} />}
    </View>
  );
}

const styles = StyleSheet.create({
  date: { width: 44, alignItems: "flex-start" },
  dayNum: { fontSize: 20, lineHeight: 24, fontFamily: font.monoMedium },
  month: { fontSize: 12, lineHeight: 16 },
  row: { flexDirection: "row", gap: 14, paddingVertical: 16, alignItems: "flex-start" },
  body: { flex: 1, minWidth: 0, gap: 2 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 4 },
  tagPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  facts: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", gap: 10, marginTop: 6 },
  flex: { flex: 1, minWidth: 0 },
  fee: { flexShrink: 0 },
});
