import { DAYS } from "../../fixtures";
import { buildSlotTakenFallback, findAvailableTrainersForSlot, slotKey } from "./slotHelpers";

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

describe("findAvailableTrainersForSlot", () => {
  it("returns fallback trainers free at the chosen slot", () => {
    const at7 = findAvailableTrainersForSlot("7:00 pm", "priya-raman");
    expect(at7.map((t) => t.name)).toEqual(["Karthikeya Rao", "Sneha Kulkarni"]);

    const at8 = findAvailableTrainersForSlot("8:00 pm", "priya-raman");
    expect(at8.map((t) => t.name)).toEqual(["Karthikeya Rao"]);
  });

  it("excludes the primary trainer id when matching", () => {
    const filtered = findAvailableTrainersForSlot("7:00 pm", "karthikeya-rao");
    expect(filtered.map((t) => t.id)).toEqual(["sneha-kulkarni"]);
  });
});
