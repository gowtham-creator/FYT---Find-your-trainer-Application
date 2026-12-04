/**
 * Local fixture data for the v3 learner screens, until the catalog and booking
 * reads are wired to Firestore. Hyderabad institutes, real-sounding people,
 * no invented counts. Fees are display only: they are paid to the institute,
 * never in the app.
 */

/** Fixtures are pinned to one day so screens and screenshots are stable. */
export const FIXTURE_TODAY = new Date(2026, 10, 17, 18, 40); // Tue 17 Nov 2026, 6:40 pm IST

export type Mode = "Online" | "Classroom" | "Online + Class";

export interface SyllabusPhase {
  label: string;
  weeks: number;
  shade: 0 | 1 | 2 | 3 | 4;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  instituteId: string;
  institute: string;
  area: string;
  weeks: number;
  sessions: number;
  mode: Mode;
  fee: number;
  rating: number;
  reviewsCount: number;
  nextBatch: string;
  batchDays: string;
  batchTime: string;
  trainerId: string;
  trainer: string;
  trainerLine: string;
  summary: string;
  syllabusPhases: SyllabusPhase[];
  syllabusNote: string;
  outcomes: string[];
  modules: { weeks: string; title: string; detail: string }[];
  stack: string[];
  whenTags: ("Weekday mornings" | "Weekday evenings" | "Weekends")[];
  startsThisMonth: boolean;
}

export const COURSES: Course[] = [
  {
    id: "mern-vidyarth",
    title: "MERN Stack with Real Projects",
    category: "Full stack",
    instituteId: "vidyarth",
    institute: "Vidyarth Tech Academy",
    area: "Ameerpet",
    weeks: 16,
    sessions: 48,
    mode: "Online + Class",
    fee: 38000,
    rating: 4.7,
    reviewsCount: 212,
    nextBatch: "23 Nov",
    batchDays: "Mon Wed Fri",
    batchTime: "7:00 pm",
    trainerId: "priya-raman",
    trainer: "Priya Raman",
    trainerLine: "Teaches the evening MERN batch. Nine years building React and Node apps, the last four at a Hyderabad fintech.",
    summary:
      "You build three apps and put them online: a notes API, a React dashboard on top of it, and a job board you can walk an interviewer through. The evening batch suits final-year students and freshers. Every project gets a code review, and week 16 is a mock interview.",
    syllabusPhases: [
      { label: "JavaScript", weeks: 4, shade: 0 },
      { label: "React", weeks: 4, shade: 1 },
      { label: "Node", weeks: 4, shade: 2 },
      { label: "Mongo", weeks: 3, shade: 3 },
      { label: "", weeks: 1, shade: 4 },
    ],
    syllabusNote: "Weeks 13 to 15 cover deploying. Week 16 is a mock interview with a hiring engineer",
    outcomes: [
      "A notes API in Express, with auth and role checks",
      "A React dashboard on top of it, deployed",
      "Model data in MongoDB and write aggregation queries",
      "Walk an interviewer through your project and the choices you made",
    ],
    modules: [
      { weeks: "W01–04", title: "JavaScript you'll actually use", detail: "ES2023, async, modules, the DOM" },
      { weeks: "W05–08", title: "React from zero", detail: "Components, state, hooks, routing" },
      { weeks: "W09–12", title: "Node and Express", detail: "REST, middleware, JWT auth" },
      { weeks: "W13–15", title: "MongoDB and deploy", detail: "Schemas, indexes, Nginx, CI" },
      { weeks: "W16", title: "Mock interview", detail: "Reviewed by a hiring engineer" },
    ],
    stack: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Git"],
    whenTags: ["Weekday evenings"],
    startsThisMonth: true,
  },
  {
    id: "sdet-selenium",
    title: "Selenium and Playwright",
    category: "Testing",
    instituteId: "saraswathi",
    institute: "Saraswathi Software Training",
    area: "SR Nagar",
    weeks: 10,
    sessions: 40,
    mode: "Classroom",
    fee: 22000,
    rating: 4.4,
    reviewsCount: 134,
    nextBatch: "24 Nov",
    batchDays: "Tue Thu Sat",
    batchTime: "6:30 pm",
    trainerId: "lavanya-chowdary",
    trainer: "Lavanya Chowdary",
    trainerLine: "Eight years in QA, now a test lead. Teaches the evening batch.",
    summary: "Selenium, Playwright and Postman API tests, ending with a test framework of your own that you can explain in an interview.",
    syllabusPhases: [
      { label: "Java & Manual", weeks: 3, shade: 0 },
      { label: "Selenium", weeks: 3, shade: 1 },
      { label: "Playwright", weeks: 3, shade: 2 },
      { label: "", weeks: 1, shade: 4 },
    ],
    syllabusNote: "Weeks 7 to 9 cover CI test pipelines. Week 10 is a mock QA round",
    outcomes: ["Build a page-object framework in Selenium and Playwright", "Automate REST API checks with Postman and CI"],
    modules: [{ weeks: "W01–03", title: "Testing & Core Java", detail: "Test design, bug triage, OOP" }],
    stack: ["Java", "Selenium", "Playwright", "Postman"],
    whenTags: ["Weekday evenings", "Weekends"],
    startsThisMonth: true,
  },
  {
    id: "ds-python-madhapur",
    title: "Data Science with Python and ML",
    category: "Data science",
    instituteId: "deccan",
    institute: "Deccan Data Labs",
    area: "Gachibowli",
    weeks: 24,
    sessions: 72,
    mode: "Online + Class",
    fee: 65000,
    rating: 4.5,
    reviewsCount: 186,
    nextBatch: "28 Nov",
    batchDays: "Sat Sun",
    batchTime: "10:00 am",
    trainerId: "meera-krishnan",
    trainer: "Dr. Meera Krishnan",
    trainerLine: "PhD in statistics from the University of Hyderabad. Eleven years in analytics.",
    summary: "pandas, the statistics you need, and scikit-learn, ending in a capstone on TSRTC bus ridership data. Saturday and Sunday mornings.",
    syllabusPhases: [
      { label: "Python", weeks: 6, shade: 0 },
      { label: "Stats", weeks: 6, shade: 1 },
      { label: "ML", weeks: 8, shade: 2 },
      { label: "Capstone", weeks: 4, shade: 4 },
    ],
    syllabusNote: "Weeks 21 to 24 are an end-to-end capstone on Hyderabad ridership data",
    outcomes: ["Clean and explore data with pandas", "Train and evaluate models with scikit-learn"],
    modules: [{ weeks: "W01–06", title: "Python for data", detail: "NumPy, pandas, plotting" }],
    stack: ["Python", "pandas", "scikit-learn", "SQL"],
    whenTags: ["Weekends"],
    startsThisMonth: true,
  },
  {
    id: "java-vidyarth",
    title: "Java Full Stack with Spring Boot",
    category: "Java",
    instituteId: "vidyarth",
    institute: "Vidyarth Tech Academy",
    area: "Ameerpet",
    weeks: 20,
    sessions: 80,
    mode: "Classroom",
    fee: 42000,
    rating: 4.6,
    reviewsCount: 248,
    nextBatch: "1 Dec",
    batchDays: "Mon to Fri",
    batchTime: "9:30 am",
    trainerId: "ravi-teja",
    trainer: "Ravi Teja",
    trainerLine: "Fourteen years of Java, eight of them teaching freshers at Ameerpet.",
    summary: "Core Java up to Spring Boot services, with MySQL, JPA and a small React front end. Weekday mornings, taught for freshers who want a service-company Java role.",
    syllabusPhases: [
      { label: "Core Java", weeks: 6, shade: 0 },
      { label: "Spring", weeks: 6, shade: 1 },
      { label: "React", weeks: 4, shade: 2 },
      { label: "Project", weeks: 4, shade: 4 },
    ],
    syllabusNote: "Weeks 17 to 20 pair backend Spring services with a React frontend",
    outcomes: ["Write clean, tested Java 21", "Build Spring Boot services with JPA", "Design SQL schemas"],
    modules: [{ weeks: "W01–06", title: "Core Java", detail: "OOP, collections, streams" }],
    stack: ["Java", "Spring Boot", "MySQL", "React"],
    whenTags: ["Weekday mornings"],
    startsThisMonth: false,
  },
  {
    id: "devops-aws",
    title: "DevOps with AWS and Kubernetes",
    category: "DevOps",
    instituteId: "nexora",
    institute: "Nexora Cloud School",
    area: "Madhapur",
    weeks: 12,
    sessions: 24,
    mode: "Online",
    fee: 35000,
    rating: 4.8,
    reviewsCount: 94,
    nextBatch: "29 Nov",
    batchDays: "Sat Sun",
    batchTime: "8:00 am",
    trainerId: "imran-sheikh",
    trainer: "Imran Sheikh",
    trainerLine: "Runs AWS infrastructure for a Pune SaaS company on weekdays.",
    summary: "Linux, Docker, Kubernetes and Terraform on AWS, with a CI pipeline you set up yourself. Live on Saturday and Sunday mornings.",
    syllabusPhases: [
      { label: "Linux", weeks: 3, shade: 0 },
      { label: "Docker", weeks: 3, shade: 1 },
      { label: "K8s & AWS", weeks: 4, shade: 2 },
      { label: "Terraform", weeks: 2, shade: 4 },
    ],
    syllabusNote: "Weeks 11 and 12 build a full zero-downtime EKS deployment",
    outcomes: ["Containerise an app and run it on EKS", "Provision AWS environments with Terraform"],
    modules: [{ weeks: "W01–03", title: "Linux and networking", detail: "Shell, SSH, DNS" }],
    stack: ["AWS", "Docker", "Kubernetes", "Terraform"],
    whenTags: ["Weekends"],
    startsThisMonth: true,
  },
  {
    id: "system-design-priya",
    title: "System Design for Interviews",
    category: "Full stack",
    instituteId: "vidyarth",
    institute: "Vidyarth Tech Academy",
    area: "Ameerpet",
    weeks: 8,
    sessions: 16,
    mode: "Online",
    fee: 18000,
    rating: 4.8,
    reviewsCount: 112,
    nextBatch: "6 Dec",
    batchDays: "Sat Sun",
    batchTime: "10:00 am",
    trainerId: "priya-raman",
    trainer: "Priya Raman",
    trainerLine: "MERN and system design trainer",
    summary: "Caching, queues, sharding and real payment architecture walkthroughs for backend and full-stack product company interviews.",
    syllabusPhases: [
      { label: "Scale", weeks: 2, shade: 0 },
      { label: "Storage", weeks: 3, shade: 1 },
      { label: "Case studies", weeks: 3, shade: 3 },
    ],
    syllabusNote: "Weeks 6 to 8 are live whiteboard system design reviews",
    outcomes: ["Design rate limiters, queues and payment ledgers", "Trade off SQL vs NoSQL under read/write load"],
    modules: [{ weeks: "W01–02", title: "Load and latency", detail: "Caching, CDNs, backpressure" }],
    stack: ["System Design", "Redis", "Kafka", "Postgres"],
    whenTags: ["Weekends"],
    startsThisMonth: false,
  },
];

export const courseById = (id: string | undefined) => COURSES.find((c) => c.id === id) ?? COURSES[0];

export interface Trainer {
  id: string;
  name: string;
  role: string;
  yearsTeaching: number;
  learnersCount: string;
  rating: number;
  reviewsCount: number;
  bio: string;
  batches: { courseId: string; title: string; nextBatch: string; schedule: string; seatsLeft: number; capacity: number; fee: number }[];
}

export const TRAINERS: Trainer[] = [
  {
    id: "priya-raman",
    name: "Priya Raman",
    role: "MERN and system design trainer",
    yearsTeaching: 9,
    learnersCount: "1,140",
    rating: 4.8,
    reviewsCount: 168,
    bio: "Built payment systems at a Hyderabad fintech before teaching. Runs the evening MERN batch at Vidyarth and reviews every capstone line by line.",
    batches: [
      { courseId: "mern-vidyarth", title: "MERN Stack with Real Projects", nextBatch: "23 Nov", schedule: "Mon Wed Fri · 7:00 pm · online or class", seatsLeft: 14, capacity: 30, fee: 38000 },
      { courseId: "system-design-priya", title: "System Design for Interviews", nextBatch: "6 Dec", schedule: "Sat Sun · 10:00 am · online", seatsLeft: 8, capacity: 20, fee: 18000 },
    ],
  },
  {
    id: "meera-krishnan",
    name: "Dr. Meera Krishnan",
    role: "Data science and ML trainer",
    yearsTeaching: 11,
    learnersCount: "890",
    rating: 4.7,
    reviewsCount: 142,
    bio: "PhD in statistics from the University of Hyderabad. Eleven years in analytics, mentoring weekend data science cohorts at Deccan Data Labs.",
    batches: [
      { courseId: "ds-python-madhapur", title: "Data Science with Python and ML", nextBatch: "28 Nov", schedule: "Sat Sun · 10:00 am · online or class", seatsLeft: 9, capacity: 25, fee: 65000 },
    ],
  },
  {
    id: "imran-sheikh",
    name: "Imran Sheikh",
    role: "Cloud and Kubernetes trainer",
    yearsTeaching: 7,
    learnersCount: "620",
    rating: 4.8,
    reviewsCount: 94,
    bio: "Runs AWS infrastructure for a Pune SaaS company on weekdays. Teaches hands-on Linux, Docker, Kubernetes and Terraform on weekend mornings.",
    batches: [
      { courseId: "devops-aws", title: "DevOps with AWS and Kubernetes", nextBatch: "29 Nov", schedule: "Sat Sun · 8:00 am · online", seatsLeft: 6, capacity: 20, fee: 35000 },
    ],
  },
];

export const trainerById = (id: string | undefined) => TRAINERS.find((t) => t.id === id) ?? TRAINERS[0];

export interface Institute {
  id: string;
  name: string;
  area: string;
  since: number;
  address: string;
  about: string;
  courses: { courseId: string; title: string; nextBatch: string; meta: string; weeks: number; fee: number }[];
}

export const INSTITUTES: Institute[] = [
  {
    id: "vidyarth",
    name: "Vidyarth Tech Academy",
    area: "Ameerpet",
    since: 2011,
    address: "2nd floor, Aditya Enclave, near Ameerpet metro, exit B. Classrooms and online",
    about: "Started in Ameerpet in 2011 with small evening cohorts and line-by-line code reviews. Over 4,000 Hyderabad graduates placed across product and service teams.",
    courses: [
      { courseId: "mern-vidyarth", title: "MERN Stack with Real Projects", nextBatch: "23 Nov", meta: "Priya Raman · evenings", weeks: 16, fee: 38000 },
      { courseId: "java-vidyarth", title: "Java Full Stack with Spring Boot", nextBatch: "1 Dec", meta: "Ravi Teja · weekends", weeks: 20, fee: 42000 },
      { courseId: "system-design-priya", title: "System Design for Interviews", nextBatch: "6 Dec", meta: "Priya Raman · weekends", weeks: 8, fee: 18000 },
    ],
  },
  {
    id: "deccan",
    name: "Deccan Data Labs",
    area: "Gachibowli",
    since: 2017,
    address: "4th floor, Orbit Plaza, near Biodiversity Junction, Gachibowli. Classrooms and online",
    about: "Applied statistics, Python and machine learning taught on real Telangana public datasets with weekend lab support.",
    courses: [
      { courseId: "ds-python-madhapur", title: "Data Science with Python and ML", nextBatch: "28 Nov", meta: "Dr. Meera Krishnan · mornings", weeks: 24, fee: 65000 },
    ],
  },
  {
    id: "saraswathi",
    name: "Saraswathi Software Training",
    area: "SR Nagar",
    since: 2014,
    address: "3rd floor, Sai Krupa Chambers, SR Nagar main road. Classroom batches",
    about: "Focused QA and test automation training with real CI pipelines and manual-to-SDET transition tracks.",
    courses: [
      { courseId: "sdet-selenium", title: "Selenium and Playwright", nextBatch: "24 Nov", meta: "Lavanya Chowdary · evenings", weeks: 10, fee: 22000 },
    ],
  },
];

export const instituteById = (id: string | undefined) => INSTITUTES.find((x) => x.id === id) ?? INSTITUTES[0];

export interface Session {
  id: string;
  day: string;
  dayLabel: string;
  time: string;
  timeShort: string;
  period: string;
  end: string;
  /** What happens in the session, not the booking type. */
  title: string;
  /** Course or context line under the title. */
  context: string;
  batchLabel: string;
  with: string;
  kind: "Free demo" | "Batch class" | "Mentor call";
  where: string;
  roomOpens?: string;
  meetCode?: string;
  prepNote?: string;
  status: "Confirmed" | "Requested" | "Link ready";
  ref: string;
  courseId?: string;
}

export const LEARNER = {
  name: "Ananya Sharma",
  first: "Ananya",
  phone: "+91 98765 43210",
  college: "CBIT, Gandipet",
  degree: "B.Tech CSE",
  passingYear: "2027",
  area: "Ameerpet",
  segment: "Student" as const,
};

export const AREAS = ["Ameerpet", "Madhapur", "SR Nagar", "Gachibowli", "Kukatpally", "Kondapur"] as const;

export const SESSIONS: Session[] = [
  {
    id: "b1",
    day: "Today",
    dayLabel: "Tue 17 Nov",
    time: "7:00 pm",
    timeShort: "7:00",
    period: "pm to 8:30",
    end: "8:30 pm",
    title: "useEffect and custom hooks",
    context: "MERN batch · class 7 of 48",
    batchLabel: "MERN, evening",
    with: "Priya Raman",
    kind: "Batch class",
    where: "Google Meet",
    roomOpens: "6:50 pm",
    meetCode: "vqk-trbd-mnx",
    prepNote: "Finish the counter exercise from class 6 and push it to your repo. Priya opens with a 10 minute review.",
    status: "Link ready",
    ref: "FYT-4H8C2D",
    courseId: "mern-vidyarth",
  },
  {
    id: "b2",
    day: "Thu 19 Nov",
    dayLabel: "Thu 19 Nov",
    time: "7:00 pm",
    timeShort: "7:00",
    period: "pm to 8:00",
    end: "8:00 pm",
    title: "Data Science with Python and ML",
    context: "Free demo · Deccan Data Labs",
    batchLabel: "Weekend demo",
    with: "Dr. Meera Krishnan",
    kind: "Free demo",
    where: "Google Meet",
    roomOpens: "6:50 pm",
    meetCode: "dkm-pqrt-xyw",
    prepNote: "Bring any questions about moving into analytics or the weekend schedule. No laptop setup needed before the demo.",
    status: "Confirmed",
    ref: "FYT-7K2M9Q",
    courseId: "ds-python-madhapur",
  },
  {
    id: "b3",
    day: "Sat 21 Nov",
    dayLabel: "Sat 21 Nov",
    time: "10:30 am",
    timeShort: "10:30",
    period: "am to 11:15",
    end: "11:15 am",
    title: "Getting a first backend job",
    context: "Mentor call · Vikram Deshpande",
    batchLabel: "Mentor call, 45 min",
    with: "Vikram Deshpande",
    kind: "Mentor call",
    where: "Google Meet",
    roomOpens: "10:20 am",
    prepNote: "Keep your GitHub link or resume handy so Vikram can give concrete feedback during the 45-minute call.",
    status: "Requested",
    ref: "FYT-9P3R1T",
  },
  {
    id: "b4",
    day: "Sat 21 Nov",
    dayLabel: "Sat 21 Nov",
    time: "4:00 pm",
    timeShort: "4:00",
    period: "pm to 5:00",
    end: "5:00 pm",
    title: "DevOps with AWS and Kubernetes",
    context: "Free demo · in the classroom",
    batchLabel: "Classroom demo",
    with: "Imran Sheikh",
    kind: "Free demo",
    where: "Nexora Cloud School, Madhapur",
    prepNote: "Arrive 10 minutes early at the front desk. Bring a photo ID.",
    status: "Confirmed",
    ref: "FYT-2W6N8E",
    courseId: "devops-aws",
  },
];

export interface PastSession {
  id: string;
  group: "This week" | "Earlier";
  time: string;
  dayShort: string;
  title: string;
  context: string;
  status: "Attended" | "Missed" | "Attended, joined the batch";
  courseId?: string;
}

export const PAST: PastSession[] = [
  { id: "p1", group: "This week", time: "7:00 pm", dayShort: "Mon 16", title: "useState and props", context: "MERN batch · class 6 of 48", status: "Attended", courseId: "mern-vidyarth" },
  { id: "p2", group: "This week", time: "6:30 pm", dayShort: "Sat 14", title: "Selenium and Playwright", context: "Free demo · Saraswathi Software", status: "Missed", courseId: "sdet-selenium" },
  { id: "p3", group: "Earlier", time: "7:00 pm", dayShort: "Fri 13", title: "JSX and components", context: "MERN batch · class 5 of 48", status: "Attended", courseId: "mern-vidyarth" },
  { id: "p4", group: "Earlier", time: "11:00 am", dayShort: "Sun 8", title: "MERN Stack with Real Projects", context: "Free demo · Vidyarth Tech Academy", status: "Attended, joined the batch", courseId: "mern-vidyarth" },
];

/** Free demos with open seats this week, shown on sign-in before an account exists. */
export const OPEN_DEMOS = [
  { when: "Tonight", time: "7:30 pm", title: "MERN Stack", who: "Vidyarth Tech Academy · online" },
  { when: "Thu 19", time: "6:30 pm", title: "Selenium and Playwright", who: "Saraswathi Software Training · SR Nagar" },
];

export const sessionById = (id: string | undefined) => SESSIONS.find((s) => s.id === id) ?? SESSIONS[0];

export const BATCH = { course: "MERN Stack with Real Projects", institute: "Vidyarth Tech Academy", attended: 6, of: 48, days: "Mon Wed Fri", time: "7:00 pm", module: "React from zero", week: 3, weeks: 16 };

export const MENTORS = [
  { id: "vikram", name: "Vikram Deshpande", line: "Staff engineer, payments", topic: "Getting a first backend job" },
  { id: "sana", name: "Sana Farooqui", line: "Senior data scientist, healthcare", topic: "Moving from manual testing into data" },
  { id: "ramesh", name: "Ramesh Babu Yadav", line: "Career consultant, 16 years", topic: "Explaining a career gap to a recruiter" },
];

export interface NotificationItem {
  id: string;
  group: "Today" | "Earlier";
  title: string;
  body: string;
  time: string;
  unread: boolean;
  href?: string;
}

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    group: "Today",
    title: "Meet link ready for tonight",
    body: "useEffect and custom hooks starts at 7:00 pm. The room opens at 6:50",
    time: "6:40 pm",
    unread: true,
    href: "/bookings/b1",
  },
  {
    id: "n2",
    group: "Today",
    title: "Demo confirmed by Deccan Data Labs",
    body: "Data Science with Python and ML, Thu 19 Nov at 7:00 pm",
    time: "11:12 am",
    unread: true,
    href: "/bookings/b2",
  },
  {
    id: "n3",
    group: "Earlier",
    title: "New weekend batch near you",
    body: "Java Full Stack at Vidyarth, Ameerpet, starts 1 Dec. 22 seats",
    time: "Sun 15 Nov",
    unread: false,
    href: "/courses/java-vidyarth",
  },
  {
    id: "n4",
    group: "Earlier",
    title: "Priya Raman posted notes for class 6",
    body: "useState and props, with the exercise for Wednesday",
    time: "Mon 16 Nov",
    unread: false,
    href: "/bookings/b1",
  },
  {
    id: "n5",
    group: "Earlier",
    title: "You missed a demo",
    body: "Selenium and Playwright, Sat 14. Book another time, it's still free",
    time: "Sat 14 Nov",
    unread: false,
    href: "/book/sdet-selenium",
  },
];

/** Slot grid for the picker: 5 days starting FIXTURE_TODAY for compact v3 strip + extended days. */
export const DAYS = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(FIXTURE_TODAY);
  d.setDate(d.getDate() + i);
  return {
    key: i,
    dow: d.toLocaleDateString("en-IN", { weekday: "short" }),
    date: d.getDate(),
    label: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
    open: i > 0 && d.getDay() !== 1,
  };
});

export const SLOTS = {
  Evening: ["6:00 pm", "7:00 pm", "8:00 pm"],
  Morning: ["7:30 am", "9:00 am", "10:30 am"],
} as const;
export const TAKEN = new Set(["9:00 am", "8:00 pm"]);

export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
