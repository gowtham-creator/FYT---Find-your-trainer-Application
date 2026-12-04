import * as stylex from '@stylexjs/stylex';
import { Bookmark } from 'lucide-react';
import { TopNav, TopNavItem } from '@astryxdesign/core/TopNav';
import { Button } from '@astryxdesign/core/Button';
import { Badge } from '@astryxdesign/core/Badge';
import { HStack } from '@astryxdesign/core/HStack';
import { Section } from '@astryxdesign/core/Section';

const styles = stylex.create({
  stickyWrap: {
    position: 'sticky',
    top: 0,
    zIndex: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--fyt-line)',
  },
  inner: {
    marginInlineStart: 'auto',
    marginInlineEnd: 'auto',
  },
  logoLink: {
    display: 'inline-flex',
    alignItems: 'center',
    textDecoration: 'none',
    paddingBlock: 4,
  },
  logoImg: {
    height: {
      default: 30,
      '@media (min-width: 640px)': 40,
    },
    width: 'auto',
    display: 'block',
  },
  navDesktop: {
    display: {
      default: 'flex',
      '@media (max-width: 820px)': 'none',
    },
  },
  actionsDesktop: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'flex',
    },
    alignItems: 'center',
    gap: 8,
  },
  actionsMobile: {
    display: {
      default: 'flex',
      '@media (min-width: 640px)': 'none',
    },
    alignItems: 'center',
    gap: 6,
  },
});

export interface SiteHeaderProps {
  activeSection: string;
  shortlistCount: number;
  onSelectCategory: (tab: 'courses' | 'projects' | 'abroad' | 'trainers', anchor: string) => void;
  onOpenShortlist: () => void;
  onOpenBooking: () => void;
}

export function SiteHeader({
  activeSection,
  shortlistCount,
  onSelectCategory,
  onOpenShortlist,
  onOpenBooking,
}: SiteHeaderProps) {
  return (
    <header {...stylex.props(styles.stickyWrap)}>
      <Section variant="transparent" maxWidth={1240} padding={0} paddingInline={4} xstyle={styles.inner}>
        <TopNav
          label="Primary navigation"
          heading={
            <a href="#top" aria-label="FYT Find Your Trainer home" {...stylex.props(styles.logoLink)}>
              <img
                src="/brand/fyt-horizontal.svg"
                alt="FYT - Find Your Trainer"
                {...stylex.props(styles.logoImg)}
              />
            </a>
          }
          startContent={
            <HStack gap={1} vAlign="center" xstyle={styles.navDesktop}>
              <TopNavItem
                label="Courses"
                href="#explorer"
                isSelected={activeSection === 'courses'}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('courses', '#explorer');
                }}
              />
              <TopNavItem
                label="Projects & Freelance"
                href="#explorer"
                isSelected={activeSection === 'projects'}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('projects', '#explorer');
                }}
              />
              <TopNavItem
                label="Abroad"
                href="#explorer"
                isSelected={activeSection === 'abroad'}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('abroad', '#explorer');
                }}
              />
              <TopNavItem
                label="Trainers"
                href="#trainers"
                isSelected={activeSection === 'trainers'}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('trainers', '#trainers');
                }}
              />
            </HStack>
          }
          endContent={
            <>
              <div {...stylex.props(styles.actionsDesktop)}>
                <Button
                  variant="secondary"
                  size="sm"
                  label={`Shortlist (${shortlistCount})`}
                  icon={<Bookmark size={15} />}
                  endContent={<Badge variant="teal" label="Rs 0 today" />}
                  onClick={onOpenShortlist}
                />
                <Button
                  variant="primary"
                  size="sm"
                  label="Book free demo"
                  onClick={onOpenBooking}
                />
              </div>
              <div {...stylex.props(styles.actionsMobile)}>
                <Button
                  variant="secondary"
                  size="sm"
                  label={String(shortlistCount)}
                  icon={<Bookmark size={14} />}
                  onClick={onOpenShortlist}
                />
                <Button
                  variant="primary"
                  size="sm"
                  label="Book demo"
                  onClick={onOpenBooking}
                />
              </div>
            </>
          }
        />
      </Section>
    </header>
  );
}
