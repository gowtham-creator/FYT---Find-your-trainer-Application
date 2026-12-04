import * as stylex from '@stylexjs/stylex';
import { Calendar, Globe, Terminal } from 'lucide-react';
import { Section } from '@astryxdesign/core/Section';
import { Grid } from '@astryxdesign/core/Grid';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { SlotImage } from '../components/SlotImage';
import type { BookingTarget } from './DiscoveryExplorer';

const styles = stylex.create({
  sectionWrap: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
    paddingBlockStart: 32,
    paddingBlockEnd: 24,
  },
  darkBanner: {
    backgroundColor: 'var(--fyt-navy-surface)',
    color: '#FFFFFF',
    borderRadius: '16px',
    padding: 24,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#1E3266',
  },
  darkBody: {
    color: '#D5E0F7',
    maxWidth: '52ch',
  },
  darkMono: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: '#8CB4FF',
  },
  darkTag: {
    backgroundColor: '#1B2F63',
    color: '#E5EEFF',
    borderRadius: '999px',
    paddingBlock: 4,
    paddingInline: 10,
    fontSize: '12px',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
  },
  lightBanner: {
    backgroundColor: 'var(--fyt-surface)',
    borderRadius: '16px',
    padding: 24,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
  },
  lightBody: {
    color: 'var(--fyt-ink-2)',
    maxWidth: '52ch',
  },
  lightMono: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-azure)',
  },
});

export interface EditorialBannersProps {
  onBookTarget: (target: BookingTarget) => void;
  onOpenWorkshop: () => void;
}

export function EditorialBanners({ onBookTarget, onOpenWorkshop }: EditorialBannersProps) {
  return (
    <Section
      variant="transparent"
      maxWidth={1240}
      padding={0}
      paddingInline={4}
      xstyle={styles.sectionWrap}
    >
      <VStack gap={5}>
        <VStack xstyle={styles.darkBanner}>
          <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="center">
            <VStack gap={3}>
              <HStack gap={2} vAlign="center" wrap="wrap">
                <span {...stylex.props(styles.darkTag)}>
                  <Terminal size={13} />
                  Live Architecture Lab
                </span>
                <Text type="code" xstyle={styles.darkMono} hasTabularNumbers>
                  Sat 28 Nov · 10:00 am
                </Text>
              </HStack>

              <Heading level={2} weight="semibold" color="inherit">
                AWS and Kubernetes Live Lab in Madhapur
              </Heading>

              <Text type="body" xstyle={styles.darkBody}>
                Walk through multi-zone EKS cluster scaling, Terraform state locking, and production
                incident recovery with Karthikeya Rao before enrolling in the December cohort.
              </Text>

              <HStack gap={2} wrap="wrap">
                <Button
                  variant="primary"
                  size="md"
                  label="Reserve lab pass"
                  icon={<Calendar size={15} />}
                  onClick={() =>
                    onBookTarget({
                      title: 'AWS & Kubernetes Live Lab',
                      trainer: 'Karthikeya Rao',
                      locality: 'CloudNine Labs, Madhapur',
                      slot: 'Sat 28 Nov · 10:00 am',
                      category: 'Cloud & DevOps Live Lab',
                      feeNote: 'Lab pass is free. Cohort fee paid at institute.',
                    })
                  }
                />
                <Button
                  variant="secondary"
                  size="md"
                  label="Scholarship details"
                  onClick={onOpenWorkshop}
                />
              </HStack>
            </VStack>

            <SlotImage
              src="/assets/banner-devops-lab.png"
              slotName="banner-devops-lab"
              alt="AWS and Kubernetes live engineering lab session in Madhapur"
              fallbackTitle="AWS & KUBERNETES LIVE LAB"
              fallbackSub="Sat 28 Nov, 10:00 am · Madhapur + Meet"
              tone="dark"
              ratio="16/9"
              scrim="dark-left"
            />
          </Grid>
        </VStack>

        <VStack xstyle={styles.lightBanner}>
          <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="center">
            <SlotImage
              src="/assets/banner-abroad-intake.png"
              slotName="banner-abroad-intake"
              alt="Fall 2027 overseas admissions and university shortlisting session"
              fallbackTitle="FALL 2027 ABROAD INTAKE"
              fallbackSub="US, UK, Germany, Australia"
              tone="light"
              ratio="16/9"
            />

            <VStack gap={3}>
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Badge variant="blue" label="Fall 2027" icon={<Globe size={12} />} />
                <Text type="code" xstyle={styles.lightMono}>
                  US, UK, Germany, Australia
                </Text>
              </HStack>

              <Heading level={2} weight="semibold">
                Honest university shortlists for Fall 2027 applicants
              </Heading>

              <Text type="body" xstyle={styles.lightBody}>
                Bring your transcripts, project portfolio, and target budget for a free 1-on-1
                profile and SOP check across US, UK, German, and Australian CS programs.
              </Text>

              <HStack gap={2} wrap="wrap">
                <Button
                  variant="primary"
                  size="md"
                  label="Book Fall 2027 review"
                  onClick={() =>
                    onBookTarget({
                      title: 'Fall 2027 Abroad Profile & SOP Review',
                      trainer: 'Vikram Deshmukh',
                      locality: 'Deccan Overseas, Banjara Hills / Live Meet',
                      slot: 'Sat 21 Nov, 3:00 pm',
                      category: 'US, UK, Germany, Australia',
                      feeNote: 'Initial profile review is free. Consultancy fee settled directly.',
                    })
                  }
                />
              </HStack>
            </VStack>
          </Grid>
        </VStack>
      </VStack>
    </Section>
  );
}
