import * as stylex from '@stylexjs/stylex';
import { X } from 'lucide-react';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { WORKSHOP_EVENT } from '../data/catalog';
import { HairlineFigure } from './HairlineFigure';

const styles = stylex.create({
  dockOuter: {
    position: 'fixed',
    bottom: 16,
    left: 16,
    right: 16,
    zIndex: 45,
    display: 'flex',
    justifyContent: {
      default: 'center',
      '@media (min-width: 900px)': 'flex-end',
    },
    pointerEvents: 'none',
  },
  pill: {
    pointerEvents: 'auto',
    backgroundColor: 'var(--fyt-surface)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line-strong)',
    borderRadius: '14px',
    paddingBlock: 8,
    paddingInline: 14,
    maxWidth: 680,
    width: 'fit-content',
  },
  hubSlot: {
    width: 52,
    flexShrink: 0,
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'block',
    },
  },
  copyText: {
    color: 'var(--fyt-ink)',
    fontSize: '13px',
    fontWeight: 500,
  },
});

export interface WorkshopStripProps {
  isVisible: boolean;
  onDismiss: () => void;
  onOpenModal: () => void;
}

export function WorkshopStrip({ isVisible, onDismiss, onOpenModal }: WorkshopStripProps) {
  if (!isVisible) return null;

  return (
    <aside aria-label="Upcoming scholarship workshop" {...stylex.props(styles.dockOuter)}>
      <HStack gap={3} vAlign="center" wrap="wrap" xstyle={styles.pill}>
        <div {...stylex.props(styles.hubSlot)}>
          <HairlineFigure
            variant="hub"
            label="Connected scholarship workshop hub"
            surface="surface"
            size="compact"
            showReadout={false}
            play
          />
        </div>

        <Text type="supporting" xstyle={styles.copyText}>
          {WORKSHOP_EVENT.summaryLine}
        </Text>

        <HStack gap={1.5} vAlign="center">
          <Button variant="primary" size="sm" label="Register free" onClick={onOpenModal} />
          <IconButton
            icon={<X size={15} />}
            label="Dismiss workshop announcement"
            size="sm"
            variant="ghost"
            onClick={onDismiss}
          />
        </HStack>
      </HStack>
    </aside>
  );
}
