import type { AbroadCountry, Consultant, Course, CourseLevel, ProjectItem, ProjectTrack } from "../../fixtures";

export type ExploreSort = "Starting soonest" | "Fee" | "Rating";
export type ModeFilter = "Any" | "Online" | "Classroom";

export interface ExploreFilters {
  query: string;
  quick: string[];
  mode: ModeFilter;
  when: string[];
  areas: string[];
  levels: CourseLevel[];
  specialisationOnly: boolean;
  certificationOnly: boolean;
  jobSupport: string[];
  batchSizes: string[];
  sort: ExploreSort;
}

export const DEFAULT_EXPLORE_FILTERS: ExploreFilters = {
  query: "",
  quick: [],
  mode: "Any",
  when: [],
  areas: [],
  levels: [],
  specialisationOnly: false,
  certificationOnly: false,
  jobSupport: [],
  batchSizes: [],
  sort: "Starting soonest",
};

export interface FilterPreset {
  id: string;
  label: string;
  patch: Partial<ExploreFilters>;
}

export const FILTER_PRESETS: FilterPreset[] = [
  {
    id: "ameerpet-job-track",
    label: "Ameerpet job track",
    patch: {
      areas: ["Ameerpet"],
      specialisationOnly: true,
      jobSupport: ["Hiring referrals"],
    },
  },
  {
    id: "weekend-cloud",
    label: "Weekend cloud",
    patch: {
      when: ["Weekends"],
      query: "AWS",
    },
  },
];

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
      const hay = `${c.title} ${c.category} ${c.institute} ${c.area} ${c.level} ${c.stack.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.mode === "Online" && c.mode === "Classroom") return false;
    if (f.mode === "Classroom" && c.mode === "Online") return false;

    for (const chip of f.quick) {
      if (chip === "This month" && !c.startsThisMonth) return false;
      if (chip === "Weekend" && !c.whenTags.includes("Weekends")) return false;
      if (chip === "Evening" && !c.whenTags.includes("Weekday evenings")) return false;
      if (chip === "Online" && c.mode === "Classroom") return false;
      if ((chip === "Beginner" || chip === "Intermediate" || chip === "Advanced") && c.level !== chip) return false;
      if (chip === "Specialisation" && !c.isSpecialisation) return false;
      if (chip === "Certification" && !c.certificationIncluded) return false;
    }

    if (f.when.length > 0 && !f.when.some((w) => c.whenTags.includes(w as Course["whenTags"][number]))) {
      return false;
    }
    if (f.areas.length > 0 && !f.areas.includes(c.area)) {
      return false;
    }
    if (f.levels.length > 0 && !f.levels.includes(c.level)) {
      return false;
    }
    if (f.specialisationOnly && !c.isSpecialisation) {
      return false;
    }
    if (f.certificationOnly && !c.certificationIncluded) {
      return false;
    }
    if (f.jobSupport.length > 0 && !f.jobSupport.some((js) => c.jobSupport?.includes(js))) {
      return false;
    }
    if (f.batchSizes.length > 0 && (!c.batchSizeLabel || !f.batchSizes.includes(c.batchSizeLabel))) {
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

export type ProjectFilterTrack = "All" | ProjectTrack;

export function filterProjects(projects: readonly ProjectItem[], track: ProjectFilterTrack, query = ""): ProjectItem[] {
  const q = query.trim().toLowerCase();
  return projects.filter((p) => {
    if (track !== "All" && p.track !== track) return false;
    if (q) {
      const hay = `${p.title} ${p.track} ${p.stack.join(" ")} ${p.deliverableSummary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export type CountryFilter = "All" | AbroadCountry;

export function filterConsultants(consultants: readonly Consultant[], country: CountryFilter, query = ""): Consultant[] {
  const q = query.trim().toLowerCase();
  return consultants.filter((c) => {
    if (country !== "All" && !c.countries.includes(country)) return false;
    if (q) {
      const hay = `${c.name} ${c.officeArea} ${c.countries.join(" ")} ${c.pathways.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
