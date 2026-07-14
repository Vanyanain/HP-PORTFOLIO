// All portfolio content — sourced from "batch 1" (identity & skills) and "batch 2" (links, certs, projects).

export const IDENTITY = {
  name: 'Vanya Nain',
  roles: ['Machine Learning Engineer', 'Financial AI Enthusiast', 'Android Developer'],
  tagline:
    '“Happiness can be found, even in the darkest of times, if one only remembers to turn on the light.” — Albus Dumbledore',
  intro:
    'Building intelligent systems, financial AI projects, and immersive digital experiences where creativity, technology, and a touch of magic come together.',
  status: 'IAFA Intern @ Protiviti India',
  education: 'B.Tech CSE @ SRM IST · CGPA 9.90 · Class of 2027',
  resume: '/resume/vanya-nain-resume.pdf',
  house: 'Ravenclaw',
  wand: 'Glitter flair',
  links: {
    github: 'https://github.com/Vanyanain',
    linkedin: 'https://www.linkedin.com/in/vanya-nain-2a5739303/',
    kaggle: 'https://www.kaggle.com/vanyanain',
    email: 'vanyanain19@gmail.com',
  },
};

export const SKILLS = [
  {
    group: 'Technical Skills',
    icon: '⚡',
    items: [
      'Python', 'Java', 'SQL', 'Android Development', 'Machine Learning', 'Deep Learning',
      'Data Structures & Algorithms', 'Object-Oriented Programming', 'Data Analysis',
    ],
  },
  {
    group: 'Frameworks & Libraries',
    icon: '🧪',
    items: [
      'TensorFlow / Keras', 'Scikit-learn', 'PyTorch', 'Pandas', 'NumPy', 'Plotly',
      'Matplotlib', 'Streamlit', 'LightGBM', 'OpenAI Gym / Stable-Baselines3',
    ],
  },
  {
    group: 'Core Domains',
    icon: '🔮',
    items: [
      'Machine Learning', 'Deep Learning', 'Financial Analytics', 'Quantitative Finance',
      'Time Series Forecasting', 'Reinforcement Learning', 'Predictive Modeling',
      'Data Visualization', 'Android Application Development',
    ],
  },
  {
    group: 'Tools & Platforms',
    icon: '🛠',
    items: [
      'Git & GitHub', 'Android Studio', 'Streamlit', 'Firebase', 'Azure Cloud',
      'Room Database (SQLite)', 'ML Kit OCR',
    ],
  },
  {
    group: 'Soft & Creative Skills',
    icon: '🪄',
    items: [
      'Creative Problem Solving', 'Storytelling Through Design', 'UI/UX Thinking',
      'Analytical Thinking', 'Research & Experimentation', 'Team Collaboration',
      'Leadership & Event Coordination', 'Cinematic & Anime-Inspired Visual Creativity',
    ],
  },
];

export const PROJECTS = [
  {
    spell: 'Gringotts Expense Manager',
    subtitle: 'SmartWallet — Android expense tracking',
    icon: '🏦',
    description:
      'A full-stack Android expense management application inspired by the wizarding vaults of Gringotts — intelligently tracks expenses, scans receipts using OCR, manages multi-currency transactions, and securely synchronizes financial data through cloud services. Built with modern Android architecture principles and scalable backend integration.',
    stack: ['Java', 'Android MVVM', 'Room DB', 'LiveData', 'ML Kit OCR', 'CameraX', 'Retrofit', 'Spring Boot', 'Azure', 'Firebase', 'WorkManager'],
    links: [{ label: 'GitHub', url: 'https://github.com/Vanyanain/Automated-Expense-Manager.git' }],
  },
  {
    spell: 'Defense Against the Financial Dark Arts',
    subtitle: 'Credit Card Fraud Detection',
    icon: '🛡',
    description:
      'A machine learning–based fraud detection system that identifies fraudulent financial transactions from historical datasets. Applied data preprocessing, exploratory data analysis, class-imbalance handling, and multiple classification algorithms to improve detection accuracy — with an interactive Streamlit dashboard for real-time fraud prediction and transaction analysis.',
    stack: ['Python', 'Scikit-learn', 'LightGBM', 'TensorFlow/Keras', 'Pandas', 'NumPy', 'Plotly', 'Streamlit', 'imbalanced-learn'],
    links: [
      { label: 'GitHub — imbalanced data', url: 'https://github.com/Vanyanain/credit-card-fraud-detection.git' },
      { label: 'GitHub — balanced data', url: 'https://github.com/Vanyanain/credit-card-fraud-detection-balanced-data.git' },
    ],
  },
  {
    spell: 'The Time-Turner',
    subtitle: 'AI Productivity Assistant — deadline planning',
    icon: '⏳',
    description:
      'An AI-powered task management platform for planning and prioritising deadlines — a Time-Turner for overloaded schedules. Ships secure REST APIs and AI-assisted planning features that organise, schedule and rank everything due before it is due.',
    stack: ['React', 'FastAPI', 'Python', 'SQLite', 'JavaScript'],
    links: [{ label: 'GitHub', url: 'https://github.com/Vanyanain/deadline.git' }],
  },
  {
    spell: 'The Chamber of Wealth',
    subtitle: 'Portfolio Optimization Dashboard',
    icon: '💎',
    description:
      'A portfolio optimization dashboard analyzing risk-return tradeoffs and generating optimized investment portfolios using Modern Portfolio Theory. Implements efficient-frontier analysis, Sharpe-ratio optimization, and portfolio allocation strategies over historical market data with quantitative analytics libraries.',
    stack: ['Python', 'Pandas', 'NumPy', 'Plotly', 'PyPortfolioOpt', 'QuantStats', 'yfinance', 'Streamlit'],
    links: [{ label: 'GitHub', url: 'https://github.com/Vanyanain/portfolio-optimisation-dashboard.git' }],
  },
  {
    spell: 'The Room of Requirement',
    subtitle: 'Reinforcement Learning Trading Agent',
    icon: '🗝',
    description:
      'A reinforcement learning–based trading and hedging system that dynamically adjusts trading decisions according to market conditions and financial indicators. Implements advanced RL algorithms such as DQN and PPO to optimize strategies, minimize portfolio risk, and improve long-term returns in simulated financial environments.',
    stack: ['Python', 'Stable-Baselines3', 'FinRL', 'OpenAI Gym', 'PyTorch', 'Pandas', 'NumPy', 'Plotly', 'Streamlit'],
    links: [{ label: 'GitHub', url: 'https://github.com/Vanyanain/RL-Trading-agent.git' }],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AI Upskilling Certificate: Technical Foundations',
    issuer: 'Qualcomm Technologies, Inc.',
    image: '/certs/qualcomm-ai-upskilling.jpg',
    url: 'https://www.credly.com/badges/65a40a95-b2b0-4f47-aad6-6a4757ad67e9/public_url',
  },
  {
    title: 'Machine Learning for Data Science Projects',
    issuer: 'IBM SkillsBuild',
    image: '/certs/ibm-ml-data-science.png',
    url: 'https://www.credly.com/badges/27b178dd-a45c-4aa1-a738-747f0fd8e41a/public_url',
  },
  {
    title: 'Time Series',
    issuer: 'Kaggle',
    image: '/certs/kaggle-time-series.png',
    url: 'https://www.kaggle.com/learn/certification/vanyanain/time-series',
  },
  {
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    image: '/certs/hackerrank-sql-advanced.png',
    url: 'https://www.hackerrank.com/certificates/a5c11e3320de',
  },
  {
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    image: '/certs/hackerrank-sql.png',
    url: 'https://www.hackerrank.com/certificates/8557fafedede',
  },
  {
    title: 'Data Science Master Course',
    issuer: 'Coding Blocks',
    image: '/certs/codingblocks-data-science.jpg',
    url: 'https://online.codingblocks.com/certificates/CBOL-332971-a449a6dd',
  },
  {
    title: 'Master Data Structures & Algorithms using Java',
    issuer: 'Coding Blocks',
    image: '/certs/codingblocks-dsa-java.jpg',
    url: 'https://online.codingblocks.com/certificates/CBOL-322468-4776413a',
  },
  {
    title: 'Natural Language Processing',
    issuer: 'NPTEL',
    image: '/certs/nptel-nlp.png',
    url: null,
  },
];

export const EXPERIENCE = [
  {
    period: 'Jun 2026 — Present',
    title: 'IAFA Intern',
    place: 'Protiviti India · Gurugram',
    detail:
      'Developing Agentic AI solutions for finance and audit workflows, exploring Microsoft Copilot integration and enterprise AI automation, and contributing to process optimisation and technology-driven solutions.',
  },
  {
    period: 'Class of 2027',
    title: 'B.Tech, Computer Science & Engineering',
    place: 'SRM Institute of Science and Technology',
    detail:
      'CGPA 9.90. Class Representative (2nd–4th semester), facilitating communication between faculty and peers.',
  },
  {
    period: 'Sep 2025 — May 2026',
    title: 'Curation Lead',
    place: 'TEDx SRMIST',
    detail: 'Led speaker curation and coordinated event content and storytelling.',
  },
  {
    period: 'Jul 2024 — Apr 2026',
    title: 'Tech Team Core Member',
    place: 'ISTE SRMIST',
    detail: 'Organised technical workshops, coding events, and student engagement activities.',
  },
  {
    period: 'May 2025 — Jul 2025',
    title: 'Volunteer',
    place: 'Family Planning Association of India',
    detail: 'Participated in awareness drives, education initiatives, and community outreach programs.',
  },
];

// The six classrooms of the castle — one per portfolio section.
export const SECTIONS = [
  { id: 'about',    nav: 'About Me',        room: 'Charms Classroom',           icon: '🪄' },
  { id: 'skills',   nav: 'Skills',          room: 'Potions Classroom',          icon: '⚗' },
  { id: 'projects', nav: 'Projects',        room: 'Transfiguration Classroom',  icon: '🌀' },
  { id: 'certs',    nav: 'Certifications',  room: 'Herbology Classroom',        icon: '🌿' },
  { id: 'journey',  nav: 'Experience',      room: 'Platform 9¾',                icon: '🚂' },
  { id: 'contact',  nav: 'Contact',         room: 'The Astronomy Tower',        icon: '🦉' },
];
