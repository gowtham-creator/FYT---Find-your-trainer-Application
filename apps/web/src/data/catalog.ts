export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type Specialisation =
  | 'Cloud & DevOps'
  | 'Full-Stack Engineering'
  | 'Applied AI & Data'
  | 'UI & Product Design'
  | 'Cybersecurity & QA';

export type Locality =
  | 'Madhapur'
  | 'Ameerpet'
  | 'Gachibowli'
  | 'KPHB'
  | 'HITEC City'
  | 'Online live';

export interface CourseItem {
  id: string;
  kind: 'course';
  title: string;
  specialisation: Specialisation;
  level: SkillLevel;
  certificationIncluded: boolean;
  locality: Locality;
  institute: string;
  trainer: string;
  nextBatch: string;
  durationWeeks: number;
  schedule: string;
  demoSlot: string;
  instituteFee: string;
  seatsLeft: number;
  summary: string;
  syllabusHighlights: string[];
}

export interface ProjectBriefItem {
  id: string;
  kind: 'project';
  title: string;
  track: Specialisation;
  level: SkillLevel;
  locality: Locality;
  mentor: string;
  sprintWindow: string;
  deliverable: string;
  demoSlot: string;
  engagementFee: string;
  summary: string;
}

export interface AbroadConsultancyItem {
  id: string;
  kind: 'abroad';
  title: string;
  destinations: string;
  intake: string;
  locality: Locality;
  counsellor: string;
  nextSession: string;
  focusAreas: string[];
  summary: string;
  feeNote: string;
}

export interface TrainerProfile {
  id: string;
  kind: 'trainer';
  name: string;
  role: string;
  specialisation: Specialisation;
  locality: Locality;
  institute: string;
  experienceYears: number;
  avatarSrc?: string;
  nextOpenSlot: string;
  modes: string[];
  bio: string;
  certificationPrep: string;
}

export interface WeekDemoSlot {
  id: string;
  label: string;
  dayShort: string;
  timeLabel: string;
  courseTitle: string;
  specialisation: Specialisation;
  primaryTrainer: string;
  primaryStatus: 'available' | 'booked';
  locality: Locality;
  mode: string;
  seatsRemaining: number;
  backupTrainers: Array<{
    name: string;
    role: string;
    locality: Locality;
    mode: string;
    matchNote: string;
    courseFocus: string;
  }>;
}

export const WEEK_DEMO_SLOTS: WeekDemoSlot[] = [
  {
    id: 'tue-17-nov',
    label: 'Tue 17 Nov, 6:30 pm',
    dayShort: 'Tue 17 Nov',
    timeLabel: '6:30 pm',
    courseTitle: 'Production Kubernetes and Terraform Labs',
    specialisation: 'Cloud & DevOps',
    primaryTrainer: 'Karthikeya Rao',
    primaryStatus: 'available',
    locality: 'Madhapur',
    mode: 'Classroom and Live Meet',
    seatsRemaining: 5,
    backupTrainers: [
      {
        name: 'Sneha Kulkarni',
        role: 'Platform Architect',
        locality: 'Gachibowli',
        mode: 'Live Meet',
        matchNote: 'Same AWS and EKS curriculum',
        courseFocus: 'Multi-region EKS clusters and CI pipelines',
      },
    ],
  },
  {
    id: 'wed-18-nov',
    label: 'Wed 18 Nov, 7:30 pm',
    dayShort: 'Wed 18 Nov',
    timeLabel: '7:30 pm',
    courseTitle: 'Applied LLM Engineering and RAG Systems',
    specialisation: 'Applied AI & Data',
    primaryTrainer: 'Vikram Deshmukh',
    primaryStatus: 'available',
    locality: 'Gachibowli',
    mode: 'Live Meet',
    seatsRemaining: 4,
    backupTrainers: [
      {
        name: 'Ananya Reddy',
        role: 'ML Systems Engineer',
        locality: 'HITEC City',
        mode: 'Classroom and Live Meet',
        matchNote: 'Vector search and evaluation tracks',
        courseFocus: 'FastAPI, embeddings, and retrieval benchmarks',
      },
    ],
  },
  {
    id: 'thu-19-nov',
    label: 'Thu 19 Nov · 7:00 pm',
    dayShort: 'Thu 19 Nov',
    timeLabel: '7:00 pm',
    courseTitle: 'TypeScript Full-Stack Systems Cohort',
    specialisation: 'Full-Stack Engineering',
    primaryTrainer: 'Priya Raman',
    primaryStatus: 'booked',
    locality: 'Ameerpet',
    mode: 'Classroom and Live Meet',
    seatsRemaining: 3,
    backupTrainers: [
      {
        name: 'Karthikeya Rao',
        role: 'Principal Systems Trainer',
        locality: 'Madhapur',
        mode: 'Classroom and Live Meet',
        matchNote: 'Instant slot open at 7:00 pm',
        courseFocus: 'Node.js APIs, Postgres indexing, and Docker deploy',
      },
      {
        name: 'Sneha Kulkarni',
        role: 'Senior Backend Architect',
        locality: 'Gachibowli',
        mode: 'Live Meet',
        matchNote: 'Instant slot open at 7:00 pm',
        courseFocus: 'React 19 architecture, REST contracts, and cloud hosting',
      },
    ],
  },
  {
    id: 'fri-20-nov',
    label: 'Fri 20 Nov, 6:00 pm',
    dayShort: 'Fri 20 Nov',
    timeLabel: '6:00 pm',
    courseTitle: 'Design Systems and Figma Component Architecture',
    specialisation: 'UI & Product Design',
    primaryTrainer: 'Ananya Reddy',
    primaryStatus: 'available',
    locality: 'HITEC City',
    mode: 'Classroom and Live Meet',
    seatsRemaining: 6,
    backupTrainers: [
      {
        name: 'Priya Raman',
        role: 'Frontend & Design Engineer',
        locality: 'Ameerpet',
        mode: 'Live Meet',
        matchNote: 'Token engineering and accessibility',
        courseFocus: 'Design tokens, WCAG contrast, and handoff',
      },
    ],
  },
  {
    id: 'sat-21-nov',
    label: 'Sat 21 Nov, 10:30 am',
    dayShort: 'Sat 21 Nov',
    timeLabel: '10:30 am',
    courseTitle: 'Application Security and API Penetration Testing',
    specialisation: 'Cybersecurity & QA',
    primaryTrainer: 'Arjun Nair',
    primaryStatus: 'available',
    locality: 'KPHB',
    mode: 'Classroom',
    seatsRemaining: 4,
    backupTrainers: [
      {
        name: 'Vikram Deshmukh',
        role: 'Cloud Security Lead',
        locality: 'Madhapur',
        mode: 'Live Meet',
        matchNote: 'OWASP API Top 10 walkthrough',
        courseFocus: 'Auth auditing, Playwright security checks, and CI gates',
      },
    ],
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'aws-k8s-cohort',
    kind: 'course',
    title: 'AWS Solutions & Kubernetes Operations',
    specialisation: 'Cloud & DevOps',
    level: 'Intermediate',
    certificationIncluded: true,
    locality: 'Madhapur',
    institute: 'Vidyarth Cloud Academy',
    trainer: 'Karthikeya Rao',
    nextBatch: 'Sat 28 Nov',
    durationWeeks: 14,
    schedule: 'Sat & Sun, 10:00 am',
    demoSlot: 'Tue 17 Nov, 6:30 pm',
    instituteFee: 'Rs 28,000',
    seatsLeft: 5,
    summary: 'Hands-on VPC networking, EKS cluster administration, Terraform modules, and GitOps rollouts.',
    syllabusHighlights: ['Terraform state & IAM', 'EKS ingress & autoscaling', 'AWS SAA-C03 exam prep'],
  },
  {
    id: 'ts-fullstack-ameerpet',
    kind: 'course',
    title: 'TypeScript Full-Stack Engineering',
    specialisation: 'Full-Stack Engineering',
    level: 'Beginner',
    certificationIncluded: true,
    locality: 'Ameerpet',
    institute: 'Deccan Stack Institute',
    trainer: 'Priya Raman',
    nextBatch: 'Mon 30 Nov',
    durationWeeks: 16,
    schedule: 'Mon to Fri, 7:00 pm',
    demoSlot: 'Thu 19 Nov · 7:00 pm',
    instituteFee: 'Rs 24,500',
    seatsLeft: 4,
    summary: 'Build relational Postgres backends, typed React interfaces, and automated deployment pipelines.',
    syllabusHighlights: ['React 19 & State flows', 'PostgreSQL & migrations', 'Testing & CI pipelines'],
  },
  {
    id: 'rag-ai-systems',
    kind: 'course',
    title: 'Applied AI, RAG & Evaluation Pipelines',
    specialisation: 'Applied AI & Data',
    level: 'Advanced',
    certificationIncluded: true,
    locality: 'Gachibowli',
    institute: 'Kaveri Labs Hyderabad',
    trainer: 'Vikram Deshmukh',
    nextBatch: 'Wed 02 Dec',
    durationWeeks: 12,
    schedule: 'Tue & Thu, 7:30 pm',
    demoSlot: 'Wed 18 Nov, 7:30 pm',
    instituteFee: 'Rs 34,000',
    seatsLeft: 3,
    summary: 'Design retrieval pipelines, structured model outputs, latency budgets, and offline eval suites.',
    syllabusHighlights: ['Hybrid vector search', 'Tool-calling & guardrails', 'Eval harnesses in Python'],
  },
  {
    id: 'design-systems-tokens',
    kind: 'course',
    title: 'UI Systems, Figma Tokens & Frontend Craft',
    specialisation: 'UI & Product Design',
    level: 'Intermediate',
    certificationIncluded: false,
    locality: 'HITEC City',
    institute: 'Studio Grid School',
    trainer: 'Ananya Reddy',
    nextBatch: 'Sat 05 Dec',
    durationWeeks: 10,
    schedule: 'Sat, 11:00 am',
    demoSlot: 'Fri 20 Nov, 6:00 pm',
    instituteFee: 'Rs 21,000',
    seatsLeft: 6,
    summary: 'Bridge variable tokens in Figma with accessible component libraries and layout engineering.',
    syllabusHighlights: ['Token architecture', 'Accessible keyboard nav', 'Production handoff'],
  },
  {
    id: 'python-data-foundations',
    kind: 'course',
    title: 'Python Data Engineering & SQL Analytics',
    specialisation: 'Applied AI & Data',
    level: 'Beginner',
    certificationIncluded: true,
    locality: 'Ameerpet',
    institute: 'Vidyarth Cloud Academy',
    trainer: 'Sneha Kulkarni',
    nextBatch: 'Mon 07 Dec',
    durationWeeks: 12,
    schedule: 'Mon, Wed, Fri, 6:30 pm',
    demoSlot: 'Tue 17 Nov, 6:30 pm',
    instituteFee: 'Rs 22,000',
    seatsLeft: 7,
    summary: 'Master SQL window functions, dbt transformations, Python ETL jobs, and warehouse modeling.',
    syllabusHighlights: ['Advanced Postgres SQL', 'dbt & incremental models', 'Airflow orchestration'],
  },
  {
    id: 'api-sec-qa',
    kind: 'course',
    title: 'Playwright Automation & API Security',
    specialisation: 'Cybersecurity & QA',
    level: 'Advanced',
    certificationIncluded: false,
    locality: 'KPHB',
    institute: 'Secura Craft Hyderabad',
    trainer: 'Arjun Nair',
    nextBatch: 'Sat 05 Dec',
    durationWeeks: 8,
    schedule: 'Sat & Sun, 4:00 pm',
    demoSlot: 'Sat 21 Nov, 10:30 am',
    instituteFee: 'Rs 19,500',
    seatsLeft: 4,
    summary: 'End-to-end Playwright test harnesses paired with OWASP API authentication and fuzz audits.',
    syllabusHighlights: ['Playwright network mocks', 'OWASP API checks', 'CI regression gates'],
  },
];

export const PROJECT_BRIEFS: ProjectBriefItem[] = [
  {
    id: 'proj-k8s-idp',
    kind: 'project',
    title: 'Internal Developer Platform on AWS EKS',
    track: 'Cloud & DevOps',
    level: 'Advanced',
    locality: 'Madhapur',
    mentor: 'Karthikeya Rao',
    sprintWindow: '4-week guided build',
    deliverable: 'Multi-env Terraform repo, ArgoCD manifests, and runbook',
    demoSlot: 'Sat 28 Nov · 10:00 am',
    engagementFee: 'Project briefing free; cohort fee paid at institute',
    summary: 'Ship a production-grade deployment platform reviewed weekly by Hyderabad SRE leads.',
  },
  {
    id: 'proj-pos-ledger',
    kind: 'project',
    title: 'Multi-branch Inventory & GST Billing Web App',
    track: 'Full-Stack Engineering',
    level: 'Intermediate',
    locality: 'Ameerpet',
    mentor: 'Priya Raman',
    sprintWindow: '3-week freelance simulation',
    deliverable: 'Role-gated React frontend, Postgres schema, and PDF invoice service',
    demoSlot: 'Thu 19 Nov · 7:00 pm',
    engagementFee: 'Kickoff walkthrough free; sprint fee settled directly',
    summary: 'Work from a real client brief with schema reviews, test coverage targets, and code sign-off.',
  },
  {
    id: 'proj-doc-rag',
    kind: 'project',
    title: 'Bilingual Policy Search & Citation Assistant',
    track: 'Applied AI & Data',
    level: 'Intermediate',
    locality: 'Online live',
    mentor: 'Vikram Deshmukh',
    sprintWindow: '3-week capstone sprint',
    deliverable: 'FastAPI retrieval API with citation accuracy benchmarks',
    demoSlot: 'Wed 18 Nov, 7:30 pm',
    engagementFee: 'Architecture review free; mentorship paid at studio',
    summary: 'Build a zero-hallucination citation checker tested against structured PDF test sets.',
  },
];

export const ABROAD_CONSULTANCIES: AbroadConsultancyItem[] = [
  {
    id: 'abroad-us-ms',
    kind: 'abroad',
    title: 'US & Canada MS in CS, Data and Cloud',
    destinations: 'US, UK, Germany, Australia',
    intake: 'Fall 2027',
    locality: 'Gachibowli',
    counsellor: 'Vikram Deshmukh',
    nextSession: 'Sat 21 Nov, 3:00 pm',
    focusAreas: ['Shortlist by GRE & GPA', 'Technical SOP critique', 'Assistantship funding map'],
    summary: 'University shortlisting led by engineers who review your actual GitHub and coursework before applications open.',
    feeNote: 'First profile & SOP review free; full counselling paid at consultancy',
  },
  {
    id: 'abroad-eu-tuition',
    kind: 'abroad',
    title: 'Germany & UK Technical Masters Track',
    destinations: 'US, UK, Germany, Australia',
    intake: 'Fall 2027',
    locality: 'Madhapur',
    counsellor: 'Sneha Kulkarni',
    nextSession: 'Sun 22 Nov, 11:30 am',
    focusAreas: ['TU9 & APS documentation', 'UK 1-year MSc ROI audit', 'Blocked account & visa prep'],
    summary: 'Structured documentation roadmap for public German universities and Russell Group UK intakes.',
    feeNote: 'Initial Fall 2027 audit free; processing fees settled directly',
  },
  {
    id: 'abroad-aus-pr',
    kind: 'abroad',
    title: 'Australia & UK Post-Study Work Pathway',
    destinations: 'US, UK, Germany, Australia',
    intake: 'Fall 2027',
    locality: 'HITEC City',
    counsellor: 'Ananya Reddy',
    nextSession: 'Tue 24 Nov, 5:30 pm',
    focusAreas: ['ACS skill alignment', 'Scholarship essay review', 'City living budget breakdown'],
    summary: 'Compare tuition, regional post-study visa windows, and verified alumni outcomes across four countries.',
    feeNote: '1-on-1 discovery slot is free; service fees paid at partner office',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'trainer-priya',
    kind: 'trainer',
    name: 'Priya Raman',
    role: 'Principal Full-Stack Instructor',
    specialisation: 'Full-Stack Engineering',
    locality: 'Ameerpet',
    institute: 'Deccan Stack Institute',
    experienceYears: 9,
    avatarSrc: '/assets/avatar-priya.png',
    nextOpenSlot: 'Fri 20 Nov, 6:30 pm',
    modes: ['Ameerpet classroom', 'Live Google Meet'],
    bio: 'Leads evening production TypeScript and Postgres cohorts with live code reviews in every demo session.',
    certificationPrep: 'Includes capstone assessment & completion certificate',
  },
  {
    id: 'trainer-karthikeya',
    kind: 'trainer',
    name: 'Karthikeya Rao',
    role: 'Cloud & Kubernetes Architect',
    specialisation: 'Cloud & DevOps',
    locality: 'Madhapur',
    institute: 'Vidyarth Cloud Academy',
    experienceYears: 11,
    avatarSrc: '/assets/avatar-karthikeya.png',
    nextOpenSlot: 'Thu 19 Nov · 7:00 pm',
    modes: ['Madhapur lab', 'Live Google Meet'],
    bio: 'Former SRE lead running hands-on AWS VPC, Terraform, and EKS troubleshooting workshops in Madhapur.',
    certificationPrep: 'Covers AWS SAA-C03 & CKA lab readiness',
  },
  {
    id: 'trainer-vikram',
    kind: 'trainer',
    name: 'Vikram Deshmukh',
    role: 'Applied AI & Fall 2027 Mentor',
    specialisation: 'Applied AI & Data',
    locality: 'Gachibowli',
    institute: 'Kaveri Labs Hyderabad',
    experienceYears: 10,
    avatarSrc: '/assets/avatar-vikram.png',
    nextOpenSlot: 'Wed 18 Nov, 7:30 pm',
    modes: ['Gachibowli studio', 'Live Google Meet'],
    bio: 'Teaches retrieval evaluation systems and mentors engineers applying to US and German MS programs.',
    certificationPrep: 'Includes verified project eval dossier',
  },
  {
    id: 'trainer-sneha',
    kind: 'trainer',
    name: 'Sneha Kulkarni',
    role: 'Backend & Cloud Backup Lead',
    specialisation: 'Cloud & DevOps',
    locality: 'Gachibowli',
    institute: 'Vidyarth Cloud Academy',
    experienceYears: 8,
    nextOpenSlot: 'Thu 19 Nov · 7:00 pm',
    modes: ['Live Google Meet', 'Gachibowli'],
    bio: 'Covers evening backup slots when primary cohort trainers reach capacity, keeping exact syllabus parity.',
    certificationPrep: 'Covers AWS Developer & Data Engineering tracks',
  },
];

export const WORKSHOP_EVENT = {
  title: 'Cloud & DevOps Scholarship Workshop',
  summaryLine: 'Cloud & DevOps Workshop, Madhapur (Sat 28 Nov) · 50% waiver',
  dateLabel: 'Sat 28 Nov · 10:00 am',
  venue: 'CloudNine Labs, Madhapur (100 ft Road) + Live Meet',
  waiver: '50% merit fee waiver on December cohort registration',
  instructor: 'Karthikeya Rao & Sneha Kulkarni',
  seatNote: 'Open diagnostic lab + architecture teardown. Zero booking fee.',
};
