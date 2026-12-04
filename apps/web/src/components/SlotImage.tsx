import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { AspectRatio } from '@astryxdesign/core/AspectRatio';

const styles = stylex.create({
  wrapper: {
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
    borderRadius: '12px',
    backgroundColor: 'var(--fyt-sunken)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
  },
  wrapperDark: {
    backgroundColor: '#13214A',
    borderColor: 'rgba(255, 255, 255, 0.16)',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  darkLeftScrim: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    backgroundImage: 'linear-gradient(90deg, var(--fyt-navy-surface) 0%, rgba(15, 27, 61, 0) 28%)',
  },
  fallback: {
    width: '100%',
    height: '100%',
    padding: 16,
  },
  fallbackTag: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '12px',
    color: 'var(--fyt-azure)',
  },
  fallbackTagDark: {
    color: '#9CC0FF',
  },
});

export interface SlotImageProps {
  src?: string;
  alt: string;
  slotName: string;
  fallbackTitle: string;
  fallbackSub?: string;
  tone?: 'light' | 'dark';
  ratio?: '16/9' | '4/3' | '1/1' | '21/9';
  priority?: boolean;
  scrim?: 'dark-left';
}

const RATIO_NUM: Record<NonNullable<SlotImageProps['ratio']>, number> = {
  '16/9': 16 / 9,
  '4/3': 4 / 3,
  '1/1': 1,
  '21/9': 21 / 9,
};

export function SlotImage({
  src,
  alt,
  slotName,
  fallbackTitle,
  fallbackSub,
  tone = 'light',
  ratio = '16/9',
  priority = false,
  scrim,
}: SlotImageProps) {
  const [hasError, setHasError] = useState(!src);

  return (
    <AspectRatio ratio={RATIO_NUM[ratio]}>
      <VStack
        data-slot={slotName}
        xstyle={[styles.wrapper, tone === 'dark' && styles.wrapperDark]}
        height="100%"
      >
        {!hasError && src ? (
          <>
            <img
              src={src}
              alt={alt}
              loading="eager"
              decoding="async"
              fetchPriority={priority ? 'high' : undefined}
              onError={() => setHasError(true)}
              {...stylex.props(styles.img)}
            />
            {scrim === 'dark-left' && <div aria-hidden="true" {...stylex.props(styles.darkLeftScrim)} />}
          </>
        ) : (
          <VStack gap={1.5} hAlign="center" vAlign="center" xstyle={styles.fallback}>
            <Text
              type="code"
              xstyle={[styles.fallbackTag, tone === 'dark' && styles.fallbackTagDark]}
            >
              {fallbackTitle}
            </Text>
            {fallbackSub && (
              <Text type="supporting" color={tone === 'dark' ? 'inherit' : 'secondary'} justify="center">
                {fallbackSub}
              </Text>
            )}
          </VStack>
        )}
      </VStack>
    </AspectRatio>
  );
}
