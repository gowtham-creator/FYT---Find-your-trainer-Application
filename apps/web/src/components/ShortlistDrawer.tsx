import * as stylex from '@stylexjs/stylex';
import { Trash2 } from 'lucide-react';
import { Drawer, DrawerHeader } from '@astryxdesign/core/Drawer';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Divider } from '@astryxdesign/core/Divider';
import type { BookingTarget, ShortlistItem } from '../sections/DiscoveryExplorer';

const styles = stylex.create({
  rowBox: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--fyt-line)',
    borderRadius: '10px',
    padding: 12,
    backgroundColor: 'var(--fyt-surface)',
  },
  monoText: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '12px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-azure)',
  },
  summaryPanel: {
    backgroundColor: 'var(--fyt-sunken)',
    borderRadius: '10px',
    padding: 12,
  },
});

export interface ShortlistDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  items: ShortlistItem[];
  onRemoveItem: (id: string) => void;
  onBookItem: (target: BookingTarget) => void;
}

export function ShortlistDrawer({
  isOpen,
  onOpenChange,
  items,
  onRemoveItem,
  onBookItem,
}: ShortlistDrawerProps) {
  return (
    <Drawer
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      label="Saved demo shortlist"
      side="end"
      width={420}
    >
      <Layout
        header={
          <DrawerHeader
            title="Demo Shortlist"
            subtitle="Compare batches side by side before attending"
            hasDivider
            onOpenChange={onOpenChange}
          />
        }
        content={
          <LayoutContent>
            {items.length === 0 ? (
              <EmptyState
                title="No demos saved yet"
                description="Use Save on any Hyderabad course, project sprint, or Fall 2027 counselling listing to keep a free shortlist."
              />
            ) : (
              <VStack gap={3}>
                <HStack gap={2} hAlign="between" vAlign="center" xstyle={styles.summaryPanel}>
                  <Text type="supporting" weight="medium">
                    {items.length} saved {items.length === 1 ? 'session' : 'sessions'}
                  </Text>
                  <Badge variant="teal" label="Rs 0 due today" />
                </HStack>

                {items.map((item) => (
                  <VStack key={item.id} gap={2} xstyle={styles.rowBox}>
                    <HStack gap={2} hAlign="between" vAlign="start">
                      <VStack gap={0.5}>
                        <Badge variant="neutral" label={item.category} />
                        <Text type="body" weight="semibold">
                          {item.title}
                        </Text>
                      </VStack>
                      <IconButton
                        icon={<Trash2 size={14} />}
                        label={`Remove ${item.title} from shortlist`}
                        size="sm"
                        variant="ghost"
                        onClick={() => onRemoveItem(item.id)}
                      />
                    </HStack>

                    <Text type="supporting" color="secondary">
                      {item.trainer}, {item.locality}
                    </Text>

                    <Divider />

                    <HStack gap={2} hAlign="between" vAlign="center">
                      <Text type="code" xstyle={styles.monoText} hasTabularNumbers>
                        {item.slot}
                      </Text>
                      <Button
                        variant="primary"
                        size="sm"
                        label="Book free demo"
                        onClick={() => {
                          onOpenChange(false);
                          onBookItem({
                            title: item.title,
                            trainer: item.trainer,
                            locality: item.locality,
                            slot: item.slot,
                            category: item.category,
                            feeNote: 'Course fee paid at institute · Demo class is free',
                          });
                        }}
                      />
                    </HStack>
                  </VStack>
                ))}
              </VStack>
            )}
          </LayoutContent>
        }
        footer={
          <LayoutFooter hasDivider>
            <HStack gap={2} hAlign="between" vAlign="center">
              <Text type="supporting" color="secondary">
                Tuition paid directly at institute
              </Text>
              <Button variant="secondary" label="Close" onClick={() => onOpenChange(false)} />
            </HStack>
          </LayoutFooter>
        }
      />
    </Drawer>
  );
}
