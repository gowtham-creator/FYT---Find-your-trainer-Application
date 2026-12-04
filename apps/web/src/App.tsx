import { useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Theme } from '@astryxdesign/core/theme';
import { LayerProvider } from '@astryxdesign/core';
import { VStack } from '@astryxdesign/core/VStack';
import { fytTheme } from './theme/fytTheme';
import { WEEK_DEMO_SLOTS, type WeekDemoSlot } from './data/catalog';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './sections/HeroSection';
import {
  DiscoveryExplorer,
  type BookingTarget,
  type ExplorerTab,
  type ShortlistItem,
} from './sections/DiscoveryExplorer';
import { SlotSchedulerSection } from './sections/SlotSchedulerSection';
import { EditorialBanners } from './sections/EditorialBanners';
import { TrainersCredibilitySection } from './sections/TrainersCredibilitySection';
import { SiteFooter } from './components/SiteFooter';
import { WorkshopStrip } from './components/WorkshopStrip';
import { BookingDialog } from './components/BookingDialog';
import { WorkshopDialog } from './components/WorkshopDialog';
import { ShortlistDrawer } from './components/ShortlistDrawer';

const styles = stylex.create({
  pageShell: {
    minHeight: '100dvh',
    backgroundColor: 'var(--fyt-paper)',
  },
});

export function App() {
  const [explorerTab, setExplorerTab] = useState<ExplorerTab>('courses');
  const [shortlist, setShortlist] = useState<ShortlistItem[]>([
    {
      id: 'aws-k8s-cohort',
      title: 'AWS Solutions & Kubernetes Operations',
      trainer: 'Karthikeya Rao',
      locality: 'Madhapur',
      slot: 'Tue 17 Nov, 6:30 pm',
      category: 'Cloud & DevOps',
    },
  ]);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);
  const [bookingTarget, setBookingTarget] = useState<BookingTarget | null>(null);
  const [isWorkshopOpen, setIsWorkshopOpen] = useState(false);
  const [isWorkshopStripVisible, setIsWorkshopStripVisible] = useState(true);

  const shortlistIds = useMemo(() => new Set(shortlist.map((item) => item.id)), [shortlist]);

  const handleToggleShortlist = (item: ShortlistItem) => {
    setShortlist((prev) =>
      prev.some((existing) => existing.id === item.id)
        ? prev.filter((existing) => existing.id !== item.id)
        : [...prev, item],
    );
  };

  const handleSelectCategory = (tab: ExplorerTab, anchor: string) => {
    setExplorerTab(tab);
    const el = document.querySelector(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookHeroSlot = (slot: WeekDemoSlot, trainerName?: string) => {
    setBookingTarget({
      title: slot.courseTitle,
      trainer: trainerName ?? slot.primaryTrainer,
      locality: `${slot.locality} (${slot.mode})`,
      slot: slot.label,
      category: slot.specialisation,
      feeNote: 'Course fee paid at institute · Demo class is free',
    });
  };

  const handleOpenDefaultBooking = () => {
    const defaultSlot = WEEK_DEMO_SLOTS[0];
    handleBookHeroSlot(defaultSlot, defaultSlot.primaryTrainer);
  };

  return (
    <Theme theme={fytTheme} mode="light">
      <LayerProvider>
        <VStack xstyle={styles.pageShell}>
          <SiteHeader
            activeSection={explorerTab}
            shortlistCount={shortlist.length}
            onSelectCategory={handleSelectCategory}
            onOpenShortlist={() => setIsShortlistOpen(true)}
            onOpenBooking={handleOpenDefaultBooking}
          />

          <main>
            <HeroSection
              onBookSlot={handleBookHeroSlot}
              onExploreCourses={() => handleSelectCategory('courses', '#explorer')}
            />

            <DiscoveryExplorer
              activeTab={explorerTab}
              onTabChange={setExplorerTab}
              shortlistIds={shortlistIds}
              onToggleShortlist={handleToggleShortlist}
              onBookItem={setBookingTarget}
            />

            <SlotSchedulerSection onBookTrainerSlot={setBookingTarget} />

            <EditorialBanners
              onBookTarget={setBookingTarget}
              onOpenWorkshop={() => setIsWorkshopOpen(true)}
            />

            <TrainersCredibilitySection onBookTrainer={setBookingTarget} />
          </main>

          <SiteFooter onSelectCategory={handleSelectCategory} />

          <WorkshopStrip
            isVisible={isWorkshopStripVisible}
            onDismiss={() => setIsWorkshopStripVisible(false)}
            onOpenModal={() => setIsWorkshopOpen(true)}
          />

          <BookingDialog target={bookingTarget} onClose={() => setBookingTarget(null)} />

          <WorkshopDialog isOpen={isWorkshopOpen} onOpenChange={setIsWorkshopOpen} />

          <ShortlistDrawer
            isOpen={isShortlistOpen}
            onOpenChange={setIsShortlistOpen}
            items={shortlist}
            onRemoveItem={(id) => setShortlist((prev) => prev.filter((x) => x.id !== id))}
            onBookItem={setBookingTarget}
          />
        </VStack>
      </LayerProvider>
    </Theme>
  );
}

export default App;
