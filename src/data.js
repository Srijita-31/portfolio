const publicUrl = process.env.PUBLIC_URL || '';

export const profile = {
  name: 'Srijita Ghorai',
  firstName: 'Srijita',
  lastName: 'Ghorai',
  roles: ['Software Engineer', 'AI / ML Engineer', 'Data Analyst'],
  tagline:
    'I build intelligent, data-driven software — from RAG-powered answer engines to end-to-end AI interview platforms.',
  location: 'Howrah, West Bengal, India',
  email: 'srijita.ghorai2003@gmail.com',
  phone: '+91 90388 84116',
  phoneHref: '+919038884116',
  github: 'https://github.com/Srijita-31',
  linkedin: 'https://linkedin.com/in/srijita-ghorai',
  resume: `${publicUrl}/resume.pdf`,
  summary:
    'Software Engineer with hands-on experience in data analysis, research, AI/ML applications, documentation, and process-oriented problem solving. Skilled in analyzing information, preparing clear technical documentation, tracking deliverables, and translating data into actionable insights. Strong communicator with an adaptable, ownership-driven approach to fast-paced environments.',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '9.35', label: 'B.Tech CGPA' },
  { value: '3', label: 'Industry internships' },
  { value: '3', label: 'Major projects' },
  { value: '2', label: 'Certifications' },
];

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: 'MCKV Institute of Engineering, Liluah',
  period: '2022 – 2026',
  detail: 'CGPA: 9.35',
};

export const experience = [
  {
    role: 'AI/ML Engineer Intern',
    company: 'Kyrotics Technologies Pvt. Ltd.',
    period: 'Feb 2026 – Oct 2026',
    points: [
      'Designed and developed an AI-powered Interviewer system that conducts voice-based interviews, dynamically generates questions, and evaluates candidate responses using AI/ML techniques.',
      'Built Python-based AI workflows for natural language understanding and candidate evaluation, enabling scalable and efficient interviews.',
      'Designed multilingual data processing pipelines that extract and align bilingual sentence pairs to support translation models.',
      'Applied embedding similarity techniques for high-quality data alignment, preprocessing, and consistency validation across NLP datasets.',
    ],
    tags: ['Python', 'AI / ML', 'NLP', 'Embeddings', 'Voice AI'],
  },
  {
    role: 'Cloud Practitioner Trainee',
    company: 'IEM LABS',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Deployed ML-enabled applications on AWS EC2 with secure IAM configurations.',
      'Worked with cloud storage (S3), networking (VPC), and automation using the AWS CLI.',
      'Gained hands-on experience with containerized and cloud-ready ML deployments.',
    ],
    tags: ['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'CLI'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'KrisKo Software Private Limited',
    period: 'Jun 2023 – Jul 2023',
    points: [
      'Analyzed real-world hospital data to extract operational and patient insights.',
      'Built Python-based data pipelines for cleaning, analysis, and visualization.',
      'Collaborated with teams to translate analytical findings into business insights.',
    ],
    tags: ['Python', 'Pandas', 'Data Analysis', 'Visualization'],
  },
];

export const projects = [
  {
    title: 'News-Intelligence',
    subtitle: 'RAG-Powered News Q&A System',
    badge: 'Featured',
    points: [
      'Built a production-ready REST API with Node.js and Express.js for AI-powered question answering.',
      'Integrated Google Gemini, semantic search, and vector retrieval into modular backend services.',
      'Used PostgreSQL for persistence and Redis for session caching.',
      'Containerized the application with Docker and added Qdrant for semantic document retrieval.',
    ],
    tags: ['Node.js', 'Express.js', 'Gemini', 'PostgreSQL', 'Redis', 'Docker', 'Qdrant', 'RAG'],
    link: 'https://github.com/Srijita-31',
  },
  {
    title: 'AI Interview Platform',
    subtitle: 'End-to-End Recruitment System',
    badge: 'AI',
    points: [
      'Engineered an end-to-end platform with dedicated candidate and recruiter portals.',
      'Built an automated AI grading engine via OpenRouter (gpt-4o-mini) that scores technical, HR, and aptitude rounds.',
      'Integrated the Judge0 API to execute untrusted candidate code safely in a multi-language sandbox.',
      'Designed a lightweight node:sqlite layer with WAL and zero-downtime migrations, plus smart proctoring with human-in-the-loop review.',
    ],
    tags: ['OpenRouter', 'GPT-4o-mini', 'Judge0', 'node:sqlite', 'WAL', 'AI Agents'],
    link: 'https://github.com/Srijita-31',
  },
  {
    title: 'BookNest',
    subtitle: 'Personalized Digital Library',
    badge: 'Backend',
    points: [
      'Developed a personalized digital library using Java, Spring Boot, Hibernate/JPA, and MySQL.',
      'Designed a modular layered architecture across controller, service, and repository layers.',
      'Built RESTful APIs for managing books, users, and collections with ORM-based CRUD operations.',
      'Managed dependencies with Maven and collaboration through Git and GitHub.',
    ],
    tags: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'MySQL', 'Maven', 'REST'],
    link: 'https://github.com/Srijita-31',
  },
];

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Hugging Face', 'RAG', 'LLMs', 'Semantic Search', 'Model Building'],
  },
  {
    title: 'Data & Analytics',
    icon: 'chart',
    items: ['Data Cleaning', 'EDA', 'Feature Engineering', 'Statistical Analysis', 'Visualization', 'Pandas', 'NumPy'],
  },
  {
    title: 'Backend & Web',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'Hibernate / JPA'],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'Qdrant', 'NoSQL'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    items: ['Docker', 'AWS (EC2, S3, IAM, RDS)', 'GCP', 'Git', 'GitHub', 'Postman'],
  },
  {
    title: 'AI Dev & Automation',
    icon: 'bot',
    items: ['Claude Code', 'GitHub Copilot', 'Cursor', 'Codex', 'AI Agents', 'Workflow Automation'],
  },
  {
    title: 'Core Competencies',
    icon: 'sparkles',
    items: ['Technical Documentation', 'Problem Solving', 'Ownership', 'Communication', 'Adaptability', 'Collaboration'],
  },
];

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services · CLF-C02',
    icon: 'cloud',
  },
  {
    title: 'Machine Learning and Deep Learning — Fundamentals and Applications',
    issuer: 'NPTEL Certification',
    icon: 'award',
  },
];
