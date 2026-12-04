import { create } from "zustand";
import {
  COURSES,
  DEFAULT_SHORTLIST,
  inr,
  JOB_READINESS,
  NOTIFICATIONS,
  SESSIONS,
  type JobReadinessSummary,
  type Session,
  type ShortlistEntry,
} from "../fixtures";

export type AppearancePref = "System" | "Light" | "Dark";

interface UiStore {
  savedCourseIds: string[];
  toggleSavedCourse(id: string): void;
  shortlistItems: ShortlistEntry[];
  addShortlistItem(item: ShortlistEntry): void;
  removeShortlistItem(id: string): void;
  clearShortlist(): void;
  dismissedBannerIds: string[];
  dismissBanner(id: string): void;
  jobReadiness: JobReadinessSummary;
  preferredBatch: string;
  setPreferredBatch(batch: string): void;
  readNotificationIds: string[];
  markNotificationRead(id: string): void;
  sessions: Session[];
  addBooking(session: Session): void;
  cancelBooking(id: string): void;
  recentSearches: string[];
  addRecentSearch(q: string): void;
  reminders: {
    classReminders: boolean;
    newBatchesNearYou: boolean;
    smsForBookings: boolean;
  };
  setReminder(key: keyof UiStore["reminders"], value: boolean): void;
  appearance: AppearancePref;
  setAppearance(a: AppearancePref): void;
}

const DEFAULT_READ_NOTIFICATIONS = NOTIFICATIONS.filter((n) => !n.unread).map((n) => n.id);

const courseToShortlist = (id: string): ShortlistEntry | null => {
  const c = COURSES.find((item) => item.id === id);
  if (!c) return null;
  return {
    id: c.id,
    kindLabel: "Free demo",
    whenLabel: `Starts ${c.nextBatch} · ${c.batchTime}`,
    title: c.title,
    orgLine: `${c.institute}, ${c.area}`,
    instituteFee: c.fee,
    feeNote: `Course fee at institute: ${inr(c.fee)}`,
    targetRoute: `/book/${c.id}`,
    courseId: c.id,
  };
};

export const useUiStore = create<UiStore>((set) => ({
  savedCourseIds: ["mern-vidyarth", "k8s-cloudnine"],
  toggleSavedCourse: (id) =>
    set((s) => {
      const removing = s.savedCourseIds.includes(id);
      const savedCourseIds = removing
        ? s.savedCourseIds.filter((x) => x !== id)
        : [...s.savedCourseIds, id];
      let shortlistItems = s.shortlistItems;
      if (removing) {
        shortlistItems = s.shortlistItems.filter((item) => item.id !== id);
      } else if (!s.shortlistItems.some((item) => item.id === id)) {
        const entry = courseToShortlist(id);
        if (entry) shortlistItems = [entry, ...s.shortlistItems];
      }
      return { savedCourseIds, shortlistItems };
    }),
  shortlistItems: DEFAULT_SHORTLIST,
  addShortlistItem: (item) =>
    set((s) => ({
      shortlistItems: [item, ...s.shortlistItems.filter((x) => x.id !== item.id)],
      savedCourseIds: item.courseId && !s.savedCourseIds.includes(item.courseId)
        ? [...s.savedCourseIds, item.courseId]
        : s.savedCourseIds,
    })),
  removeShortlistItem: (id) =>
    set((s) => ({
      shortlistItems: s.shortlistItems.filter((x) => x.id !== id),
      savedCourseIds: s.savedCourseIds.filter((x) => x !== id),
    })),
  clearShortlist: () => set({ shortlistItems: [], savedCourseIds: [] }),
  dismissedBannerIds: [],
  dismissBanner: (id) =>
    set((s) => ({
      dismissedBannerIds: s.dismissedBannerIds.includes(id)
        ? s.dismissedBannerIds
        : [...s.dismissedBannerIds, id],
    })),
  jobReadiness: JOB_READINESS,
  preferredBatch: "Weekends",
  setPreferredBatch: (preferredBatch) => set({ preferredBatch }),
  readNotificationIds: DEFAULT_READ_NOTIFICATIONS,
  markNotificationRead: (id) =>
    set((s) => ({
      readNotificationIds: s.readNotificationIds.includes(id) ? s.readNotificationIds : [...s.readNotificationIds, id],
    })),
  sessions: SESSIONS,
  addBooking: (session) => set((s) => ({ sessions: [session, ...s.sessions.filter((x) => x.id !== session.id)] })),
  cancelBooking: (id) => set((s) => ({ sessions: s.sessions.filter((x) => x.id !== id) })),
  recentSearches: ["React", "Ameerpet weekend"],
  addRecentSearch: (q) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    set((s) => ({
      recentSearches: [trimmed, ...s.recentSearches.filter((x) => x.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5),
    }));
  },
  reminders: {
    classReminders: true,
    newBatchesNearYou: true,
    smsForBookings: false,
  },
  setReminder: (key, value) => set((s) => ({ reminders: { ...s.reminders, [key]: value } })),
  appearance: "System",
  setAppearance: (appearance) => set({ appearance }),
}));
