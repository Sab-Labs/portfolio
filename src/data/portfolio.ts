// All site content lives here. Every fact comes from the resume.
// To add a project, add an object to `projects` below. Optional fields
// (links) are only rendered when present, so leave them out rather than
// using placeholders.

import type { IconName } from './icons';
import photo from '../assets/photo-developer.png';

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  /** Hero heading. */
  headline: string;
  /** Cut-out portrait (transparent PNG) from src/assets; Astro resizes it and serves WebP. Leave undefined to show the laptop illustration. */
  photo?: ImageMetadata;
  /** Giant words drawn behind the photo in the hero, one line each. */
  backdrop?: string[];
  /** Short paragraph under the hero heading. */
  statement: string;
  /** 2-3 short sentences for the About section. */
  about: string[];
  email: string;
  links: {
    github?: string;
    linkedin?: string;
  };
  /** Path under /public to a resume PDF with no phone number, address or date of birth. Leave undefined to hide the download. */
  resumeFile?: string;
  /** Deployed origin, e.g. "https://example.dev". Enables og:url and canonical. */
  siteUrl?: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface Education {
  degree: string;
  specialization?: string;
  institution: string;
  location?: string;
  period: string;
  coursework?: string[];
}

export interface Project {
  /** Drawn preview shown on the card. */
  art: 'retrieval' | 'pixels' | 'wave' | 'site' | 'dashboard';
  title: string;
  /** What problem the project addresses. */
  problem: string;
  /** What you did on it. */
  contribution: string;
  stack: string[];
  links?: {
    code?: string;
    demo?: string;
  };
  /** Shown large at the top of Projects. Mark one project only. */
  featured?: boolean;
  /** Short label beside the inventory tag, e.g. "Full stack". */
  kind?: string;
  /** Key features listed on the featured card. */
  highlights?: string[];
}

export type SkillGroup = 'Frontend' | 'Backend' | 'Data & ML' | 'Tools';

export interface Skill {
  name: string;
  group: SkillGroup;
  icon: IconName;
  /** Where it was used, or what it is used for. */
  detail: string;
}

/** Real facts for the About section. */
export interface Fact {
  value: string;
  label: string;
}

export interface Experience {
  role: string;
  organization: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  period?: string;
}

export interface Award {
  name: string;
  issuer?: string;
  year?: string;
  detail?: string;
}

export const profile: Profile = {
  name: 'Sabareeswaran',
  role: 'Full Stack Developer',
  headline: "Hi, I'm Sabareeswaran. I\u00a0build apps from first click to last query.",
  photo,
  backdrop: ['Full Stack'],
  statement:
    "I'm a full stack developer. The screen you see, the API behind it and the database underneath: I work on all three, mostly with React, Next.js and JavaScript.",
  about: [
    'I am a full stack developer who builds web applications with React.js, Next.js, JavaScript and MySQL.',
    'I hold a B.Tech in Computer Science Engineering, which also gave me a grounding in data science.',
    'I build reliable, user-focused web applications that work on desktop, tablet and mobile.',
  ],
  email: 'msabareeswaran23@gmail.com',
  links: {
    github: 'https://github.com/Sab-Labs',
    linkedin: 'https://www.linkedin.com/in/m-sabareeswaran',
  },
  resumeFile: '/sabareeswaran-resume.pdf',
  siteUrl: undefined,
  seo: {
    title: 'Sabareeswaran · Full Stack Developer',
    description:
      'Sabareeswaran is a full stack developer building responsive web applications with React, Next.js and JavaScript. Projects, experience and contact.',
  },
};

export const education: Education = {
  degree: 'B.Tech in Computer Science Engineering',
  specialization: 'Data Science',
  institution: 'Periyar Maniammai Institute of Science & Technology',
  location: 'Thanjavur',
  period: '2021 – 2025',
  coursework: ['Machine Learning', 'Deep Learning', 'Tableau', 'Microsoft Power BI'],
};

export const facts: Fact[] = [
  { value: '2', label: 'Internships' },
  { value: '5', label: 'Projects built' },
  { value: '19', label: 'Technologies I work with' },
  { value: 'B.Tech', label: 'Computer Science, 2025' },
];

export const projects: Project[] = [
  {
    title: 'IT Asset Management Register',
    art: 'dashboard',
    featured: true,
    kind: 'Full stack',
    problem:
      "Replaces spreadsheets with one register that tracks every IT asset an organization owns: who has it, where it is, its warranty, and what it's worth today.",
    contribution:
      'I built the whole application: a Next.js web app, a NestJS REST API and a PostgreSQL database with Prisma, all in strict TypeScript.',
    highlights: [
      'Full asset lifecycle: registration, allocation, transfers, returns, maintenance, warranty and retirement',
      'Role-based access for 5 roles, checked on every API call and denied by default',
      'Secure sign-in with HttpOnly cookie sessions, rotating refresh tokens and account lockout',
      'Every upload virus-scanned with ClamAV, stored on disk or Azure Blob Storage',
      'Dashboard, CSV and Excel reports, depreciation and a complete audit log',
      'Dockerized, with CI running tests, Gitleaks, Semgrep and Trivy security scans',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker'],
    links: { code: 'https://github.com/Sab-Labs/it-asset-management-register' },
  },
  {
    title: 'Agency Website',
    art: 'site',
    problem: 'Gives a company a responsive site to showcase its services and projects.',
    contribution:
      'I designed and developed it with reusable React components for desktop, tablet and mobile.',
    stack: ['React.js', 'Tailwind CSS', 'JavaScript'],
  },
  {
    title: 'URL-Based Question Answering System',
    art: 'retrieval',
    problem: 'Answers questions about the content of web pages, given their URLs.',
    contribution:
      'I built the NLP application end to end, from content extraction and semantic search to the Streamlit interface.',
    stack: ['FAISS', 'Hugging Face', 'Streamlit'],
  },
  {
    title: 'Image Classification Model',
    art: 'pixels',
    problem: 'Classifies images using a convolutional neural network.',
    contribution:
      'I prepared the images and trained the model with transfer learning.',
    stack: ['Python', 'TensorFlow', 'CNN'],
  },
  {
    title: 'Voice-Based Gender Recognition System',
    art: 'wave',
    problem: "Classifies a speaker's gender from a voice recording.",
    contribution:
      'I developed the model, analysed the audio features and evaluated it on diverse voice samples.',
    stack: ['Deep learning', 'Audio features'],
  },
];

export const skills: Skill[] = [
  { name: 'JavaScript', group: 'Frontend', icon: 'javascript', detail: 'Axagon, Agency Website' },
  { name: 'TypeScript', group: 'Frontend', icon: 'typescript', detail: 'IT Asset Register' },
  { name: 'React.js', group: 'Frontend', icon: 'react', detail: 'Axagon, Agency Website' },
  { name: 'Next.js', group: 'Frontend', icon: 'nextdotjs', detail: 'IT Asset Register' },
  { name: 'Tailwind CSS', group: 'Frontend', icon: 'tailwindcss', detail: 'Axagon, Agency Website' },
  { name: 'NestJS', group: 'Backend', icon: 'nestjs', detail: 'REST API, IT Asset Register' },
  { name: 'PostgreSQL', group: 'Backend', icon: 'postgresql', detail: 'IT Asset Register' },
  { name: 'Prisma', group: 'Backend', icon: 'prisma', detail: 'ORM, migrations' },
  { name: 'MySQL', group: 'Backend', icon: 'mysql', detail: 'Databases' },
  { name: 'HTML', group: 'Frontend', icon: 'html5', detail: 'Web interfaces' },
  { name: 'CSS', group: 'Frontend', icon: 'css3', detail: 'Web interfaces' },
  { name: 'Jest', group: 'Tools', icon: 'jest', detail: 'API tests' },
  { name: 'Docker', group: 'Tools', icon: 'docker', detail: 'IT Asset Register' },
  { name: 'Git', group: 'Tools', icon: 'git', detail: 'Version control' },
  { name: 'GitHub', group: 'Tools', icon: 'github', detail: 'Code hosting' },
  { name: 'Python', group: 'Data & ML', icon: 'python', detail: 'Machine learning, data' },
  { name: 'TensorFlow', group: 'Data & ML', icon: 'tensorflow', detail: 'Image classification' },
  { name: 'Streamlit', group: 'Data & ML', icon: 'streamlit', detail: 'Q&A system, HR dashboard' },
  { name: 'Google Colab', group: 'Data & ML', icon: 'googlecolab', detail: 'Notebooks' },
];

/** Order of the columns in the skills section. */
export const skillGroups: SkillGroup[] = ['Frontend', 'Backend', 'Data & ML', 'Tools'];

/** Tools listed in one line under the skills grid. */
export const otherTools: string[] = ['VS Code', 'Claude', 'Gemini', 'Cursor'];

export const experience: Experience[] = [
  {
    role: 'Junior Frontend Developer Intern',
    organization: 'Axagon',
    location: 'Chennai',
    period: 'Jan 2026 – Jul 2026',
    highlights: [
      'Built responsive web interfaces with React.js, Tailwind CSS, JavaScript and REST APIs, improving usability on desktop and mobile.',
      'Built and maintained the Login, Dashboard, Customer Details and Shop Management modules with reusable React components.',
      'Worked with the development team to implement frontend features and improve user experience.',
    ],
  },
  {
    role: 'Junior Data Analyst Intern',
    organization: 'Sacha Engineering Pvt. Ltd.',
    location: 'Chennai',
    period: 'Jul 2024',
    highlights: [
      'Created an interactive HR analytics dashboard in Python and Streamlit to visualize employee data and support HR decisions.',
      'Added dynamic filters, Plotly visualizations and Folium geolocation maps for real-time HR data analysis.',
      'Connected Google Sheets as a live data source and added CSV export.',
      'Organized the analytics into clear visualizations for faster access to HR insights.',
    ],
  },
];

export const certifications: Certification[] = [
  { name: 'Certificate in Data Science', issuer: 'PRAG Robotics', period: '2021 – 2025' },
];

/** None on the resume yet. Add awards or hackathons here and the section appears. */
export const awards: Award[] = [];
