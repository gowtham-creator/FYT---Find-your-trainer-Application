import { create } from "zustand";
import { NOTIFICATIONS, SESSIONS, type Session } from "../fixtures";

export type AppearancePref = "System" | "Light" | "Dark";

interface UiStore {
  savedCourseIds: string[];
  toggleSavedCourse(id: string): void;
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

export const useUiStore = create<UiStore>((set) => ({
  savedCourseIds: ["ds-python-madhapur", "sdet-selenium", "system-design-priya"],
  toggleSavedCourse: (id) =>
    set((s) => ({
      savedCourseIds: s.savedCourseIds.includes(id)
        ? s.savedCourseIds.filter((x) => x !== id)
        : [...s.savedCourseIds, id],
    })),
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
