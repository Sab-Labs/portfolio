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
  /** Optional second line of the hero heading. */
  tagline?: string;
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
  /** Short label above the featured title, e.g. "Full stack". */
  kind?: string;
  /** Key features listed on the featured card. */
  highlights?: string[];
}

export interface Skill {
  name: string;
  icon: IconName;
  /** Where it was used, or what it is used for. */
  detail: string;
}

/** Real facts for the About section. */
export interface Fact {
  value: string;
  label: string;
  icon: 'briefcase' | 'code' | 'layers' | 'cap';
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
  photo,
  backdrop: ['Full Stack'],
  statement:
    'I build responsive, reliable web applications with React, Next.js and JavaScript, from the interface to the data behind it.',
  about: [
    'I am a full stack developer who builds web applications with React.js, Next.js, JavaScript and MySQL.',
    'I hold a B.Tech in Computer Science Engineering, which also gave me a grounding in data science.',
    'I build reliable, user-focused web applications that work seamlessly across every device.',
  ],
  email: 'msabareeswaran23@gmail.com',
  links: {
    github: 'https://github.com/Sab-Labs',
    linkedin: 'https://www.linkedin.com/in/m-sabareeswaran',
  },
  resumeFile: undefined,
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
  { value: '2', label: 'Internships', icon: 'briefcase' },
  { value: '5', label: 'Projects built', icon: 'code' },
  { value: '19', label: 'Technologies I work with', icon: 'layers' },
  { value: 'B.Tech', label: 'Computer Science, 2025', icon: 'cap' },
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
      'I prepared the images and applied transfer learning, which improved accuracy and reduced training time.',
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
  { name: 'JavaScript', icon: 'javascript', detail: 'Axagon, Agency Website' },
  { name: 'TypeScript', icon: 'typescript', detail: 'IT Asset Register' },
  { name: 'React.js', icon: 'react', detail: 'Axagon, Agency Website' },
  { name: 'Next.js', icon: 'nextdotjs', detail: 'IT Asset Register' },
  { name: 'Tailwind CSS', icon: 'tailwindcss', detail: 'Axagon, Agency Website' },
  { name: 'NestJS', icon: 'nestjs', detail: 'REST API, IT Asset Register' },
  { name: 'PostgreSQL', icon: 'postgresql', detail: 'IT Asset Register' },
  { name: 'Prisma', icon: 'prisma', detail: 'ORM, migrations' },
  { name: 'MySQL', icon: 'mysql', detail: 'Databases' },
  { name: 'HTML', icon: 'html5', detail: 'Web interfaces' },
  { name: 'CSS', icon: 'css3', detail: 'Web interfaces' },
  { name: 'Jest', icon: 'jest', detail: 'API tests' },
  { name: 'Docker', icon: 'docker', detail: 'IT Asset Register' },
  { name: 'Git', icon: 'git', detail: 'Version control' },
  { name: 'GitHub', icon: 'github', detail: 'Code hosting' },
  { name: 'Python', icon: 'python', detail: 'Machine learning, data' },
  { name: 'TensorFlow', icon: 'tensorflow', detail: 'Image classification' },
  { name: 'Streamlit', icon: 'streamlit', detail: 'Q&A system, HR dashboard' },
  { name: 'Google Colab', icon: 'googlecolab', detail: 'Notebooks' },
];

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
