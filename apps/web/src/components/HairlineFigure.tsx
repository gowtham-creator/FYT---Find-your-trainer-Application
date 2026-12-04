import { useState, type ComponentType } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  Terrain,
  Exploded,
  Riffle,
  Relay,
  Hub,
  Loupe,
  Sieve,
  Branches,
} from '@lucasmarkes/hairline/react';
import { Text } from '@astryxdesign/core/Text';
import { HStack } from '@astryxdesign/core/HStack';
import { VStack } from '@astryxdesign/core/VStack';

export type HairlineVariant =
  | 'terrain'
  | 'exploded'
  | 'riffle'
  | 'relay'
  | 'hub'
  | 'loupe'
  | 'sieve'
  | 'branches';

interface HairlineComponentProps {
  intensity?: number;
  theme?: 'auto' | 'light' | 'dark';
  label?: string;
  onRead?: (text: string) => void;
  play?: boolean;
  className?: string;
}

const FIGURE_MAP: Record<HairlineVariant, ComponentType<HairlineComponentProps>> = {
  terrain: Terrain,
  exploded: Exploded,
  riffle: Riffle,
  relay: Relay,
  hub: Hub,
  loupe: Loupe,
  sieve: Sieve,
  branches: Branches,
};

const styles = stylex.create({
  frame: {
    width: '100%',
    position: 'relative',
  },
  compact: {
    maxWidth: 72,
    width: '100%',
  },
  medium: {
    maxWidth: 260,
    width: '100%',
  },
  full: {
    width: '100%',
  },
  figureWrap: {
    width: '100%',
    display: 'block',
  },
  readoutRow: {
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: 'var(--fyt-line)',
  },
  readoutRowDark: {
    borderTopColor: 'rgba(255, 255, 255, 0.14)',
  },
  readoutLabel: {
    color: 'var(--fyt-ink-3)',
    fontSize: '12px',
  },
  readoutLabelDark: {
    color: '#C6D4F0',
    fontSize: '12px',
  },
  readoutValue: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '12px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-azure)',
  },
  readoutValueDark: {
    color: '#9CC0FF',
  },
});

export interface HairlineFigureProps {
  variant: HairlineVariant;
  label: string;
  caption?: string;
  surface?: 'paper' | 'surface' | 'sunken' | 'navy';
  intensity?: number;
  play?: boolean;
  showReadout?: boolean;
  size?: 'compact' | 'medium' | 'full';
}

export function HairlineFigure({
  variant,
  label,
  caption,
  surface = 'surface',
  intensity = 0.62,
  play = false,
  showReadout = true,
  size = 'full',
}: HairlineFigureProps) {
  const [readout, setReadout] = useState<string>('move cursor');
  const FigureComponent = FIGURE_MAP[variant];

  const surfaceClass =
    surface === 'paper'
      ? 'fyt-hairline-paper'
      : surface === 'sunken'
        ? 'fyt-hairline-sunken'
        : surface === 'navy'
          ? 'fyt-hairline-navy'
          : 'fyt-hairline-surface';

  const isDark = surface === 'navy';
  const sizeStyle =
    size === 'compact' ? styles.compact : size === 'medium' ? styles.medium : styles.full;

  return (
    <VStack gap={1.5} xstyle={[styles.frame, sizeStyle]} className={surfaceClass}>
      <VStack xstyle={styles.figureWrap}>
        <FigureComponent
          intensity={intensity}
          theme={isDark ? 'dark' : 'light'}
          label={label}
          play={play}
          onRead={(text) => {
            if (text) setReadout(text);
          }}
        />
      </VStack>
      {showReadout && (
        <HStack
          gap={2}
          hAlign="between"
          vAlign="center"
          xstyle={[styles.readoutRow, isDark && styles.readoutRowDark]}
        >
          <Text type="supporting" xstyle={isDark ? styles.readoutLabelDark : styles.readoutLabel}>
            {caption ?? label}
          </Text>
          <Text
            type="code"
            xstyle={[styles.readoutValue, isDark && styles.readoutValueDark]}
            hasTabularNumbers
          >
            {readout}
          </Text>
        </HStack>
      )}
    </VStack>
  );
}
