export const personalData = {
  name: 'Ravi Yadav',
  firstName: 'Ravi',
  role: 'Software Developer & Freelancer',
  tagline:
    'I build reliable web applications, software, and APIs that solve real-world problems.',
  email: 'raviyadav.dev07@gmail.com',
  location: 'Dombivli, Maharashtra, India',
  availability: 'Available for opportunities',
  resumeUrl: `${import.meta.env.BASE_URL}Ravi_Yadav_Resume_OnePage.pdf`,
  socials: {
    github: 'https://github.com/rky677081-stack',
    linkedin: 'https://www.linkedin.com/in/raviyadav-752932344',
  },
}

export const aboutData = {
  bio: [
    'Software Developer with hands-on experience building and maintaining web applications. I currently work on the eSehat LERM (LIMS with ERP) platform, where I develop features, design APIs, manage data, and keep applications running smoothly.',
    'I enjoy working across the full stack — from responsive frontends to robust backends and databases — and I am always learning new technologies to ship better software.',
  ],
  highlights: [
    'Full-stack web development',
    'Odoo (LIMS / ERP) development',
    'API design and integration',
    'Database design and data management',
    'Debugging, testing, and performance tuning',
  ],
}

export const educationData = [
  {
    degree: 'Bachelor of Science (B.Sc.) in Information Technology',
    institution: "The South Indian Association's S.I.A. College of Higher Education, University of Mumbai",
    period: '2023 – 2026',
    details: 'Focused on software development, web technologies, databases, and programming fundamentals.',
  },
]

export const experienceData = [
  {
    role: 'Software Developer',
    company: 'eSehat Meditech',
    period: 'July 2026 – Present',
    location: 'Navi Mumbai · On-site',
    isCurrent: true,
    summary: 'Contributing to the eSehat LERM (LIMS with ERP) platform supporting laboratory workflows and ERP operations.',
    tech: ['Odoo', 'Python', 'PostgreSQL', 'XML', 'JavaScript', 'Docker'],
    points: [
      'Developing and maintaining core modules for the eSehat LERM (LIMS with ERP) platform',
      'Designing and integrating REST APIs across frontend, backend, and laboratory workflows',
      'Managing relational databases, data integrity, and performance tuning',
      'Debugging, testing, and shipping new features aligned with business requirements',
      'Collaborating with team members to deliver reliable production releases',
    ],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Independent',
    period: '2025 – Present',
    location: 'Remote',
    isCurrent: true,
    summary: 'Building custom responsive websites, full-stack web apps, and Python/API solutions for real-world needs.',
    tech: ['React', 'Node.js', 'MongoDB', 'Python', 'HTML/CSS/JS'],
    points: [
      'Designing and developing responsive full-stack web applications end to end',
      'Integrating authentication, databases, and third-party APIs',
      'Deploying static and dynamic apps with clean UI and mobile optimization',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Cognifyz Technologies',
    period: 'November 2025 – December 2025',
    location: 'Remote',
    isCurrent: false,
    summary: 'Built responsive web pages and completed practical frontend and backend development tasks.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    points: [
      'Developed web applications',
      'Worked with frontend technologies',
      'Implemented responsive UI',
      'Completed real-world development tasks',
      'Debugged and tested applications',
    ],
  },
]

export const skillsData = [
  { name: 'HTML & CSS', level: 'Advanced', percent: 92, category: 'Frontend' },
  { name: 'JavaScript', level: 'Advanced', percent: 88, category: 'Frontend' },
  { name: 'React', level: 'Intermediate', percent: 78, category: 'Frontend' },
  { name: 'Vite', level: 'Intermediate', percent: 75, category: 'Frontend' },
  { name: 'Responsive Design', level: 'Advanced', percent: 90, category: 'Frontend' },
  { name: 'Node.js', level: 'Intermediate', percent: 76, category: 'Backend & APIs' },
  { name: 'Express.js', level: 'Intermediate', percent: 75, category: 'Backend & APIs' },
  { name: 'Python', level: 'Intermediate', percent: 82, category: 'Backend & APIs' },
  { name: 'REST API Design', level: 'Intermediate', percent: 78, category: 'Backend & APIs' },
  { name: 'SQL / Databases', level: 'Intermediate', percent: 80, category: 'Databases' },
  { name: 'MongoDB', level: 'Intermediate', percent: 74, category: 'Databases' },
  { name: 'Odoo', level: 'Intermediate', percent: 80, category: 'Odoo & Testing' },
  { name: 'Debugging & Testing', level: 'Intermediate', percent: 78, category: 'Odoo & Testing' },
  { name: 'Generative AI & Prompt Engineering', level: 'Intermediate', percent: 76, category: 'AI & Automation' },
  { name: 'Docker', level: 'Intermediate', percent: 70, category: 'Developer Tools' },
  { name: 'Git & GitHub', level: 'Intermediate', percent: 82, category: 'Developer Tools' },
]

export const certificationsData = [
  {
    title: 'Artificial Intelligence Intern',
    issuer: 'Codec Technologies India',
    year: '2025',
    url: 'https://drive.google.com/file/d/1veI6NKlYcq-00jhpxPdfX61zE_EVk-zQ/view',
    previewUrl: 'https://drive.google.com/file/d/1veI6NKlYcq-00jhpxPdfX61zE_EVk-zQ/preview',
  },
  {
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    year: '2025',
    url: 'https://drive.google.com/file/d/1nsLBCoiSAFd397IgkekZNH0FHtcjvdL_/view',
    previewUrl: 'https://drive.google.com/file/d/1nsLBCoiSAFd397IgkekZNH0FHtcjvdL_/preview',
  },
  {
    title: 'Full Stack Web Development - Skill Up',
    issuer: 'GeeksforGeeks',
    year: '2025',
    url: 'https://drive.google.com/file/d/1-hD3afxh4J3x0S6_vkN8ATw3zqEwRhlF/view',
    previewUrl: 'https://drive.google.com/file/d/1-hD3afxh4J3x0S6_vkN8ATw3zqEwRhlF/preview',
  },
]

export const projectsData = [
  {
    title: 'Online Voting System',
    category: 'Full Stack',
    description:
      'A full-stack election platform with voter registration, email verification and secure login. Voters can cast exactly one vote in their own constituency, while admins start and end the election and watch live results.',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'HTML/CSS/JS'],
    github: 'https://github.com/rky677081-stack/voting-system',
    demo: '',
    accent: '#00bfff',
    challenges:
      'Preventing duplicate voting across sessions and enforcing strict constituency-level access while keeping live results responsive.',
    solutions:
      'Implemented JWT-protected routes, email verification on voter registration, and database-level single-vote enforcement per constituency with role-based admin controls.',
  },
  {
    title: 'NeuroTranslate AI',
    category: 'AI & Desktop',
    description:
      'A Python desktop app that translates speech between 15+ languages in real time: it listens to your microphone, detects the spoken language, translates it and plays the result back. Includes a cyberpunk GUI, searchable SQLite history and TXT/MP3 export.',
    tech: ['Python', 'CustomTkinter', 'SpeechRecognition', 'gTTS', 'SQLite'],
    github: 'https://github.com/rky677081-stack/NeuroTranslateAI',
    demo: '',
    download:
      'https://github.com/rky677081-stack/NeuroTranslateAI/releases/download/v2.0.77/NeuroTranslateAI-v2.0.77-release.apk',
    accent: '#8a2be2',
    challenges:
      'Chaining microphone capture, language detection, translation, and audio playback smoothly without freezing the GUI.',
    solutions:
      'Designed a modular Python architecture with searchable SQLite history persistence and TXT/MP3 export support inside a CustomTkinter interface.',
  },
  {
    title: 'PickNext',
    category: 'Frontend',
    description:
      'A static landing page for Anime Picker and NextWatch featuring a transparent glass UI, dark/light theme toggle, self-hosted fonts, Giscus comments, and strict CSP.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/rky677081-stack/PickNext',
    demo: 'https://rky677081-stack.github.io/PickNext/',
    accent: '#00ffff',
    challenges:
      'Delivering a polished transparent glass aesthetic with dark/light theming and Giscus comments while enforcing a strict Content Security Policy.',
    solutions:
      'Used self-hosted fonts, clean CSS custom properties for theme switching, and strict CSP headers tailored for static GitHub Pages hosting.',
  },
]

export const heroStats = [
  { value: experienceData.length, suffix: '', label: 'Work Roles' },
  { value: projectsData.length, suffix: '', label: 'Featured Projects' },
  { value: skillsData.length, suffix: '+', label: 'Tech Skills' },
  { value: certificationsData.length, suffix: '', label: 'Certifications' },
]
