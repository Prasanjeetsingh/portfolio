export const profile = {
  name: "Prashanjeet Singh",
  role: "Full-Stack Software Engineer · SDE II @ Amazon",
  tagline: "Full-Stack Developer · SDE II @ Amazon",
  location: "Hyderabad, India",
  // Web3Forms access key — get a free one at https://web3forms.com (enter your email,
  // it emails a key instantly). Paste it here OR set VITE_WEB3FORMS_KEY in a .env file.
  email: "prasanjeetsingh079@gmail.com",
  resumeUrl: "/PrasanjeetSinghResume.pdf",
  summary:
    "Backend engineer with 3+ years building large-scale, distributed financial systems. " +
    "At Amazon I take projects end-to-end — from design docs through implementation, deployment " +
    "and on-call — for services that need to be reliable, highly available and correct at scale. " +
    "Deep in Java, Spring Boot and AWS, comfortable across the full stack with React, and recently " +
    "building GenAI tooling and automation that removes manual toil. I pick up and drop " +
    "technologies fast to ship what the requirement actually needs — and I care about mentoring " +
    "and raising the code-quality bar around me.",
  socials: {
    github: "https://github.com/prasanjeetsingh",
    linkedin: "https://www.linkedin.com/in/prasanjeet-singh-635ba9207",
    leetcode: "https://leetcode.com/u/Prasan1907",
    email: "mailto:prasanjeetsingh079@gmail.com",
  },
  stats: [
    { value: "3+", label: "Years shipping production systems" },
    { value: "8.90", label: "CGPA · NIT Patna CSE" },
    { value: "4", label: "Engineering orgs (Amazon, Optum, Razorpay, +)" },
  ],
};

// General, non-confidential career highlights.
export const highlights: string[] = [
  "Promoted to SDE II at Amazon",
  "End-to-end ownership: design → code → deploy → on-call",
  "Built internal automation that cut multi-hour workflows to minutes",
  "Pioneered a GenAI knowledge assistant (MCP server + AWS Bedrock)",
  "Drove the first automated UI integration-testing setup on the team",
  "Mentor & interviewer; champion of high code-quality standards",
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Amazon",
    role: "Software Development Engineer II",
    period: "Apr 2026 — Present",
    location: "Hyderabad, India",
    current: true,
    points: [
      "Promoted to SDE II — owning services end-to-end from design and implementation through deployment and operations.",
      "Design highly-available, distributed backend services and the data pipelines behind them, with comprehensive monitoring and resilience.",
      "Built internal automation and a GenAI knowledge assistant (MCP server + AWS Bedrock) that cut manual effort and team ramp-up time.",
      "Mentor engineers, review code at a high bar, and interview for the team.",
    ],
    stack: ["Java", "Spring Boot", "AWS", "Distributed Systems", "GenAI", "React"],
  },
  {
    company: "Amazon",
    role: "Software Development Engineer",
    period: "Apr 2024 — Apr 2026",
    location: "Hyderabad, India",
    points: [
      "Built and operated full-stack backend services for the Transportation Financial Systems org.",
      "Designed an API exposing an external e-Invoicing model so clients could process financial documents with government (GIS) systems; integrated S3-based file ingestion.",
      "Added exception stack traces to DLQ messages across thread boundaries during invoice validation — improving on-call debuggability.",
    ],
    stack: ["Java", "Spring Boot", "AWS S3", "DynamoDB", "SQS/SNS", "JUnit", "Mockito"],
  },
  {
    company: "Optum (UnitedHealth Group)",
    role: "Software Developer",
    period: "Jan 2024 — Mar 2024",
    location: "Hyderabad, India",
    points: [
      "Worked on backend services within UHG's healthcare technology platform.",
    ],
    stack: ["Java", "Spring Boot"],
  },
  {
    company: "Razorpay",
    role: "Backend Developer",
    period: "Sep 2023 — Dec 2023",
    location: "Bengaluru, India",
    points: [
      "Backend development on payments infrastructure at one of India's largest fintechs.",
    ],
    stack: ["Java", "Spring Boot", "Microservices"],
  },
  {
    company: "Amazon",
    role: "Software Developer (early tenure)",
    period: "Jan 2023 — Jun 2023",
    location: "Hyderabad, India",
    points: [
      "Joined the Transportation Financial Systems team; built the full stack for invoice compliance.",
      "Carved out a separate processing cell for self-billed invoices so their validation never intersects third-party invoice flows.",
    ],
    stack: ["Java", "Spring", "Google Guice", "AWS", "Smithy"],
  },
  {
    company: "Bashank Infotech",
    role: "React Front-end Developer",
    period: "Sep 2021 — Oct 2021",
    location: "Remote",
    points: [
      "Built and integrated the front end of a school-management platform (schedules, payments, online classes).",
    ],
    stack: ["React.js", "Redux", "Node.js", "MongoDB"],
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  { title: "Languages", items: ["Java", "C++", "C", "Python", "JavaScript", "SQL"] },
  {
    title: "Backend & Frameworks",
    items: ["Spring", "Spring Boot", "Google Guice", "Smithy", "Microservices", "REST APIs"],
  },
  {
    title: "AWS & Data",
    items: ["Lambda", "Glue", "DynamoDB", "S3", "SQS / SNS", "Redshift", "Elasticsearch", "CloudWatch"],
  },
  {
    title: "GenAI & Automation",
    items: ["AWS Bedrock", "MCP Servers", "RAG", "Semantic Search", "Workflow Automation"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Redux", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Testing & Tooling",
    items: ["JUnit", "Mockito", "Selenium", "CI/CD", "Git", "Documentation"],
  },
  {
    title: "Ways of Working",
    items: ["System Design (HLD/LLD)", "Code Review", "Mentorship", "Interviewing", "On-call / Ops"],
  },
  {
    title: "Foundations",
    items: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Multithreading"],
  },
];

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  context: string;
};

export const projects: Project[] = [
  {
    title: "GenAI Knowledge Assistant (MCP Server)",
    blurb:
      "Designed and built a team-wide knowledge assistant: an MCP server backed by AWS Bedrock with semantic search over internal docs, so engineers and tooling can retrieve the right context fast — cutting ramp-up and incident-resolution time.",
    tags: ["AWS Bedrock", "MCP", "RAG", "Java"],
    context: "Amazon",
  },
  {
    title: "Developer Automation Toolkit",
    blurb:
      "Replaced an error-prone, multi-hour manual configuration process with an interactive automation tool — taking it down to minutes, eliminating mistakes, and freeing up significant engineering time. Adopted across multiple teams.",
    tags: ["Automation", "Java", "Tooling", "DX"],
    context: "Amazon",
  },
  {
    title: "UI Integration Testing Framework",
    blurb:
      "Stood up the team's first automated UI integration-testing setup — Selenium-based, wired into CI/CD with on-demand runs, screenshots and reporting — establishing a reusable pattern that other services adopted.",
    tags: ["Selenium", "CI/CD", "Testing", "React"],
    context: "Amazon",
  },
  {
    title: "External e-Invoicing Model API",
    blurb:
      "Designed and built an API exposing an external model so service clients can process financial documents for e-Invoicing with government (GIS) systems, with S3-backed file ingestion.",
    tags: ["Java", "Spring Boot", "AWS S3", "API Design"],
    context: "Amazon · TFS",
  },
  {
    title: "Self-Billed Invoice Validation Cell",
    blurb:
      "Derived a separate validation cell for self-billed invoices so their post-creation validation never intersects with third-party invoice validation — isolating failure domains.",
    tags: ["Java", "Distributed Systems", "Invoice Compliance"],
    context: "Amazon · TFS",
  },
  {
    title: "DLQ Stack-Trace Enrichment",
    blurb:
      "Added exception stack traces to dead-letter-queue messages during invoice validation — tricky because validation and DLQ writes run on different threads. Cut on-call debugging time.",
    tags: ["Java", "SQS", "Concurrency", "Observability"],
    context: "Amazon · TFS",
  },
  {
    title: "Smartphone Review Feedback Analysis (ML)",
    blurb:
      "ML model that analyses customer feedback on smartphone reviews and surfaces, from a manufacturer's perspective, which features to improve to lift customer experience.",
    tags: ["Python", "Machine Learning", "NLP"],
    context: "NIT Patna",
  },
  {
    title: "Review-Based Product Recommender",
    blurb:
      "Recommendation system using topic modeling that ranks products within an applied filter range from best to worst based on review sentiment.",
    tags: ["Python", "Topic Modeling", "Recommenders"],
    context: "NIT Patna",
  },
  {
    title: "School Management Platform",
    blurb:
      "Full front end plus backend integration for a COVID-era school platform handling class & teacher schedules, payments and online classes.",
    tags: ["React", "Redux", "Node.js", "MongoDB"],
    context: "Bashank Infotech",
  },
];

export const education = [
  {
    school: "National Institute of Technology, Patna",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2019 — 2023",
    detail: "CGPA 8.90 / 10",
  },
  {
    school: "Trident Public School",
    degree: "Higher Secondary (Science)",
    period: "2017 — 2019",
    detail: "85.6%",
  },
];

export const achievements = [
  "Multiple internal excellence & innovation awards at Amazon",
  "Won the inter-team cricket tournament",
  "Gold medal — Intramural Football, NIT Patna",
  "2nd place — NIT Patna Treasure Hunt",
  "Gold medalist — 4×400m relay (regional level)",
  "Yellow House Captain (school)",
];
