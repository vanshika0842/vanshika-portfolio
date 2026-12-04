/**
 * Single source of truth for all portfolio content.
 * Everything here comes from the resume. Nothing is invented.
 */

export const profile = {
  name: 'Vanshika Sharma',
  title: 'Full Stack Developer',
  tagline: 'Full Stack Developer | Backend Developer',
  headline: 'Engineering Scalable Applications. Building Digital Experiences.',
  intro:
    "I'm a Full Stack Developer passionate about building scalable web applications and solving real-world problems. I work across frontend and backend technologies, developing REST APIs, integrating databases, implementing authentication systems, and creating responsive user experiences.",
  secondary: 'Turning ideas into functional, scalable software products.',
  email: 'vanshikash084@gmail.com',
  phone: '+91-7827728757',
  phoneHref: 'tel:+917827728757',
  linkedin: 'https://www.linkedin.com/in/vanshika-sharma-tech',
  /**
   * The resume does not list a GitHub URL, so nothing is shown until you set it.
   * Example: 'https://github.com/your-username'
   * When set, GitHub buttons and the live GitHub stats appear automatically.
   */
  github: '',
  resumeFile: '/Vanshika_Sharma_Resume.pdf',
}

export const githubUsername = (() => {
  const m = profile.github.match(/github\.com\/([^/?#]+)/i)
  return m ? m[1] : ''
})()

export const about = {
  paragraphs: [
    "I'm a Computer Science and Engineering student and Full Stack Developer interested in designing and developing practical software solutions. My experience includes building web applications using React.js, Node.js, Express.js, Python, and FastAPI, along with database integration using PostgreSQL and MongoDB.",
    'I enjoy developing REST APIs, implementing authentication systems, designing backend workflows, and creating responsive frontend experiences. I continuously work on strengthening my problem-solving and software engineering skills while exploring emerging AI technologies.',
  ],
  timeline: [
    { when: 'Jul 2025', label: 'Coolie Booking Website', note: 'MERN stack, JWT authentication' },
    { when: 'Jan 2026', label: 'IntelliPath', note: 'React.js + FastAPI roadmap generator' },
    { when: '2026', label: 'Microsoft Azure AI Training', note: 'Foundry, RAG, responsible AI' },
    { when: 'Aug 2026', label: 'Nextora', note: 'Node.js, TypeScript, PostgreSQL, Prisma' },
    { when: '2027', label: 'B.Tech graduation', note: 'Expected, Computer Science / CSE' },
  ],
}

export type ProjectRef = 'nextora' | 'intellipath' | 'coolie'

export interface Skill {
  name: string
  description: string
  usedIn: ProjectRef[]
}
export interface SkillCategory {
  id: string
  label: string
  blurb: string
  skills: Skill[]
}

export const projectNames: Record<ProjectRef, string> = {
  nextora: 'Nextora',
  intellipath: 'IntelliPath',
  coolie: 'Coolie Booking',
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    blurb: 'Responsive, component-driven interfaces.',
    skills: [
      { name: 'React.js', description: 'Component-based UIs, dashboards and booking flows across all three projects.', usedIn: ['nextora', 'intellipath', 'coolie'] },
      { name: 'JavaScript', description: 'Core language for frontend interactivity and Node.js services.', usedIn: ['coolie'] },
      { name: 'TypeScript', description: 'Typed backend APIs built with Node.js in the Nextora platform.', usedIn: ['nextora'] },
      { name: 'HTML5', description: 'Semantic, accessible page structure.', usedIn: [] },
      { name: 'CSS3', description: 'Layouts and responsive styling for cross-device interfaces.', usedIn: [] },
      { name: 'Tailwind CSS', description: 'Utility-first styling for fast, consistent responsive design.', usedIn: [] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    blurb: 'APIs, services and server-side logic.',
    skills: [
      { name: 'Node.js', description: 'Server-side runtime for REST APIs and application backends.', usedIn: ['nextora', 'coolie'] },
      { name: 'Express.js', description: 'RESTful routing and request handling for managing user data and bookings.', usedIn: ['coolie'] },
      { name: 'Python', description: 'Backend language used for the IntelliPath API layer.', usedIn: ['intellipath'] },
      { name: 'FastAPI', description: 'Modular endpoints for roadmap generation and assessment logic.', usedIn: ['intellipath'] },
      { name: 'REST APIs', description: 'Designing and integrating APIs between frontend and backend.', usedIn: ['nextora', 'intellipath', 'coolie'] },
    ],
  },
  {
    id: 'data',
    label: 'Databases & ORM',
    blurb: 'Structured storage and data modelling.',
    skills: [
      { name: 'PostgreSQL', description: 'Relational storage for user profiles, eligibility criteria and opportunity data.', usedIn: ['nextora'] },
      { name: 'MongoDB', description: 'Document storage for user profiles, service requests and availability.', usedIn: ['coolie'] },
      { name: 'Prisma ORM', description: 'Database models for structured storage in Nextora.', usedIn: ['nextora'] },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    blurb: 'Everyday engineering workflow.',
    skills: [
      { name: 'Git', description: 'Version control for tracking and managing code changes.', usedIn: [] },
      { name: 'GitHub', description: 'Hosting repositories and collaborating on code.', usedIn: [] },
      { name: 'Postman', description: 'Exploring and testing REST API endpoints.', usedIn: [] },
    ],
  },
  {
    id: 'concepts',
    label: 'Core Concepts',
    blurb: 'Ideas I apply across projects.',
    skills: [
      { name: 'API Integration', description: 'Connecting frontend interfaces to backend services.', usedIn: ['intellipath'] },
      { name: 'JWT Authentication', description: 'Secure login and registration using JSON Web Tokens.', usedIn: ['coolie'] },
      { name: 'Eligibility Matching', description: 'Matching students with opportunities based on profile and eligibility criteria.', usedIn: ['nextora'] },
      { name: 'Data Processing', description: 'Handling and structuring data for recommendations and roadmaps.', usedIn: [] },
      { name: 'Full-Stack Development', description: 'Building complete applications from interface to database.', usedIn: ['nextora', 'intellipath', 'coolie'] },
    ],
  },
]

export interface Project {
  id: ProjectRef
  index: string
  title: string
  subtitle: string
  date: string
  description: string
  stack: string[]
  contributions: string[]
  workflow: { label: string; note: string }[]
  architecture: { layer: string; tech: string }[]
  accent: string
  accent2: string
  repo?: string
  live?: string
}

export const projects: Project[] = [
  {
    id: 'nextora',
    index: '01',
    title: 'Nextora',
    subtitle: 'AI-Powered Career Opportunity Platform',
    date: 'Aug 2026 – Present',
    description:
      'An AI-powered platform that helps students discover relevant exams, scholarships, internships, certifications, and career opportunities based on their profiles and eligibility.',
    stack: ['React.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'AI'],
    contributions: [
      'Developing personalized opportunity recommendations.',
      'Implementing eligibility-matching logic to connect students with relevant opportunities.',
      'Building backend APIs using Node.js and TypeScript for authentication, student profiles, opportunities, and recommendation workflows.',
      'Designing database models using PostgreSQL and Prisma for structured storage of user profiles, eligibility criteria, and opportunity data.',
      'Developing a responsive React.js interface with personalized dashboards, opportunity tracking, and deadline management features.',
    ],
    workflow: [
      { label: 'Student Profile', note: 'Profile data captured and stored' },
      { label: 'Eligibility Analysis', note: 'Profile checked against eligibility criteria' },
      { label: 'Opportunity Matching', note: 'Eligibility-matching logic connects students to opportunities' },
      { label: 'Personalized Recommendations', note: 'Relevant exams, scholarships, internships, certifications' },
      { label: 'Application Tracking', note: 'Dashboards, opportunity tracking and deadlines' },
    ],
    architecture: [
      { layer: 'Interface', tech: 'React.js dashboards' },
      { layer: 'API', tech: 'Node.js + TypeScript' },
      { layer: 'Data models', tech: 'Prisma ORM' },
      { layer: 'Storage', tech: 'PostgreSQL' },
    ],
    accent: '#22d3ee',
    accent2: '#3b82f6',
  },
  {
    id: 'intellipath',
    index: '02',
    title: 'IntelliPath',
    subtitle: 'AI-Based Roadmap Generator',
    date: 'Jan 2026 – Apr 2026',
    description:
      'An AI-powered web application that generates personalized learning roadmaps based on user goals and skill levels.',
    stack: ['React.js', 'FastAPI', 'Python'],
    contributions: [
      'Built the frontend using React.js.',
      'Developed backend APIs using FastAPI for roadmap generation and assessment logic.',
      'Integrated frontend and backend through REST APIs for a dynamic, interactive user experience.',
      'Structured modular API endpoints for scalability and efficient data handling.',
      'Designed a responsive UI for seamless cross-device accessibility.',
    ],
    workflow: [
      { label: 'User Goals', note: 'Learner describes a target' },
      { label: 'Skill Assessment', note: 'Assessment logic evaluates skill level' },
      { label: 'Roadmap Generation', note: 'FastAPI endpoints generate the roadmap' },
      { label: 'Learning Milestones', note: 'Personalized path presented in the UI' },
      { label: 'Progress Tracking', note: 'Learner follows the roadmap' },
    ],
    architecture: [
      { layer: 'Interface', tech: 'React.js (responsive)' },
      { layer: 'Transport', tech: 'REST APIs' },
      { layer: 'Services', tech: 'FastAPI modules' },
      { layer: 'Language', tech: 'Python' },
    ],
    accent: '#8b5cf6',
    accent2: '#ec4899',
  },
  {
    id: 'coolie',
    index: '03',
    title: 'Coolie Booking Website',
    subtitle: 'MERN Stack Platform',
    date: 'Jul 2025 – Dec 2025',
    description:
      'A full-stack platform for booking coolie (railway porter) services, enabling users to check availability and make real-time service requests.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    contributions: [
      'Developed a full-stack platform for booking coolie services, enabling users to check availability and make real-time service requests.',
      'Built responsive frontend components using React.js to handle booking workflows and user interactions.',
      'Designed and implemented RESTful APIs using Node.js and Express.js for managing user data and booking operations.',
      'Integrated MongoDB for efficient storage of user profiles, service requests, and availability tracking.',
      'Implemented a JWT-based authentication system to ensure secure login and registration.',
    ],
    workflow: [
      { label: 'Passenger', note: 'User opens the booking interface' },
      { label: 'Authentication', note: 'JWT-based login and registration' },
      { label: 'Porter Availability', note: 'Availability tracked in MongoDB' },
      { label: 'Service Request', note: 'Real-time service request created' },
      { label: 'Booking Management', note: 'Requests managed through REST APIs' },
    ],
    architecture: [
      { layer: 'Interface', tech: 'React.js components' },
      { layer: 'API', tech: 'Express.js REST' },
      { layer: 'Auth', tech: 'JWT' },
      { layer: 'Storage', tech: 'MongoDB' },
    ],
    accent: '#34d399',
    accent2: '#22d3ee',
  },
]

export interface ArchLayer {
  id: string
  label: string
  tech: string[]
  purpose: string
  color: string
}

export const archLayers: ArchLayer[] = [
  { id: 'frontend', label: 'Frontend', tech: ['React.js', 'TypeScript', 'Tailwind CSS'], purpose: 'Responsive interfaces where users interact with the application: dashboards, forms and booking flows.', color: '#22d3ee' },
  { id: 'api', label: 'API Layer', tech: ['REST APIs', 'API Integration'], purpose: 'The contract between client and server: endpoints that carry requests and responses as JSON.', color: '#3b82f6' },
  { id: 'auth', label: 'Authentication', tech: ['JWT Authentication'], purpose: 'Verifies who is calling. Login issues a token, protected routes check it.', color: '#8b5cf6' },
  { id: 'backend', label: 'Backend', tech: ['Node.js', 'Express.js', 'Python', 'FastAPI'], purpose: 'Controllers and business logic: eligibility matching, roadmap generation and booking operations.', color: '#a78bfa' },
  { id: 'database', label: 'Database', tech: ['PostgreSQL', 'MongoDB', 'Prisma ORM'], purpose: 'Persistent storage. PostgreSQL with Prisma for relational models, MongoDB for document data.', color: '#34d399' },
]

export const requestLifecycle = [
  { step: 'Client Request', icon: 'globe', detail: 'The React frontend sends an HTTP request (for example GET or POST) with JSON and a token.' },
  { step: 'Route', icon: 'route', detail: 'The router matches the method and path to the right handler.' },
  { step: 'Authentication', icon: 'key', detail: 'Middleware checks the JWT. Invalid or missing tokens are rejected before any logic runs.' },
  { step: 'Controller', icon: 'cog', detail: 'The controller validates input and coordinates the work for that endpoint.' },
  { step: 'Business Logic', icon: 'brain', detail: 'Domain rules execute, such as eligibility matching or roadmap generation.' },
  { step: 'Database', icon: 'db', detail: 'Data is read or written through Prisma / PostgreSQL or MongoDB.' },
  { step: 'API Response', icon: 'send', detail: 'A structured JSON response and status code go back to the client to update the UI.' },
] as const

export const backendCapabilities = [
  'REST API development',
  'Node.js and Express.js',
  'Python and FastAPI',
  'JWT authentication',
  'Database integration',
  'PostgreSQL',
  'MongoDB',
  'Prisma ORM',
  'API integration',
  'Eligibility matching',
  'Data processing',
]

export const aiTraining = {
  title: 'Microsoft Azure AI Training (2026)',
  topics: [
    'Microsoft Foundry',
    'Azure AI Services',
    'Content Understanding',
    'GPT models',
    'LLM evaluation',
    'Model benchmarking',
    'RAG',
    'Prompt engineering',
    'Responsible AI practices',
  ],
}

export const achievements = [
  {
    title: 'Microsoft Azure AI Training (2026)',
    icon: 'cloud',
    text: 'Completed hands-on training in Microsoft Foundry, Azure AI services, Content Understanding, GPT models, LLM evaluation, model benchmarking, RAG, prompt engineering, and responsible AI practices.',
  },
  {
    title: 'Ideathon Participant',
    icon: 'bulb',
    text: 'Presented an innovative solution focused on real-world problem solving, demonstrating strong analytical thinking and idea validation skills.',
  },
  {
    title: 'Solved 200+ DSA Problems',
    icon: 'binary',
    text: 'Practiced and solved problems across topics like arrays, recursion, graphs, and dynamic programming on coding platforms.',
  },
]

export const education = [
  {
    level: 'B.Tech, Computer Science / CSE',
    school: 'Aravali College of Engineering and Management',
    when: 'Expected 2027',
    score: 'CGPA 8.63 / 10 (current)',
    current: true,
  },
  {
    level: 'Class XII (Senior Secondary)',
    school: 'Shreeram Model Senior Secondary School',
    when: '2023',
    score: '80%',
    current: false,
  },
  {
    level: 'Class X (Secondary)',
    school: 'Shreeram Model Senior Secondary School',
    when: '2021',
    score: '84%',
    current: false,
  },
]

export const interests = [
  'Backend Engineering',
  'REST API design',
  'Authentication systems',
  'Database design',
  'Problem solving & DSA',
  'AI / ML & Generative AI (learning)',
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'backend', label: 'Backend' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
