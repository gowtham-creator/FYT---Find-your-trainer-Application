import { useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { Avatar, Button, Chip, Eyebrow, Hairline, Icon, LargeTitle, Page, PressScale, Row, Segmented, SplitView, TabStrip, TextLink, Txt } from "../../components";
import { CourseDetail } from "../../features/catalog/CourseDetail";
import { CourseRow } from "../../features/catalog/CourseRow";
import { DEFAULT_EXPLORE_FILTERS, filterAndSortCourses, type ExploreFilters, type ExploreSort, type ModeFilter } from "../../features/catalog/filters";
import { COURSES, INSTITUTES, MENTORS, TRAINERS } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, radius, useLayout, usePalette } from "../../theme";

const TABS = ["Courses", "Trainers", "Institutes", "Mentors"] as const;
const QUICK = ["This month", "Weekend", "Evening", "Online"] as const;
const WHEN_OPTIONS = ["Weekday mornings", "Weekday evenings", "Weekends"] as const;
const AREA_OPTIONS = ["Ameerpet", "Madhapur", "SR Nagar", "Gachibowli"] as const;

const toggleItem = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

/**
 * S08 Explore + S09 Filters modal sheet. Date-lead CourseRows, search with
 * recent searches, and 4 tabs (Courses, Trainers, Institutes, Mentors).
 */
export default function Explore() {
  const p = usePalette();
  const router = useRouter();
  const { gutter, split } = useLayout();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Courses");
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [draft, setDraft] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [searchFocused, setSearchFocused] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selected, setSelected] = useState(COURSES[0].id);

  const recentSearches = useUiStore((s) => s.recentSearches);
  const addRecentSearch = useUiStore((s) => s.addRecentSearch);

  const filteredCourses = filterAndSortCourses(COURSES, filters);
  const draftCourses = filterAndSortCourses(COURSES, draft);
  const activeFilterCount = (filters.mode !== "Any" ? 1 : 0) + filters.when.length + filters.areas.length;

  const openFilters = () => {
    setDraft(filters);
    setSheetOpen(true);
  };

  const showRecent = searchFocused && filters.query.trim().length === 0 && tab === "Courses";

  const list = (
    <ScrollView stickyHeaderIndices={[1]} contentContainerStyle={styles.pb} keyboardShouldPersistTaps="handled">
      <LargeTitle title="Explore" />
      <View style={{ backgroundColor: p.paper }}>
        <View style={[styles.searchRow, { paddingHorizontal: gutter }]}>
          <View
            style={[
              styles.search,
              {
                backgroundColor: searchFocused ? p.surface : p.sunken,
                borderColor: searchFocused ? p.accent : "transparent",
                borderWidth: searchFocused ? 1.5 : 0,
              },
            ]}
          >
            <Icon name="search" size={16} color={p.ink3} />
            <TextInput
              value={filters.query}
              onChangeText={(q) => setFilters((f) => ({ ...f, query: q }))}
              onFocus={() => setSearchFocused(true)}
              onSubmitEditing={() => addRecentSearch(filters.query)}
              placeholder="Course, skill or area"
              placeholderTextColor={p.ink3}
              accessibilityLabel="Search courses, skills or areas"
              style={[styles.searchInput, { color: p.ink }]}
            />
            {filters.query.length > 0 ? (
              <Pressable accessibilityLabel="Clear search" hitSlop={8} onPress={() => setFilters((f) => ({ ...f, query: "" }))}>
                <Icon name="close" size={16} color={p.ink2} />
              </Pressable>
            ) : null}
          </View>
          {searchFocused ? (
            <Pressable
              onPress={() => {
                setSearchFocused(false);
                setFilters((f) => ({ ...f, query: "" }));
              }}
              hitSlop={10}
              style={styles.cancelBtn}
            >
              <Txt variant="label" style={{ color: p.onAccentSoft }}>
                Cancel
              </Txt>
            </Pressable>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={activeFilterCount > 0 ? `Filters, ${activeFilterCount} active` : "Filters"}
              onPress={openFilters}
              style={[
                styles.filterBtn,
                {
                  backgroundColor: p.surface,
                  borderColor: activeFilterCount > 0 ? p.accent : p.lineStrong,
                },
              ]}
            >
              <Icon name="filter" size={20} color={activeFilterCount > 0 ? p.accent : p.ink} />
            </Pressable>
          )}
        </View>
        {!showRecent ? <TabStrip tabs={TABS} value={tab} onChange={setTab} /> : null}
      </View>

      {showRecent ? (
        <View>
          <Eyebrow>Recent</Eyebrow>
          {recentSearches.map((item, i) => (
            <Row
              key={item}
              icon="clock"
              label={item}
              chevron={false}
              last={i === recentSearches.length - 1}
              onPress={() => {
                setFilters((f) => ({ ...f, query: item }));
                setSearchFocused(false);
              }}
            />
          ))}
        </View>
      ) : tab === "Courses" ? (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.chips, { paddingHorizontal: gutter }]}>
            {QUICK.map((q) => (
              <Chip
                key={q}
                label={q}
                selected={filters.quick.includes(q)}
                onPress={() => setFilters((f) => ({ ...f, quick: toggleItem(f.quick, q) }))}
              />
            ))}
          </ScrollView>
          <View style={[styles.count, { paddingHorizontal: gutter }]}>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"} with open batches
            </Txt>
            <Pressable accessibilityRole="button" onPress={openFilters} hitSlop={12}>
              <Txt variant="caption" tone="ink2">
                {filters.sort}
              </Txt>
            </Pressable>
          </View>
          {filteredCourses.length === 0 ? (
            <View style={[styles.empty, { paddingHorizontal: gutter }]}>
              <Txt variant="h3">No batches match those filters</Txt>
              <Txt variant="meta" tone="ink2">
                Try clearing a filter or searching another area.
              </Txt>
              <Button label="Reset filters" variant="tonal" size="sm" block={false} onPress={() => setFilters(DEFAULT_EXPLORE_FILTERS)} />
            </View>
          ) : (
            filteredCourses.map((c, i) => (
              <CourseRow
                key={c.id}
                course={c}
                selected={split && c.id === selected}
                last={i === filteredCourses.length - 1}
                onPress={() => (split ? setSelected(c.id) : router.push(`/courses/${c.id}` as never))}
              />
            ))
          )}
        </>
      ) : tab === "Trainers" ? (
        <View style={styles.pt12}>
          {TRAINERS.map((t, i) => (
            <View key={t.id}>
              <PressScale onPress={() => router.push(`/trainers/${t.id}` as never)} style={[styles.entityRow, { paddingHorizontal: gutter }]}>
                <Avatar name={t.name} size={40} />
                <View style={styles.flex}>
                  <Txt variant="h3">{t.name}</Txt>
                  <Txt variant="meta" tone="ink2" numberOfLines={1}>
                    {t.role}
                  </Txt>
                  <Txt variant="monoSm" tone="ink3" style={styles.mt4}>
                    {t.yearsTeaching} yrs · {t.rating.toFixed(1)} ({t.reviewsCount} reviews)
                  </Txt>
                </View>
                <Icon name="chevron" size={16} color={p.ink3} />
              </PressScale>
              {i < TRAINERS.length - 1 ? <Hairline inset={gutter} /> : null}
            </View>
          ))}
        </View>
      ) : tab === "Institutes" ? (
        <View style={styles.pt12}>
          {INSTITUTES.map((inst, i) => (
            <View key={inst.id}>
              <PressScale onPress={() => router.push(`/institutes/${inst.id}` as never)} style={[styles.entityRow, { paddingHorizontal: gutter }]}>
                <View style={[styles.instBadge, { backgroundColor: p.surface, borderColor: p.line }]}>
                  <Icon name="institute" size={20} color={p.ink2} />
                </View>
                <View style={styles.flex}>
                  <Txt variant="h3">{inst.name}</Txt>
                  <Txt variant="meta" tone="ink2">
                    {inst.area} · since {inst.since}
                  </Txt>
                  <Txt variant="caption" tone="ink3" style={[styles.regular, styles.mt4]}>
                    {inst.courses.length} open {inst.courses.length === 1 ? "course" : "courses"}
                  </Txt>
                </View>
                <Icon name="chevron" size={16} color={p.ink3} />
              </PressScale>
              {i < INSTITUTES.length - 1 ? <Hairline inset={gutter} /> : null}
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.pt12}>
          {MENTORS.map((m, i) => (
            <View key={m.id}>
              <View style={[styles.entityRow, { paddingHorizontal: gutter }]}>
                <Avatar name={m.name} />
                <View style={styles.flex}>
                  <Txt variant="h3">{m.name}</Txt>
                  <Txt variant="meta" tone="ink2" numberOfLines={1}>
                    {m.line}
                  </Txt>
                  <Txt variant="caption" tone="ink3" style={styles.regular}>
                    {m.topic}
                  </Txt>
                </View>
                <Button label="Book" variant="tonal" size="sm" block={false} onPress={() => router.push(`/book/${COURSES[0].id}` as never)} />
              </View>
              {i < MENTORS.length - 1 ? <Hairline inset={gutter} /> : null}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );

  const course = COURSES.find((c) => c.id === selected) ?? COURSES[0];
  return (
    <Page>
      <SplitView lead={list} detail={<CourseDetail key={course.id} course={course} embedded />} />

      <Modal visible={sheetOpen} transparent animationType="fade" onRequestClose={() => setSheetOpen(false)}>
        <Pressable style={[styles.scrim, { backgroundColor: p.scrim }]} onPress={() => setSheetOpen(false)}>
          <Pressable style={[styles.sheet, { backgroundColor: p.surface }]} onPress={(e) => e.stopPropagation()}>
            <View style={[styles.grab, { backgroundColor: p.lineStrong }]} />
            <View style={styles.sheetHead}>
              <Txt variant="h2" style={styles.flex}>
                Filters
              </Txt>
              <TextLink label="Reset" onPress={() => setDraft(DEFAULT_EXPLORE_FILTERS)} />
            </View>

            <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
              Mode
            </Txt>
            <Segmented options={["Any", "Online", "Classroom"] as const} value={draft.mode} onChange={(mode: ModeFilter) => setDraft((d) => ({ ...d, mode }))} />

            <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
              When
            </Txt>
            <View style={styles.wrapChips}>
              {WHEN_OPTIONS.map((w) => (
                <Chip key={w} label={w} selected={draft.when.includes(w)} onPress={() => setDraft((d) => ({ ...d, when: toggleItem(d.when, w) }))} />
              ))}
            </View>

            <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
              Area
            </Txt>
            <View style={styles.wrapChips}>
              {AREA_OPTIONS.map((a) => (
                <Chip key={a} label={a} selected={draft.areas.includes(a)} onPress={() => setDraft((d) => ({ ...d, areas: toggleItem(d.areas, a) }))} />
              ))}
            </View>

            <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
              Sort by
            </Txt>
            <Segmented options={["Starting soonest", "Fee", "Rating"] as const} value={draft.sort} onChange={(sort: ExploreSort) => setDraft((d) => ({ ...d, sort }))} />

            <View style={styles.sheetFoot}>
              <Button
                label={`Show ${draftCourses.length} ${draftCourses.length === 1 ? "course" : "courses"}`}
                onPress={() => {
                  setFilters(draft);
                  setSheetOpen(false);
                }}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  regular: { fontFamily: font.sans },
  pb: { paddingBottom: 24 },
  pt12: { paddingTop: 8 },
  mt4: { marginTop: 2 },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingBottom: 8 },
  search: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, height: 46, paddingHorizontal: 14, borderRadius: radius.r12 },
  searchInput: { flex: 1, fontFamily: font.sans, fontSize: 15, paddingVertical: 8 },
  cancelBtn: { paddingHorizontal: 4, height: 46, justifyContent: "center" },
  filterBtn: { width: 46, height: 46, borderRadius: radius.r12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  chips: { gap: 8, paddingTop: 14, paddingBottom: 12 },
  count: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 2, paddingBottom: 4 },
  empty: { paddingTop: 32, gap: 10, alignItems: "flex-start" },
  entityRow: { flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 16 },
  instBadge: { width: 44, height: 44, borderRadius: radius.r12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  scrim: { flex: 1, justifyContent: "flex-end" },
  sheet: { borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 32 },
  grab: { width: 36, height: 5, borderRadius: 3, alignSelf: "center", marginBottom: 14 },
  sheetHead: { flexDirection: "row", alignItems: "center" },
  sheetLabel: { fontFamily: font.sansMedium, marginTop: 20, marginBottom: 8 },
  wrapChips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  sheetFoot: { marginTop: 24 },
});
