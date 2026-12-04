import * as stylex from '@stylexjs/stylex';
import { MapPin } from 'lucide-react';
import { Section } from '@astryxdesign/core/Section';
import { Grid } from '@astryxdesign/core/Grid';
import { Card } from '@astryxdesign/core/Card';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Divider } from '@astryxdesign/core/Divider';
import { TRAINERS } from '../data/catalog';
import { SlotImage } from '../components/SlotImage';
import { HairlineFigure } from '../components/HairlineFigure';
import type { BookingTarget } from './DiscoveryExplorer';

const styles = stylex.create({
  sectionWrap: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
    paddingBlockStart: 24,
    paddingBlockEnd: 48,
  },
  lead: {
    color: 'var(--fyt-ink-2)',
    maxWidth: '60ch',
  },
  pillarCard: {
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: 'var(--fyt-line)',
    paddingTop: 16,
  },
  avatarFrame: {
    width: 84,
    height: 84,
    flexShrink: 0,
  },
  monoText: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-azure)',
  },
});

export interface TrainersCredibilitySectionProps {
  onBookTrainer: (target: BookingTarget) => void;
}

export function TrainersCredibilitySection({ onBookTrainer }: TrainersCredibilitySectionProps) {
  const featuredTrainers = TRAINERS.slice(0, 3);

  return (
    <Section
      id="trainers"
      variant="transparent"
      maxWidth={1240}
      padding={0}
      paddingInline={4}
      xstyle={styles.sectionWrap}
    >
      <VStack gap={6}>
        <VStack gap={2}>
          <Heading level={2} weight="semibold">
            Verified Hyderabad trainers and institute verification
          </Heading>
          <Text type="body" xstyle={styles.lead}>
            Every instructor runs a live 45-minute demo session and publishes batch schedules,
            locality classrooms, and direct fee terms before you enrol.
          </Text>
        </VStack>

        <Grid columns={{ minWidth: 290, max: 3 }} gap={4}>
          {featuredTrainers.map((trainer) => (
            <Card key={trainer.id} padding={5} elevation="low">
              <VStack gap={3}>
                <HStack gap={3} vAlign="center">
                  <div {...stylex.props(styles.avatarFrame)}>
                    <SlotImage
                      src={trainer.avatarSrc}
                      slotName={`avatar-${trainer.id}`}
                      alt={`Portrait of ${trainer.name}, ${trainer.role}`}
                      fallbackTitle={trainer.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                      ratio="1/1"
                    />
                  </div>
                  <VStack gap={1}>
                    <Badge variant="blue" label={trainer.specialisation} />
                    <Heading level={3} weight="semibold">
                      {trainer.name}
                    </Heading>
                    <Text type="supporting" color="secondary">
                      {trainer.role}
                    </Text>
                  </VStack>
                </HStack>

                <Text type="supporting" color="secondary">
                  {trainer.bio}
                </Text>

                <Divider />

                <HStack gap={2} hAlign="between" vAlign="center">
                  <HStack gap={1} vAlign="center">
                    <MapPin size={13} color="#475472" />
                    <Text type="supporting" weight="medium">
                      {trainer.institute}, {trainer.locality}
                    </Text>
                  </HStack>
                </HStack>

                <HStack gap={2} hAlign="between" vAlign="center">
                  <Text type="code" xstyle={styles.monoText} hasTabularNumbers>
                    {trainer.nextOpenSlot}
                  </Text>
                  <Button
                    variant="secondary"
                    size="sm"
                    label="Book demo"
                    onClick={() =>
                      onBookTrainer({
                        title: `${trainer.specialisation} Trial Session`,
                        trainer: trainer.name,
                        locality: `${trainer.institute}, ${trainer.locality}`,
                        slot: trainer.nextOpenSlot,
                        category: 'Verified Trainer',
                        feeNote: 'Free trial session. Full tuition paid at institute.',
                      })
                    }
                  />
                </HStack>
              </VStack>
            </Card>
          ))}
        </Grid>

        <Grid columns={{ minWidth: 280, max: 3 }} gap={5}>
          <VStack gap={3} xstyle={styles.pillarCard}>
            <HairlineFigure
              variant="loupe"
              label="Magnifying lens inspecting curriculum modules and lab exercises"
              caption="Syllabus audit"
              surface="paper"
              intensity={0.65}
            />
            <VStack gap={1}>
              <Heading level={4} weight="semibold">
                Inspected week-by-week syllabus
              </Heading>
              <Text type="supporting" color="secondary">
                Courses list concrete toolchains, lab hours, and certification prep rather than
                broad promises.
              </Text>
            </VStack>
          </VStack>

          <VStack gap={3} xstyle={styles.pillarCard}>
            <HairlineFigure
              variant="sieve"
              label="Stacked sieves filtering out unverified batches and missing fees"
              caption="Fee and slot clarity"
              surface="paper"
              intensity={0.65}
            />
            <VStack gap={1}>
              <Heading level={4} weight="semibold">
                Pay tuition only at the institute
              </Heading>
              <Text type="supporting" color="secondary">
                Demo seats carry zero platform fee. Students settle cohort tuition directly with the
                academy after attending.
              </Text>
            </VStack>
          </VStack>

          <VStack gap={3} xstyle={styles.pillarCard}>
            <HairlineFigure
              variant="branches"
              label="Branching path diagram comparing courses, capstone sprints, and Fall 2027 abroad tracks"
              caption="Career and abroad paths"
              surface="paper"
              intensity={0.65}
            />
            <VStack gap={1}>
              <Heading level={4} weight="semibold">
                Connected Hyderabad pathways
              </Heading>
              <Text type="supporting" color="secondary">
                Combine classroom cohorts with guided freelance projects or Fall 2027 overseas
                counselling under one roof.
              </Text>
            </VStack>
          </VStack>
        </Grid>
      </VStack>
    </Section>
  );
}
