import { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Selector } from '@astryxdesign/core/Selector';
import { Button } from '@astryxdesign/core/Button';
import { Banner } from '@astryxdesign/core/Banner';
import { Badge } from '@astryxdesign/core/Badge';
import { WORKSHOP_EVENT } from '../data/catalog';

const styles = stylex.create({
  infoBox: {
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

export interface WorkshopDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const TRACK_OPTIONS = [
  { value: 'aws-eks', label: 'AWS & Kubernetes Operations' },
  { value: 'terraform-ci', label: 'Terraform & GitOps CI/CD' },
  { value: 'career-audit', label: 'DevOps Readiness & 50% Scholarship Test' },
];

export function WorkshopDialog({ isOpen, onOpenChange }: WorkshopDialogProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [track, setTrack] = useState('aws-eks');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [passCode, setPassCode] = useState<string | null>(null);

  const handleRegister = () => {
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setErrorMsg('Enter your name to reserve a workshop seat.');
      return;
    }
    if (digits.length !== 10) {
      setErrorMsg('Enter a 10-digit mobile number to receive the Madhapur entry pass.');
      return;
    }
    setErrorMsg(null);
    setPassCode(`FYT-WKS-${digits.slice(-4)}`);
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} width={480} purpose="form">
      <Layout
        header={
          <DialogHeader
            title={WORKSHOP_EVENT.title}
            subtitle={WORKSHOP_EVENT.venue}
            hasDivider
            onOpenChange={onOpenChange}
          />
        }
        content={
          <LayoutContent>
            <VStack gap={4}>
              <VStack gap={1.5} xstyle={styles.infoBox}>
                <HStack gap={2} hAlign="between" vAlign="center" wrap="wrap">
                  <Badge variant="teal" label="50% merit fee waiver" />
                  <Text type="code" xstyle={styles.monoText} hasTabularNumbers>
                    {WORKSHOP_EVENT.dateLabel}
                  </Text>
                </HStack>
                <Text type="supporting" weight="medium">
                  Instructors: {WORKSHOP_EVENT.instructor}
                </Text>
                <Text type="supporting" color="secondary">
                  {WORKSHOP_EVENT.seatNote}
                </Text>
              </VStack>

              {passCode ? (
                <Banner
                  status="success"
                  title={`Workshop pass ${passCode} confirmed`}
                  description={`Seat held for ${name.trim()} on Sat 28 Nov at 10:00 am in Madhapur. Merit evaluation runs during the second half for the 50% cohort waiver.`}
                />
              ) : (
                <VStack gap={3}>
                  <Selector
                    label="Workshop track"
                    value={track}
                    options={TRACK_OPTIONS}
                    onChange={(val) => setTrack(val ?? 'aws-eks')}
                  />
                  <TextInput
                    label="Full name"
                    placeholder="e.g. Sahithi Rao"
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
              {passCode ? (
                <Button
                  variant="primary"
                  label="Done"
                  onClick={() => {
                    setPassCode(null);
                    onOpenChange(false);
                  }}
                />
              ) : (
                <>
                  <Button
                    variant="secondary"
                    label="Close"
                    onClick={() => onOpenChange(false)}
                  />
                  <Button
                    variant="primary"
                    label="Reserve workshop pass"
                    onClick={handleRegister}
                  />
                </>
              )}
            </HStack>
          </LayoutFooter>
        }
      />
    </Dialog>
  );
}
