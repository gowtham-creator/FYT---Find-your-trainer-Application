import { DAYS, FALLBACK_TRAINERS, SLOTS, TAKEN, type FallbackTrainer } from "../../fixtures";

export interface SlotFallbackResult {
  takenKey: string;
  message: string;
  groups: { dayKey: number; label: string; slots: string[] }[];
  suggestedDayKey: number;
  suggestedSlot: string;
}

export const slotKey = (dayKey: number, slot: string) => `${dayKey}::${slot}`;

export function findAvailableTrainersForSlot(slot: string, primaryTrainerId?: string): FallbackTrainer[] {
  return FALLBACK_TRAINERS.filter((t) => t.id !== primaryTrainerId && t.availableSlots.includes(slot));
}

export function buildSlotTakenFallback(
  dayKey: number,
  takenSlot: string,
  extraTaken: ReadonlySet<string>,
): SlotFallbackResult {
  const day = DAYS.find((d) => d.key === dayKey) ?? DAYS[0];
  const allSlots = [...SLOTS.Evening, ...SLOTS.Morning];
  const nextTaken = new Set(extraTaken);
  nextTaken.add(slotKey(dayKey, takenSlot));

  const openDays = DAYS.filter((d) => d.open && d.key >= dayKey).slice(0, 2);
  const groups = openDays.map((d) => ({
    dayKey: d.key,
    label: d.label.replace(",", ""),
    slots: allSlots.filter((t) => !TAKEN.has(t) && !nextTaken.has(slotKey(d.key, t))).slice(0, 3),
  }));

  let suggestedDayKey = dayKey;
  let suggestedSlot = takenSlot;
  for (const g of groups) {
    const first = g.slots.find((t) => !TAKEN.has(t) && !nextTaken.has(slotKey(g.dayKey, t)));
    if (first) {
      suggestedDayKey = g.dayKey;
      suggestedSlot = first;
      break;
    }
  }

  return {
    takenKey: slotKey(dayKey, takenSlot),
    message: `Someone took ${takenSlot} on ${day.dow} ${day.date} a moment ago. Pick another time, the closest ones are below.`,
    groups,
    suggestedDayKey,
    suggestedSlot,
  };
}
