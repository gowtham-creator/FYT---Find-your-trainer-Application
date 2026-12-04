import type { Course } from "../../fixtures";

export type ExploreSort = "Starting soonest" | "Fee" | "Rating";
export type ModeFilter = "Any" | "Online" | "Classroom";

export interface ExploreFilters {
  query: string;
  quick: string[];
  mode: ModeFilter;
  when: string[];
  areas: string[];
  sort: ExploreSort;
}

export const DEFAULT_EXPLORE_FILTERS: ExploreFilters = {
  query: "",
  quick: [],
  mode: "Any",
  when: [],
  areas: [],
  sort: "Starting soonest",
};

const monthOrder = (nextBatch: string): number => {
  const [dayStr, mon] = nextBatch.split(" ");
  const day = Number.parseInt(dayStr ?? "0", 10);
  const m = mon === "Nov" ? 11 : mon === "Dec" ? 12 : 13;
  return m * 100 + day;
};

export function filterAndSortCourses(courses: readonly Course[], f: ExploreFilters): Course[] {
  const q = f.query.trim().toLowerCase();
  const out = courses.filter((c) => {
    if (q) {
      const hay = `${c.title} ${c.category} ${c.institute} ${c.area} ${c.stack.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.mode === "Online" && c.mode === "Classroom") return false;
    if (f.mode === "Classroom" && c.mode === "Online") return false;

    for (const chip of f.quick) {
      if (chip === "This month" && !c.startsThisMonth) return false;
      if (chip === "Weekend" && !c.whenTags.includes("Weekends")) return false;
      if (chip === "Evening" && !c.whenTags.includes("Weekday evenings")) return false;
      if (chip === "Online" && c.mode === "Classroom") return false;
    }

    if (f.when.length > 0 && !f.when.some((w) => c.whenTags.includes(w as Course["whenTags"][number]))) {
      return false;
    }
    if (f.areas.length > 0 && !f.areas.includes(c.area)) {
      return false;
    }
    return true;
  });

  return out.slice().sort((a, b) => {
    if (f.sort === "Fee") return a.fee - b.fee;
    if (f.sort === "Rating") return b.rating - a.rating;
    return monthOrder(a.nextBatch) - monthOrder(b.nextBatch);
  });
}
