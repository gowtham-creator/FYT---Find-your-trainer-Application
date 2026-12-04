import { CONSULTANTS, COURSES, PROJECTS } from "../../fixtures";
import { DEFAULT_EXPLORE_FILTERS, filterAndSortCourses, filterConsultants, filterProjects } from "./filters";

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

  it("filters by level, specialisation, and certification flags", () => {
    const intermediateSpecs = filterAndSortCourses(COURSES, {
      ...DEFAULT_EXPLORE_FILTERS,
      levels: ["Intermediate"],
      specialisationOnly: true,
      certificationOnly: true,
    });
    expect(intermediateSpecs.length).toBe(4);
    expect(intermediateSpecs.every((c) => c.level === "Intermediate" && c.isSpecialisation && c.certificationIncluded)).toBe(true);

    const quickFiltered = filterAndSortCourses(COURSES, {
      ...DEFAULT_EXPLORE_FILTERS,
      quick: ["Advanced", "Certification"],
    });
    expect(quickFiltered.map((c) => c.id)).toEqual(["devops-aws"]);
  });

  it("filters by admin jobSupport and batchSizes options", () => {
    const referralUpTo30 = filterAndSortCourses(COURSES, {
      ...DEFAULT_EXPLORE_FILTERS,
      jobSupport: ["Hiring referrals"],
      batchSizes: ["Up to 30"],
    });
    expect(referralUpTo30.map((c) => c.id)).toEqual(["mern-vidyarth", "ds-python-madhapur", "spring-microservices"]);
  });
});

describe("filterProjects", () => {
  it("filters project tracks and search query", () => {
    expect(filterProjects(PROJECTS, "All").length).toBe(PROJECTS.length);
    expect(filterProjects(PROJECTS, "Freelance").map((p) => p.id)).toEqual(["hyderabad-clinic-portal"]);
    expect(filterProjects(PROJECTS, "Contract").map((p) => p.id)).toEqual(["retail-pos-playwright"]);
    expect(filterProjects(PROJECTS, "All", "GST").map((p) => p.id)).toEqual(["gst-billing-api"]);
  });
});

describe("filterConsultants", () => {
  it("filters abroad consultancies by country and query", () => {
    expect(filterConsultants(CONSULTANTS, "All").length).toBe(3);
    expect(filterConsultants(CONSULTANTS, "Germany").map((c) => c.id)).toEqual(["deccan-overseas", "vindhya-global"]);
    expect(filterConsultants(CONSULTANTS, "Australia").map((c) => c.id)).toEqual(["meridian-study"]);
    expect(filterConsultants(CONSULTANTS, "All", "Banjara").map((c) => c.id)).toEqual(["deccan-overseas"]);
  });
});
