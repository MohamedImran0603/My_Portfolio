/**
 * Single source of truth for every piece of content on the site.
 * Everything here comes from the profile supplied by Mohamed Imran.
 * Fields set to `null` are intentionally empty — the UI hides them rather than inventing data.
 */

export type TechId =
  | "python" | "java" | "javascript" | "typescript" | "dart" | "php" | "html5" | "css3"
  | "react" | "nodejs" | "laravel" | "flutter" | "bootstrap" | "tailwindcss" | "tensorflow"
  | "pytorch" | "scikitlearn" | "pandas" | "numpy" | "mysql" | "firebase" | "git" | "github"
  | "vscode" | "googlecloud" | "jupyter" | "googlecolab" | "expo" | "reactnative";

export interface Tech {
  id: TechId;
  name: string;
}

export const TECH: Record<TechId, Tech> = {
  python: { id: "python", name: "Python" },
  java: { id: "java", name: "Java" },
  javascript: { id: "javascript", name: "JavaScript" },
  typescript: { id: "typescript", name: "TypeScript" },
  dart: { id: "dart", name: "Dart" },
  php: { id: "php", name: "PHP" },
  html5: { id: "html5", name: "HTML5" },
  css3: { id: "css3", name: "CSS3" },
  react: { id: "react", name: "React.js" },
  reactnative: { id: "reactnative", name: "React Native" },
  nodejs: { id: "nodejs", name: "Node.js" },
  laravel: { id: "laravel", name: "Laravel" },
  flutter: { id: "flutter", name: "Flutter" },
  bootstrap: { id: "bootstrap", name: "Bootstrap" },
  tailwindcss: { id: "tailwindcss", name: "Tailwind CSS" },
  tensorflow: { id: "tensorflow", name: "TensorFlow" },
  pytorch: { id: "pytorch", name: "PyTorch" },
  scikitlearn: { id: "scikitlearn", name: "Scikit-learn" },
  pandas: { id: "pandas", name: "Pandas" },
  numpy: { id: "numpy", name: "NumPy" },
  mysql: { id: "mysql", name: "MySQL" },
  firebase: { id: "firebase", name: "Firebase" },
  git: { id: "git", name: "Git" },
  github: { id: "github", name: "GitHub" },
  vscode: { id: "vscode", name: "VS Code" },
  googlecloud: { id: "googlecloud", name: "Google Cloud" },
  jupyter: { id: "jupyter", name: "Jupyter" },
  googlecolab: { id: "googlecolab", name: "Google Colab" },
  expo: { id: "expo", name: "Expo" },
};

export const profile = {
  name: "Mohamed Imran",
  fullName: "M. I. Mohamed Imran",
  initials: "MI",
  title: "Software Engineer",
  roles: ["Full Stack Developer", "AI & Machine Learning Enthusiast"],
  headline: "Building modern software solutions with code, creativity, and intelligent technology.",
  tagline: "Building impactful software through engineering, innovation, and intelligent technology.",
  location: "Sri Lanka",
  /** Set to your professional email to show it on the site and enable mailto links. */
  email: null as string | null,
  /** Background-removed cutout (transparent WebP) shown over the About portrait backdrop. */
  photo: "/images/profile-photo.webp" as string | null,
  /** Optional CV, e.g. "/cv/Mohamed-Imran-CV.pdf" placed in /public. */
  cv: null as string | null,
  socials: {
    github: "https://github.com/MohamedImran0603",
    linkedin: "https://www.linkedin.com/in/mohamed-imran0603/",
  },
  intro:
    "Software Engineer and Computer Science undergraduate passionate about developing innovative, reliable, and user-friendly software — with a growing focus on Artificial Intelligence and Machine Learning.",
};

export const about = {
  lead:
    "I specialize in full-stack web development, with practical experience across frontend, backend, mobile applications, database integration, and software testing.",
  beats: [
    {
      label: "Background",
      text:
        "My journey began with an interest in programming and grew into frontend and backend development, database systems, mobile applications, and artificial intelligence. As a Computer Science undergraduate at South Eastern University of Sri Lanka, I keep strengthening both theory and practice through projects, internships, and research activities.",
    },
    {
      label: "Philosophy",
      text:
        "Software engineering is more than writing code. It is about understanding problems, designing effective solutions, building reliable systems, and continuously improving quality. I value clean code, maintainable architecture, collaboration, and technology built with a clear purpose.",
    },
    {
      label: "Mission",
      text:
        "To develop innovative software that combines modern engineering with emerging technologies like AI and Machine Learning — intelligent applications and scalable systems that address real-world challenges.",
    },
  ],
  lifecycle: [
    "Understanding requirements",
    "Designing solutions",
    "Developing applications",
    "Integrating databases",
    "Testing & debugging",
    "Improving system quality",
  ],
  strengths: [
    "Problem-solving mindset",
    "Commitment to software quality",
    "Teamwork & collaboration",
    "Leadership & coordination",
    "Continuous self-learning",
    "Adaptability to new technologies",
  ],
};

export interface SkillGroup {
  id: string;
  title: string;
  tech: TechId[];
  extras: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    tech: ["python", "java", "javascript", "typescript", "dart", "php", "html5", "css3"],
    extras: [],
  },
  {
    id: "frontend",
    title: "Frontend",
    tech: ["react", "javascript", "html5", "css3", "bootstrap", "tailwindcss"],
    extras: ["Responsive Web Design", "UI Development", "ES6+"],
  },
  {
    id: "backend",
    title: "Backend",
    tech: ["nodejs", "php", "laravel"],
    extras: ["REST API Development", "Server-Side Programming"],
  },
  {
    id: "mobile",
    title: "Mobile",
    tech: ["reactnative", "expo", "typescript", "flutter", "dart"],
    extras: ["Cross-Platform Development"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    tech: ["python", "tensorflow", "pytorch", "scikitlearn", "pandas", "numpy"],
    extras: ["Machine Learning", "Deep Learning", "Data Analysis", "AI-Powered Apps"],
  },
  {
    id: "data",
    title: "Databases",
    tech: ["mysql", "firebase"],
    extras: ["Cloud Firestore", "SQL", "Database Design", "Database Integration"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    tech: ["git", "github", "vscode", "googlecolab", "jupyter", "googlecloud", "firebase"],
    extras: ["XAMPP"],
  },
];

export const engineeringPractices = [
  "Full Stack Development",
  "Software Testing",
  "Debugging & Error Investigation",
  "Version Control",
  "Database Migration Testing",
  "API Integration",
  "Application Deployment",
  "Team Collaboration",
];

export interface Experience {
  role: string;
  org: string;
  period: string | null;
  summary: string;
  points: string[];
  tech: string[];
  takeaway: string;
}

export const experience: Experience[] = [
  {
    role: "Software Development Intern",
    org: "Neirah Tech Solution",
    period: null,
    summary:
      "Working on real-world software projects involving CMS platforms, student management systems, and database-related functionality.",
    points: [
      "Set up local development environments and reviewed project documentation to understand existing application architecture",
      "Connected and tested databases, and tested database migrations",
      "Identified frontend and backend errors and investigated production-related issues",
      "Prepared structured bug reports and recorded test cases and test data",
      "Worked with Git and GitHub, collaborating with the team to improve software quality",
    ],
    tech: ["Git", "GitHub", "JavaScript", "React", "Node.js", "Databases"],
    takeaway:
      "Practical understanding of development workflows, production environments, debugging processes, and why reliable systems matter.",
  },
  {
    role: "Frontend Development Intern",
    org: "Syntecxhub",
    period: "Apr 2026 · 1 month",
    summary:
      "A one-month frontend development internship with practical exposure to web application interfaces and professional development workflows.",
    points: [
      "Strengthened understanding of web application interfaces",
      "Worked within professional development workflows and practices",
      "Improved frontend development skills with real industry exposure",
    ],
    tech: ["Frontend Development"],
    takeaway: "Valuable industry exposure and sharper frontend craft.",
  },
];

export type ProjectKind = "web" | "mobile" | "system";

export interface Project {
  slug: string;
  index: string;
  title: string;
  kind: ProjectKind;
  /** Only statuses stated in the profile. `null` = not shown. */
  status: string | null;
  context: string | null;
  short: string;
  description: string[];
  listTitle: string;
  list: string[];
  tech: string[];
  github: string | null;
  live: string | null;
  /** Path to a real screenshot in /public; `null` renders a designed cover instead. */
  image: string | null;
}

export const projects: Project[] = [
  {
    slug: "subject-registration-system",
    index: "01",
    title: "Subject Registration System",
    kind: "web",
    status: null,
    context: "Web Application",
    short: "A web platform for student subject registration and academic registration management.",
    description: [
      "A web-based subject registration system developed to support student subject registration and academic management.",
      "It provides a structured platform for students to register subjects and manage academic registration-related information.",
    ],
    listTitle: "Key features",
    list: [
      "Student subject registration",
      "Web-based user interface",
      "Backend processing",
      "Database integration",
      "Academic registration management",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL", "Firebase"],
    github: "https://github.com/MohamedImran0603/subject_Registration-SEUSL-version_0",
    live: null,
    image: null,
  },
  {
    slug: "offers-mobile-app",
    index: "02",
    title: "Offers Mobile Application",
    kind: "mobile",
    status: "Concept",
    context: "Mobile · AI",
    short:
      "A multilingual mobile app concept for discovering offers and deals, with AI-powered camera search.",
    description: [
      "A mobile application concept designed to help users discover offers, promotions, and useful deals through a convenient mobile platform.",
      "It focuses on an accessible, user-friendly experience with multilingual support and AI-powered functionality — exploring how mobile development and artificial intelligence can combine into a useful everyday application.",
    ],
    listTitle: "Planned features",
    list: [
      "Offer discovery",
      "Multilingual interface — English, Sinhala & Tamil",
      "Sri Lankan currency support",
      "AI-powered camera search",
      "Firebase backend integration",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "Google Cloud Platform"],
    github: null,
    live: null,
    image: null,
  },
  {
    slug: "mindvibe",
    index: "03",
    title: "MindVibe",
    kind: "mobile",
    status: null,
    context: "Mobile Application",
    short: "A cross-platform mobile application built with React Native, Expo, and Firebase.",
    description: [
      "MindVibe is a mobile application project developed using React Native and Expo, using Firebase for backend-related services and application integration.",
      "It represents hands-on experience in cross-platform mobile development with modern mobile tooling.",
    ],
    listTitle: "Highlights",
    list: [
      "Cross-platform mobile development",
      "Firebase backend services & integration",
      "Modern Expo-based tooling",
    ],
    tech: ["React Native", "Expo", "Firebase"],
    github: null,
    live: null,
    image: null,
  },
  {
    slug: "cms-saas-portal",
    index: "04",
    title: "CMS SaaS Portal",
    kind: "system",
    status: "Internship project",
    context: "Production System",
    short:
      "A Content Management System SaaS platform — testing, debugging, and database investigation on a live product.",
    description: [
      "A Content Management System Software-as-a-Service platform involving real-world application development, testing, debugging, and database investigation.",
      "It provided practical experience with an existing software system and the challenges of maintaining and improving production applications.",
    ],
    listTitle: "My contributions",
    list: [
      "Set up the local development environment and reviewed documentation",
      "Connected the database and investigated application errors",
      "Identified frontend and backend issues",
      "Tested production-related functionality",
      "Investigated database migration problems",
      "Prepared bug reports and recorded test data",
    ],
    tech: ["JavaScript", "React", "Node.js", "Databases"],
    github: null,
    live: null,
    image: null,
  },
  {
    slug: "student-management-system",
    index: "05",
    title: "Student Management System",
    kind: "system",
    status: "Internship project",
    context: "Production System",
    short:
      "Application development, debugging, and testing on a student management platform.",
    description: [
      "A student management system project involving application development, debugging, and software testing.",
      "It deepened my understanding of software debugging, collaborative development, and maintaining existing applications.",
    ],
    listTitle: "My contributions",
    list: [
      "Investigated application errors and tested system functionality",
      "Identified backend issues",
      "Worked with database-related functionality",
      "Managed Git branches with Git and GitHub",
      "Supported application maintenance",
    ],
    tech: ["JavaScript", "Node.js", "Databases", "Git"],
    github: null,
    live: null,
    image: null,
  },
];

export const education = {
  degree: "Bachelor of Science Honours in Computer Science",
  institution: "South Eastern University of Sri Lanka",
  short: "SEUSL",
  faculty: "Faculty of Applied Sciences",
  department: "Department of Computer Science",
  location: "Sammanthurai, Sri Lanka",
  /** Not provided yet — e.g. "2022 — Present". */
  period: null as string | null,
  status: "Currently pursuing",
  summary:
    "A strong foundation in computer science concepts, programming, software engineering, algorithms, databases, and emerging technologies — applied to practical software projects and research, particularly in AI and Machine Learning.",
  focus: ["Programming", "Software Engineering", "Algorithms", "Databases", "Emerging Technologies"],
};

export interface Certification {
  title: string;
  issuer: string | null;
  date: string | null;
  note: string | null;
  verifyUrl: string | null;
  image: string | null;
}

export const certifications: Certification[] = [
  {
    title: "Python Programming",
    issuer: "University of Michigan · Coursera",
    date: null,
    note: null,
    verifyUrl: null,
    image: null,
  },
  {
    title: "Google AI Essentials",
    issuer: "Google",
    date: null,
    note: null,
    verifyUrl: null,
    image: null,
  },
  {
    title: "AI Fundamentals",
    issuer: "LEARN — Lanka Education and Research Network",
    date: null,
    note: "Funded by AVPN through the AI Opportunity Fund: Asia Pacific, supported by Google.org and the Asian Development Bank.",
    verifyUrl: null,
    image: null,
  },
  {
    title: "AI Fluency for Students",
    issuer: null,
    date: null,
    note: "Completed with 100% completion.",
    verifyUrl: null,
    image: null,
  },
  {
    title: "Claude 101",
    issuer: null,
    date: "June 2026",
    note: null,
    verifyUrl: null,
    image: null,
  },
  {
    title: "AWS Student Builder Kickoff",
    issuer: "AWS",
    date: null,
    note: "Participated in the learning program.",
    verifyUrl: null,
    image: null,
  },
];

export const memberships = [
  { title: "IEEE Student Member", org: "IEEE", date: "2025" },
  { title: "Student Member", org: "Computer Society of Sri Lanka (CSSL)", date: null },
];

export const leadership = {
  highlight: {
    role: "Chief Organizer",
    org: "IEEE Computer Society — SEUSL",
    period: "2025/26",
    text: "Contributing to IEEE Computer Society student activities and technical initiatives.",
  },
  roles: [
    {
      org: "Computer Science Society — SEUSL",
      text: "Student leadership, technical event coordination, committee activities, and initiatives supporting the Computer Science student community.",
    },
    {
      org: "IEEE Computer Society — SEUSL",
      text: "Technical event planning, student engagement, and activities promoting technology and professional development.",
    },
  ],
  namedEvents: ["AGNI Code 1.0", "AGNI Quiz 1.0", "ROBO IOTRON 1.0"],
  activities: [
    "AI workshops",
    "Programming competitions",
    "Hackathon activities",
    "Technical seminars",
    "Student welcome programs",
    "Technology student initiatives",
  ],
  growth: ["Leadership", "Teamwork", "Communication", "Event coordination"],
};

export interface ResearchNode {
  id: string;
  label: string;
  detail: string;
  /** Normalised position for the neural-graph layout. */
  pos: [number, number, number];
  links: string[];
}

export const research = {
  intro:
    "I have a strong interest in research and innovation in Artificial Intelligence and Machine Learning — especially how AI can improve learning for Sri Lankan school students.",
  nodes: [
    { id: "edu", label: "AI in Education", detail: "AI-assisted learning, personalised experiences, and intelligent recommendations for Sri Lankan school students.", pos: [0, 0, 0], links: ["llm", "nlp", "analytics", "assess", "ml"] },
    { id: "ml", label: "Machine Learning", detail: "Core methods for building systems that learn from data.", pos: [-1.6, 0.9, 0.3], links: ["dl", "ds"] },
    { id: "dl", label: "Deep Learning", detail: "Neural architectures powering modern perception and language models.", pos: [-1.9, -0.5, -0.4], links: ["llm", "mm"] },
    { id: "llm", label: "Large Language Models", detail: "Language models as the foundation for assistive and conversational tools.", pos: [0.3, 1.5, -0.5], links: ["agents", "nlp"] },
    { id: "nlp", label: "NLP", detail: "Natural language processing — including multilingual Sinhala, Tamil, and English.", pos: [1.5, 0.8, 0.5], links: ["mm"] },
    { id: "mm", label: "Multimodal AI", detail: "Models that combine text, images, and other signals.", pos: [-0.7, -1.4, 0.6], links: [] },
    { id: "agents", label: "Multi-Agent Systems", detail: "Cooperating AI agents that plan and act together.", pos: [1.8, -0.4, -0.6], links: [] },
    { id: "ds", label: "Data Science", detail: "Data science and analytics to turn raw data into insight.", pos: [-0.5, 0.1, -1.6], links: ["analytics"] },
    { id: "analytics", label: "Learning Analytics", detail: "Student performance analysis and personalised learning systems.", pos: [0.9, -1.3, -0.2], links: ["assess"] },
    { id: "assess", label: "AI Assessment", detail: "AI-based student and educational assessment.", pos: [1.0, 0.2, 1.5], links: [] },
  ] as ResearchNode[],
  educationFocus: [
    "AI-assisted learning systems",
    "Personalized educational experiences",
    "Multilingual educational AI",
    "Student performance analysis",
    "Practical skill development",
    "Intelligent learning recommendations",
    "AI-based educational assessment",
  ],
  languages: ["Sinhala", "Tamil", "English"],
};

export const careerInterests = [
  "Software Engineering",
  "Full Stack Development",
  "Frontend Development",
  "Backend Development",
  "Mobile Development",
  "AI Engineering",
  "ML Engineering",
  "Data Science",
  "Data Analytics",
  "Quality Assurance",
  "System Analysis",
  "AI Research",
];

export const contact = {
  heading: "Let's build something meaningful together.",
  text:
    "I'm always interested in connecting with developers, researchers, technology enthusiasts, and organizations working on innovative projects — and I welcome opportunities for collaboration, software development, research, and professional growth.",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
] as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
