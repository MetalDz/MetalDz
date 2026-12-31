import type { Layer } from '../components/ArchitectureScene'

export interface PersonalInfo {
  name: string
  title: string
  birthday: string
  based_in: string
  nationality: string
  status: string
  location: string
  whatsapp: string
  email: string
  linkedin: string
  github: string
  npm: string
  documentation: string
  availability: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  name: string
  description: string
  packageName: string
  npmUrl: string
  githubRepo: string
  githubUrl: string
  documentationUrl: string
  fallbackVersion: string
  installCommand: string
  codePreview: string
  links: ProjectLink[]
}

export interface SkillCategory {
  name: string
  skills: string[]
}

export interface Language {
  name: string
  level: string
}

export interface ExperienceEntry {
  role: string
  company: string
  period: string
  type: string
  highlights: string[]
  links?: ProjectLink[]
}

export interface EducationEntry {
  degree: string
  school: string
  detail: string
  period: string
}

export interface ContactLink {
  label: string
  href: string
  external: boolean
}

export const heroLayers: Layer[] = [
  {
    tag: 'DB',
    title: 'Databases',
    sub: 'PostgreSQL · MySQL · SQLite · MongoDB',
    role: 'Foundation',
    desc: 'I design the data foundation first: schemas and database architecture that stay correct as the product grows, across SQL and NoSQL.',
    tech: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Schema design', 'Database architecture'],
    output: 'Foundational database architecture for a core product, and database performance overseen in production work.',
  },
  {
    tag: 'ORM',
    title: 'Eloquent ORM.js',
    sub: 'morphTo · migrations · Artisan CLI',
    role: 'Data access',
    desc: 'My featured open-source project: a Laravel-style TypeScript ORM for Node.js with native morphTo polymorphic relations, migrations, and transactions.',
    tech: ['TypeScript', 'Node.js', 'morphTo relations', 'Migrations', 'Transactions', 'Artisan-style CLI'],
    output: 'A published npm package — @alpha.consultings/eloquent-orm.js v1.4.1 — with developer documentation.',
  },
  {
    tag: 'API',
    title: 'API & Services',
    sub: 'REST · JWT auth · TypeScript',
    role: 'Backend',
    desc: 'Secure backends and services a product can rely on: REST APIs with JWT authentication, structured with MVC and Domain-Driven Design.',
    tech: ['Node.js', 'TypeScript', 'REST APIs', 'JWT authentication', 'MVC / MVVM', 'Domain-Driven Design'],
    output: 'Production backend code — including 80% of a core product’s backend codebase at iCAR.',
  },
  {
    tag: 'AI',
    title: 'AI Agents',
    sub: 'MCP servers · agentic workflows',
    role: 'Intelligence',
    desc: 'AI agents wired into real products and tools — not demos: agentic workflows and MCP servers integrated across the full stack.',
    tech: ['AI agents', 'MCP servers', 'Agentic workflows', 'Claude Code', 'OpenAI Codex', 'Full-stack AI integration'],
    output: 'Working agent and MCP integrations inside real products, connected to their data and APIs.',
  },
  {
    tag: 'APP',
    title: 'Web & Mobile',
    sub: 'React · React Native · Tailwind',
    role: 'Product',
    desc: 'The product people actually touch, on web and phone: interfaces designed in Figma, then built as fast, production-ready MVPs.',
    tech: ['React.js', 'React Native', 'Tailwind CSS', 'HTML5 / CSS3', 'Figma UI/UX'],
    output: 'Reliable, production-ready web and mobile products, delivered end to end.',
  },
]

export const personalInfo: PersonalInfo = {
  name: 'Fares Mekherbeche',
  title: 'AI Full-Stack Engineer',
  birthday: 'August 1991',
  based_in: 'Batna, Algeria, Available for Immediate Relocation & Visa Sponsorship ',
  nationality: 'Algerian',
  status: 'Single',
  location: 'ALGERIA',
  whatsapp: '+213 663 98 08 96',
  email: 'fares-mekherbeche@hotmail.com',
  linkedin: 'https://linkedin.com/in/fares-mekherbeche',
  github: 'https://github.com/MetalDz',
  npm: 'https://www.npmjs.com/package/@alpha.consultings/eloquent-orm.js',
  documentation: 'https://alphaconsultings.mintlify.app/',
  availability: "Remote-Ready from Day 1 · Open to Full-Time, Contract, or Freelance Opportunities",

}

export const summary =
  'AI Full-Stack Engineer and self-taught problem solver who turns complex ideas into reliable, production-ready web and mobile products. Known for fast, independent execution, strong architectural thinking, and delivering high-quality MVPs under tight deadlines.'

export const projects: Project[] = [
  {
    name: '@alpha.consultings/eloquent-orm.js',
    description:
      'A Laravel-style TypeScript ORM and Artisan CLI for Node.js, featuring native morphTo polymorphic relations across SQL databases and MongoDB.',
    packageName: '@alpha.consultings/eloquent-orm.js',
    npmUrl: 'https://www.npmjs.com/package/@alpha.consultings/eloquent-orm.js',
    githubRepo: 'MetalDz/Eloquent-ORM.js',
    githubUrl: 'https://github.com/MetalDz/Eloquent-ORM.js',
    documentationUrl: 'https://alphaconsultings.mintlify.app/',
    fallbackVersion: '1.3.0',
    installCommand: 'npm i @alpha.consultings/eloquent-orm.js',
    codePreview: `import { Model } from '@alpha.consultings/eloquent-orm.js'

class RoleAssignment extends Model {
  assignable() {
    return this.morphTo('assignable')
  }
}

const assignment = await RoleAssignment
  .with('assignable')
  .find(42)`,
    links: [
      {
        label: 'View NPM',
        href: 'https://www.npmjs.com/package/@alpha.consultings/eloquent-orm.js',
      },
      {
        label: 'Documentation',
        href: 'https://alphaconsultings.mintlify.app/',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/MetalDz/Eloquent-ORM.js',
      },
    ],
  },
]

export const skills: SkillCategory[] = [
  {
    name: 'AI Engineering & Agentic Workflows',
    skills: ['AI Agents', 'MCP Servers', 'Claude Code', 'OpenAI Codex', 'Full-Stack AI Integration'],
  },
  {
    name: 'Languages & Frameworks',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'TypeScript', 'Node.js', 'React.js', 'React Native'],
  },
  {
    name: 'Databases & APIs',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'REST APIs', 'JWT Authentication'],
  },
  {
    name: 'Architecture, Agile & Methodologies',
    skills: ['MVC', 'MVVM', 'Domain-Driven Design (DDD)', 'Agile / Trello', 'End-to-End MVP Development'],
  },
  {
    name: 'DevOps & Developer Tools',
    skills: ['Git', 'GitHub', 'CI/CD', 'Docker', 'VS Code', 'Postman', 'pgAdmin', 'WampServer'],
  },
  {
    name: 'Design & Multimedia',
    skills: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro'],
  },
  {
    name: 'Office & Productivity',
    skills: ['Microsoft Office Suite (Word, Excel, PowerPoint, Access)'],
  },
]

export const languages: Language[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Upper-Intermediate (B2 / B+)' },
  { name: 'French', level: 'Elementary (A2)' },
  { name: 'Spanish', level: 'Elementary (A1)' },
]

export const experience: ExperienceEntry[] = [
  {
    role: 'Creator & Lead Maintainer (Open Source)',
    company: '@alpha.consultings/eloquent-orm.js',
    period: '2026 – Present',
    type: 'Open Source',
    highlights: [
      'Engineered a Node.js ORM solution designed to simplify complex database relationships, especially polymorphic morphTo relations.',
      'Built multi-database support for SQL and NoSQL drivers, including MySQL, PostgreSQL, SQLite, and MongoDB.',
      'Developed CLI commands to automate runtime MVC generation, database migrations, seeding, and factories.',
      'Authored developer-friendly documentation for streamlined onboarding.',
    ],
    links: projects[0].links,
  },
  {
    role: 'Founder & IT Consultant',
    company: 'ALPHA Consultings – Private Business',
    period: '2023 – Present',
    type: 'Freelance',
    highlights: [
      'Designed UI/UX wireframes, brochures, and brand identity concepts, including business cards and promotional materials.',
      'Managed document processing and data organization using Microsoft Word, PowerPoint, Excel, and Access.',
      'Performed PC software maintenance, troubleshooting, and system optimization.',
    ],
  },
  {
    role: 'Social Media Manager & Digital Marketer',
    company: 'Freelance / Self-Employed',
    period: '2020 – 2025',
    type: 'Freelance',
    highlights: [
      'Developed UI/UX and visual concepts aligned with targeted digital marketing strategies.',
      'Managed Facebook pages and Instagram accounts using organic content and paid ad campaigns.',
      'Delivered high-ROI, cost-effective marketing results for small businesses with limited budgets.',
    ],
  },
  {
    role: 'Senior Backend & Database Developer',
    company: 'iCAR Corporation (Startup) – Batna 05000, Algeria',
    period: '2019 (1 Year)',
    type: 'Full-time',
    highlights: [
      'Supervised backend and frontend development teams to help ensure timely project delivery.',
      'Oversaw database architecture and backend performance.',
    ],
  },
  {
    role: 'Owner & Manager',
    company: 'Cyber Café – Private Store',
    period: '2014 – 2023',
    type: 'Business Owner',
    highlights: [
      'Designed UI/UX wireframes, brochures, and business card concepts for clients.',
      'Provided professional word processing and office administration services.',
      'Maintained PC software and conducted advanced web research for clients.',
    ],
  },
]

export const internships: ExperienceEntry[] = [
  {
    role: 'Junior Backend & Database Developer (Intern)',
    company: 'iCAR Corporation (Startup) – Batna 05000, Algeria',
    period: '2018',
    type: 'Internship',
    highlights: [
      'Designed and implemented the foundational database architecture for the core project.',
      'Developed 80% of the backend codebase using the Laravel framework.',
    ],
  },
]

export const education: EducationEntry[] = [
  {
    degree: 'Attestation of College Studies (AEC) – Web Development (Program LEA.6C, 330 Hours)',
    school: 'Cégep de Saint-Félicien (Quebec, Canada)',
    detail: 'Completed via accredited partner institute ILIMA (Batna, Algeria).',
    period: 'Nov 2018',
  },
  {
    degree: 'Web Developer Diploma (Diplôme de Développeur Web – 330 Hours)',
    school: 'H2iT – Higher Institute of Information Technology',
    detail: 'Subsidiary of ETM Ibn Rochd, Algiers, in partnership with ILIMA (Batna, Algeria).',
    period: 'Sep 2018',
  },
  {
    degree: 'Senior IT Technician Diploma (Specialization: Databases)',
    school: 'National Specialized Institute of Vocational Training (INSFP) Martyr BOUKHLOUF MOHAMED BEN EL HADI',
    detail: 'Batna, in partnership with I.C.S – Batna 05000, Algeria.',
    period: '2011 – 2016',
  },
  {
    degree: 'French Language Certificate (CEFR Levels A1 + A2)',
    school: 'El Bader Multi-Formations',
    detail: 'Batna 05000, Algeria.',
    period: '2014',
  },
]

export const contactLinks: ContactLink[] = [
  { label: 'LinkedIn', href: personalInfo.linkedin, external: true },
  { label: 'GitHub', href: personalInfo.github, external: true },
  { label: 'NPM', href: personalInfo.npm, external: true },
  { label: 'Mintlify Docs', href: personalInfo.documentation, external: true },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${personalInfo.whatsapp.replace(/\D/g, '')}`,
    external: true,
  },
  { label: 'Email', href: `mailto:${personalInfo.email}`, external: false },
]
