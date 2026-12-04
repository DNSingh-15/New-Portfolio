// Single source of truth for all portfolio content.
// Edit this file to update text — components only handle layout.

export const profile = {
  name: "Doodh Nath Singh",
  shortName: "D N Singh",
  initials: "DN",
  role: "Senior Application Developer",
  company: "IBM",
  location: "Hyderabad, India",
  years: "5+",
  rotating: ["agentic AI systems", "cloud-native platforms", "distributed backends", "LLM workflows"],
  intro:
    "5+ years building distributed backends, high-traffic web platforms and LLM-powered products. At IBM I design multi-agent workflows and the cloud infrastructure that runs them in production.",
  email: "asmrdnsingh@gmail.com",
  phone: "+916387538464",
  phoneDisplay: "+91 63875 38464",
  cv: "/DN_CV.pdf",
  photo: "/images/me.png",
  socials: {
    linkedin: "https://www.linkedin.com/in/dnsingh123",
    github: "https://github.com/DNSingh-15",
    leetcode: "https://leetcode.com/u/dnsingh",
    whatsapp: "https://wa.me/916387538464",
  },
};

export const companies = ["IBM", "Qualizeal", "Unistal", "FOXENA", "Lifesignals"];

export const stats = [
  { value: "5+", label: "Years in production engineering" },
  { value: "99.9%", label: "Uptime at thousands of concurrent users" },
  { value: "40%", label: "API latency cut via caching & query tuning" },
  { value: "507", label: "Topics published on TechOrbitInd" },
];

export const strengths = [
  {
    key: "design",
    title: "System design",
    text: "Event-driven, fault-tolerant services built for low latency and high availability.",
  },
  {
    key: "agents",
    title: "Agentic AI",
    text: "Multi-agent orchestration, RAG pipelines and context management that hold up in production.",
  },
  {
    key: "cloud",
    title: "Cloud & reliability",
    text: "AWS, Docker and CI/CD, with uptime, latency and defect rates as the metrics that matter.",
  },
  {
    key: "ownership",
    title: "End-to-end ownership",
    text: "From architecture to UI to deployment. I built and run my own learning platform.",
  },
] as const;

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    role: "Senior Application Developer",
    company: "IBM",
    location: "Hyderabad, India",
    period: "Jul 2026 — Present",
    current: true,
    points: [
      "Build agentic AI solutions for enterprise clients: multi-agent workflows, tool calling and LLM orchestration.",
      "Architect cloud-native services and pipelines that take AI workloads from prototype to production.",
    ],
    tags: ["Agentic AI", "LLMs", "Cloud", "Microservices"],
  },
  {
    role: "Software Engineer, Agentic AI",
    company: "Qualizeal",
    location: "Hyderabad, India",
    period: "Nov 2025 — Jul 2026",
    points: [
      "Built core agents (Analysis, Planner, Pattern Extractor, Code Generation) for Qmentis-AI, an enterprise multi-agent test-automation platform.",
      "Improved consistency of generated test cases through LLM orchestration and context management.",
      "Architected event-driven, distributed backend services for fault-tolerant execution.",
    ],
    tags: ["Multi-agent", "Python", "Event-driven"],
  },
  {
    role: "Software Engineer",
    company: "Unistal Systems",
    location: "Noida, India",
    period: "Jun 2024 — Oct 2025",
    points: [
      "Scaled UPIMS and TPIMS, enterprise platforms for GAIL and BPCL serving thousands of daily users.",
      "Reduced API latency by ~40% with Redis caching and query tuning.",
      "Designed RAG-based search for contextual retrieval across distributed datasets.",
    ],
    tags: ["RAG", "Node.js", "AWS", "Redis"],
  },
  {
    role: "Software Engineer",
    company: "FOXENA Corporation",
    location: "Bengaluru, India",
    period: "May 2023 — Jun 2024",
    points: [
      "Built the Ultraviolette booking platform, holding 99.9% uptime across thousands of concurrent users.",
      "Improved page load by ~40% with SSR, code splitting and rendering optimisations.",
      "Cut post-release defects by 30% through Jest testing and structured code reviews.",
    ],
    tags: ["Next.js", "PostgreSQL", "AWS Lambda"],
  },
  {
    role: "Software Engineer",
    company: "Lifesignals",
    location: "Bengaluru, India",
    period: "Jun 2022 — May 2023",
    points: [
      "Designed REST APIs on an MVC architecture, documented with Swagger.",
      "Set up CI pipelines that enforce 90% code coverage, secret detection and dependency scanning.",
    ],
    tags: ["REST", "CI/CD", "AppSec"],
  },
];

export const skillGroups = [
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Python"] },
  { title: "AI & Agents", skills: ["Agentic AI", "LLM orchestration", "RAG", "MCP", "Pinecone"] },
  { title: "Backend", skills: ["Node.js", "NestJS", "FastAPI", "REST", "Microservices", "Event-driven"] },
  { title: "Cloud & DevOps", skills: ["AWS (EC2, S3, RDS, Lambda)", "Docker", "CI/CD", "GitHub Actions"] },
  { title: "Data", skills: ["PostgreSQL", "MySQL", "MSSQL", "MongoDB", "Redis", "Vector DBs"] },
  { title: "Frontend", skills: ["React", "Next.js", "SSR & performance", "Tailwind CSS"] },
  { title: "Core CS", skills: ["Data structures & algorithms", "System design (HLD / LLD)", "Testing"] },
];

export const featured = {
  name: "TechOrbitInd",
  role: "Creator",
  tagline: "A structured learning platform for software engineers.",
  blurb:
    "Step-by-step notes, diagrams and hand-picked videos covering Full Stack, AI, Cloud, System Design and DSA, organised so learners always know what to study next.",
  image: "/images/techorbit.jpg",
  link: "https://techorbitind.in/",
  metrics: [
    { value: "5", label: "Tracks" },
    { value: "507", label: "Topics" },
    { value: "125", label: "AI topics" },
  ],
  tracks: ["Full Stack", "AI & Agents", "System Design", "Cloud", "DSA"],
};

export const projects = [
  {
    title: "Ultraviolette F77",
    blurb: "Booking platform for an electric performance motorcycle. SSR on AWS at 99.9% uptime.",
    image: "/images/uv.jpg",
    link: "https://www.ultraviolette.com/",
    tags: ["Next.js", "Node.js", "AWS"],
  },
  {
    title: "Sunonix",
    blurb: "Product and marketing site with a fast, responsive React frontend.",
    image: "/images/sunonix.jpg",
    link: "https://sunonix.com/",
    tags: ["React"],
  },
  {
    title: "The Ceyone",
    blurb: "Brand website focused on performance and clean content delivery.",
    image: "/images/ceyone.jpg",
    link: "https://beta.theceyone.com/",
    tags: ["Next.js"],
  },
];

export const education = {
  degree: "B.Tech",
  school: "Feroze Gandhi Institute of Engineering & Technology",
  period: "2017 — 2021",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
