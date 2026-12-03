import type { Project, Skill, Accomplishment } from './types';

export const PROJECTS: Project[] = [
  {
    title: 'PowerGuard',
    description:
      'An AI-integrated telemetry and analytics command dashboard for MSPDCL with a Spring Boot + PostgreSQL backend, React-Leaflet geospatial risk mapping, and a Python LLM/RAG microservice using Vector Databases for automated anomaly insights.',
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Spring Boot',
      'PostgreSQL',
      'LLMs',
      'RAG',
      'React-Leaflet',
    ],
    imageUrl: '/PowerGuard.png',
    codeUrl: 'https://github.com/Sansi-28/bizzli',
  },
  {
    title: 'SkillVerse Network',
    description:
      'A P2P skill-exchange marketplace microservice featuring stateless JWT auth, an ACID-compliant double-entry token escrow ledger via Hibernate/JPA, real-time WebSocket/STOMP chat, and WebRTC video calling.',
    tags: [
      'React',
      'Redux',
      'Tailwind CSS',
      'Spring Boot',
      'Spring Security',
      'Hibernate/JPA',
      'PostgreSQL',
      'WebSockets',
      'WebRTC',
    ],
    imageUrl: '/Skillverse-Network.png',
    liveUrl: 'https://skillverse.santosh-singh.me/',
    codeUrl: 'https://github.com/Sansi-28/SkillVerse-Network',
  },
  {
    title: 'AR Indoor Navigation',
    description:
      "A WebAR indoor navigation system for GPS-blind buildings using OpenCV computer-vision markers, weighted graph routing via Dijkstra's Algorithm, and dynamic 3D Three.js directional overlays. Secured 3rd Place at STPI OctaNE CoE Hackathon.",
    tags: ['Three.js', 'AR.js', 'OpenCV', 'Flask', 'Graph Algorithms', 'REST API'],
    imageUrl: '/AR.png',
    liveUrl:
      'https://www.linkedin.com/posts/santosh-singh-954a80260_hackathon-ar-ai-activity-7301204637313863680-7sn1',
    liveLabel: 'Report',
    codeUrl: 'https://github.com/Sansi-28/ARNav',
  },
  {
    title: 'KidCode Interpreter',
    description:
      'A multi-platform interpreter for the KidCode language featuring a Java core engine, a Spring Boot REST API, a Monaco Editor web IDE, and a Swing desktop app used by 50+ students.',
    tags: ['Java', 'Spring Boot', 'Monaco Editor', 'Swing'],
    imageUrl: '/KidCode.png',
    liveUrl: 'https://kidcode-interpreter.onrender.com/',
    codeUrl: 'https://github.com/Sansi-28/KidCode',
  },
  {
    title: 'Human Activity Detection (HAD)',
    description:
      'A real-time ML pipeline that predicts human activities from accelerometer and gyroscope sensor streams using Python and scikit-learn.',
    tags: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
    imageUrl: '/HAR.png',
    liveUrl: 'https://har-mv2w.onrender.com/',
    codeUrl: 'https://github.com/Sansi-28/HAR',
  },
];

export const SKILLS: Skill[] = [
  // Expert
  { name: 'Java', level: 'Expert', color: '#4CAF50' },
  { name: 'Spring Boot', level: 'Expert', color: '#4CAF50' },
  { name: 'React.js', level: 'Expert', color: '#4CAF50' },
  { name: 'RESTful APIs', level: 'Expert', color: '#4CAF50' },
  { name: 'DSA & System Design', level: 'Expert', color: '#4CAF50' },
  { name: 'Git & Linux', level: 'Expert', color: '#4CAF50' },

  // Intermediate
  { name: 'TypeScript', level: 'Intermediate', color: '#FFC107' },
  { name: 'JavaScript', level: 'Intermediate', color: '#FFC107' },
  { name: 'Python', level: 'Intermediate', color: '#FFC107' },
  { name: 'C / C++', level: 'Intermediate', color: '#FFC107' },
  { name: 'Next.js', level: 'Intermediate', color: '#FFC107' },
  { name: 'Redux & Tailwind', level: 'Intermediate', color: '#FFC107' },
  { name: 'Microservices', level: 'Intermediate', color: '#FFC107' },
  { name: 'Hibernate / JPA', level: 'Intermediate', color: '#FFC107' },
  { name: 'PostgreSQL & MySQL', level: 'Intermediate', color: '#FFC107' },
  { name: 'MongoDB', level: 'Intermediate', color: '#FFC107' },
  { name: 'WebSockets & WebRTC', level: 'Intermediate', color: '#FFC107' },
  { name: 'Docker & CI/CD', level: 'Intermediate', color: '#FFC107' },
  { name: 'LLMs & RAG', level: 'Intermediate', color: '#FFC107' },

  // Beginner
  { name: 'LangChain & Vector DBs', level: 'Beginner', color: '#F44336' },
  { name: 'Three.js', level: 'Beginner', color: '#F44336' },
  { name: 'AR.js & OpenCV', level: 'Beginner', color: '#F44336' },
  { name: 'NumPy & pandas', level: 'Beginner', color: '#F44336' },
  { name: 'scikit-learn', level: 'Beginner', color: '#F44336' },
];

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Arch 3D', href: '#3d-lab' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Stuff', href: '#stuff' },
  { name: 'Contact', href: '#contact' },
];

export const RESUME_URL = '/Santosh_Singh_Resume.pdf';

const env = (window as any).process?.env || {};

export const SOCIAL_LINKS = {
  github: 'https://github.com/Sansi-28',
  linkedin: 'https://www.linkedin.com/in/santosh-singh-954a80260/',
  twitter:
    env.TWITTER_URL ||
    'https://x.com/Sansi_28?t=4gbBafxdm6BHpq5QvsTBMQ&s=09',
  hashnode: 'https://hashnode.com/@sansi28',
  medium: 'https://medium.com/@santoshsingh-28',
  leetcode: 'https://leetcode.com/u/sansi_68/',
  codeforces: 'https://codeforces.com/profile/Sansi_28',
  codechef: 'https://www.codechef.com/users/sansi28',
};

export const PERSONAL_INFO = {
  longBio:
    "I'm a B.Tech Computer Science & Engineering student at NIT Manipur (8.03 CGPA) and a Full-Stack Engineer specializing in Java, Spring Boot, and React.js. I build scalable microservices, real-time WebSocket/WebRTC platforms, and AI-powered systems integrating LLMs and RAG—while also competing in ICPC and solving 800+ DSA problems. Half of my favorite projects started as curious 2 AM experiments.",
};

export const ACCOMPLISHMENTS: Accomplishment[] = [
  {
    category: 'Competitive Programming',
    title: 'ICPC 2026 Regionalist',
    description:
      'Qualified for the ICPC Amritapuri Regionals representing NIT Manipur with Team Knull.',
    date: '2026',
  },
  {
    category: 'Hackathon',
    title: '1st Prize – Fenomenon 2026',
    description:
      'Secured 1st Place with Team Star Boys at the flagship hackathon hosted by Manipur Technical University.',
    date: 'Apr 2026',
  },
  {
    category: 'SIH',
    title: 'SIH 2025 – Top 6 Nationally',
    description:
      'Ranked Top 6 nationally (Team NeoByte) for full-stack system design on a Unified Virtual Power Plant (VPP) platform with AI forecasting and open APIs.',
    date: '2025',
    url: 'https://github.com/Sansi-28/NACCER-SIH',
  },
  {
    category: 'Competitive Programming',
    title: '800+ Problems Solved',
    description:
      'LeetCode 1970 Max Rating, Codeforces 1442, and CodeChef 3-Star across algorithmic problem solving.',
    date: 'Ongoing',
    url: 'https://leetcode.com/u/sansi_68/',
  },
  {
    category: 'Open Source',
    title: 'Hacktoberfest 2025 – Super Contributor',
    description:
      'Delivered 10+ accepted PRs across public repos—fixing React bugs, adding full-stack features, and improving API docs.',
    date: 'Oct 2025',
    url: 'https://www.linkedin.com/posts/santosh-singh-954a80260_hacktoberfest2025-opensource-sustainability-ugcPost-7389067122242555906-JXdz',
  },
  {
    category: 'Hackathon',
    title: '3rd Place – AI/AR/VR Hackathon',
    description:
      'Team Semicolon; secured 3rd place at the STPI-octaNE CoE hackathon at Manipur University with WebAR Indoor Navigation.',
    date: 'Feb 2025',
    url: 'https://www.linkedin.com/posts/santosh-singh-954a80260_hackathon-ar-ai-activity-7301204637313863680-7sn1',
  },
  {
    category: 'Leadership',
    title: 'Student Mentor – DSA Study Group',
    description:
      'Mentored 15+ students in Java-based DSA and complexity optimization, improving group problem-solving metrics by 15%.',
    date: '2024',
  },
  {
    category: 'Award',
    title: 'Gold Medal – Intra-NIT Chess',
    description:
      'Awarded the Gold Medal at the Intra-NIT Chess Tournament representing campus student clubs.',
    date: '2025',
  },
  {
    category: 'Certification',
    title: 'Full-Stack React with Spring Boot',
    description:
      'Completed a full-stack specialization focused on building modern web apps using React.js and Spring Boot.',
    date: 'Nov 2025',
    url: 'https://www.coursera.org/account/accomplishments/verify/V6B8SL9GXAW1',
  },
  {
    category: 'Certification',
    title: 'Machine Learning',
    description:
      'Completed coursework on Advanced Learning Algorithms, Regression & Classification, and Convolutional Neural Networks (CNNs).',
    date: 'Apr 2025',
    url: 'https://www.coursera.org/account/accomplishments/verify/Y9OFVDN7LTRJ',
  },
];
