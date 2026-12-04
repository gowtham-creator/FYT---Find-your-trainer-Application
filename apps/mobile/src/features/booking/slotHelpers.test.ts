import { DAYS } from "../../fixtures";
import { buildSlotTakenFallback, slotKey } from "./slotHelpers";

describe("buildSlotTakenFallback", () => {
  it("marks the raced slot as taken and recommends the closest open slot", () => {
    const thu19 = DAYS.find((d) => d.open && d.date === 19)!.key;
    const res = buildSlotTakenFallback(thu19, "7:00 pm", new Set());

    expect(res.takenKey).toBe(slotKey(thu19, "7:00 pm"));
    expect(res.message).toContain("Someone took 7:00 pm");
    expect(res.suggestedDayKey).toBe(thu19);
    expect(res.suggestedSlot).toBe("6:00 pm");
    expect(res.groups.length).toBe(2);
    expect(res.groups[0]?.slots).not.toContain("7:00 pm");
  });

  it("rolls to the next open day when all slots on the current day are taken", () => {
    const thu19 = DAYS.find((d) => d.open && d.date === 19)!.key;
    const extra = new Set([slotKey(thu19, "6:00 pm"), slotKey(thu19, "7:30 am"), slotKey(thu19, "10:30 am")]);
    const res = buildSlotTakenFallback(thu19, "7:00 pm", extra);

    expect(res.suggestedDayKey).toBeGreaterThan(thu19);
    expect(res.suggestedSlot).toBe("6:00 pm");
  });
});
