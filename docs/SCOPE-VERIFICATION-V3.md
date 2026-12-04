# FYT Scope Verification & Gap Specification (V3)

Date: 2026-12-04 · Project: FYT — Find Your Trainer  
Sources Verified:
- Signed Agreement: `/Users/gowthamreddy/Downloads/signed agreement of training project.pdf` (DocuSign Envelope `3432E395-9841-8787-819B-D22E7E9AED2D`, signed 2026-04-24 / 2026-04-25, flat fee ₹1,50,000)
- `docs/DESIGN-v2.md`
- `docs/APP-ARCHITECTURE.md`
- `docs/firestore-schema.md`
- `packages/domain/src/*` (`booking.ts`, `common.ts`, `config.ts`, `envelope.ts`, `errors.ts`, `index.ts`, `phone.ts`, `semver.ts`, `slots.ts`, `user.ts`)
- `apps/admin/src/*` (`lib/data/types.ts`, `lib/data/seed.ts`, `lib/data/queries.ts`, `components/shell/nav.ts`, console routes & actions)
- `apps/mobile/src/*` (routes under `src/app/`, `features/`, `fixtures/`, `backend/`, `session/`, `components/`)
- `~/fyt-screens-v3/screens.html` (22 prototype screens `s01`–`s22`)

---

## 1. Executive Summary & Quantification Matrix

Across the **10 newly requested items** (9 feature additions + Trainer App & missing full screens):
- **2 items** are strictly **In Phase 1 / Minor Phase 1 Refinement** within existing §2 scope and §7.5 ("Minor changes within the agreed scope: no additional charge"):
  - `#1` Course level filters
  - `#7` Specialisation courses
- **4 items** are **Phase 1 Extensions** (buildable on the Phase 1 aggregator architecture without breaking §1 exclusions, provided admin-authored constraints are kept):
  - `#2` Available trainers scheduler + slot-first fallback
  - `#6` Abroad consultancies listings (core higher-ed consultancy is explicitly in §2.4; country/service metadata is a minor extension)
  - `#8` Admin-configurable filter creation & customization (within `catalogIndex` client-side filtering)
  - `#10b` Missing full screens of the Learner App (corporate onboarding/home, mentors/consultants/projects detail & list routes, delete account, gate/empty/offline states)
- **4 items** are **Split / Trigger Phase 2 Change Requests (§1 & §7.5)** unless scoped tightly to Phase 1 semantics:
  - `#3` Projects & certification listing (Projects = §2.2 Phase 1; **issuing/generating certificates = Phase 2 CR**)
  - `#4` Student analytics & info for job postings (Admin analytics/CSV export = §2.7 Phase 1; **job postings board / employer portal / advanced analytics = Phase 2 CR**)
  - `#5` Freelance & contract work inside Projects (Admin-listed project tracks with demo/screening booking = Phase 1 extension; **two-sided freelance marketplace, bidding, chat, escrow = Phase 2 CR**)
  - `#9` Cart & home banners (Floating home promo banners & Demo Shortlist = Phase 1 extension; **paid cart checkout / Razorpay / Paytm = Phase 2 CR**)
- **1 item** is **Explicitly Out of Phase 1 / Full Change Request (§1, §2.7, §7.5)**:
  - `#10a` Trainer App screens (Provider login & self-service portal are explicitly excluded in `DESIGN-v2.md` §1 and `APP-ARCHITECTURE.md` §2.1, and reserved behind a `provider` CR).

### Master Verification Matrix

| # | Requested Item | Contract Status (§1, §2, §7.5) | Domain (`packages/domain`) | Schema (`firestore-schema.md`) | Admin (`apps/admin`) | Mobile (`apps/mobile`) | Prototype (`screens.html`) | CR / Signoff Required? |
|---|---|---|---|---|---|---|---|---|
| 1 | Course filters — levels | Phase 1 minor ext. (§2.2, §7.5) | Absent | Absent (`CourseDoc`) | Absent | Absent (hardcoded chips) | Absent (`s09-filters`) | No (within §2.2) |
| 2 | Available trainers scheduler & fallback | Phase 1 ext. (§2.2, §2.5, §7.5) | Single-target `slots.ts` only | Per-target `availability` & `slotLedgers` only | Single-target view only | Single-target `book/[id].tsx` | Static `s15-slot-taken` (same trainer) | Confirm rules; no CR if admin-curated |
| 3 | Projects & certification listing | **Split:** Projects = §2.2; Cert issuance = **Phase 2 CR (§1)** | Absent | `kind: "course" \| "project"` only; no cert fields | `kind` toggle only; no project/cert fields | Projects tab & fields absent | Projects tab & cert metadata absent | **CR if issuing PDFs/certs**; No CR for display badge |
| 4 | Student analytics & info for job postings | **Split:** User overview = §2.7; Job board / Adv. analytics = **Phase 2 CR (§1, §7.5)** | `UserDoc` has basic edu/exp; no career/job fields | `statsDaily` basic counts only | Basic CSV & 4 KPIs; no skill/job analytics | Profile edit missing; no job/resume UI | `s20`/`s21` basic only; no jobs | **CR for Job Postings / Employer portal** |
| 5 | Freelance & contract work (in Projects) | **Split:** Admin-listed tracks = ext.; Marketplace/payments = **Phase 2 CR (§1)** | Absent | `kind: "project"` has no `projectTrack` | Absent | Projects UI absent | Absent | **CR for client bidding, chat, escrow** |
| 6 | Abroad consultancies listings | **In Phase 1** (§2.4 higher-ed consultancy) + minor ext. | Absent (`BookingTargetType` has `consultant`) | `specializations[]` on `ProviderDoc`; no abroad fields | `specializations` not yet in `types.ts` / form | **Consultants tab & route missing** | **Consultants tab & detail missing** | No (core is §2.4) |
| 7 | Specialisation courses | Phase 1 minor ext. (§2.2, §2.3, §7.5) | Absent | `InstituteDoc.specializations[]` only; not on `CourseDoc` | Not on `Course` | Absent | Absent | No |
| 8 | Admin-configurable filter creation & customization | Phase 1 ext. (§2.7, §7.5); Custom query builder = **CR** | `ConfigPublic.taxonomy` has 5 static lists | Same 5 lists; no `filterConfig` | `/content` edits only 2 of 5 lists (`categories`, `techStacks`) | Hardcoded `QUICK` chips (even includes `"Under ₹30,000"`) | Hardcoded `s09-filters` | **CR only if arbitrary custom DB schemas** |
| 9 | Cart & floating home banners (ads) | **Split:** Banners + Demo Shortlist = ext.; **Paid Cart = Phase 2 CR (§1)** | Absent | Banners in `DESIGN-v2` §4 only; absent in `firestore-schema.md` | Absent | `SAVED` constant in `profile.tsx` only; no cart/banners | Bookmark icon only (`s10`); no banners/cart | **CR mandatory for payment gateway checkout** |
| 10a | Trainer App screens (`/t/*`) | **Explicitly Phase 2 CR** (§2.7, `DESIGN-v2` §1, `APP-ARCHITECTURE` §2.1) | `UserDoc.role` locked to `"learner"` | `provider` role reserved; `isLearner()` requires `phone` | Providers created by admin only | No `/t/*` routes | 0 trainer screens | **Yes — Formal CR (§7.5)** |
| 10b | Full screens of Learner App (incl. corporate, gates, empty/offline) | **In Phase 1** (§2.1–§2.8, M1 Figma, M7 store rules) | Complete for auth/onboarding | Complete for Phase 1 core | Complete (18 console pages) | 15 routes built; **13+ routes/states missing** | 22 screens (`s01`–`s22`); **14+ screens/states missing** | No (required for Phase 1 M1/M7) |

---

## 2. Contract Baseline & Existing Codebase Discrepancies

Before detailing each feature, four cross-cutting discrepancies observed in the repository must be tracked for alignment:

1. **Mobile Stack Divergence (`contract §5` vs `docs/APP-ARCHITECTURE.md`):**
   - Contract §5 & §6.2 specify *Flutter (Dart)*. `docs/APP-ARCHITECTURE.md` (2026-10-29) formally switched to **React Native (Expo SDK ~58.0.21, React 19.3.0, RN 0.88.1, Expo Router)**. Contract §5 explicitly permits stack changes *"communicated to the Client in writing."* Ensure written confirmation is on file.
2. **Fee / Price Display Contradiction (`docs/firestore-schema.md` vs `apps/mobile` & `screens.html`):**
   - `docs/firestore-schema.md` §1 states: *"Money: None in Phase 1. Payments are Phase 2, so there are no price, fee or currency fields."*
   - However, `apps/mobile/src/fixtures/index.ts` defines `fee: number` (`38000`, etc.) with comment *"Fees are display only: they are paid to the institute, never in the app"*; `apps/mobile/src/app/(tabs)/explore.tsx` L213 has `"Under ₹30,000"`; `~/fyt-screens-v3/screens.html` displays `₹38,000` on `s08-explore`, `s10-course`, `s11-trainer`, `s12-institute`, and a `Fee` sort option on `s09-filters`.
   - **Resolution:** Either add an explicit optional display-only `displayFeeInr?: number` (never transacted in-app) to `CourseDoc` & `packages/domain`, OR strip all `₹` fee strings from `apps/mobile` & Figma before client signoff.
3. **Admin `types.ts` vs `docs/firestore-schema.md` v1 Lag:**
   - `apps/admin/src/lib/data/types.ts` still holds the pre-Firestore prototype shapes: `Provider` lacks `bio`, `domain`, `specializations`, `reviewSnippets`, `session`, `venue`, and still carries `email` publicly (whereas `firestore-schema.md` §3.3 moves `email` to `providers/{id}/private/contact`). `Learner` lacks `skillsToLearn`, `education`, `experience`, `onboardingStep`. `Course` lacks `highlights`, `demoMinutes`, `venue`.
4. **Explore Tabs Mismatch:**
   - `apps/mobile/src/app/(tabs)/explore.tsx` L212 and `screens.html` L307–311 define only 4 tabs: `["Courses", "Trainers", "Institutes", "Mentors"]`. Contract §2.2 & §2.4 require **Projects** and **Consultants** (in addition to Courses, Institutes, Trainers, Mentors) — both are currently unreachable in the Mobile UI and HTML screen pack.

---

## 3. Detailed Item-by-Item Verification & Specification

---

### Item 1: Filters in Courses — Levels

- **A. Contract Status:** **In Phase 1 (Minor Extension)** — §2.2 covers course browsing & filtering (category, tech stack, duration); §7.5 classifies minor additions within agreed scope as included without extra charge.
- **B. Current State & Gaps:**
  - `packages/domain/src/`: No `CourseDoc` schema and no `CourseLevel` enum exist yet (`common.ts` has only `Segment`, `Mode`, `BookingTargetType`, `BookingStatus`, `Platform`).
  - `docs/firestore-schema.md` §3.3–3.4: `CourseDoc` and `CourseItem` have `kind`, `category`, `techStack`, `durationWeeks`, `modes`, `featured`, `published` — **no `level` field**.
  - `apps/admin`: `types.ts` (`Course`), `catalog-actions.ts` (`courseSchema`), and `courses-client.tsx` have **no `level` field or table filter**.
  - `apps/mobile` & `screens.html`: `explore.tsx` (`QUICK`), `CourseDetail.tsx`, `fixtures/index.ts`, and `s09-filters` have **no `level` filter or badge**.
- **C. Target Firestore Schema & Domain Spec:**
  - Add to `packages/domain/src/common.ts`:
    ```ts
    export const CourseLevel = z.enum(["beginner", "intermediate", "advanced", "all_levels"]);
    export type CourseLevel = z.infer<typeof CourseLevel>;
    ```
  - Update `CourseDoc` (`courses/{crs_id}`) and `CourseItem` (`catalogIndex/courses`):
    ```ts
    level: CourseLevel; // default "beginner" during migration of existing seed/docs
    ```
  - No new Firestore composite index required because Explore filters client-side over `catalogIndex/courses` (`firestore-schema.md` §3.4).
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/courses`):** Add a `Level` `<Select>` in `courses-client.tsx` drawer (`Beginner`, `Intermediate`, `Advanced`, `All levels`), add `level` column/pill and filter dropdown in `DataTable`.
  - **Mobile (`/explore`, `s09-filters`, `courses/[id]`):** Add `Level` multi-select chip group inside the Filters bottom sheet (`Beginner`, `Intermediate`, `Advanced`, `All levels`), optional quick-filter chips (driven by Item #8), and display level in `CourseDetail` kicker/meta (`Full Stack · Intermediate · Course`).
- **E. CR / Signoff Flags:** None.

---

### Item 2: Available Trainers Schedulers (Slot-First Availability & Fallback Trainer)

- **A. Contract Status:** **Phase 1 Extension** (§2.2, §2.5, §2.7, §7.5). Contract §2.5 defines trainer-first booking (*"Book a 1-on-1 demo session directly from the trainer profile"*). Extending this to **(i) find available trainers for a chosen time slot** and **(ii) suggest/route to a fallback trainer when the primary trainer is unavailable** stays within Phase 1 provided all trainers remain admin-curated (`providers/{id}`) and use the existing slot/booking engine.
- **B. Current State & Gaps:**
  - `packages/domain/src/slots.ts`: `planDays()` and `generateSlots()` operate on **one** `targetId` at a time (`SlotQuery`). No multi-provider slot intersection helper exists.
  - `docs/firestore-schema.md` §3.3 & §3.5:
    - `CourseDoc` has **no `trainerIds` or `primaryTrainerId`** link to `providers/{id}` (only `instituteId`).
    - `availability/{targetId}` and `slotLedgers/{targetId}_{yyyymmdd}` are per-listing; `getAvailabilityV1` (`APP-ARCHITECTURE.md` §7.1) accepts only `{targetType, targetId, fromDate, days}`.
  - `apps/admin`: `availability-client.tsx` edits one target at a time (`targetId`). No cross-trainer time-slot grid or automatic fallback reassignment exists (`bookings-client.tsx` L386 only has a manual cancel placeholder `"Trainer unavailable at this time"`).
  - `apps/mobile` & `screens.html`: `app/book/[id].tsx` hardcodes `course.trainer`. `s15-slot-taken` only shows other times for the **same** trainer, never alternative trainers available at the chosen time.
- **C. Target Firestore Schema, Domain & Function Spec:**
  - **Catalog link (`CourseDoc` & `ProviderDoc`):**
    ```ts
    // On courses/{crs_id} (optional):
    primaryTrainerId?: string;        // prv_...
    fallbackTrainerIds?: string[];    // ordered list of backup trainers for this course
    // On providers/{prv_id}:
    acceptsFallbackRouting?: boolean; // default true for active trainers
    categories?: string[];            // aligns trainer expertise with course categories
    ```
  - **Domain helper (`packages/domain/src/slots.ts`):** Add pure `findMatchingSlots(targets, query)` that runs `generateSlots()` across a bounded batch of trainer availability + ledger inputs and returns slots matching `[startMinute, endMinute]` / `mode` sorted by exact time match, rating, and `fallbackPriority`.
  - **New Cloud Function (`findAvailableTrainersV1`):**
    - Request: `{ date: istDate, startMinute?: number, endMinute?: number, mode?: Mode, category?: string, techStack?: string, excludeProviderId?: string, courseId?: string }`
    - Logic: Queries `providers` (`published == true`, `type == "trainer"`), filters by `course.fallbackTrainerIds` (first priority) or matching `techStack`/`category`, batch-reads `availability/{prv_id}` and `slotLedgers/{prv_id}_{yyyymmdd}` (`db.getAll(...)`), computes open slots via `generateSlots()` using server `now` and `config/public.booking.leadHours`, and returns:
      ```ts
      {
        serverNow: number,
        exactMatches: Array<{ provider: ProviderItem; slotId: string; start: number; end: number; mode: Mode; remaining: number; isDesignatedFallback: boolean }>,
        nearbyMatches: Array<{ provider: ProviderItem; slotId: string; start: number; end: number; mode: Mode; remaining: number }>
      }
      ```
  - **Fallback Booking Integrity:** Bookings still use `createBookingV1(slotId, clientRequestId)` with the selected fallback trainer's `slotId` (`prv_{fallback}~YYYY-MM-DD~minute~mode`) so double-booking protection, ledger locking, and Google Meet invite delivery (`providers/{fallback}/private/contact`) work with zero changes to `slotLedgers` invariants.
  - **Admin Leave / Auto-Notification (`onAvailabilityExceptionCreated` or Admin action):** When an admin adds a `blocked` exception on a trainer with existing bookings, the Admin Bookings drawer shows **"Available replacement trainers for this slot"** (powered by the same helper) so the operator can reschedule to a fallback trainer in 1 click (updating `targetId`/`targetName` and firing `meetWorker` `delete` on old + `create` on new).
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/availability`):** Add a **"Trainer Slot Matrix"** tab: pick an IST date + optional skill/category → displays a time-vs-trainer grid (`06:00`–`22:00` IST) showing Open / Booked / Blocked cells across all published trainers, plus **"Set backup trainers"** picker on Course edit drawer.
  - **Mobile:**
    1. **Slot-First Finder (`/explore` → Trainers tab → "Find by time slot" pill / `/book/find-trainer`):** User picks Date + Time block (or exact slot e.g. `7:00 pm`) + Mode + Skill → sees all trainers open at that exact slot with instant "Book 1-on-1 demo" CTA.
    2. **Fallback Sheet on Unavailable Trainer (`/book/[id]` & `s15-slot-taken`):** When the user taps a `full` or `blocked` slot (or arrives on a trainer with no open slots on the chosen day), show a dedicated fallback strip: *"Priya Raman is unavailable at 7:00 pm · 2 other MERN trainers are open at 7:00 pm"* with 1-tap switch to book the fallback trainer for that exact time.
- **E. CR / Signoff Flags:** Confirm with client whether fallback booking should require learner tap-to-confirm (recommended, implemented above) vs silent automatic trainer reassignment after booking. No CR needed if admin-curated.

---

### Item 3: Projects and Certification Listing

- **A. Contract Status:** **SPLIT — Clear Phase 2 Boundary!**
  - **Projects listing:** **In Phase 1** (§2.2 *"Course & Project Listings"*).
  - **Certification listing:**
    - Showing **whether a course/project includes a certificate** or listing **certification-prep tracks** (read-only catalog metadata) = **Phase 1 Minor Extension (§7.5)**.
    - **Generating, issuing, storing, or verifying certificates** for learners = **Explicitly Phase 2 CR (§1 *"Certificates"* under Phase 2 Future Roadmap)**.
- **B. Current State & Gaps:**
  - `docs/firestore-schema.md` §3.3 & `apps/admin/src/lib/data/types.ts`: `CourseDoc` / `Course` has `kind: "course" | "project"`. `seed.ts` seeds 4 Capstone projects out of 16 listings.
  - **Gaps:**
    - `courses-client.tsx` & `catalog-actions.ts`: No project-specific fields (`deliverables[]`, `prerequisites[]`, `repoOrDemoPreview`), and **zero certification metadata** (`certificationIncluded`, `certificateTitle`, `certifyingBody`, `examAligned`).
    - `apps/mobile/src/app/(tabs)/explore.tsx` & `~/fyt-screens-v3/screens.html`: Only 4 tabs (`Courses`, `Trainers`, `Institutes`, `Mentors`). **Projects is completely missing as a top-level browsing destination/tab**, and `apps/mobile/src/fixtures/index.ts` has no `kind` field.
- **C. Target Firestore Schema & Domain Spec:**
  - Extend `CourseDoc` (`courses/{crs_id}`) and `CourseItem` (`catalogIndex/courses`):
    ```ts
    kind: "course" | "project"; // (keep "certification_prep" as a courseType or filter rather than breaking kind, or add kind: "certification" if standalone cert listings are desired)
    courseType?: "core" | "specialisation" | "capstone" | "certification_prep";
    deliverables?: string[];       // ≤8 items: what learner builds/ships
    certification?: {
      included: boolean;           // true if course/project grants a certificate or preps for one
      title?: string;              // e.g. "AWS Solutions Architect Associate Prep" or "FYT Capstone Certificate"
      issuer?: string;             // e.g. "Vidyarth Tech Academy" or "AWS"
      credentialKind: "completion_certificate" | "industry_exam_prep" | "none";
    };
    ```
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/courses`):** Add `Deliverables` tag/list input (for projects), `Course Type` select, and a `Certification metadata` section (`Certificate included?` toggle, `Certificate title`, `Issuing organisation`, `Type: Completion / Industry Exam Prep`).
  - **Mobile (`/explore` + `/courses/[id]`):**
    - Add **Projects** tab (or prominent Course / Project switch + "Certifications" filter chip) in Explore.
    - Add a **Certification** badge on `CourseRow` (e.g. `Certificate included` / `AWS Exam Prep`) and a dedicated "Certification & Outcomes" card on `CourseDetail`.
- **E. CR / Signoff Flags:**
  - **CR Flag:** Do **not** build PDF certificate generation, learner certificate wallets (`users/{uid}/certificates`), or public verification URLs without a signed Phase 2 Change Request per §1 & §7.5.

---

### Item 4: Analytics and Info of Student for Job Postings

- **A. Contract Status:** **SPLIT — High Change-Request Risk!**
  - **Admin user analytics & learner info export:** **In Phase 1** (§2.7 *"User analytics overview and registration metrics"*, §2.1 student profile).
  - **Job Postings module / Employer accounts / Job-readiness scoring / Advanced analytics:** **NOT in §2; Advanced Analytics is explicitly Phase 2 (§1).** Requires a **formal Change Request (§7.5)**.
- **B. Current State & Gaps:**
  - `packages/domain/src/user.ts`: `UserDoc` has `segment`, `name`, `email`, `phone`, `area`, `institution`, `company`, `currentRole`, `yearsExperience`, `interests[]`, `skillsToLearn[]`, `education[]`, `experience[]`, `onboarded`. **Missing:** graduation year/CGPA, resume/portfolio/GitHub/LinkedIn links, job-readiness flags, target roles, notice/joining availability.
  - `apps/admin/src/app/(console)/learners/learners-client.tsx`: Table displays basic columns; CSV export (`L100`) exports only `["name", "phone", "email", "segment", "college_or_company", "area", "bookings", "joined"]` — omitting `interests`, `skillsToLearn`, `education`, `experience`, `attended`.
  - `apps/admin/src/app/(console)/analytics/page.tsx`: Displays only 4 KPIs (Registrations, Bookings, Conversion %, Attendance %), daily stacked columns, booking mix donut, and top demand list. **Zero** skill demand breakdown, **zero** job-readiness cohort metrics, **zero** job postings.
  - `docs/firestore-schema.md`, `apps/mobile`, `screens.html`: **Zero** `jobPostings` or `jobApplications` collections/screens.
- **C. Target Firestore Schema & Domain Spec:**
  - **Phase 1-Safe Extension (Student Info & Placement-Ready Admin Analytics):**
    - Extend `UserDoc` (`users/{uid}`) with optional fields editable in Profile:
      ```ts
      career?: {
        openToOpportunities: boolean;
        targetRoles: string[];         // ≤5
        preferredLocations: string[];  // ≤5
        availability: "immediate" | "within_30_days" | "within_90_days" | "student_final_year";
        linkedinUrl?: string;
        githubUrl?: string;
        portfolioUrl?: string;
        resumeRef?: { key: string; url: string; fileName: string; uploadedAt: number }; // requires Storage rule update if enabled
      };
      // Computed server-side or via admin query (read-only to client):
      activitySummary?: {
        demosBooked: number;
        demosAttended: number;
        projectsCompleted: number;
      };
      ```
    - Extend `statsDaily/{yyyy-mm-dd}` (or add `statsTaxonomy/current` rollup via `statsReconcile`): counts by `skillsToLearn`, `interests`, `area`, and `openToOpportunities`.
  - **If CR Approved — Job Postings Module:**
    - Add `jobPostings/{job_id}` (title, company, area, skillsRequired[], minExperience, packageLabel, applyType, published), `jobApplications/{app_id}` (`userId`, `jobId`, `profileSnapshot`, `status`), `saveCareerProfileV1` / `applyJobV1` callables, and Storage rules for `resumes/{uid}/*.pdf` (private to owner + admin).
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/learners` & `/analytics`):**
    - Filter learners by `skillsToLearn`, `area`, `openToOpportunities`, `attended >= N`, `education.endYear`.
    - Enrich CSV export to include `skillsToLearn`, `interests`, `education` summary, `attended`, `targetRoles`, `linkedinUrl`/`githubUrl` for offline placement/employer sharing.
    - Add **"Learner Skill & Readiness Overview"** section to `/analytics` (top demanded skills, student vs corporate distribution by area, active learners who attended ≥1 demo/project).
  - **Mobile (`/profile/edit` & optional `/jobs` if CR approved):**
    - Add an optional **"Career & Portfolio Links"** section inside Profile Edit (`openToOpportunities` toggle, Target Roles, LinkedIn/GitHub/Portfolio URLs, Availability).
- **E. CR / Signoff Flags:**
  - **CR Required (§7.5):** In-app Job Postings board, employer/recruiter login portal, resume PDF hosting pipeline, and automated candidate-to-job matching analytics are **out of Phase 1 scope** and must be quoted via CR.

---

### Item 5: Freelance and Contract Work (Shown Inside Projects)

- **A. Contract Status:** **SPLIT — Phase 1 Extension vs Phase 2 CR!**
  - Showing **admin-curated freelance & contract work opportunities inside the Projects tab/list** (displaying scope, duration, skills, and using the existing demo/screening booking or external apply link) = **Phase 1 Extension (§2.2, §7.5)**.
  - Two-sided **freelance marketplace** (client self-posting, freelancer bidding/proposals, milestone escrow/payments, in-app chat) = **Explicitly Phase 2 CR (§1 & §7.5)** (payments + chat are explicitly Phase 2).
- **B. Current State & Gaps:**
  - `CourseDoc.kind` is `"course" | "project"` (`firestore-schema.md` §3.3, `types.ts`, `catalog-actions.ts`).
  - `seed.ts` only has 4 `"Capstone: ..."` projects; **zero** freelance or contract fields (`projectTrack`, `workMode`, `commitmentHoursPerWeek`, `compensationLabel`, `clientType`, `applyUrl`).
  - `apps/mobile` & `screens.html`: No Projects tab or screen at all.
- **C. Target Firestore Schema & Domain Spec:**
  - Extend `CourseDoc` (`courses/{crs_id}`) and `CourseItem` (`catalogIndex/courses`) for `kind === "project"`:
    ```ts
    projectMeta?: {
      track: "capstone" | "freelance" | "contract" | "internship";
      workMode: "remote" | "onsite" | "hybrid";
      commitmentHoursPerWeek?: number;  // e.g. 15
      compensationLabel?: string;       // display-only e.g. "₹25,000 – ₹40,000 / project" or "Unpaid capstone" (NO in-app payments)
      clientOrgLabel?: string;          // e.g. "Hyderabad FinTech Partner" (admin-curated)
      ctaMode: "book_screening" | "express_interest" | "external_link";
      externalUrl?: string;
    };
    ```
  - If `ctaMode === "book_screening"`, it reuses `createBookingV1` (`targetType: "course"`, `targetId: crs_id`) and `availability/{crs_id}` with zero booking-engine changes.
  - If `ctaMode === "express_interest"`, add `projectInterests/{int_id}` (`userId`, `courseId`, `note`, `createdAt`) + `expressProjectInterestV1` callable (Admin views leads in Console).
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/courses`):** When `kind === "project"`, reveal `Project Track` (`Capstone` / `Freelance` / `Contract` / `Internship`), `Work Mode`, `Commitment (hrs/wk)`, `Compensation / Stipend label (display only)`, and `CTA Mode`.
  - **Mobile (`/explore` → Projects tab + `/courses/[id]`):**
    - Projects tab displays segmented sub-filter: `All` · `Capstones` · `Freelance` · `Contract`.
    - Each row shows badge (`FREELANCE` / `CONTRACT` / `CAPSTONE`), tech stack chips, duration/commitment, remote/onsite tag, and display compensation label (if set).
    - Detail screen adapts CTA button (`Book screening call` / `Express interest` / `Apply externally`).
- **E. CR / Signoff Flags:**
  - **CR Flag:** Client logins, user-generated gig postings, proposal bidding, in-app chat, and payments/escrow are **Phase 2 CR (§1 & §7.5)**.

---

### Item 6: Abroad Consultancies Listings

- **A. Contract Status:** **In Phase 1 (§2.4) + Minor Extension (§7.5).**
  - Contract §2.4 explicitly mandates: *"Browse listed consultants and their specializations (job consultation, **higher education consultancy**) / View detailed consultant profiles and availability / Book consultation appointments through the app / Managed and updated entirely from the Admin Dashboard."*
- **B. Current State & Gaps:**
  - `docs/firestore-schema.md` §3.3 (`ProviderDoc`) defines `type: "trainer" | "mentor" | "consultant"` and `specializations?: string[]`, and `packages/domain/src/config.ts` defines `taxonomy.consultantSpecializations`.
  - **Critical Gaps:**
    - `apps/admin/src/lib/data/types.ts` (`Provider`) and `catalog-actions.ts` (`providerSchema`) and `providers-client.tsx` **do NOT have `specializations`, `domain`, `bio`, `venue`, or abroad fields**! (Only `seed.ts` has one consultant `"Abroad Pathways"` with `expertise: ["MS admissions", "SOP review"]`).
    - `apps/mobile/src/app/(tabs)/explore.tsx` and `~/fyt-screens-v3/screens.html` **do NOT have a Consultants tab or Consultant detail screen**!
    - No structured abroad consultancy fields (`countries[]`, `services[]`, `studyLevels[]`, `intakes[]`) exist anywhere.
- **C. Target Firestore Schema & Domain Spec:**
  - Sync `ProviderDoc` (`providers/{prv_id}`) and `ProviderItem` (`catalogIndex/providers`) with:
    ```ts
    specializations?: string[]; // e.g. ["Abroad Consultancy", "Job Consultation", "Career Switch"]
    abroadProfile?: {
      countries: string[];      // e.g. ["USA", "UK", "Germany", "Canada", "Australia"]
      services: string[];       // e.g. ["University Shortlisting", "SOP/LOR Review", "Visa Guidance", "IELTS/GRE Prep", "Education Loan"]
      studyLevels: Array<"bachelors" | "masters" | "mba" | "phd">;
      intakes?: string[];       // e.g. ["Fall 2027", "Spring 2027"]
    };
    venue?: Venue;              // Hyderabad office address + Maps link for offline consultations
    ```
  - Extend `ConfigPublic.taxonomy` in `packages/domain/src/config.ts` with `abroadCountries: string[]` and `abroadServices: string[]`.
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/providers`):** When `type === "consultant"`, display `Specialisations` chip/tag picker (including `"Abroad Consultancy"`), `Target Countries`, `Services Offered`, `Study Levels`, and `Office Venue` (for offline bookings). Also expose `consultantSpecializations` & `abroadCountries` in `/content`.
  - **Mobile (`/explore` → Consultants tab + `/providers/[id]`):**
    - Add **Consultants** tab in Explore (or a dedicated `"Abroad"` quick filter / sub-toggle inside Consultants: `All` · `Abroad Studies` · `Job & Career`).
    - Show country flags/chips (`USA · UK · Germany`), office area (`Panjagutta / Ameerpet`), and services on card & detail view.
    - `"Book consultation"` opens standard `/book/consultant/[id]` (online Google Meet or offline office visit).
- **E. CR / Signoff Flags:** None for directory + consultation booking (§2.4). Document upload/visa-application tracking CRM would be a separate CR.

---

### Item 7: Specialisation Courses

- **A. Contract Status:** **In Phase 1 / Minor Extension (§2.2, §2.3, §7.5).**
- **B. Current State & Gaps:**
  - `InstituteDoc` (`institutes-client.tsx`, `firestore-schema.md`) has `specializations: string[]`.
  - `CourseDoc` (`firestore-schema.md`, `types.ts`, `catalog-actions.ts`) has `category: string` and `techStack: string[]` — **no `isSpecialisation` or `specializations[]` field**.
  - `apps/mobile` & `screens.html`: No specialisation filter, badge, or curated section.
- **C. Target Firestore Schema & Domain Spec:**
  - Add to `CourseDoc` (`courses/{crs_id}`) and `CourseItem` (`catalogIndex/courses`):
    ```ts
    isSpecialisation: boolean;     // default false
    specialisations?: string[];    // e.g. ["Generative AI", "Cloud Security", "Microservices", "Test Automation"]
    ```
  - Add `specialisations: z.array(z.string())` to `ConfigPublic.taxonomy` (`packages/domain/src/config.ts`).
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/courses` & `/content`):** Toggle `"Mark as specialisation course"` + `Specialisations` tag selector in `courses-client.tsx`; manage specialisation vocabulary in `/content`.
  - **Mobile (`/home` & `/explore`):** Add `"Specialisation"` filter chip & `"Specialisation"` pill on course cards; optionally surface a **"Specialisation tracks"** section on Home (especially for Corporate segment per §2.1).
- **E. CR / Signoff Flags:** None.

---

### Item 8: Filter Creation and Customization (Admin-Configurable Filters)

- **A. Contract Status:** **Phase 1 Extension (§2.7, §7.5).**
  - Building dynamic filter groups/options configured by Admin over `catalogIndex` (plus free-form `customTags[]`) is clean and feasible within Phase 1.
  - Arbitrary user-defined Firestore schema fields + dynamic server-side composite index provisioning would be a CR (§7.5).
- **B. Current State & Gaps:**
  - `packages/domain/src/config.ts`: `ConfigPublic.taxonomy` defines 5 arrays (`categories`, `techStacks`, `areas`, `mentorDomains`, `consultantSpecializations`). **Missing:** `levels`, `specialisations`, `abroadCountries`, `projectTracks`, `customTags`, and any `filterConfig` metadata.
  - `apps/admin/src/app/(console)/content/content-client.tsx` & `settings/actions.ts`: Only allow editing `categories`, `techStacks`, and `featured`! **`areas`, `mentorDomains`, and `consultantSpecializations` are not even editable in the Admin UI yet.**
  - `apps/mobile/src/app/(tabs)/explore.tsx` L213: Hardcodes `QUICK = ["Starts this month", "Weekend", "Evening", "Online", "Classroom", "Under ₹30,000"]`. `screens.html` `s09-filters` hardcodes Mode, When, Area, Sort by.
- **C. Target Firestore Schema & Domain Spec:**
  - Extend `ConfigPublic` (`config/public`) in `packages/domain/src/config.ts`:
    ```ts
    export const FilterScope = z.enum(["courses", "projects", "institutes", "trainers", "mentors", "consultants"]);
    export const FilterField = z.enum([
      "category", "techStack", "level", "durationBucket", "mode", "area",
      "specialisations", "projectTrack", "abroadCountry", "domain", "customTags"
    ]);
    export const FilterGroupConfig = z.object({
      id: z.string().min(1).max(40),
      label: z.string().min(1).max(40),
      scope: FilterScope,
      field: FilterField,
      uiType: z.enum(["chips", "segmented", "multi_select"]),
      options: z.array(z.object({
        value: z.string().min(1).max(60),
        label: z.string().min(1).max(60),
        enabled: z.boolean(),
      })).max(50),
      showAsQuickChip: z.boolean(),
      enabled: z.boolean(),
      sortOrder: z.number().int().nonnegative(),
    });
    // On ConfigPublic:
    filterConfig: z.array(FilterGroupConfig).max(40);
    ```
  - Add `customTags?: string[]` (`≤15`) on `CourseDoc`, `InstituteDoc`, `ProviderDoc` and their `CatalogIndex` item projections so admins can create wholly new filter categories (e.g., *"Batch Timing: Weekend / Morning"*, *"Placement Support"*, *"Scholarship Available"*) and tag listings without an app release.
  - `catalogIndex` continues to power client-side filtering (`firestore-schema.md` §3.4), avoiding Firestore's multi-array query limitation and needing zero extra composite indexes.
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/content` → Taxonomy & Filters):**
    - Expose all taxonomy lists (`categories`, `techStacks`, `areas`, `levels`, `specialisations`, `mentorDomains`, `consultantSpecializations`, `abroadCountries`, `customTags`).
    - Add a **Filter Customizer** panel: create/rename/reorder filter groups per Explore tab (`Courses`, `Projects`, `Institutes`, `Trainers`, `Mentors`, `Consultants`), enable/disable options, and toggle `Show as quick chip` on Explore.
    - Add `Custom Tags` multi-select (`TagInput` backed by `taxonomy.customTags`) in Institute, Course/Project, and Provider edit drawers.
  - **Mobile (`/explore` & `FiltersSheet`):**
    - Replace hardcoded `QUICK` array and static `s09-filters` sections with a dynamic renderer reading `config.filterConfig.filter(f => f.enabled && f.scope === activeTab)` ordered by `sortOrder`.
    - Fallback to `DEFAULT_CONFIG_PUBLIC.filterConfig` offline.
- **E. CR / Signoff Flags:** No CR needed for taxonomy + tag-backed filter builder. CR only if client expects arbitrary typed database column builders or Algolia full-text faceted search (`DESIGN-v2.md` §5.2).

---

### Item 9: Cart and Banners (Ads) — Floating Home Banners & Cart Semantics

- **A. Contract Status:** **SPLIT — Critical Phase 2 Boundary on Payments!**
  - **Floating Home Banners (Admin-managed promotional/featured ads):** **Phase 1 Extension** (`DESIGN-v2.md` §4 already listed `home banners` inside `config/app`).
  - **Third-Party Ad Network SDK (e.g. Google AdMob):** Not in §2; would require privacy/ATT disclosures and SDK setup (**CR if required**).
  - **Cart Semantics:**
    - **Demo Shortlist / Saved Cart** (collect multiple courses/projects/trainers to compare and book free demos): **Phase 1 Minor Extension (§7.5)**.
    - **Paid Checkout Cart** (prices, checkout, Razorpay/Paytm payment, order receipts): **EXPLICITLY OUT OF PHASE 1 — Phase 2 CR (§1, `firestore-schema.md` §1)**.
- **B. Current State & Gaps:**
  - **Banners:** Listed in `DESIGN-v2.md` §4 (`config/app` `home banners`), but **completely missing** from `packages/domain/src/config.ts`, `docs/firestore-schema.md`, `apps/admin/src/app/(console)/content/`, `apps/mobile/src/app/(tabs)/home.tsx`, and `~/fyt-screens-v3/screens.html`.
  - **Cart / Shortlist:** **Completely missing** from `packages/domain`, `docs/firestore-schema.md`, `apps/admin`, and `apps/mobile` routes. Only traces are a hardcoded `const SAVED = [COURSES[2], COURSES[4], COURSES[5]]` in `apps/mobile/src/app/(tabs)/profile.tsx` L355 and a non-wired bookmark icon in `screens.html` L98 (`s10-course`).
- **C. Target Firestore Schema & Domain Spec:**
  - **Home Banners (`ConfigPublic.banners` or `banners/{bnr_id}` — recommend `ConfigPublic.banners` capped at ≤10 for instant signed-in/cached Home rendering without extra reads):**
    ```ts
    export const HomeBanner = z.object({
      id: z.string(), // bnr_...
      title: text(2, 60),
      subtitle: text(2, 120).optional(),
      ctaLabel: text(2, 24).optional(),
      badge: text(1, 20).optional(),          // e.g. "Sponsored" | "New Batch" | "Ad"
      imageUrl: z.string().url().optional(),  // uploaded via admin storage catalog/banners/{id}/...
      placement: z.enum(["floating_bottom", "hero_carousel"]),
      segment: z.enum(["all", "student", "corporate"]),
      action: z.object({
        kind: z.enum(["course", "institute", "provider", "explore_tab", "external_url"]),
        target: z.string().min(1).max(300),
      }),
      priority: z.number().int().min(0).max(100),
      startsAt: epochMs.optional(),
      endsAt: epochMs.optional(),
      dismissible: z.boolean(),
      active: z.boolean(),
    });
    // Add to ConfigPublic: banners: z.array(HomeBanner).max(10)
    ```
    *Note on `storage.rules`:* Update `match /catalog/{collection}/{ownerId}/{file}` (or add `match /banners/{bannerId}/{file}`) so banner images upload via Admin SDK and serve via token URLs.
  - **Cart / Demo Shortlist (`users/{uid}.savedItems` — Phase 1 Shortlist):**
    - Add `savedItems?: Array<{ targetType: BookingTargetType; targetId: string; addedAt: number }>` (`≤25`) on `UserDoc` (`users/{uid}`) and support `"shortlist"` step/callable (`saveShortlistV1({ action: "add" | "remove" | "clear", targetType, targetId })`) — or keep local Zustand/AsyncStorage synced to `users/{uid}` when signed in.
    - *(If CR approved for Paid Cart in Phase 2):* Add `carts/{uid}`, `orders/{ord_id}`, `payments/{pay_id}`, Razorpay webhook Cloud Function, and `priceInr` fields.
- **D. Admin & Mobile UX Specification:**
  - **Admin (`/content` → Banners tab):** CRUD list for Home Banners (title, subtitle, image upload, placement `Floating bottom bar` vs `Inline carousel`, segment targeting `All / Student / Corporate`, schedule dates, link target picker, active toggle, live preview in `PhonePreview`).
  - **Mobile Home (`/home`) — Floating Banner UX:**
    - Render active `placement === "floating_bottom"` banner (matching user `segment` and `[startsAt, endsAt]` window) as an elevated floating card docked cleanly above the bottom tab bar (`position: "absolute"`, safe-area aware, dismissible via `×` button persisted per banner ID in local session/storage, non-blocking to scroll).
    - Render `placement === "hero_carousel"` banners as swipeable promo cards on Home feed.
  - **Mobile Cart / Demo Shortlist UX (`/shortlist` or header bag/bookmark badge):**
    - Header icon on Explore & Home showing saved count badge (e.g. `2`).
    - Tapping Bookmark/Add-to-Shortlist on any Course, Project, or Trainer adds it to the **Saved Demos / Shortlist** screen.
    - Inside Shortlist: shows saved items (with Institute, Mode, Next Batch / Availability), a primary **"Pick slot & book demo"** button per item, and a clear Phase 1 footer note: *"Demos are free. Course fees (if any) are paid directly to the institute."* (zero checkout/payment UI).
- **E. CR / Signoff Flags:**
  - **MANDATORY CR FLAG:** Client must confirm in writing that **"Cart"** means **Demo Shortlist / Saved Courses** in Phase 1. Any requirement for **in-app fee checkout, Razorpay/Paytm, coupons, or GST invoicing** is a **Phase 2 Change Request (§1 & §7.5)**.

---

### Item 10: Trainer App Screens + Full Screens of This Project

#### Part A: Trainer App Screens (Phase 2 Change Request)

- **A. Contract Status:** **EXPLICITLY OUT OF PHASE 1 / CHANGE REQUEST REQUIRED (§1, §2.7, §7.5; `DESIGN-v2.md` §1; `APP-ARCHITECTURE.md` §2.1).**
  - Contract §2.7: *"All platform content (institutes, trainers, consultants) is pre-defined by admin — no user-generated listings."*
  - Contract §2.5: Trainers receive Google Meet links via automated invite delivery; they do not manage profiles or bookings in-app.
  - `APP-ARCHITECTURE.md` §2.1 explicitly pre-planned the CR extension point (`fytRole: "provider"`, `providerId`, `/t/*` subtree).
- **B. Current State:**
  - `packages/domain/src/user.ts` L670: `role: z.literal("learner")` (no `"provider"` support yet).
  - `docs/firestore-schema.md` §7.1: `isLearner()` enforces `sign_in_provider == 'phone'`; `bookings` rules check `resource.data.userId == request.auth.uid` (providers cannot read bookings where `targetId == providerId`).
  - `apps/mobile` & `~/fyt-screens-v3/screens.html`: **0 trainer screens.**
- **C. Exact Architecture & Screen Spec (If CR Approved):**
  - **Auth & Claims:** Admin invites trainer (from `/providers` drawer) → links Firebase Auth phone/email to `providers/{prv_id}` and sets custom claim `{ fytRole: "provider", providerId: "prv_..." }` (or dual-role selector if a user is both learner & trainer).
  - **Security Rules (`firestore.rules`):** Add `isProvider(pid)` helper (`request.auth.token.fytRole == 'provider' && request.auth.token.providerId == pid`); allow `bookings` read `if isProvider(resource.data.targetId)`; allow `availability/{pid}` read `if isProvider(pid)`. Writes remain callable-only.
  - **New Callables:** `getProviderDashboardV1`, `providerMarkOutcomeV1` (`completed` / `no_show` after `end`), `providerUpdateExceptionsV1` (block dates/leave — triggers fallback notifications if bookings exist), `providerUpdateBioV1` (optional, admin-moderated).
  - **Trainer App Screens (`/t/*` Shell inside same Expo app, 4 tabs):**
    1. **T01 Trainer Auth / Mode Switch** (sign in via OTP/invite → routes to `/t/home` via `redirectFor`).
    2. **T02 Trainer Home (`/t/home`)** — Today's upcoming 1-on-1 demos & batches on time rail, live "Join on Google Meet" hero card, quick stats (this week's demos, attendance rate).
    3. **T03 Trainer Bookings (`/t/bookings` & `/t/bookings/[id]`)** — Upcoming / Past sessions, learner snapshot (name, segment, desired skills, learner note — phone masked unless policy allows), Mark Attended / Missed (`completed` / `no_show`), Request Reschedule / Flag Unavailable (triggers admin/fallback flow).
    4. **T04 Trainer Availability (`/t/availability`)** — View weekly schedule rules, add/remove date-specific Leave Blocks or Extra Windows (`availability/{providerId}.exceptions`), preview open slots.
    5. **T05 Trainer Profile & Notifications (`/t/profile`, `/t/notifications`)** — View public profile preview, edit bio/expertise (if allowed), push notification preferences, sign out.

#### Part B: Full Screens of the Learner Project (Phase 1 Completeness Audit)

Comparing `~/fyt-screens-v3/screens.html` (22 screens), `apps/mobile/src/app/` (15 route files), and `docs/APP-ARCHITECTURE.md` §2.2 (30 planned Phase 1 screens) + the new V3 requirements:

| # | Screen / State | Route (`apps/mobile`) | `screens.html` | `apps/mobile` | Gap / Action Needed |
|---|---|---|---|---|---|
| 1 | Splash / Boot | `/` (`index.tsx`) | `s01-splash` | Exists | Complete |
| 2 | Update Required Gate | `/gate/update` | **Missing** | Exists | Add to Figma/HTML pack |
| 3 | Maintenance Gate | `/gate/maintenance` | **Missing** | Exists | Add to Figma/HTML pack |
| 4 | Account Blocked Gate | `/gate/blocked` | **Missing** | Exists | Add to Figma/HTML pack |
| 5 | Sign in / Welcome | `/auth/phone` | `s02-sign-in` | Exists | Complete |
| 6 | OTP Verify + Error state | `/auth/otp` | `s03-verify`, `s04-verify-error` | Exists | Complete |
| 7 | Segment Picker | `/onboarding/segment` | `s05-segment` | Exists | Complete |
| 8 | Student Onboarding Details | `/onboarding/details` | `s06-details` | Exists | Add optional `area` & `email` per §2.2 |
| 9 | **Corporate Onboarding Details** | `/onboarding/details` | **Missing** | Logic exists, no visual spec | Add dedicated Corporate screen (`s06b`) |
| 10 | **Profile Setup (Edu & Exp)** | `/onboarding/profile` | **Missing** | **Missing route** | Build skippable Edu/Exp step (`APP-ARCHITECTURE` §2.2 #11) |
| 11 | Student Home (+ **Floating Banner**) | `/(tabs)/home` | `s07-home` (no banner) | Exists (fixtures, no banner) | Wire Firestore + Floating/Carousel Banners (#9) |
| 12 | **Corporate Home** | `/(tabs)/home` | **Missing** | Partial heading change only | Tailor feed order (Mentors → Upskilling → Consultants) |
| 13 | Explore — Courses (+ Level/Spec filters) | `/(tabs)/explore` | `s08-explore` | Exists (fixtures) | Add Level (#1) & Specialisation (#7) chips/badges |
| 14 | **Explore — Projects (+ Freelance/Contract)** | `/(tabs)/explore` | **Missing** | **Missing tab** | Add Projects tab + Freelance/Contract filters (#3, #5) |
| 15 | Explore — Trainers (+ **Slot-First Finder**) | `/(tabs)/explore` | Tab header only | Tab header only | Render Trainers list + "Find by time slot" (#2) |
| 16 | Explore — Institutes | `/(tabs)/explore` | Tab header only | Tab header only | Render Institutes list + area/spec filters |
| 17 | **Explore — Mentors** | `/(tabs)/explore` | Tab header only | Tab header only | Render Mentors list by domain |
| 18 | **Explore — Consultants / Abroad** | `/(tabs)/explore` | **Missing tab** | **Missing tab** | Add Consultants tab + Abroad countries filter (#6) |
| 19 | Dynamic Filters Sheet & Search | modal / `/explore` | `s09-filters` (static) | Icon only (no modal) | Build dynamic `filterConfig` sheet (#8) + search input |
| 20 | Course / Project Detail | `/courses/[id]` | `s10-course` | Exists (fixtures) | Add Cert badge (#3), Freelance/Contract meta (#5), Bookmark (#9) |
| 21 | Trainer Detail | `/providers/[id]` | `s11-trainer` | **Missing route** | Create `/providers/[id].tsx` |
| 22 | **Mentor Detail** | `/providers/[id]` | **Missing** | **Missing route** | Create Mentor variant (domain, background, reviews) |
| 23 | **Consultant / Abroad Detail** | `/providers/[id]` | **Missing** | **Missing route** | Create Consultant variant (countries, services, venue) (#6) |
| 24 | Institute Detail | `/institutes/[id]` | `s12-institute` | **Missing route** | Create `/institutes/[id].tsx` (gallery, maps, courses) |
| 25 | Slot Picker (+ **Fallback Trainers**) | `/book/[id]` | `s13-pick-time` | Exists (fixtures) | Wire `getAvailabilityV1` + fallback trainer strip (#2) |
| 26 | **Confirm Booking Sheet** | modal in `/book/[id]` | **Missing** | **Missing** | Summary, note, optional email prompt, idempotent confirm |
| 27 | Slot Taken / Conflict (+ **Fallback**) | modal in `/book/[id]` | `s15-slot-taken` | **Missing** | Show alternative trainers at same time (#2) |
| 28 | Booking Confirmed | `/book/success` | `s14-confirmed` | Exists (fixtures) | Wire live `Meet link creating...` + push opt-in prompt |
| 29 | My Bookings (Upcoming & Past) | `/(tabs)/bookings` | `s16`, `s17` | Exists (fixtures) | Wire Firestore + empty states |
| 30 | Booking / Session Detail | `/bookings/[id]` | `s18-session` | Exists (fixtures) | Add `meet_failed` delayed state, cancel policy, Maps |
| 31 | Notifications Inbox | `/notifications` | `s19-notifications` | **Missing route** | Create `/notifications.tsx` + mark `readAt` |
| 32 | **Saved Demos / Shortlist (Cart)** | `/shortlist` | **Missing** | **Missing route** | Create Shortlist screen + header badge (#9) |
| 33 | Profile | `/(tabs)/profile` | `s20-profile` | Exists | Wire real user doc, edu/exp, saved shortlist |
| 34 | Profile Edit (+ Career/Portfolio) | `/profile/edit` | `s21-edit` | **Missing route** | Create `/profile/edit.tsx` (#4) |
| 35 | Settings & About | `/profile/settings` | `s22-settings` | **Missing route** | Create `/profile/settings.tsx` |
| 36 | **Delete Account** | `/profile/delete` | **Missing** | **Missing route** | **Mandatory for Apple 5.1.1(v) & Play Store** |
| 37 | **Empty, Offline & Error States** | global / per-screen | **Missing** | `EmptyState.tsx` only | Add offline banner, no-results, no-slots, `meet_failed` states |

**Quantified Summary of Screen Coverage:**
- `~/fyt-screens-v3/screens.html` covers **22** static screens; **15** Phase 1 learner screens/states (plus **5** CR Trainer screens) are missing from the visual design pack.
- `apps/mobile/src/app/` has **15** route files; **13** Phase 1 routes/modals (`/onboarding/profile`, `/providers/[id]`, `/institutes/[id]`, `/notifications`, `/shortlist`, `/profile/edit`, `/profile/settings`, `/profile/delete`, confirm sheet, filter sheet, search, corporate home, offline/empty states) remain unimplemented, and existing home/explore/book/bookings routes currently run on `fixtures/index.ts`.

---

## 4. Recommended Client Sign-Off & Change-Request Packaging

To keep the ₹1,50,000 Phase 1 delivery on track while cleanly addressing every new client ask:

1. **Include in Phase 1 / Minor Extensions (No CR required, confirm in writing):**
   - Course level filters (`#1`), Specialisation courses (`#7`), Abroad consultancies metadata & Consultants tab (`#6`), Admin-configurable `filterConfig` & `customTags` (`#8`), Floating home promo banners (`#9a`), Admin-authored Projects tab with Freelance/Contract tags (`#3a`, `#5a`), Slot-first available-trainer finder & fallback suggestions (`#2`), Student career-link fields & enriched Admin CSV/cohort analytics (`#4a`), Demo Shortlist (`#9b`), and all remaining Learner App screens (`#10b`).
2. **Formal Change Request Package A — Monetisation, Credentials & Jobs (§1 & §7.5):**
   - Paid Cart & Razorpay/Paytm checkout (`#9`), Automated PDF Certificate generation & verification (`#3`), Job Postings board + Employer portal + Resume pipeline (`#4`), Two-sided Freelance bidding & escrow (`#5`).
3. **Formal Change Request Package B — Trainer App (`/t/*`) (§1, §2.7 & §7.5):**
   - Provider authentication (`fytRole: "provider"`), `firestore.rules` provider access, Trainer Home / Bookings / Outcome / Availability & Leave Management screens (`#10a`).
