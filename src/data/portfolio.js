// ======================================================
// PERSONAL INFORMATION
// ======================================================

export const personalInfo = {
  name: 'Sarvesh Devdhare',
  initials: 'SD',

  title: 'Full Stack Developer & QA Engineer',

  roles: [
    'Full Stack Developer',
    'Software QA Engineer',
    'AI Enthusiast',
    'Computer Science Graduate',
  ],

  location: 'Pune, Maharashtra, India',

  description:
    'Computer Science graduate passionate about building scalable web applications, AI-powered solutions and reliable software experiences. Combining full stack development with hands-on software quality assurance experience.',

  graduationYear: '2026',
  cgpa: '8.75',
  internshipDuration: '7 Months',

  availableForWork: true,

  profileImage: '',

  resume: '/resume/Sarvesh_Devdhare_Resume.pdf',

  email: 'sarveshdevdhare091@gmail.com',

  socialLinks: {
    github: 'https://github.com/Sarvesh-91',
    linkedin: 'https://www.linkedin.com/in/Sarvesh-91',
  },
}


// ======================================================
// EDUCATION
// ======================================================

export const education = {
  degree: 'Bachelor of Technology',

  specialization: 'Computer Science and Engineering',

  institution: 'Walchand Institute of Technology, Solapur',

  graduationYear: '2026',

  cgpa: '8.75 / 10',
}


// ======================================================
// PROFESSIONAL INTERNSHIP EXPERIENCE
// ======================================================

export const experience = {
  company: 'Factorial24',

  fullCompanyName: 'Factorial24 Technologies LLP',

  role: 'Software QA Intern',

  department: 'Research & Development (R&D)',

  duration: '7 Months',

  startDate: '20 February 2026',

  endDate: '6 October 2026',

  period: 'February 2026 - October 2026',

  year: '2026',

  employmentType: 'Internship',

  location: 'Pune, Maharashtra, India',

  status: 'Completed',

  certificate: '/certificates/factorial24-internship.pdf',

  certificateIssued: '6 October 2026',

  description:
    'Gained hands-on industry experience in software quality assurance within the Research & Development department, working on enterprise web applications and AI-enabled systems. Contributed to manual testing, API testing, database validation, performance testing and test automation.',

  responsibilities: [
    'Performed functional, regression, smoke, integration and user acceptance testing for enterprise web applications.',

    'Designed and executed test cases to validate application functionality and identify software defects.',

    'Conducted REST API testing using Postman, including positive and negative test scenarios.',

    'Validated application data and database records using PostgreSQL and pgAdmin.',

    'Developed automated test scripts using Selenium, Python, PyTest and Playwright with Page Object Model architecture.',

    'Reported, tracked and retested software defects using Jira and collaborated with development teams.',

    'Worked on AI-enabled RAG applications, validating response quality and evaluation metrics.',

    'Contributed to performance testing and quality management of complex web and AI/ML applications.',

    'Participated in daily stand-up meetings and maintained testing documentation and reports.',
  ],

  technologies: [
    'Manual Testing',
    'Python',
    'Selenium',
    'Playwright',
    'PyTest',
    'Postman',
    'PostgreSQL',
    'Jira',
    'REST APIs',
    'RAG',
    'RAGAS',
    'Git',
  ],

  projects: [
    {
      name: 'Enterprise AMS',

      description:
        'Performed functional, regression, API and database testing across enterprise ticket management and training modules.',
    },

    {
      name: 'AI-Enabled AMS',

      description:
        'Contributed to testing AI-powered RAG workflows, including response validation and evaluation metrics.',
    },
  ],
}


// ======================================================
// FEATURED PROJECTS
// ======================================================

export const projects = [
  {
    id: 'workorbit',

    title: 'WorkOrbit',

    subtitle: 'Workforce Management System',

    description:
      'A full-stack workforce management application for managing employees, attendance, leave and payroll.',

    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],

    image: '/images/workorbit.png',

    github:
      'https://github.com/Sarvesh-91/WorkOrbit-Workforce-Management-System.git',

    demo:
      'https://workorbit-workforce-management-system.onrender.com',
  },

  {
    id: 'tradesphere',

    title: 'TradeSphere',

    subtitle: 'Stock Trading Simulation Platform',

    description:
      'A stock trading simulation platform featuring watchlists, holdings, positions and portfolio management.',

    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],

    image: '/images/tradesphere.png',

    github:
      'https://github.com/Sarvesh-91/TradeSphere',

    demo:
      'https://tradesphere-frontend-u3jl.onrender.com',
  },

  {
    id: 'ai-resume-analyzer',

    title: 'AI Resume Analyzer',

    subtitle: 'AI-Powered ATS Resume Analysis',

    description:
      'An AI-powered application for ATS resume scoring, job description matching, feedback and PDF report generation.',

    technologies: [
      'Python',
      'FastAPI',
      'NLP',
      'Groq',
      'Supabase',
    ],

    image: '/images/ai-resume-analyzer.png',

    github: '',

    demo: '',
  },
]


// ======================================================
// PROFESSIONAL CERTIFICATIONS
// ======================================================

export const certifications = [
  {
    title: 'Software QA Internship',
    issuer: 'Factorial24',
    year: '2026',
    description:
      '7 months of industry experience in manual testing, API testing, database validation, automation and AI-enabled applications.',
    file: '/certificates/factorial24-internship.pdf',
  },

  {
    title: 'Cyber Security Analyst',
    issuer: 'Tata STRIVE',
    year: '2026',
    description:
      'Professional training in cybersecurity fundamentals, security threats and defensive security practices.',
    file: '/certificates/cyber-security.pdf',
  },

  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    description:
      'Cloud computing fundamentals, AWS services, cloud architecture and security concepts.',
    file: '/certificates/aws-cloud.pdf',
  },

  {
    title: 'Software Testing',
    description:
      'Software testing fundamentals, test case design, defect management and quality assurance.',
    file: '/certificates/software-testing.pdf',
  },

  {
    title: 'Java & Data Structures',
    description:
      'Java programming, object-oriented concepts, data structures and problem-solving techniques.',
    file: '/certificates/java-dsa.pdf',
  },

  {
    title: 'Google Cloud',
    description:
      'Cloud computing concepts and Google Cloud technologies.',
    file: '/certificates/google-cloud.pdf',
  },

  {
    title: 'Python Foundation',
    description:
      'Python programming fundamentals, functions, data structures and problem solving.',
    file: '/certificates/python%20Foundation.pdf',
  },

  {
    title: 'Prompt Engineering',
    description:
      'Effective prompt design and interaction with generative AI applications.',
    file: '/certificates/prompt-engineering.pdf',
  },
]

// ======================================================
// TECHNICAL SKILLS
// ======================================================

export const skills = {
  programming: [
    'Java',
    'Python',
    'JavaScript',
    'SQL',
  ],

  frontend: [
    'React.js',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
  ],

  backend: [
    'Node.js',
    'Express.js',
    'FastAPI',
    'REST APIs',
  ],

  databases: [
    'MongoDB',
    'PostgreSQL',
    'Supabase',
  ],

  testing: [
    'Manual Testing',
    'Functional Testing',
    'Regression Testing',
    'Smoke Testing',
    'Integration Testing',
    'User Acceptance Testing',
    'API Testing',
    'Selenium',
    'Playwright',
    'PyTest',
    'Postman',
    'Jira',
    'Page Object Model',
  ],

  tools: [
    'Git',
    'GitHub',
    'VS Code',
    'pgAdmin',
  ],
}