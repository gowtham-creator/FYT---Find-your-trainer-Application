import { COURSES } from "../../fixtures";
import { DEFAULT_EXPLORE_FILTERS, filterAndSortCourses } from "./filters";

describe("filterAndSortCourses", () => {
  it("returns all courses sorted by earliest batch date by default", () => {
    const out = filterAndSortCourses(COURSES, DEFAULT_EXPLORE_FILTERS);
    expect(out.length).toBe(COURSES.length);
    expect(out[0]?.nextBatch).toBe("23 Nov");
    expect(out[out.length - 1]?.nextBatch).toBe("6 Dec");
  });

  it("filters by query, mode, area, and when tags", () => {
    const out = filterAndSortCourses(COURSES, {
      ...DEFAULT_EXPLORE_FILTERS,
      query: "java",
      mode: "Classroom",
      areas: ["Ameerpet"],
      when: ["Weekday mornings"],
    });
    expect(out.map((c) => c.id)).toEqual(["java-vidyarth"]);
  });

  it("applies quick chips and sorts by fee ascending or rating descending", () => {
    const byFee = filterAndSortCourses(COURSES, {
      ...DEFAULT_EXPLORE_FILTERS,
      quick: ["Weekend"],
      sort: "Fee",
    });
    expect(byFee[0]?.fee).toBeLessThanOrEqual(byFee[byFee.length - 1]?.fee ?? 0);

    const byRating = filterAndSortCourses(COURSES, {
      ...DEFAULT_EXPLORE_FILTERS,
      sort: "Rating",
    });
    expect(byRating[0]?.rating).toBeGreaterThanOrEqual(byRating[1]?.rating ?? 0);
  });
});
