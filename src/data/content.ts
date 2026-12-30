// TODO(David): replace these placeholder links
export const LINKS = {
  github: "https://github.com/DeReals",
  linkedin: "https://linkedin.com/in/david-ogunbanjo",
  email: "davidogunbanjo15@gmail.com",
  siteUrl: "https://davidogunbanjo.com",
  portfolioRepo: null,
};

export interface Project {
  title: string;
  kicker: string;
  bullets: string[];
  chips: string[];
  demoUrl: string | null;
  repoUrl: string | null;
  palette: string;
  repoName: string;
}

export const site = {
  name: "David Ogunbanjo",
  location: "Baltimore, MD",
  status: "Open to Summer 2027 internships & new grad roles",
  headline: "I build full-stack products & applied ML systems.",
  bio: "Computer Science @ Loyola University Maryland, Class of 2027. I ship production web apps with TypeScript, React, Next.js, and PostgreSQL — and train ML models: my CNN research hit 92% detection accuracy. Hauber Research Fellow · CompTIA A+ certified.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 92, suffix: "%", label: "CNN detection accuracy" },
  { value: 3000, suffix: "+", label: "users supported" },
  { value: 40, suffix: "%", label: "workflow efficiency gains" },
  { value: 50, suffix: "+", label: "club members led" },
];

export const projects: Project[] = [
  {
    title: "Ledger",
    kicker: "Flagship · In development",
    bullets: [
      "Full-stack finance platform built solo: PostgreSQL schema design, Supabase JWT authentication with row-level security, and a dashboard-driven React frontend for accounts, transactions, and savings goals.",
      "Interactive spending and cash-flow visualizations with Recharts, plus budgeting tools and a transaction tracker over a secure, authenticated data layer.",
    ],
    chips: ["Next.js", "TypeScript", "React", "PostgreSQL", "Supabase", "Recharts"],
    demoUrl: null,
    repoUrl: null,
    palette: "linear-gradient(135deg, #102235 0%, #0D1526 55%, #64FFDA 150%)",
    repoName: "ledger",
  },
  {
    title: "Pothole Detection System",
    kicker: "Applied ML Research · Hauber Fellowship",
    bullets: [
      "Trained a CNN on 5,000 labeled roadway images to detect potholes, reaching 92% accuracy; findings prepared for peer-reviewed publication.",
      "Cut training time 25% by optimizing the preprocessing pipeline with OpenCV and Roboflow.",
      "Built the end-to-end pipeline in Python + TensorFlow: ingestion → training → evaluation (precision, recall, F1).",
    ],
    chips: ["Python", "TensorFlow", "CNN", "OpenCV", "Roboflow"],
    demoUrl: null,
    repoUrl: null,
    palette: "linear-gradient(135deg, #17142F 0%, #0D1526 58%, #818CF8 145%)",
    repoName: "pothole-cnn",
  },
  {
    title: "CompTIA Security+ Study Platform",
    kicker: "Full app · Live",
    bullets: [
      "Interactive Security+ study app: flashcards, domain-by-domain quizzes, and a timed practice-exam engine covering every exam domain.",
      "Persistent progress tracking via localStorage — resume exactly where you left off, no account needed.",
    ],
    chips: ["React", "JavaScript", "CSS", "localStorage"],
    demoUrl: null,
    repoUrl: null,
    palette: "linear-gradient(135deg, #102A29 0%, #0D1526 58%, #64FFDA 145%)",
    repoName: "security-plus",
  },
];

export const moreProjects: Project[] = [
  {
    title: "YOUR PROJECT",
    kicker: "Placeholder · Add project",
    bullets: [
      "Add a short, outcome-focused description of what this project does and the problem it solves.",
      "Replace this card with a real project, demo, repository, screenshot, and metrics.",
    ],
    chips: ["Technology", "Technology", "Technology"],
    demoUrl: null,
    repoUrl: null,
    palette: "linear-gradient(135deg, #171717 0%, #141414 60%, #3B82F6 150%)",
    repoName: "your-project",
  },
];

export const experience = [
  {
    role: "Hauber Research Fellow — AI/ML",
    org: "Loyola University Maryland",
    date: "May 2025 – Aug 2025",
    tag: "Research",
    bullets: [
      "Designed and trained CNN models for pothole detection — 92% accuracy on a 5,000-image labeled dataset.",
      "Built the end-to-end ML pipeline (ingestion, training, evaluation) in Python + TensorFlow; prepared precision/recall/F1 findings for peer-reviewed publication.",
    ],
  },
  {
    role: "IT Technical Services Assistant",
    org: "Loyola University Maryland",
    date: "May 2024 – Present",
    bullets: [
      "Provisioned OS and enterprise software across 90% of campus devices, supporting 3,000+ users.",
      "Cut average ticket resolution time 20% through systematic documentation.",
    ],
  },
  {
    role: "Technical Coordinator",
    org: "Carroll County Government",
    date: "Jun 2023 – May 2024",
    bullets: [
      "Architected a Power Apps solution automating temperature-tracking workflows — 40% team efficiency gain.",
      "Eliminated redundant data entry across 3 departments via SharePoint and Excel optimization.",
    ],
  },
  {
    role: "Information Technology Intern",
    org: "Carroll County Government",
    date: "Jun 2023 – Aug 2023",
    bullets: [
      "Developed a Power Apps data-tracking application serving 20+ daily users.",
      "Launched a SharePoint intranet that cut document retrieval time 35% for 50+ employees.",
    ],
  },
];

export const skills = [
  { title: "Languages", items: ["Java", "Python", "C/C++", "TypeScript", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Material-UI", "Recharts"] },
  { title: "Backend & Data", items: ["Node.js", "Flask", "FastAPI", "PostgreSQL", "Supabase"] },
  { title: "ML & Analytics", items: ["TensorFlow", "pandas", "NumPy", "OpenCV", "Roboflow"] },
  { title: "DevOps & Tools", items: ["Git", "Docker", "Linux", "CI/CD", "Vercel", "Netlify"] },
  { title: "Practices", items: ["OOP", "Data Structures & Algorithms", "REST APIs", "Agile"] },
];

export const education = [
  {
    title: "Education",
    lines: ["BS Computer Science", "Loyola University Maryland — Expected May 2027"],
    detail: ["Presidential Scholarship", "Hyman Science Scholar", "Haig Scholar", "Hauber Research Fellow"],
  },
  {
    title: "Certifications",
    lines: ["CompTIA A+ (certified)", "CompTIA Network+ (in progress)", "CompTIA Security+ (in progress)"],
  },
  {
    title: "Leadership",
    lines: [
      "Co-President, ACM & Cybersecurity Club — lead 50+ members, organize 10+ technical workshops and hackathons per semester, grew membership 30% year-over-year.",
      "Vice President, Robotics Club — coordinate cross-functional project teams and STEM outreach partnerships.",
    ],
  },
];
