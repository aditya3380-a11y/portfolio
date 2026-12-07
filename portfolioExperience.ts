import {
  siC,
  siCplusplus,
  siCss,
  siFastapi,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siNumpy,
  siPandas,
  siPython,
  siReact,
  siScikitlearn,
  siSqlite,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import type { ProjectItem } from "./site";

export type ProjectId = ProjectItem["id"];

export interface JourneyStage {
  number: string;
  title: string;
  description: string;
}

export interface ProjectJourney {
  projectId: ProjectId;
  stages: JourneyStage[];
}

export const PROJECT_JOURNEYS: ProjectJourney[] = [
  {
    projectId: "smriti-saarthi",
    stages: [
      {
        number: "01",
        title: "IDEA & PROBLEM IDENTIFICATION",
        description:
          "Understanding the challenges faced by people experiencing memory-related difficulties.",
      },
      {
        number: "02",
        title: "RESEARCH & PLANNING",
        description:
          "Planning a cognitive engagement and caregiver-support application.",
      },
      {
        number: "03",
        title: "BACKEND ARCHITECTURE",
        description: "Designing the backend using FastAPI and SQLite.",
      },
      {
        number: "04",
        title: "COGNITIVE GAME DEVELOPMENT",
        description:
          "Building cognitive games that support engaging, adaptive practice.",
      },
      {
        number: "05",
        title: "GEMINI API INTEGRATION",
        description:
          "Integrating Gemini API for adaptive cognitive game experiences.",
      },
      {
        number: "06",
        title: "CAREGIVER & PATIENT FEATURES",
        description:
          "Connecting caregiver and patient interactions with medicine reminders and SOS functionality.",
      },
      {
        number: "07",
        title: "APPLICATION INTEGRATION",
        description:
          "Bringing the application components together into a working project.",
      },
    ],
  },
  {
    projectId: "dataprobe",
    stages: [
      {
        number: "01",
        title: "PROBLEM IDENTIFICATION",
        description:
          "Understanding the problem of unreliable and inconsistent CSV records.",
      },
      {
        number: "02",
        title: "DATASET EXPLORATION",
        description: "Exploring datasets using NumPy and Pandas.",
      },
      {
        number: "03",
        title: "DATA PREPROCESSING",
        description:
          "Preparing CSV records so they can be inspected consistently.",
      },
      {
        number: "04",
        title: "DUPLICATE DETECTION",
        description:
          "Identifying repeated records in CSV data for closer review.",
      },
      {
        number: "05",
        title: "STATISTICAL ANOMALY DETECTION",
        description:
          "Applying statistical checks to surface unusual values and records.",
      },
      {
        number: "06",
        title: "MACHINE-LEARNING EXPERIMENTATION",
        description:
          "Exploring machine-learning-based anomaly detection.",
      },
      {
        number: "07",
        title: "REPORT GENERATION",
        description:
          "Generating understandable reports to help users review suspicious records.",
      },
    ],
  },
  {
    projectId: "omnicalc-pro",
    stages: [
      {
        number: "01",
        title: "CONCEPT",
        description: "Planning a modern interactive calculator.",
      },
      {
        number: "02",
        title: "INTERFACE DEVELOPMENT",
        description: "Building the interface using React.",
      },
      {
        number: "03",
        title: "EXPRESSION EVALUATION",
        description: "Implementing expression evaluation.",
      },
      {
        number: "04",
        title: "INPUT VALIDATION",
        description: "Checking user input before evaluating expressions.",
      },
      {
        number: "05",
        title: "ERROR HANDLING",
        description: "Handling invalid inputs and mathematical errors.",
      },
      {
        number: "06",
        title: "IMPLEMENTATION",
        description: "Improving usability and responsive behaviour.",
      },
    ],
  },
];

export type TechnologyStatus =
  | "Currently Learning"
  | "Exploring"
  | "Building With"
  | "Used In Projects";

export interface TechnologyEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  status: TechnologyStatus;
  projectIds: ProjectId[];
  icon: SimpleIcon | null;
  logoSrc?: string;
}

export const TECHNOLOGIES: TechnologyEntry[] = [
  {
    id: "c",
    name: "C",
    category: "Programming",
    description:
      "A low-level language I’m learning to strengthen my programming fundamentals.",
    status: "Currently Learning",
    projectIds: [],
    icon: siC,
  },
  {
    id: "cpp",
    name: "C++",
    category: "Programming",
    description:
      "I’m learning C++ while building stronger problem-solving and data-structure fundamentals.",
    status: "Currently Learning",
    projectIds: [],
    icon: siCplusplus,
  },
  {
    id: "python",
    name: "Python",
    category: "Programming",
    description:
      "Used for application logic in Smriti Saarthi and data workflows in DataProbe.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi", "dataprobe"],
    icon: siPython,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Programming",
    description:
      "Used to add interactive behaviour to my web project interfaces.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi", "omnicalc-pro"],
    icon: siJavascript,
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Frontend",
    description:
      "The markup foundation for the web interfaces I build.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi"],
    icon: siHtml5,
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Frontend",
    description:
      "Used to shape responsive layouts and visual details in my web projects.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi", "omnicalc-pro"],
    icon: siCss,
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    description:
      "Used to build the interactive interface for OmniCalc Pro.",
    status: "Used In Projects",
    projectIds: ["omnicalc-pro"],
    icon: siReact,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend",
    description:
      "Used to design the backend for the Smriti Saarthi application.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi"],
    icon: siFastapi,
  },
  {
    id: "sqlite",
    name: "SQLite",
    category: "Backend",
    description:
      "Used for application data storage in Smriti Saarthi.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi"],
    icon: siSqlite,
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "Data Science & AI",
    description:
      "Used while exploring and processing datasets for DataProbe.",
    status: "Used In Projects",
    projectIds: ["dataprobe"],
    icon: siNumpy,
  },
  {
    id: "pandas",
    name: "Pandas",
    category: "Data Science & AI",
    description:
      "Used to inspect and work with CSV data in DataProbe.",
    status: "Used In Projects",
    projectIds: ["dataprobe"],
    icon: siPandas,
  },
  {
    id: "scikit-learn",
    name: "Scikit-learn",
    category: "Data Science & AI",
    description:
      "Used while exploring machine-learning-based anomaly detection in DataProbe.",
    status: "Used In Projects",
    projectIds: ["dataprobe"],
    icon: siScikitlearn,
  },
  {
    id: "gemini-api",
    name: "Gemini API",
    category: "Data Science & AI",
    description:
      "Integrated into Smriti Saarthi for adaptive cognitive game experiences.",
    status: "Used In Projects",
    projectIds: ["smriti-saarthi"],
    icon: siGooglegemini,
  },
  {
    id: "git",
    name: "Git",
    category: "Developer Tools",
    description:
      "A version-control tool I’m exploring as I organize and evolve projects.",
    status: "Exploring",
    projectIds: [],
    icon: siGit,
  },
  {
    id: "github",
    name: "GitHub",
    category: "Developer Tools",
    description:
      "I use GitHub to share project code and make my work discoverable.",
    status: "Building With",
    projectIds: ["omnicalc-pro"],
    icon: siGithub,
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "Developer Tools",
    description:
      "My editor for learning, writing, and exploring project code.",
    status: "Building With",
    projectIds: [],
    icon: null,
    logoSrc: "/images/tech/vscode.svg",
  },
];
