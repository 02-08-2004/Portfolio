export const PROFILE = {
  fullName: 'Makka Sowjanya',
  shortName: 'SOWJANYA',
  initials: 'MS',
  headlineRole: 'Generative AI · Full-Stack Engineering',
  phone: '+91 7207437055',
  email: 'makkasowjanya@gmail.com',
  web3formsKey: 'b14799f7-69e5-456b-aaa4-9cd88b1deab1',
  // Add your exact LinkedIn, GitHub, and optional resume PDF / photo paths below:
  github: '',
  linkedin: '',
  resumePdfUrl: '', // e.g. '/Makka_Sowjanya_Resume.pdf' once placed inside public/
  photoUrl: '', // e.g. '/media/sowjanya-photo.jpg' once placed inside public/media/
  university: 'Computer Science Undergraduate',
  graduationBadge: 'B.Tech CSE',
  location: 'India',
  summary:
    'Computer Science undergraduate focused on Generative AI, with experience building RAG pipelines, LLM-powered applications and automation workflows with structured JSON outputs, plus NLP classification systems. Backed by full-stack skills in React, FastAPI and Node.js and a solid grounding in data structures and algorithms.',
};

export const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export const roles = [
  'Generative AI Engineer',
  'RAG & LLM Builder',
  'Full-Stack Developer',
  'NLP & ML Enthusiast',
];

export const skills = [
  {
    group: 'Gen AI',
    tag: 'AI',
    items: ['LLMs', 'RAG', 'Prompt Engineering', 'Agentic AI'],
  },
  {
    group: 'Languages',
    tag: 'CODE',
    items: ['Python', 'TypeScript', 'Java', 'C++'],
  },
  {
    group: 'Web & Backend',
    tag: 'FULL-STACK',
    items: ['JavaScript', 'React.js', 'Node.js', 'FastAPI', 'REST APIs', 'HTML', 'CSS'],
  },
  {
    group: 'Databases',
    tag: 'DATA',
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    group: 'Tools & Automation',
    tag: 'DEVOPS',
    items: ['Git', 'GitHub Actions'],
  },
];

export const process = [
  [
    'Frame the Problem',
    'Start from manual bottlenecks—whether noisy job boards, scattered study notes, or unverified auctions—and define measurable goals.',
  ],
  [
    'Design the Pipeline',
    'Architect clean data flows, schema-validated JSON prompts, retrieval pipelines, and responsive API contracts.',
  ],
  [
    'Build & Integrate',
    'Ship full-stack features across React, FastAPI, Node.js, Spring Boot, and cloud databases with clean authentication and state.',
  ],
  [
    'Benchmark & Refine',
    'Tune model parameters, run automated tests like node:test, and polish edge cases before release.',
  ],
];

export const projects = [
  {
    id: 'ai-job-hunter',
    name: 'AI Job Hunter',
    subtitle: 'LLM-Powered Job Discovery & Matching Pipeline',
    category: 'Gen AI & ML',
    kind: 'Featured Project',
    problem:
      'Checking multiple job boards every day is time-consuming, and most listings are irrelevant to early-career engineers.',
    solution:
      'Built a TypeScript pipeline that runs daily via GitHub Actions, collects jobs from multiple sources, removes duplicates and filters out irrelevant roles. Gemini then scores each job against a candidate profile using structured JSON output, and the best matches are emailed as a daily digest.',
    tech: [
      'TypeScript',
      'Node.js',
      'Gemini API',
      'Google Sheets API',
      'GitHub Actions',
      'Nodemailer',
      'node:test',
    ],
    gh: '',
  },
  {
    id: 'studybuddy-ai',
    name: 'StudyBuddy AI',
    subtitle: 'Intelligent Learning Assistant',
    category: 'Gen AI & ML',
    kind: 'Featured Project',
    problem:
      'Students struggle to organize course materials and learn efficiently from lengthy notes, PDFs, and classroom resources.',
    solution:
      'Developed an AI-powered learning assistant with secure authentication and a RAG-based architecture integrating Google Classroom to retrieve study materials, answer context-aware questions, and generate quizzes and flashcards.',
    tech: [
      'React',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Google Classroom API',
      'Gemini / GPT-4o',
      'OAuth 2.0',
      'JWT',
      'Docker Compose',
    ],
    gh: '',
  },
  {
    id: 'emotion-music',
    name: 'Emotion-Based Music Player',
    subtitle: 'Real-Time Facial Emotion Recognition & Audio App',
    category: 'Gen AI & ML',
    kind: 'Featured Project',
    problem:
      "Music apps rarely respond to a listener's actual mood, making mood-based playlist curation manual and tedious.",
    solution:
      'Built a real-time emotion-aware music player that captures webcam input, classifies facial expressions into emotions using DeepFace, and automatically plays a matching song from curated playlists, with optional mood-history tracking.',
    tech: ['Python', 'OpenCV', 'DeepFace', 'Pygame', 'Flask'],
    gh: '',
  },
  {
    id: 'estate-auction',
    name: 'EstateAuction',
    subtitle: 'Real-Time Property Bidding Platform',
    category: 'Full Stack',
    kind: 'Internship Build · Adtip',
    problem:
      'Property auctions relied on manual bidding and paperwork, with no live, trustworthy way to verify bidders or close deals.',
    solution:
      'Built a live real-time property bidding platform with role-based access, synchronized auction timers, automated OCR-based KYC verification, and auto-generated closing agreements; debugged application-layer issues and collaborated with the engineering team on feature integration before release.',
    tech: ['React', 'Vite', 'Firebase Firestore', 'OCR KYC'],
    gh: '',
  },
  {
    id: 'news-classifier',
    name: 'News Classifier',
    subtitle: 'Multi-Category News Article Classification',
    category: 'Gen AI & ML',
    kind: 'Internship Build · Corizo',
    problem:
      'Large volumes of news articles needed to be sorted into categories quickly, without manual tagging.',
    solution:
      'Built an end-to-end NLP pipeline with TF-IDF vectorization, benchmarking multiple classifiers (including LinearSVC) to automatically sort articles into Sports, Politics, Business, and Technology; performed data cleaning, feature engineering, preprocessing, and parameter tuning.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'NLP', 'TF-IDF'],
    gh: '',
  },
];

export const jobs = [
  {
    role: 'Web Developer Intern',
    org: 'Adtip Private Limited',
    badge: 'Internship',
    projectTitle: 'EstateAuction — Real-Time Property Bidding Platform',
    pts: [
      'Built a live real-time property bidding platform with role-based access and synchronized auction timers.',
      'Implemented automated OCR-based KYC verification and auto-generated closing agreements.',
      'Debugged application-layer issues and collaborated with the engineering team on feature integration before release.',
    ],
    tools: ['React', 'Vite', 'Firebase Firestore'],
  },
  {
    role: 'Machine Learning Intern',
    org: 'Corizo',
    badge: 'Internship',
    projectTitle: 'News Classifier — Multi-Category News Article Classification',
    pts: [
      'Built an end-to-end NLP pipeline with TF-IDF vectorization to classify articles into Sports, Politics, Business, and Technology.',
      'Benchmarked multiple classifiers including LinearSVC across tuned hyperparameter configurations.',
      'Performed data cleaning, feature engineering, and text preprocessing for consistent evaluation.',
    ],
    tools: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'NLP'],
  },
  {
    role: 'Experience & Outreach Member',
    org: 'E-Cell Club',
    badge: '6 Months',
    projectTitle: 'Campus Entrepreneurship & Stakeholder Outreach',
    pts: [
      'Organized E-Cell events end-to-end, handling event management and on-ground coordination.',
      'Maintained strong communication with team members and external stakeholders to support outreach efforts.',
    ],
    tools: ['Event Operations', 'Stakeholder Outreach', 'Team Coordination'],
  },
];

export const achievements = [
  {
    title: 'Hackathon Runner-Up — Code4Purpose',
    subtitle: 'Full-Stack Medical Management System',
    description:
      'Built a full-stack medical management system under a strict hackathon deadline, owning backend logic, data flow, and frontend integration to place runner-up among competing teams.',
    tags: ['Full-Stack', 'Backend Logic', 'Data Flow', 'Rapid Prototyping'],
  },
];

export const certs = [
  {
    title: 'Java Certification',
    issuer: 'Core & Object-Oriented Java Programming',
  },
  {
    title: 'Adtip Internship Completion Certificate',
    issuer: 'Web Developer Intern — Adtip Private Limited',
  },
  {
    title: 'Corizo Internship Completion Certificate',
    issuer: 'Machine Learning Intern — Corizo',
  },
];

export const soft = [
  ['Structured Problem Solving', 'Turning ambiguous manual workflows into clean, testable pipelines.'],
  ['End-to-End Ownership', 'Shipping backend logic, data flow, and frontend integration together.'],
  ['Hackathon Execution', 'Delivering full-stack products cleanly under tight deadlines.'],
  ['Stakeholder Communication', 'Coordinating smoothly across engineering teams and external partners.'],
  ['Event & Team Coordination', 'Managing E-Cell initiatives from planning through on-ground execution.'],
  ['Model Benchmarking', 'Comparing classifiers and tuning parameters methodically on real data.'],
  ['Full-Stack Versatility', 'Switching comfortably between Python/FastAPI, Node.js, Spring Boot, and React.'],
  ['Continuous Learning', 'Advancing steadily from DSA fundamentals to Agentic AI and RAG systems.'],
];

export const chapters = [
  {
    num: '01',
    title: 'Generative AI & RAG',
    category: 'CORE FOCUS',
    description:
      'Designing retrieval-augmented generation pipelines and LLM applications that ground answers in real course materials and structured context.',
    tags: ['RAG', 'LLMs', 'Gemini / GPT-4o'],
  },
  {
    num: '02',
    title: 'Structured Automation',
    category: 'WORKFLOWS',
    description:
      'Building automated daily pipelines with GitHub Actions and structured JSON outputs so LLMs act reliably inside production workflows.',
    tags: ['TypeScript', 'GitHub Actions', 'Structured JSON'],
  },
  {
    num: '03',
    title: 'Full-Stack Craft',
    category: 'ENGINEERING',
    description:
      'Connecting React and Vite interfaces to FastAPI, Node.js, Spring Boot, PostgreSQL, and Firestore with clean auth and real-time state.',
    tags: ['React', 'FastAPI', 'Spring Boot'],
  },
  {
    num: '04',
    title: 'NLP & Computer Vision',
    category: 'APPLIED ML',
    description:
      'From TF-IDF and LinearSVC news classification at Corizo to real-time DeepFace emotion recognition with OpenCV and Flask.',
    tags: ['Scikit-learn', 'DeepFace', 'OpenCV'],
  },
  {
    num: '05',
    title: 'Code4Purpose Sprint',
    category: 'HACKATHON',
    description:
      'Placed Runner-Up at Code4Purpose by shipping a full-stack medical management system under pressure—owning backend logic, data flow, and UI.',
    tags: ['Runner-Up', 'Medical System', 'Team Delivery'],
  },
  {
    num: '06',
    title: 'E-Cell Outreach',
    category: 'LEADERSHIP',
    description:
      'Six months organizing E-Cell events end-to-end, coordinating on-ground logistics, and communicating with external stakeholders.',
    tags: ['Event Ops', 'Outreach', 'Collaboration'],
  },
  {
    num: '07',
    title: 'Always Building',
    category: 'GROWTH',
    description:
      'Grounded in Data Structures & Algorithms, Java, Python, and C++—continuously turning practical ideas into dependable software.',
    tags: ['DSA', 'Agentic AI', 'Ship Daily'],
  },
];
