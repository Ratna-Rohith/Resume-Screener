export const SAMPLE_JOB_DESCRIPTION = `Senior Full Stack Software Engineer (React & Node.js)

About the Role:
We are looking for an experienced Senior Full Stack Software Engineer to build scalable web applications. You will work with modern JavaScript technologies including React, Node.js, Express, MongoDB, and Tailwind CSS.

Key Responsibilities:
- Design and build responsive frontend user interfaces using React.js and modern CSS frameworks.
- Build resilient REST APIs and microservices using Node.js and Express.js.
- Optimize database schemas and queries in MongoDB / Mongoose.
- Collaborate with product managers and cross-functional engineering teams.
- Write clean, maintainable, and well-tested JavaScript code.

Requirements:
- 4+ years of hands-on experience in full-stack web development.
- Strong proficiency in JavaScript (ES6+), HTML5, CSS3, and React.js.
- Deep experience with Node.js, Express, REST APIs, and MongoDB.
- Experience with Git, state management, and modern CSS (Tailwind CSS preferred).
- Familiarity with CI/CD, Docker, and AI/LLM API integrations is a huge plus.
- Bachelor's degree in Computer Science or equivalent practical experience.`;

export const INITIAL_DEMO_SCREENINGS = [
  {
    _id: 'scr_demo_01',
    title: 'Senior Full Stack Software Engineer (React & Node.js)',
    jobDescription: SAMPLE_JOB_DESCRIPTION,
    createdAt: new Date('2026-08-20T10:00:00Z'),
  },
];

export const INITIAL_DEMO_CANDIDATES = [
  {
    _id: 'cand_demo_01',
    screeningId: 'scr_demo_01',
    name: 'Alex Rivera',
    email: 'alex.rivera@techmail.io',
    phone: '+1 (555) 234-5678',
    resumeFile: 'Alex_Rivera_Resume.pdf',
    resumeText: `Alex Rivera - Senior Full Stack Developer\nEmail: alex.rivera@techmail.io | Phone: +1 (555) 234-5678\nLocation: San Francisco, CA\n\nSUMMARY:\nSenior Full Stack Developer with 6 years of experience building high-performance web applications using React, Node.js, Express, and MongoDB. Expert in Tailwind CSS, state management, and REST APIs.\n\nTECHNICAL SKILLS:\n- Languages: JavaScript (ES6+), HTML5, CSS3\n- Frontend: React.js, Redux, Tailwind CSS, Next.js\n- Backend: Node.js, Express.js, REST API design\n- Database: MongoDB, Mongoose, PostgreSQL\n- Tools: Git, Docker, Jest, Webpack\n\nEXPERIENCE:\nLead Engineer | CloudScale Inc (2022 - Present)\n- Led a team of 5 frontend & backend engineers to re-architect SaaS portal using React and Express.\n- Improved API response time by 40% using MongoDB indexing and Redis caching.\n\nFull Stack Developer | Nexa Tech (2019 - 2022)\n- Developed microservices architecture handling 1M+ daily API requests.\n\nEDUCATION:\nB.S. in Computer Science, UC Berkeley (2019)`,
    extractedData: {
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'Docker', 'REST APIs', 'Git'],
      experience: '6 years of full stack web development experience leading SaaS projects.',
      education: 'B.S. in Computer Science, UC Berkeley',
      projects: ['CloudScale SaaS Portal Re-architecture', 'High-throughput Microservices Engine'],
      certifications: ['AWS Certified Solutions Architect', 'MongoDB Certified Developer'],
    },
    scores: {
      overallScore: 92,
      skillsScore: 95,
      experienceScore: 90,
      educationScore: 90,
      projectScore: 92,
    },
    matchingSkills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Git'],
    missingSkills: ['AI/LLM API Integration'],
    strengths: [
      '6 years of direct full stack experience with exact core stack (React, Node, Mongo, Tailwind)',
      'Strong leadership experience and proven performance optimization background',
      'Solid Computer Science degree from top tier university'
    ],
    weaknesses: [
      'Minor gap in hands-on LLM/AI model integration experience'
    ],
    recommendation: 'Highly Recommended',
    status: 'Shortlisted',
    createdAt: new Date('2026-08-20T10:15:00Z'),
  },
  {
    _id: 'cand_demo_02',
    screeningId: 'scr_demo_01',
    name: 'Sarah Chen',
    email: 'sarah.chen@devstudio.com',
    phone: '+1 (555) 876-5432',
    resumeFile: 'Sarah_Chen_CV.pdf',
    resumeText: `Sarah Chen - Full Stack Software Engineer\nEmail: sarah.chen@devstudio.com | Phone: +1 (555) 876-5432\n\nSUMMARY:\nCreative Full Stack Developer with 4 years of experience building modern React web apps and Express Node backends. Passionate about sleek UI/UX design and AI integrations.\n\nSKILLS:\nReact, Node.js, Express, MongoDB, JavaScript, Tailwind CSS, OpenAI API, Gemini API, Git.\n\nEXPERIENCE:\nFull Stack Engineer | Innovate AI (2021 - Present)\n- Built AI-driven candidate dashboard using React and Tailwind CSS.\n- Integrated LLM APIs for automated prompt engineering and data extraction.\n\nEDUCATION:\nB.S. in Software Engineering, University of Washington`,
    extractedData: {
      skills: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'OpenAI API', 'Gemini API', 'Git'],
      experience: '4 years of experience specializing in React and AI API integrations.',
      education: 'B.S. in Software Engineering, University of Washington',
      projects: ['AI-driven Candidate Dashboard', 'Smart Prompt Automation Tool'],
      certifications: ['Meta Front-End Developer Certificate'],
    },
    scores: {
      overallScore: 84,
      skillsScore: 88,
      experienceScore: 80,
      educationScore: 85,
      projectScore: 85,
    },
    matchingSkills: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'Git'],
    missingSkills: ['Docker', 'CI/CD Pipelines'],
    strengths: [
      'Direct hands-on experience integrating AI/LLM APIs with React & Express',
      'Strong modern frontend craftsmanship with Tailwind CSS',
      'Meets exact 4-year experience requirement'
    ],
    weaknesses: [
      'Limited backend DevOps / Docker deployment experience'
    ],
    recommendation: 'Highly Recommended',
    status: 'Shortlisted',
    createdAt: new Date('2026-08-20T11:00:00Z'),
  },
  {
    _id: 'cand_demo_03',
    screeningId: 'scr_demo_01',
    name: 'Marcus Vance',
    email: 'm.vance@codecrafters.org',
    phone: '+1 (555) 432-1098',
    resumeFile: 'Marcus_Vance_Resume.pdf',
    resumeText: `Marcus Vance - Web Developer\nEmail: m.vance@codecrafters.org | Phone: +1 (555) 432-1098\n\nSUMMARY:\nWeb Developer with 3 years experience focusing primarily on frontend JavaScript and React. Basic knowledge of Node.js.\n\nSKILLS:\nJavaScript, React, HTML, CSS, Bootstrap, Basic Node.js, Express, MySQL.\n\nEXPERIENCE:\nFrontend Developer | WebCrafters (2023 - Present)\n- Built landing pages and customer portals using React and Bootstrap.\n\nEDUCATION:\nAssociate Degree in Information Technology`,
    extractedData: {
      skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Bootstrap', 'Node.js', 'Express', 'MySQL'],
      experience: '3 years experience focused on frontend web development.',
      education: 'Associate Degree in IT',
      projects: ['E-commerce Landing Page UI', 'Customer Service Web Portal'],
      certifications: [],
    },
    scores: {
      overallScore: 64,
      skillsScore: 65,
      experienceScore: 60,
      educationScore: 60,
      projectScore: 70,
    },
    matchingSkills: ['JavaScript', 'React', 'Node.js', 'Express'],
    missingSkills: ['MongoDB', 'Tailwind CSS', 'Docker', 'Mongoose'],
    strengths: [
      'Solid fundamental knowledge of React and frontend JavaScript',
      'Good UI building skills'
    ],
    weaknesses: [
      'Below 4 years experience threshold (3 years)',
      'Lacks MongoDB and Mongoose database expertise (uses MySQL)',
      'Uses Bootstrap instead of Tailwind CSS'
    ],
    recommendation: 'Recommended',
    status: 'Under Review',
    createdAt: new Date('2026-08-21T09:30:00Z'),
  },
  {
    _id: 'cand_demo_04',
    screeningId: 'scr_demo_01',
    name: 'Dmitri Volkov',
    email: 'dmitri.volkov@backendmaster.io',
    phone: '+1 (555) 654-9870',
    resumeFile: 'Dmitri_Volkov_Resume.pdf',
    resumeText: `Dmitri Volkov - Backend Systems Engineer\nEmail: dmitri.volkov@backendmaster.io\n\nSUMMARY:\nBackend Specialist with 5 years experience in Python (Django/FastAPI) and Java Spring Boot. Minimal JavaScript experience.\n\nSKILLS:\nPython, Django, FastAPI, Java, PostgreSQL, Redis, Docker, Kubernetes.\n\nEXPERIENCE:\nBackend Software Engineer | DataCorp (2021 - Present)\n- Architected high-throughput data processing pipelines using Python and Kafka.`,
    extractedData: {
      skills: ['Python', 'Django', 'FastAPI', 'Java', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
      experience: '5 years experience in Python and Java backend systems.',
      education: 'M.S. in Computer Science',
      projects: ['Kafka Data Stream Engine', 'Microservice Auth Service'],
      certifications: ['Kubernetes Administrator (CKA)'],
    },
    scores: {
      overallScore: 48,
      skillsScore: 35,
      experienceScore: 75,
      educationScore: 90,
      projectScore: 50,
    },
    matchingSkills: ['Docker'],
    missingSkills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
    strengths: [
      'Strong general backend software engineering background',
      'Advanced degree and DevOps skills (Docker, Kubernetes)'
    ],
    weaknesses: [
      'Severe tech stack mismatch: lacks React, Node.js, Express, and MongoDB experience',
      'Primary stack is Python/Java rather than JavaScript'
    ],
    recommendation: 'Consider',
    status: 'Under Review',
    createdAt: new Date('2026-08-21T14:10:00Z'),
  },
  {
    _id: 'cand_demo_05',
    screeningId: 'scr_demo_01',
    name: 'Emily Watson',
    email: 'emily.watson@designlabs.co',
    phone: '+1 (555) 789-0123',
    resumeFile: 'Emily_Watson_CV.pdf',
    resumeText: `Emily Watson - Junior Graphic & UI/UX Designer\nEmail: emily.watson@designlabs.co\n\nSUMMARY:\nUI/UX Designer with 1 year experience designing wireframes in Figma and basic HTML/CSS.\n\nSKILLS:\nFigma, Adobe XD, HTML, CSS, Wireframing, User Research.`,
    extractedData: {
      skills: ['Figma', 'Adobe XD', 'HTML', 'CSS', 'Wireframing'],
      experience: '1 year of junior UI/UX design experience.',
      education: 'B.A. in Graphic Design',
      projects: ['Mobile App Wireframes', 'Brand Style Guide'],
      certifications: ['Google UX Design Certificate'],
    },
    scores: {
      overallScore: 28,
      skillsScore: 20,
      experienceScore: 25,
      educationScore: 40,
      projectScore: 30,
    },
    matchingSkills: ['HTML', 'CSS'],
    missingSkills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
    strengths: [
      'Good UI design sense'
    ],
    weaknesses: [
      'Not a software engineer: lacks programming and full stack development skills',
      'Does not meet experience or tech stack requirements'
    ],
    recommendation: 'Not Recommended',
    status: 'Rejected',
    createdAt: new Date('2026-08-22T08:45:00Z'),
  },
];
