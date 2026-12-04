import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react';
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
import { Banner } from '@astryxdesign/core/Banner';
import { Divider } from '@astryxdesign/core/Divider';
import { WEEK_DEMO_SLOTS, type WeekDemoSlot } from '../data/catalog';
import { HairlineFigure } from '../components/HairlineFigure';
import type { BookingTarget } from './DiscoveryExplorer';

const styles = stylex.create({
  bandWrap: {
    backgroundColor: 'var(--fyt-surface)',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: 'var(--fyt-line)',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--fyt-line)',
  },
  inner: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
    paddingBlockStart: 36,
    paddingBlockEnd: 36,
  },
  lead: {
    color: 'var(--fyt-ink-2)',
    maxWidth: '60ch',
  },
  figurePanel: {
    backgroundColor: 'var(--fyt-sunken)',
    borderRadius: '14px',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
    padding: 16,
  },
  monoMeta: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
  },
});

export interface SlotSchedulerSectionProps {
  onBookTrainerSlot: (target: BookingTarget) => void;
}

export function SlotSchedulerSection({ onBookTrainerSlot }: SlotSchedulerSectionProps) {
  // Default to Thu 19 Nov · 7:00 pm so the instant backup-trainer fallback is immediately testable
  const [selectedSlotId, setSelectedSlotId] = useState<string>('thu-19-nov');
  const activeSlot: WeekDemoSlot =
    WEEK_DEMO_SLOTS.find((s) => s.id === selectedSlotId) ?? WEEK_DEMO_SLOTS[2];

  return (
    <div {...stylex.props(styles.bandWrap)}>
      <Section
        id="slot-scheduler"
        variant="transparent"
        maxWidth={1240}
        padding={0}
        paddingInline={4}
        xstyle={styles.inner}
      >
        <Grid columns={{ minWidth: 340, max: 2 }} gap={6} align="start">
          <VStack gap={4}>
            <VStack gap={2}>
              <Badge variant="teal" label="Slot-first availability" icon={<Clock size={12} />} />
              <Heading level={2} weight="semibold">
                Pick the hour that fits your commute, then meet an available trainer
              </Heading>
              <Text type="body" xstyle={styles.lead}>
                If your first-choice instructor is already running a batch at that hour, FYT
                immediately pairs you with verified Hyderabad trainers teaching the exact curriculum.
              </Text>
            </VStack>

            <HStack gap={1.5} wrap="wrap">
              {WEEK_DEMO_SLOTS.map((slot) => (
                <ToggleButton
                  key={slot.id}
                  size="sm"
                  label={slot.label}
                  isPressed={slot.id === activeSlot.id}
                  onPressedChange={() => setSelectedSlotId(slot.id)}
                />
              ))}
            </HStack>

            {activeSlot.primaryStatus === 'booked' ? (
              <Banner
                status="warning"
                title={`${activeSlot.primaryTrainer} is booked for ${activeSlot.label}`}
                description={`${activeSlot.backupTrainers.length} verified backup trainers have open demo slots at ${activeSlot.timeLabel} for ${activeSlot.specialisation}.`}
              />
            ) : (
              <Banner
                status="success"
                title={`${activeSlot.primaryTrainer} is open for ${activeSlot.label}`}
                description={`${activeSlot.seatsRemaining} demo seats open in ${activeSlot.locality} (${activeSlot.mode}).`}
                endContent={
                  <Button
                    variant="primary"
                    size="sm"
                    label="Book primary slot"
                    onClick={() =>
                      onBookTrainerSlot({
                        title: activeSlot.courseTitle,
                        trainer: activeSlot.primaryTrainer,
                        locality: activeSlot.locality,
                        slot: activeSlot.label,
                        category: activeSlot.specialisation,
                        feeNote: 'Course fee paid at institute · Demo class is free',
                      })
                    }
                  />
                }
              />
            )}

            <VStack gap={3}>
              <Text type="label" weight="semibold">
                {activeSlot.primaryStatus === 'booked'
                  ? `Instant backup trainers for ${activeSlot.label}`
                  : `Alternate backup trainers at ${activeSlot.timeLabel}`}
              </Text>

              <Grid columns={{ minWidth: 240, max: 2 }} gap={3}>
                {activeSlot.backupTrainers.map((backup) => (
                  <Card key={backup.name} padding={4}>
                    <VStack gap={2}>
                      <HStack gap={2} hAlign="between" vAlign="center">
                        <Badge variant="teal" label="Open now" icon={<CheckCircle2 size={12} />} />
                        <Text type="code" xstyle={styles.monoMeta} hasTabularNumbers>
                          {activeSlot.timeLabel}
                        </Text>
                      </HStack>

                      <VStack gap={0.5}>
                        <Heading level={4} weight="semibold">
                          {backup.name}
                        </Heading>
                        <Text type="supporting" color="secondary">
                          {backup.role}
                        </Text>
                      </VStack>

                      <Text type="supporting" color="secondary">
                        {backup.courseFocus}
                      </Text>

                      <Divider />

                      <HStack gap={2} hAlign="between" vAlign="center">
                        <HStack gap={1} vAlign="center">
                          <MapPin size={13} color="#475472" />
                          <Text type="supporting" weight="medium">
                            {backup.locality}
                          </Text>
                        </HStack>
                        <Text type="supporting" color="secondary">
                          {backup.mode}
                        </Text>
                      </HStack>

                      <Button
                        variant={activeSlot.primaryStatus === 'booked' ? 'primary' : 'secondary'}
                        size="sm"
                        label="Book backup slot"
                        icon={<Calendar size={14} />}
                        onClick={() =>
                          onBookTrainerSlot({
                            title: backup.courseFocus,
                            trainer: backup.name,
                            locality: `${backup.locality} (${backup.mode})`,
                            slot: activeSlot.label,
                            category: `Backup match · ${activeSlot.specialisation}`,
                            feeNote: 'Course fee paid at institute · Demo class is free',
                          })
                        }
                      />
                    </VStack>
                  </Card>
                ))}
              </Grid>
            </VStack>
          </VStack>

          <VStack gap={4} xstyle={styles.figurePanel}>
            <VStack gap={1}>
              <Text type="label" weight="semibold">
                Interactive slot routing and batch tray
              </Text>
              <Text type="supporting" color="secondary">
                Inspect the weekly slot tray with cursor or arrow keys, and trace instant trainer
                fallback routing.
              </Text>
            </VStack>

            <HairlineFigure
              variant="riffle"
              label="Weekly batch slot tray, navigable by cursor or arrow keys"
              caption="Slot tray (use pointer or arrow keys)"
              surface="sunken"
              intensity={0.68}
            />

            <Divider />

            <HairlineFigure
              variant="relay"
              label="Slot-first fallback routing from primary trainer to available backup trainers"
              caption="Backup trainer routing graph"
              surface="sunken"
              intensity={0.72}
              play
            />
          </VStack>
        </Grid>
      </Section>
    </div>
  );
}
