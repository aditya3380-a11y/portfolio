export type AchievementBadge = "Won" | "Selected" | "Participated" | "Completed" | "Project";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tech: string[];
  accentColor: string;
  accentGlow: string;
  role: string;
  status: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface AchievementItem {
  id: string;
  badge: AchievementBadge;
  title: string;
  summary: string;
  meta: string;
  linkedProjectId?: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

// Optional WebGL scene asset paths; the current hero uses a CSS data cube.
export const HERO_IMAGE_URL = "/images/hero-portrait-placeholder.svg";
export const HERO_FALLBACK_IMAGE_URL = "/images/hero-portrait-placeholder.svg";
export const HERO_DEPTH_URL = "/images/hero-portrait-depth.svg";

// TODO(aditya): Optional 3D stylized bust upgrade. Set to "/models/hero.glb" once added to public/models/.
export const HERO_MODEL_URL: string | null = null;

// TODO(aditya): Add public/resume.pdf and set to "/resume.pdf" to reveal the Resume button.
export const RESUME_URL: string | null = null;

export const SITE = {
  meta: {
    title: "Aditya Pandey — CS & Data Science Portfolio",
    description:
      "Portfolio of Aditya Pandey, a first-year B.Tech CSE (Data Science) student at GTBIT, GGSIPU exploring AI, software engineering, data analysis, and creative web technology.",
    url: "https://adityapandey.dev", // TODO(aditya): Update with your final deployed domain
    author: "Aditya Pandey",
  },
  nav: [
    { label: "ABOUT", href: "#about", id: "about" },
    { label: "WORK", href: "#work", id: "work" },
    { label: "SKILLS", href: "#stack", id: "stack" },
    { label: "EXPERIENCE", href: "#experience", id: "experience" },
    { label: "AWARDS", href: "#awards", id: "awards" },
    { label: "PEOPLE", href: "#people", id: "people" },
    { label: "INTERESTS", href: "#interests", id: "interests" },
    { label: "SUMMARY", href: "#summary", id: "summary" },
    { label: "CONTACT", href: "#contact", id: "contact" },
  ] as const,
  hero: {
    titlePrimary: "Student developer.",
    titleAccent: "Building with data & AI.",
    brandMark: "ADITYA PANDEY",
    taglinePrimary:
      "I’m a first-year B.Tech CSE (Data Science) student at GTBIT, GGSIPU.",
    taglineSecondary:
      "I’m learning by turning ideas into practical software projects.",
    primaryCta: { label: "CONTACT ME", href: "#contact" },
    secondaryCta: { label: "VIEW WORK", href: "#work" },
  },
  about: {
    heading: "Beyond The Code.",
    brandTag: "ADITYA PANDEY • GTBIT, GGSIPU",
    paragraphs: [
      "I'm Aditya Pandey, a first-year Computer Science and Data Science student at GTBIT.",
      "I believe the best way to understand technology is to build with it.",
      "From experimenting with Python and data analysis to developing AI-powered applications, I enjoy exploring ideas and turning them into working projects.",
      "I'm currently strengthening my programming fundamentals, exploring machine learning, and participating in collaborative technology projects and hackathons.",
    ],
    currentlyTitle: "CURRENTLY",
    currently: [
      "Strengthening C++ and DSA",
      "Exploring machine learning",
      "Exploring AI agents",
      "Building projects and joining hackathons",
    ],
  },
  projects: [
    {
      id: "smriti-saarthi",
      index: "01",
      title: "Smriti Saarthi",
      subtitle: "AI & Cognitive Care",
      description:
        "An AI-assisted cognitive engagement and memory-support application.",
      features: [
        "Cognitive memory games",
        "Difficulty-based progression",
        "Patient and caregiver interaction",
        "Medicine reminders",
        "SOS functionality",
        "Progress reports",
      ],
      tech: [
        "Python",
        "FastAPI",
        "SQLite",
        "Gemini API",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      accentColor: "#b7f36a",
      accentGlow: "rgba(183, 243, 106, 0.2)",
      role: "Developer & Builder",
      status: "Working Application",
      // TODO(aditya): Provide GitHub repository URL for Smriti Saarthi
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "dataprobe",
      index: "02",
      title: "DataProbe",
      subtitle: "Data Quality & Anomaly Detection",
      description: "A CSV data-quality and anomaly detection project.",
      features: [
        "Duplicate detection",
        "Statistical anomaly detection",
        "Suspicious record identification",
        "Data analysis",
        "Human-readable reports",
      ],
      tech: ["Python", "NumPy", "Pandas", "Scikit-learn"],
      accentColor: "#ff8a3d",
      accentGlow: "rgba(255, 138, 61, 0.2)",
      role: "Developer & Data Analyst",
      status: "Completed Project",
      // TODO(aditya): Provide GitHub repository URL for DataProbe
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: "omnicalc-pro",
      index: "03",
      title: "OmniCalc Pro",
      subtitle: "Interactive Web Utility",
      description: "An interactive calculator application.",
      features: [
        "Expression evaluation",
        "Input validation",
        "Error handling",
        "Responsive interface",
      ],
      tech: ["React", "JavaScript", "CSS"],
      accentColor: "#f4f4ed",
      accentGlow: "rgba(244, 244, 237, 0.16)",
      role: "Frontend Developer",
      status: "Open Source on GitHub",
      githubUrl: "https://github.com/aditya3380-a11y/omnicalc-pro",
      liveUrl: null,
    },
  ] satisfies ProjectItem[],
  achievements: [
    {
      id: "null-pointers",
      badge: "Won",
      title: "NULL POINTERS",
      summary: "Internal hackathon winning team.",
      meta: "GTBIT • Hackathon",
    },
    {
      id: "sih-2026",
      badge: "Participated",
      title: "Smart India Hackathon 2026",
      summary: "Project participation in national innovation challenge.",
      meta: "National Level",
    },
    {
      id: "smriti-saarthi-entry",
      badge: "Project",
      title: "Smriti Saarthi",
      summary:
        "Built an AI-assisted cognitive engagement and memory-support application.",
      meta: "Featured Project",
      linkedProjectId: "smriti-saarthi",
    },
    {
      id: "gdg-on-campus",
      badge: "Selected",
      title: "GDG on Campus",
      summary: "Member of the App Development and AI/ML communities.",
      meta: "GTBIT • GDG on Campus",
    },
    {
      id: "ds-track",
      badge: "Selected",
      title: "Data Science Track",
      summary: "Data Science track selection.",
      meta: "Academic & Technical Track",
    },
    {
      id: "gcp-badges",
      badge: "Completed",
      title: "Google Cloud Learn with Communities",
      summary: "10 badges completed across cloud fundamentals and applied labs.",
      meta: "10 Skill Badges",
    },
    {
      id: "campus-innovation",
      badge: "Participated",
      title: "Campus Innovation & Technology Activities",
      summary:
        "Active participation in college innovation workshops, technical sessions, and collaborative events.",
      meta: "GTBIT Campus",
    },
    // TODO(aditya): Unconfirmed additional items omitted from rendered UI until confirmed:
    // - HackSprint: 6-hour offline hackathon at GTBIT, 17 Oct 2026 (Participated)
    // - IIC@GTBIT: Innovation Day Quiz, AI Tools & Emerging Technologies expert session,
    //   Ideation & Innovation workshop, Slogan Writing Competition (Participated)
    // - Google x Unstop workshop on speech and language APIs (Completed / Participated)
    // - AWS Student AI Bootcamp: spec-driven development with Kiro (Participated)
    // - Google Cloud Advent of Agents 2026 (In progress)
    // - GeeksforGeeks 21-day POTD challenge (In progress)
  ] satisfies AchievementItem[],
  techStack: [
    {
      category: "Languages",
      items: ["C", "C++", "Python", "JavaScript"],
    },
    {
      category: "Frontend",
      items: ["HTML", "CSS", "React"],
    },
    {
      category: "Backend & Storage",
      items: ["FastAPI", "SQLite"],
    },
    {
      category: "Data Science & AI",
      items: [
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Gemini API",
        "Anomaly Detection",
        "Data Analysis",
      ],
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Google Cloud"],
    },
    {
      category: "Learning Now",
      items: [
        "Machine Learning",
        "AI Agents",
        "Data Structures & Algorithms",
        "Spec-Driven Development (Kiro)",
      ],
    },
  ] satisfies TechGroup[],
  contact: {
    heading: "Every Great Journey Starts With a Connection.",
    supporting:
      "Have an idea, an opportunity, or something interesting to build? Let's connect.",
    email: "officialaditya3380@gmail.com",
    ctaLabel: "SEND EMAIL",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/aditya3380-a11y",
        handle: "aditya3380-a11y",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aditya-pandey-a80619426",
        handle: "aditya-pandey",
      },
      {
        label: "LeetCode",
        href: "https://leetcode.com/u/Aditya_1909/",
        handle: "Aditya_1909",
      },
      {
        label: "Email",
        href: "mailto:officialaditya3380@gmail.com",
        handle: "officialaditya3380@gmail.com",
      },
    ],
  },
  footer: {
    name: "Aditya Pandey",
    brandMark: "PANDEY",
    year: 2026,
    note: "B.Tech CSE (Data Science) • GTBIT, GGSIPU",
  },
} as const;
