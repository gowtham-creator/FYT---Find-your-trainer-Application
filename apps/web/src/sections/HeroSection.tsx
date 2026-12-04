import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { CalendarClock, MapPin, ShieldCheck } from 'lucide-react';
import { Section } from '@astryxdesign/core/Section';
import { Grid } from '@astryxdesign/core/Grid';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { Badge } from '@astryxdesign/core/Badge';
import { ToggleButton } from '@astryxdesign/core/ToggleButton';
import { Divider } from '@astryxdesign/core/Divider';
import { WEEK_DEMO_SLOTS, type WeekDemoSlot } from '../data/catalog';
import { HairlineFigure } from '../components/HairlineFigure';
import { SlotImage } from '../components/SlotImage';

const styles = stylex.create({
  heroSection: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
    paddingBlockStart: 28,
    paddingBlockEnd: 24,
  },
  headline: {
    fontSize: 'clamp(2rem, 3.6vw, 3rem)',
    lineHeight: 1.08,
    letterSpacing: '-0.025em',
    color: 'var(--fyt-ink)',
    overflowWrap: 'break-word',
    minWidth: 0,
  },
  subcopy: {
    maxWidth: '54ch',
    color: 'var(--fyt-ink-2)',
    fontSize: '16px',
    lineHeight: 1.5,
  },
  slotPickerBox: {
    backgroundColor: 'var(--fyt-surface)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
    borderRadius: '14px',
    padding: 16,
  },
  slotLabelText: {
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--fyt-ink)',
  },
  slotMetaMono: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-azure)',
  },
  rightStage: {
    backgroundColor: 'var(--fyt-surface)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
    borderRadius: '14px',
    padding: 16,
  },
  rightCaption: {
    color: 'var(--fyt-ink-2)',
    fontSize: '13px',
  },
  feeNotice: {
    color: 'var(--fyt-ink-3)',
    fontSize: '13px',
  },
});

export interface HeroSectionProps {
  onBookSlot: (slot: WeekDemoSlot, trainerName?: string) => void;
  onExploreCourses: () => void;
}

export function HeroSection({ onBookSlot, onExploreCourses }: HeroSectionProps) {
  const [selectedSlotId, setSelectedSlotId] = useState<string>(WEEK_DEMO_SLOTS[2].id);
  const activeSlot =
    WEEK_DEMO_SLOTS.find((item) => item.id === selectedSlotId) ?? WEEK_DEMO_SLOTS[0];
  const heroSlots = WEEK_DEMO_SLOTS.slice(0, 4);

  const recommendedTrainer =
    activeSlot.primaryStatus === 'booked'
      ? activeSlot.backupTrainers[0]?.name ?? activeSlot.primaryTrainer
      : activeSlot.primaryTrainer;

  return (
    <Section
      id="top"
      variant="transparent"
      maxWidth={1240}
      padding={0}
      paddingInline={4}
      xstyle={styles.heroSection}
    >
      <Grid columns={{ minWidth: 340, max: 2 }} gap={6} align="start">
        <VStack gap={4}>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <Badge variant="blue" label="Hyderabad training discovery" />
            <Badge variant="teal" label="Free live demo class" icon={<ShieldCheck size={13} />} />
          </HStack>

          <Heading level={1} weight="semibold" textWrap="balance" xstyle={styles.headline}>
            Test the class before paying fees
          </Heading>

          <Text type="large" xstyle={styles.subcopy}>
            Attend a live demo session with verified trainers across Madhapur, Ameerpet, and
            Gachibowli, then pay course fees directly at the institute only if the batch fits.
          </Text>

          <VStack gap={3} xstyle={styles.slotPickerBox}>
            <HStack gap={2} hAlign="between" vAlign="center" wrap="wrap">
              <HStack gap={1.5} vAlign="center">
                <CalendarClock size={16} color="#1E4FB8" />
                <Text type="label" xstyle={styles.slotLabelText}>
                  Pick a time this week
                </Text>
              </HStack>
              <Text type="supporting" xstyle={styles.feeNotice}>
                Course fee paid at institute · Demo class is free
              </Text>
            </HStack>

            <HStack gap={1.5} wrap="wrap">
              {heroSlots.map((slot) => (
                <ToggleButton
                  key={slot.id}
                  size="sm"
                  label={slot.label}
                  isPressed={slot.id === activeSlot.id}
                  onPressedChange={() => setSelectedSlotId(slot.id)}
                />
              ))}
            </HStack>

            <Divider />

            <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
              <VStack gap={1}>
                <Text type="body" weight="semibold">
                  {activeSlot.courseTitle}
                </Text>
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <Text type="supporting" color="secondary">
                    {activeSlot.primaryStatus === 'booked'
                      ? `${activeSlot.primaryTrainer} booked, instant backup: ${recommendedTrainer}`
                      : `Trainer: ${activeSlot.primaryTrainer}`}
                  </Text>
                  <HStack gap={1} vAlign="center">
                    <MapPin size={13} color="#475472" />
                    <Text type="supporting" color="secondary">
                      {activeSlot.locality}
                    </Text>
                  </HStack>
                  <Text type="code" xstyle={styles.slotMetaMono} hasTabularNumbers>
                    {activeSlot.seatsRemaining} demo seats open
                  </Text>
                </HStack>
              </VStack>

              <HStack gap={2} wrap="wrap">
                <Button
                  variant="primary"
                  size="md"
                  label="Reserve free demo"
                  onClick={() => onBookSlot(activeSlot, recommendedTrainer)}
                />
                <Button
                  variant="secondary"
                  size="md"
                  label="Browse course batches"
                  onClick={onExploreCourses}
                />
              </HStack>
            </HStack>
          </VStack>
        </VStack>

        <VStack gap={3} xstyle={styles.rightStage}>
          <SlotImage
            src="/assets/campus-vidyarth.png"
            slotName="hero-lab"
            alt="Vidyarth Tech Academy classroom session in Ameerpet, Hyderabad"
            fallbackTitle="AMEERPET CAMPUS LAB"
            fallbackSub="Classroom and Live Google Meet demo sessions"
            ratio="16/9"
            priority
          />

          <Grid columns={{ minWidth: 220, max: 2 }} gap={3} align="center">
            <HairlineFigure
              variant="exploded"
              label="Three-layer demo stack: live session, trainer match, and institute fee transparency"
              caption="Move cursor across layers"
              surface="surface"
              intensity={0.65}
            />
            <VStack gap={1.5}>
              <Text type="label" weight="semibold">
                Three steps before tuition
              </Text>
              <Text type="supporting" color="secondary">
                1. Pick a demo slot this week with zero booking charge.
              </Text>
              <Text type="supporting" color="secondary">
                2. Join via Meet or in-person at Madhapur, Ameerpet, or Gachibowli.
              </Text>
              <Text type="supporting" color="secondary">
                3. Pay fees directly at the institute only after attending.
              </Text>
            </VStack>
          </Grid>
        </VStack>
      </Grid>
    </Section>
  );
}
