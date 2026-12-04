import { useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Award, Bookmark, Calendar, Check, GraduationCap, MapPin, RotateCcw } from 'lucide-react';
import { Section } from '@astryxdesign/core/Section';
import { Grid } from '@astryxdesign/core/Grid';
import { Card } from '@astryxdesign/core/Card';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { ToggleButton } from '@astryxdesign/core/ToggleButton';
import { TabList, Tab } from '@astryxdesign/core/TabList';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Selector } from '@astryxdesign/core/Selector';
import { Divider } from '@astryxdesign/core/Divider';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import {
  ABROAD_CONSULTANCIES,
  COURSES,
  PROJECT_BRIEFS,
  TRAINERS,
  type Locality,
  type SkillLevel,
  type Specialisation,
} from '../data/catalog';

export type ExplorerTab = 'courses' | 'projects' | 'abroad' | 'trainers';

export interface BookingTarget {
  title: string;
  trainer: string;
  locality: string;
  slot: string;
  category: string;
  feeNote: string;
}

export interface ShortlistItem {
  id: string;
  title: string;
  trainer: string;
  locality: string;
  slot: string;
  category: string;
}

const styles = stylex.create({
  sectionWrap: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
    paddingBlockStart: 28,
    paddingBlockEnd: 32,
  },
  headerRow: {
    marginBottom: 4,
  },
  sectionLead: {
    color: 'var(--fyt-ink-2)',
    maxWidth: '62ch',
  },
  filterBar: {
    backgroundColor: 'var(--fyt-surface)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
    borderRadius: '14px',
    padding: 16,
  },
  transparencyBanner: {
    backgroundColor: 'var(--fyt-sunken)',
    borderRadius: '10px',
    paddingBlock: 10,
    paddingInline: 14,
  },
  monoText: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-ink)',
  },
  feeAccent: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-teal-ink)',
    fontWeight: 600,
  },
  cardBody: {
    height: '100%',
    justifyContent: 'space-between',
  },
  listItem: {
    color: 'var(--fyt-ink-2)',
    fontSize: '13px',
  },
  ctaRow: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    gap: 8,
    alignItems: 'center',
  },
});

const SPECIALISATION_OPTIONS = [
  { value: 'all', label: 'All specialisations' },
  { value: 'Cloud & DevOps', label: 'Cloud & DevOps' },
  { value: 'Full-Stack Engineering', label: 'Full-Stack Engineering' },
  { value: 'Applied AI & Data', label: 'Applied AI & Data' },
  { value: 'UI & Product Design', label: 'UI & Product Design' },
  { value: 'Cybersecurity & QA', label: 'Cybersecurity & QA' },
];

const LOCALITY_OPTIONS = [
  { value: 'all', label: 'All Hyderabad' },
  { value: 'Madhapur', label: 'Madhapur' },
  { value: 'Ameerpet', label: 'Ameerpet' },
  { value: 'Gachibowli', label: 'Gachibowli' },
  { value: 'KPHB', label: 'KPHB' },
  { value: 'HITEC City', label: 'HITEC City' },
];

export interface DiscoveryExplorerProps {
  activeTab: ExplorerTab;
  onTabChange: (tab: ExplorerTab) => void;
  shortlistIds: Set<string>;
  onToggleShortlist: (item: ShortlistItem) => void;
  onBookItem: (target: BookingTarget) => void;
}

export function DiscoveryExplorer({
  activeTab,
  onTabChange,
  shortlistIds,
  onToggleShortlist,
  onBookItem,
}: DiscoveryExplorerProps) {
  const [level, setLevel] = useState<'all' | SkillLevel>('all');
  const [specialisation, setSpecialisation] = useState<'all' | Specialisation>('all');
  const [locality, setLocality] = useState<'all' | Locality>('all');
  const [certOnly, setCertOnly] = useState(false);

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      if (level !== 'all' && course.level !== level) return false;
      if (specialisation !== 'all' && course.specialisation !== specialisation) return false;
      if (locality !== 'all' && course.locality !== locality) return false;
      if (certOnly && !course.certificationIncluded) return false;
      return true;
    });
  }, [level, specialisation, locality, certOnly]);

  const filteredProjects = useMemo(() => {
    return PROJECT_BRIEFS.filter((item) => {
      if (level !== 'all' && item.level !== level) return false;
      if (specialisation !== 'all' && item.track !== specialisation) return false;
      return true;
    });
  }, [level, specialisation]);

  const resetFilters = () => {
    setLevel('all');
    setSpecialisation('all');
    setLocality('all');
    setCertOnly(false);
  };

  return (
    <Section
      id="explorer"
      variant="transparent"
      maxWidth={1240}
      padding={0}
      paddingInline={4}
      xstyle={styles.sectionWrap}
    >
      <VStack gap={5}>
        <VStack gap={2} xstyle={styles.headerRow}>
          <Heading level={2} weight="semibold">
            Explore Hyderabad batches, projects, and abroad guidance
          </Heading>
          <Text type="body" xstyle={styles.sectionLead}>
            Filter verified classroom and live-online listings by skill depth, domain track, and
            certification readiness before booking a free trial class.
          </Text>
        </VStack>

        <TabList
          value={activeTab}
          onChange={(val) => onTabChange(val as ExplorerTab)}
          hasDivider
          size="md"
        >
          <Tab value="courses" label="Courses" endContent={<Badge variant="neutral" label={String(COURSES.length)} />} />
          <Tab
            value="projects"
            label="Projects & Freelance"
            endContent={<Badge variant="neutral" label={String(PROJECT_BRIEFS.length)} />}
          />
          <Tab
            value="abroad"
            label="Abroad Consultancies"
            endContent={<Badge variant="blue" label="Fall 2027" />}
          />
          <Tab
            value="trainers"
            label="Trainers"
            endContent={<Badge variant="neutral" label={String(TRAINERS.length)} />}
          />
        </TabList>

        {(activeTab === 'courses' || activeTab === 'projects') && (
          <VStack gap={3} xstyle={styles.filterBar}>
            <HStack gap={3} vAlign="end" hAlign="between" wrap="wrap">
              <VStack gap={1.5}>
                <Text type="label" weight="medium">
                  Skill level
                </Text>
                <SegmentedControl
                  label="Filter by skill level"
                  value={level}
                  onChange={(val) => setLevel(val as 'all' | SkillLevel)}
                  size="sm"
                >
                  <SegmentedControlItem value="all" label="All levels" />
                  <SegmentedControlItem value="Beginner" label="Beginner" />
                  <SegmentedControlItem value="Intermediate" label="Intermediate" />
                  <SegmentedControlItem value="Advanced" label="Advanced" />
                </SegmentedControl>
              </VStack>

              <HStack gap={2} vAlign="end" wrap="wrap">
                <Selector
                  label="Specialisation"
                  size="sm"
                  width={220}
                  value={specialisation}
                  options={SPECIALISATION_OPTIONS}
                  onChange={(val) => setSpecialisation((val ?? 'all') as 'all' | Specialisation)}
                />

                {activeTab === 'courses' && (
                  <>
                    <Selector
                      label="Locality"
                      size="sm"
                      width={175}
                      value={locality}
                      options={LOCALITY_OPTIONS}
                      onChange={(val) => setLocality((val ?? 'all') as 'all' | Locality)}
                    />
                    <ToggleButton
                      size="sm"
                      label="Certification included"
                      icon={<Award size={14} />}
                      isPressed={certOnly}
                      onPressedChange={setCertOnly}
                    />
                  </>
                )}
              </HStack>
            </HStack>

            <HStack
              gap={2}
              hAlign="between"
              vAlign="center"
              wrap="wrap"
              xstyle={styles.transparencyBanner}
            >
              <Text type="supporting" weight="medium">
                Course fee paid at institute · Demo class is free
              </Text>
              <Text type="supporting" color="secondary">
                {activeTab === 'courses'
                  ? `Showing ${filteredCourses.length} of ${COURSES.length} verified Hyderabad cohorts`
                  : `Showing ${filteredProjects.length} of ${PROJECT_BRIEFS.length} guided briefs`}
              </Text>
            </HStack>
          </VStack>
        )}

        {activeTab === 'courses' && (
          <>
            {filteredCourses.length === 0 ? (
              <Card padding={6}>
                <EmptyState
                  title="No courses match those filters"
                  description="Clear the locality or certification filter to view open Hyderabad demo batches."
                  actions={
                    <Button
                      variant="primary"
                      size="sm"
                      label="Reset filters"
                      icon={<RotateCcw size={14} />}
                      onClick={resetFilters}
                    />
                  }
                />
              </Card>
            ) : (
              <Grid columns={{ minWidth: 320, max: 3 }} gap={4}>
                {filteredCourses.map((course) => {
                  const isSaved = shortlistIds.has(course.id);
                  return (
                    <Card key={course.id} padding={5} elevation="low">
                      <VStack gap={3} xstyle={styles.cardBody}>
                        <VStack gap={2}>
                          <HStack gap={1.5} wrap="wrap">
                            <Badge variant="blue" label={course.level} />
                            <Badge variant="neutral" label={course.specialisation} />
                            {course.certificationIncluded && (
                              <Badge
                                variant="teal"
                                label="Certification included"
                                icon={<Award size={12} />}
                              />
                            )}
                          </HStack>

                          <Heading level={3} weight="semibold">
                            {course.title}
                          </Heading>

                          <Text type="supporting" color="secondary">
                            {course.summary}
                          </Text>

                          <VStack gap={1}>
                            {course.syllabusHighlights.map((topic) => (
                              <HStack key={topic} gap={1.5} vAlign="center">
                                <Check size={13} color="#0E9F8E" />
                                <Text type="supporting" xstyle={styles.listItem}>
                                  {topic}
                                </Text>
                              </HStack>
                            ))}
                          </VStack>
                        </VStack>

                        <VStack gap={3}>
                          <Divider />
                          <VStack gap={1.5}>
                            <HStack gap={2} hAlign="between" vAlign="center">
                              <Text type="supporting" color="secondary">
                                {course.trainer}, {course.institute}
                              </Text>
                              <HStack gap={1} vAlign="center">
                                <MapPin size={13} color="#475472" />
                                <Text type="supporting" weight="medium">
                                  {course.locality}
                                </Text>
                              </HStack>
                            </HStack>

                            <HStack gap={2} hAlign="between" vAlign="center">
                              <HStack gap={1} vAlign="center">
                                <Calendar size={13} color="#1E4FB8" />
                                <Text type="code" xstyle={styles.monoText} hasTabularNumbers>
                                  Batch {course.nextBatch} ({course.durationWeeks}w)
                                </Text>
                              </HStack>
                              <Text type="code" xstyle={styles.feeAccent} hasTabularNumbers>
                                Demo Rs 0
                              </Text>
                            </HStack>

                            <Text type="supporting" color="secondary">
                              {course.instituteFee} tuition paid at institute after demo ({course.seatsLeft} demo seats left)
                            </Text>
                          </VStack>

                          <div {...stylex.props(styles.ctaRow)}>
                            <Button
                              variant="primary"
                              size="sm"
                              width="100%"
                              label="Book free demo"
                              onClick={() =>
                                onBookItem({
                                  title: course.title,
                                  trainer: course.trainer,
                                  locality: `${course.institute}, ${course.locality}`,
                                  slot: course.demoSlot,
                                  category: `${course.level} · ${course.specialisation}`,
                                  feeNote: `${course.instituteFee} paid at institute after attending`,
                                })
                              }
                            />
                            <ToggleButton
                              size="sm"
                              label={isSaved ? 'Saved' : 'Save'}
                              icon={<Bookmark size={14} />}
                              isPressed={isSaved}
                              onPressedChange={() =>
                                onToggleShortlist({
                                  id: course.id,
                                  title: course.title,
                                  trainer: course.trainer,
                                  locality: course.locality,
                                  slot: course.demoSlot,
                                  category: course.specialisation,
                                })
                              }
                            />
                          </div>
                        </VStack>
                      </VStack>
                    </Card>
                  );
                })}
              </Grid>
            )}
          </>
        )}

        {activeTab === 'projects' && (
          <Grid columns={{ minWidth: 320, max: 3 }} gap={4}>
            {filteredProjects.map((project) => {
              const isSaved = shortlistIds.has(project.id);
              return (
                <Card key={project.id} padding={5} elevation="low">
                  <VStack gap={3} xstyle={styles.cardBody}>
                    <VStack gap={2}>
                      <HStack gap={1.5} wrap="wrap">
                        <Badge variant="blue" label={project.level} />
                        <Badge variant="neutral" label={project.track} />
                      </HStack>
                      <Heading level={3} weight="semibold">
                        {project.title}
                      </Heading>
                      <Text type="supporting" color="secondary">
                        {project.summary}
                      </Text>
                      <Text type="supporting" weight="medium">
                        Deliverable: {project.deliverable}
                      </Text>
                    </VStack>

                    <VStack gap={3}>
                      <Divider />
                      <VStack gap={1}>
                        <HStack gap={2} hAlign="between">
                          <Text type="supporting" color="secondary">
                            Mentor: {project.mentor}
                          </Text>
                          <Text type="code" xstyle={styles.monoText}>
                            {project.sprintWindow}
                          </Text>
                        </HStack>
                        <Text type="supporting" color="secondary">
                          {project.engagementFee}
                        </Text>
                      </VStack>
                      <div {...stylex.props(styles.ctaRow)}>
                        <Button
                          variant="primary"
                          size="sm"
                          width="100%"
                          label="Book kickoff walkthrough"
                          onClick={() =>
                            onBookItem({
                              title: project.title,
                              trainer: project.mentor,
                              locality: project.locality,
                              slot: project.demoSlot,
                              category: `Project Brief · ${project.track}`,
                              feeNote: project.engagementFee,
                            })
                          }
                        />
                        <ToggleButton
                          size="sm"
                          label={isSaved ? 'Saved' : 'Save'}
                          icon={<Bookmark size={14} />}
                          isPressed={isSaved}
                          onPressedChange={() =>
                            onToggleShortlist({
                              id: project.id,
                              title: project.title,
                              trainer: project.mentor,
                              locality: project.locality,
                              slot: project.demoSlot,
                              category: 'Projects & Freelance',
                            })
                          }
                        />
                      </div>
                    </VStack>
                  </VStack>
                </Card>
              );
            })}
          </Grid>
        )}

        {activeTab === 'abroad' && (
          <Grid columns={{ minWidth: 320, max: 3 }} gap={4}>
            {ABROAD_CONSULTANCIES.map((item) => {
              const isSaved = shortlistIds.has(item.id);
              return (
                <Card key={item.id} padding={5} elevation="low">
                  <VStack gap={3} xstyle={styles.cardBody}>
                    <VStack gap={2}>
                      <HStack gap={1.5} wrap="wrap">
                        <Badge variant="blue" label={item.intake} icon={<GraduationCap size={12} />} />
                        <Badge variant="neutral" label={item.destinations} />
                      </HStack>
                      <Heading level={3} weight="semibold">
                        {item.title}
                      </Heading>
                      <Text type="supporting" color="secondary">
                        {item.summary}
                      </Text>
                      <VStack gap={1}>
                        {item.focusAreas.map((focus) => (
                          <HStack key={focus} gap={1.5} vAlign="center">
                            <Check size={13} color="#1E4FB8" />
                            <Text type="supporting" xstyle={styles.listItem}>
                              {focus}
                            </Text>
                          </HStack>
                        ))}
                      </VStack>
                    </VStack>

                    <VStack gap={3}>
                      <Divider />
                      <VStack gap={1}>
                        <HStack gap={2} hAlign="between">
                          <Text type="supporting" color="secondary">
                            Counsellor: {item.counsellor}
                          </Text>
                          <Text type="code" xstyle={styles.monoText}>
                            {item.nextSession}
                          </Text>
                        </HStack>
                        <Text type="supporting" color="secondary">
                          {item.feeNote}
                        </Text>
                      </VStack>
                      <div {...stylex.props(styles.ctaRow)}>
                        <Button
                          variant="primary"
                          size="sm"
                          width="100%"
                          label="Book Fall 2027 review"
                          onClick={() =>
                            onBookItem({
                              title: item.title,
                              trainer: item.counsellor,
                              locality: item.locality,
                              slot: item.nextSession,
                              category: `${item.intake} · ${item.destinations}`,
                              feeNote: item.feeNote,
                            })
                          }
                        />
                        <ToggleButton
                          size="sm"
                          label={isSaved ? 'Saved' : 'Save'}
                          icon={<Bookmark size={14} />}
                          isPressed={isSaved}
                          onPressedChange={() =>
                            onToggleShortlist({
                              id: item.id,
                              title: item.title,
                              trainer: item.counsellor,
                              locality: item.locality,
                              slot: item.nextSession,
                              category: `Abroad · ${item.intake}`,
                            })
                          }
                        />
                      </div>
                    </VStack>
                  </VStack>
                </Card>
              );
            })}
          </Grid>
        )}

        {activeTab === 'trainers' && (
          <Grid columns={{ minWidth: 280, max: 4 }} gap={4}>
            {TRAINERS.map((trainer) => {
              const isSaved = shortlistIds.has(trainer.id);
              return (
                <Card key={trainer.id} padding={5} elevation="low">
                  <VStack gap={3} xstyle={styles.cardBody}>
                    <VStack gap={2}>
                      <HStack gap={1.5} wrap="wrap">
                        <Badge variant="blue" label={trainer.specialisation} />
                        <Badge variant="neutral" label={`${trainer.experienceYears} yrs exp`} />
                      </HStack>
                      <Heading level={3} weight="semibold">
                        {trainer.name}
                      </Heading>
                      <Text type="supporting" weight="medium">
                        {trainer.role}
                      </Text>
                      <Text type="supporting" color="secondary">
                        {trainer.bio}
                      </Text>
                    </VStack>

                    <VStack gap={3}>
                      <Divider />
                      <VStack gap={1}>
                        <Text type="supporting" color="secondary">
                          {trainer.institute}, {trainer.locality}
                        </Text>
                        <Text type="code" xstyle={styles.monoText}>
                          Next: {trainer.nextOpenSlot}
                        </Text>
                        <Text type="supporting" color="secondary">
                          {trainer.certificationPrep}
                        </Text>
                      </VStack>
                      <HStack gap={2}>
                        <Button
                          variant="primary"
                          size="sm"
                          width="100%"
                          label="Book 1-on-1 demo"
                          onClick={() =>
                            onBookItem({
                              title: `${trainer.specialisation} Live Evaluation`,
                              trainer: trainer.name,
                              locality: `${trainer.institute}, ${trainer.locality}`,
                              slot: trainer.nextOpenSlot,
                              category: 'Direct Trainer Session',
                              feeNote: 'Free trial session. Course fee paid at institute.',
                            })
                          }
                        />
                        <ToggleButton
                          size="sm"
                          label={isSaved ? 'Saved' : 'Save'}
                          icon={<Bookmark size={14} />}
                          isPressed={isSaved}
                          onPressedChange={() =>
                            onToggleShortlist({
                              id: trainer.id,
                              title: `${trainer.name} (${trainer.specialisation})`,
                              trainer: trainer.name,
                              locality: trainer.locality,
                              slot: trainer.nextOpenSlot,
                              category: 'Verified Trainer',
                            })
                          }
                        />
                      </HStack>
                    </VStack>
                  </VStack>
                </Card>
              );
            })}
          </Grid>
        )}
      </VStack>
    </Section>
  );
}
