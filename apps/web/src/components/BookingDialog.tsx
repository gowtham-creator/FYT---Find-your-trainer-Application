import { useState, useEffect } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Button } from '@astryxdesign/core/Button';
import { Banner } from '@astryxdesign/core/Banner';
import { Badge } from '@astryxdesign/core/Badge';
import type { BookingTarget } from '../sections/DiscoveryExplorer';

const styles = stylex.create({
  summaryBox: {
    backgroundColor: 'var(--fyt-sunken)',
    borderRadius: '10px',
    padding: 12,
  },
  monoText: {
    fontFamily: 'var(--fyt-font-mono)',
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--fyt-azure)',
  },
  statusRegion: {
    minHeight: '1.25rem',
  },
});

export interface BookingDialogProps {
  target: BookingTarget | null;
  onClose: () => void;
}

export function BookingDialog({ target, onClose }: BookingDialogProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState<'meet' | 'classroom'>('meet');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    setErrorMsg(null);
    setConfirmedRef(null);
  }, [target]);

  const handleConfirm = () => {
    const cleanPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setErrorMsg('Enter your full name to reserve the free demo seat.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setErrorMsg('Enter a valid 10-digit Indian mobile number for the Google Meet or classroom pass.');
      return;
    }
    const suffix = cleanPhone.slice(-4);
    setErrorMsg(null);
    setConfirmedRef(`FYT-HYD-${suffix}`);
  };

  return (
    <Dialog
      isOpen={Boolean(target)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      width={480}
      purpose="form"
    >
      {target && (
        <Layout
          header={
            <DialogHeader
              title={confirmedRef ? 'Free demo seat reserved' : 'Reserve your free demo'}
              subtitle={target.title}
              hasDivider
              onOpenChange={(open) => {
                if (!open) onClose();
              }}
            />
          }
          content={
            <LayoutContent>
              <VStack gap={4}>
                <VStack gap={1.5} xstyle={styles.summaryBox}>
                  <HStack gap={2} hAlign="between" vAlign="center" wrap="wrap">
                    <Badge variant="teal" label="Rs 0 due today" />
                    <Text type="code" xstyle={styles.monoText} hasTabularNumbers>
                      {target.slot}
                    </Text>
                  </HStack>
                  <Text type="supporting" weight="medium">
                    Trainer: {target.trainer}
                  </Text>
                  <Text type="supporting" color="secondary">
                    Location: {target.locality}
                  </Text>
                  <Text type="supporting" color="secondary">
                    {target.feeNote}
                  </Text>
                </VStack>

                {confirmedRef ? (
                  <Banner
                    status="success"
                    title={`Booking reference ${confirmedRef}`}
                    description={`Your ${mode === 'meet' ? 'Live Google Meet link' : 'classroom entry pass'} for ${target.slot} is scheduled for ${name.trim()} (+91 ${phone.replace(/\D/g, '')}). No payment is collected today.`}
                  />
                ) : (
                  <VStack gap={3}>
                    <VStack gap={1}>
                      <Text type="label" weight="medium">
                        Attendance format
                      </Text>
                      <SegmentedControl
                        label="Choose attendance format"
                        value={mode}
                        layout="fill"
                        size="sm"
                        onChange={(val) => setMode(val as 'meet' | 'classroom')}
                      >
                        <SegmentedControlItem value="meet" label="Live Google Meet" />
                        <SegmentedControlItem value="classroom" label="In-person classroom" />
                      </SegmentedControl>
                    </VStack>

                    <TextInput
                      label="Your name"
                      placeholder="e.g. Karthik Varma"
                      value={name}
                      onChange={setName}
                      isRequired
                    />

                    <TextInput
                      label="10-digit mobile number"
                      type="tel"
                      placeholder="e.g. 9849012345"
                      value={phone}
                      onChange={setPhone}
                      isRequired
                      description="Used only to send your Meet link and room details."
                    />

                    <div aria-live="polite" {...stylex.props(styles.statusRegion)}>
                      {errorMsg ? <Banner status="error" title={errorMsg} /> : null}
                    </div>
                  </VStack>
                )}
              </VStack>
            </LayoutContent>
          }
          footer={
            <LayoutFooter hasDivider>
              <HStack gap={2} hAlign="end">
                {confirmedRef ? (
                  <Button variant="primary" label="Done" onClick={onClose} />
                ) : (
                  <>
                    <Button variant="secondary" label="Cancel" onClick={onClose} />
                    <Button
                      variant="primary"
                      label="Confirm free demo"
                      onClick={handleConfirm}
                    />
                  </>
                )}
              </HStack>
            </LayoutFooter>
          }
        />
      )}
    </Dialog>
  );
}
