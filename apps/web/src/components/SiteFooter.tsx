import * as stylex from '@stylexjs/stylex';
import { Section } from '@astryxdesign/core/Section';
import { Grid } from '@astryxdesign/core/Grid';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Link } from '@astryxdesign/core/Link';
import { Divider } from '@astryxdesign/core/Divider';

const styles = stylex.create({
  footerWrap: {
    backgroundColor: 'var(--fyt-surface)',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: 'var(--fyt-line)',
    paddingBottom: 72,
  },
  inner: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
    paddingBlockStart: 32,
    paddingBlockEnd: 28,
  },
  logoImg: {
    height: 40,
    width: 'auto',
    display: 'block',
  },
  subText: {
    color: 'var(--fyt-ink-2)',
    maxWidth: '46ch',
  },
});

export interface SiteFooterProps {
  onSelectCategory: (tab: 'courses' | 'projects' | 'abroad' | 'trainers', anchor: string) => void;
}

export function SiteFooter({ onSelectCategory }: SiteFooterProps) {
  return (
    <footer {...stylex.props(styles.footerWrap)}>
      <Section
        variant="transparent"
        maxWidth={1240}
        padding={0}
        paddingInline={4}
        xstyle={styles.inner}
      >
        <VStack gap={5}>
          <Grid columns={{ minWidth: 240, max: 3 }} gap={6}>
            <VStack gap={3}>
              <img
                src="/brand/fyt-horizontal.svg"
                alt="FYT - Find Your Trainer"
                {...stylex.props(styles.logoImg)}
              />
              <Text type="supporting" xstyle={styles.subText}>
                Course fee paid at institute · Demo class is free. Verified instructors and academy
                batches across Hyderabad.
              </Text>
            </VStack>

            <VStack gap={1.5}>
              <Text type="label" weight="semibold">
                Explore tracks
              </Text>
              <Link
                href="#explorer"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('courses', '#explorer');
                }}
              >
                Classroom & live courses
              </Link>
              <Link
                href="#explorer"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('projects', '#explorer');
                }}
              >
                Projects & freelance sprints
              </Link>
              <Link
                href="#explorer"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('abroad', '#explorer');
                }}
              >
                Abroad consultancies (Fall 2027)
              </Link>
              <Link
                href="#slot-scheduler"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('trainers', '#slot-scheduler');
                }}
              >
                Slot-first trainer scheduler
              </Link>
            </VStack>

            <VStack gap={1.5}>
              <Text type="label" weight="semibold">
                Hyderabad neighbourhoods
              </Text>
              <Text type="supporting" color="secondary">
                Madhapur (100 ft Road & HITEC)
              </Text>
              <Text type="supporting" color="secondary">
                Ameerpet (Satyam Theatre & SR Nagar)
              </Text>
              <Text type="supporting" color="secondary">
                Gachibowli (Financial District)
              </Text>
              <Text type="supporting" color="secondary">
                KPHB & Online Google Meet
              </Text>
            </VStack>
          </Grid>

          <Divider />

          <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
            <Text type="supporting" color="secondary">
              FYT (Find Your Trainer) Hyderabad
            </Text>
            <Text type="supporting" color="secondary">
              Free demo reservations with zero upfront tuition payment
            </Text>
          </HStack>
        </VStack>
      </Section>
    </footer>
  );
}
