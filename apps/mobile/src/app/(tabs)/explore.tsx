import { useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { Avatar, Button, Card, Chip, Eyebrow, FeaturedAdsCarousel, Hairline, Icon, IconButton, LargeTitle, Page, Pill, PressScale, Row, Segmented, SlideIn, SplitView, TabStrip, TextLink, Txt } from "../../components";
import { CourseDetail } from "../../features/catalog/CourseDetail";
import { CourseRow } from "../../features/catalog/CourseRow";
import {
  DEFAULT_EXPLORE_FILTERS,
  FILTER_PRESETS,
  filterAndSortCourses,
  filterConsultants,
  filterProjects,
  type CountryFilter,
  type ExploreFilters,
  type ExploreSort,
  type ModeFilter,
  type ProjectFilterTrack,
} from "../../features/catalog/filters";
import { CONSULTANTS, COURSES, INSTITUTES, MENTORS, PROJECTS, TRAINERS, type CourseLevel } from "../../fixtures";
import { useUiStore } from "../../session/uiStore";
import { font, radius, useLayout, usePalette } from "../../theme";

const TABS = ["Courses", "Trainers", "Projects", "Abroad", "Institutes", "Mentors"] as const;
const QUICK = ["Beginner", "Intermediate", "Advanced", "Specialisation", "Certification", "This month", "Weekend", "Evening", "Online"] as const;
const LEVEL_OPTIONS: readonly CourseLevel[] = ["Beginner", "Intermediate", "Advanced"];
const WHEN_OPTIONS = ["Weekday mornings", "Weekday evenings", "Weekends"] as const;
const AREA_OPTIONS = ["Ameerpet", "Madhapur", "SR Nagar", "Gachibowli"] as const;
const JOB_SUPPORT_OPTIONS = ["Mock interviews", "Resume review", "Hiring referrals"] as const;
const BATCH_SIZE_OPTIONS = ["1-on-1", "Up to 15", "Up to 30"] as const;
const PROJECT_TRACKS: readonly ProjectFilterTrack[] = ["All", "Capstone", "Freelance", "Contract", "Certification"];
const COUNTRY_OPTIONS: readonly CountryFilter[] = ["All", "US", "UK", "Germany", "Australia"];

const toggleItem = <T extends string>(arr: T[], v: T): T[] => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

/**
 * S08 Explore + S09 Filters modal sheet + v4-02..v4-05 (Levels, Specialisation,
 * Certification, Admin filter presets, Projects & Freelance, Abroad consultancies).
 */
export default function Explore() {
  const p = usePalette();
  const router = useRouter();
  const { gutter, split } = useLayout();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Courses");
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [draft, setDraft] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [projectTrack, setProjectTrack] = useState<ProjectFilterTrack>("All");
  const [countryFilter, setCountryFilter] = useState<CountryFilter>("All");
  const [searchFocused, setSearchFocused] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selected, setSelected] = useState(COURSES[0].id);

  const recentSearches = useUiStore((s) => s.recentSearches);
  const addRecentSearch = useUiStore((s) => s.addRecentSearch);
  const shortlistCount = useUiStore((s) => s.shortlistItems.length);

  const filteredCourses = filterAndSortCourses(COURSES, filters);
  const draftCourses = filterAndSortCourses(COURSES, draft);
  const filteredProjects = filterProjects(PROJECTS, projectTrack, filters.query);
  const filteredConsultants = filterConsultants(CONSULTANTS, countryFilter, filters.query);

  const activeFilterCount =
    (filters.mode !== "Any" ? 1 : 0) +
    filters.when.length +
    filters.areas.length +
    filters.levels.length +
    (filters.specialisationOnly ? 1 : 0) +
    (filters.certificationOnly ? 1 : 0) +
    filters.jobSupport.length +
    filters.batchSizes.length;

  const openFilters = () => {
    setDraft(filters);
    setSheetOpen(true);
  };

  const showRecent = searchFocused && filters.query.trim().length === 0 && tab === "Courses";

  const list = (
    <ScrollView stickyHeaderIndices={[1]} contentContainerStyle={styles.pb} keyboardShouldPersistTaps="handled">
      <LargeTitle
        title="Explore"
        actions={
          <View>
            <IconButton
              name="bookmark"
              label={shortlistCount > 0 ? `Shortlist, ${shortlistCount} queued` : "Shortlist"}
              onPress={() => router.push("/shortlist" as never)}
            />
            {shortlistCount > 0 ? (
              <View style={[styles.countBadge, { backgroundColor: p.accent, borderColor: p.paper }]}>
                <Txt variant="caption" style={[styles.badgeText, { color: p.accentInk }]}>
                  {shortlistCount}
                </Txt>
              </View>
            ) : null}
          </View>
        }
      />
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
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={8}
                onPress={() => setFilters((f) => ({ ...f, query: "" }))}
              >
                <Icon name="close" size={16} color={p.ink2} />
              </Pressable>
            ) : null}
          </View>
          {searchFocused ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Cancel search"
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
          {!filters.query.trim() ? (
            <SlideIn from="right" index={1}>
              <FeaturedAdsCarousel heading="Featured launches & batches" />
            </SlideIn>
          ) : null}
          <View style={[styles.count, { paddingHorizontal: gutter }]}>
            <Txt variant="caption" tone="ink3" style={[styles.regular, styles.flex]}>
              {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"} · Demo free (fees at institute)
            </Txt>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Sort courses, currently ${filters.sort}`}
              onPress={openFilters}
              hitSlop={12}
            >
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
              <PressScale
                accessibilityRole="button"
                accessibilityLabel={`${t.name}, ${t.role}, ${t.yearsTeaching} years teaching, rating ${t.rating.toFixed(1)}`}
                onPress={() => router.push(`/trainers/${t.id}` as never)}
                style={[styles.entityRow, { paddingHorizontal: gutter }]}
              >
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
      ) : tab === "Projects" ? (
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.chips, { paddingHorizontal: gutter }]}>
            {PROJECT_TRACKS.map((tr) => (
              <Chip key={tr} label={tr} selected={projectTrack === tr} onPress={() => setProjectTrack(tr)} />
            ))}
          </ScrollView>
          <View style={[styles.count, { paddingHorizontal: gutter }]}>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              {filteredProjects.length} {filteredProjects.length === 1 ? "brief" : "briefs"} · Capstone, certification and contract tracks
            </Txt>
          </View>
          {filteredProjects.map((proj, i) => {
            const isPaidWork = proj.track === "Freelance" || proj.track === "Contract";
            return (
              <View key={proj.id}>
                <View style={[styles.projectRow, { paddingHorizontal: gutter }]}>
                  <View style={styles.projectHead}>
                    <Pill label={proj.track} tone={isPaidWork ? "info" : "teal"} />
                    <Txt variant="mono" tone="ink">
                      {proj.compensationLabel}
                    </Txt>
                  </View>
                  <Txt variant="h3">{proj.title}</Txt>
                  <Txt variant="meta" tone="ink2">
                    {proj.stack.join(", ")}
                  </Txt>
                  <View style={styles.projectFoot}>
                    <Txt variant="caption" tone="ink3" style={[styles.regular, styles.flex]}>
                      {proj.deliverableSummary} · {proj.workMode}
                    </Txt>
                    <Button
                      label={isPaidWork ? "Apply" : "Open brief"}
                      variant="tonal"
                      size="sm"
                      block={false}
                      onPress={() => router.push(`/book/${proj.courseId}` as never)}
                    />
                  </View>
                </View>
                {i < filteredProjects.length - 1 ? <Hairline inset={gutter} /> : null}
              </View>
            );
          })}
        </View>
      ) : tab === "Abroad" ? (
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.chips, { paddingHorizontal: gutter }]}>
            {COUNTRY_OPTIONS.map((ct) => (
              <Chip key={ct} label={ct} selected={countryFilter === ct} onPress={() => setCountryFilter(ct)} />
            ))}
          </ScrollView>
          <View style={[styles.count, { paddingHorizontal: gutter }]}>
            <Txt variant="caption" tone="ink3" style={styles.regular}>
              {filteredConsultants.length} verified in Hyderabad · Fall 2027 (1-on-1 free)
            </Txt>
          </View>
          <View style={[styles.cardsWrap, { paddingHorizontal: gutter }]}>
            {filteredConsultants.map((c) => (
              <Card key={c.id}>
                <View style={styles.projectHead}>
                  <Txt variant="h3" style={styles.flex}>
                    {c.name}
                  </Txt>
                  <Txt variant="monoSm" tone="ink2">
                    {c.rating.toFixed(1)}
                  </Txt>
                </View>
                <Txt variant="meta" tone="ink2">
                  {c.officeArea} · since {c.since}
                </Txt>
                <Txt variant="caption" tone="ink3" style={styles.regular}>
                  Countries: {c.countries.join(", ")} · Pathways: {c.pathways.join(", ")}
                </Txt>
                <Txt variant="caption" tone="ink2" style={styles.regular}>
                  {c.summary}
                </Txt>
                <View style={styles.projectFoot}>
                  <Txt variant="monoSm" tone="ink2" style={styles.flex}>
                    Next free slot · {c.nextFreeSlot}
                  </Txt>
                  <Button
                    label="Book 1-on-1 counselling"
                    variant="tonal"
                    size="sm"
                    block={false}
                    onPress={() => router.push(`/book/${c.courseId}` as never)}
                  />
                </View>
              </Card>
            ))}
          </View>
        </View>
      ) : tab === "Institutes" ? (
        <View style={styles.pt12}>
          {INSTITUTES.map((inst, i) => (
            <View key={inst.id}>
              <PressScale
                accessibilityRole="button"
                accessibilityLabel={`${inst.name}, ${inst.area}, since ${inst.since}, ${inst.courses.length} open courses`}
                onPress={() => router.push(`/institutes/${inst.id}` as never)}
                style={[styles.entityRow, { paddingHorizontal: gutter }]}
              >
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
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close filters"
          style={[styles.scrim, { backgroundColor: p.scrim }]}
          onPress={() => setSheetOpen(false)}
        >
          <Pressable
            accessible={false}
            accessibilityRole="none"
            accessibilityLabel="Filters"
            style={[styles.sheet, { backgroundColor: p.surface }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={[styles.grab, { backgroundColor: p.lineStrong }]} />
            <View style={styles.sheetHead}>
              <Txt variant="h2" style={styles.flex}>
                Filters
              </Txt>
              <TextLink label="Reset" onPress={() => setDraft(DEFAULT_EXPLORE_FILTERS)} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.sheetScroll}>
              <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
                Saved presets
              </Txt>
              <View style={styles.wrapChips}>
                {FILTER_PRESETS.map((preset) => {
                  const active =
                    (preset.patch.specialisationOnly ? draft.specialisationOnly : true) &&
                    (preset.patch.areas ? preset.patch.areas.every((a) => draft.areas.includes(a)) : true) &&
                    (preset.patch.when ? preset.patch.when.every((w) => draft.when.includes(w)) : true) &&
                    (preset.patch.query ? draft.query === preset.patch.query : true);
                  return (
                    <Chip
                      key={preset.id}
                      label={preset.label}
                      selected={active}
                      onPress={() => setDraft({ ...DEFAULT_EXPLORE_FILTERS, ...preset.patch })}
                    />
                  );
                })}
              </View>

              <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
                Course level
              </Txt>
              <View style={styles.wrapChips}>
                {LEVEL_OPTIONS.map((lvl) => (
                  <Chip
                    key={lvl}
                    label={lvl}
                    selected={draft.levels.includes(lvl)}
                    onPress={() => setDraft((d) => ({ ...d, levels: toggleItem(d.levels, lvl) }))}
                  />
                ))}
              </View>

              <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
                Track and credential
              </Txt>
              <View style={styles.wrapChips}>
                <Chip
                  label="Specialisation"
                  selected={draft.specialisationOnly}
                  onPress={() => setDraft((d) => ({ ...d, specialisationOnly: !d.specialisationOnly }))}
                />
                <Chip
                  label="Certification included"
                  selected={draft.certificationOnly}
                  onPress={() => setDraft((d) => ({ ...d, certificationOnly: !d.certificationOnly }))}
                />
              </View>

              <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
                Job support · Admin filter
              </Txt>
              <View style={styles.wrapChips}>
                {JOB_SUPPORT_OPTIONS.map((opt) => (
                  <Chip
                    key={opt}
                    label={opt}
                    selected={draft.jobSupport.includes(opt)}
                    onPress={() => setDraft((d) => ({ ...d, jobSupport: toggleItem(d.jobSupport, opt) }))}
                  />
                ))}
              </View>

              <Txt variant="meta" style={[styles.sheetLabel, { color: p.ink }]}>
                Batch size · Admin filter
              </Txt>
              <View style={styles.wrapChips}>
                {BATCH_SIZE_OPTIONS.map((sz) => (
                  <Chip
                    key={sz}
                    label={sz}
                    selected={draft.batchSizes.includes(sz)}
                    onPress={() => setDraft((d) => ({ ...d, batchSizes: toggleItem(d.batchSizes, sz) }))}
                  />
                ))}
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
            </ScrollView>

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
  pb: { paddingBottom: 110 },
  pt12: { paddingTop: 8 },
  mt4: { marginTop: 2 },
  countBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    minWidth: 20,
    minHeight: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  badgeText: { fontSize: 12, lineHeight: 16, fontFamily: font.monoMedium },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingBottom: 8 },
  search: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, minHeight: 46, paddingHorizontal: 16, borderRadius: radius.pill },
  searchInput: { flex: 1, fontFamily: font.sans, fontSize: 15, lineHeight: 20, includeFontPadding: false, paddingVertical: 8 },
  cancelBtn: { paddingHorizontal: 4, minHeight: 46, justifyContent: "center" },
  filterBtn: { width: 46, height: 46, borderRadius: radius.pill, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  chips: { gap: 8, paddingTop: 14, paddingBottom: 12 },
  count: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12, paddingTop: 2, paddingBottom: 4 },
  empty: { paddingTop: 32, gap: 10, alignItems: "flex-start" },
  entityRow: { flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 16 },
  projectRow: { paddingVertical: 16, gap: 6 },
  projectHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  projectFoot: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 6 },
  cardsWrap: { gap: 12, paddingTop: 10, paddingBottom: 16 },
  instBadge: { width: 44, height: 44, borderRadius: radius.r12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  scrim: { flex: 1, justifyContent: "flex-end" },
  sheet: { maxHeight: "86%", borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 28 },
  sheetScroll: { maxHeight: 460 },
  grab: { width: 36, height: 5, borderRadius: 3, alignSelf: "center", marginBottom: 14 },
  sheetHead: { flexDirection: "row", alignItems: "center", paddingBottom: 4 },
  sheetLabel: { fontFamily: font.sansMedium, marginTop: 18, marginBottom: 8 },
  wrapChips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  sheetFoot: { marginTop: 18 },
});
