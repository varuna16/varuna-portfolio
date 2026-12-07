export const PROFILE = {
  fullName: 'Varuna R',
  firstName: 'Varuna',
  watermark: 'VARUNA',
  roleHeadline: 'Aspiring Data Analyst · Fresher',
  email: 'varunarajesh16@gmail.com',
  phone: '+91 70100 74647',
  phoneRaw: '+917010074647',
  location: 'Bangalore, India',
  timezone: 'Asia/Kolkata',
  availability: 'OPEN TO DATA ANALYST ROLES',
  workMode: 'BANGALORE, INDIA',
  // Drop a photo into /public/portrait.jpg and set portraitUrl: `${import.meta.env.BASE_URL}portrait.jpg`
  portraitUrl: `${import.meta.env.BASE_URL}varuna.jpg`,
  objective:
    'Aspiring Data Analyst with foundational knowledge of SQL, Microsoft Excel, Power BI, and Python. Skilled in data handling, problem-solving, and analytical thinking — turning raw datasets into meaningful insights and data-driven decisions.',
  cgpa: '9.2 CGPA',
  degree: 'B.E — Electronics & Communication Engineering',
  college: 'Mahendra Engineering College, Namakkal',
  socials: [
    {
      label: 'Email',
      display: 'varunarajesh16@gmail.com',
      href: 'mailto:varunarajesh16@gmail.com',
      external: false,
    },
    {
      label: 'LinkedIn',
      display: 'www.linkedin.com/in/varuna-rajesh-335722267',
      href: 'https://www.linkedin.com/in/varuna-rajesh-335722267',
      external: true,
    },
    {
      label: 'GitHub',
      display: 'https://github.com/varunar1606',
      href: 'https://github.com/varunar1606',
      external: true,
    },
  ],
};

export const FLIP_ROLES = [
  { index: '01', total: '05', title: 'Data Analyst', sub: 'SQL · Excel · Power BI' },
  { index: '02', total: '05', title: 'BI & Dashboards', sub: 'KPIs · Trends · Insights' },
  { index: '03', total: '05', title: 'SQL Developer', sub: 'Schemas · JOINs · CRUD' },
  { index: '04', total: '05', title: 'Python & EDA', sub: 'Pandas · NumPy · Cleaning' },
  { index: '05', total: '05', title: 'ECE Graduate', sub: '9.2 CGPA · IoT & C/C++' },
];

export const DOORS = [
  {
    id: 'data-analytics',
    slug: 'data-analytics',
    number: '01',
    title: 'Data Analytics',
    shortNav: 'Data Analytics',
    color: '#22304a',
    colorDark: '#1c2840',
    accentSoft: 'rgba(34, 48, 74, 0.14)',
    tagline: 'From raw records to clear business KPIs',
    hideRoomTagline: true,
    checklist: [
      'Data cleaning & preprocessing',
      'Sales, profit & KPI tracking',
      'Interactive Power BI dashboards',
      'Excel reporting & trend discovery',
      'Actionable regional & product insights',
    ],
    roomIntro:
      'Transforming unorganized operational spreadsheets and multi-table records into clear Power BI dashboards, KPI scorecards, and strategic recommendations.',
    projects: [
      {
        id: 'sales-bi-dashboard',
        title: 'Sales and Business Performance Analysis Dashboard',
        badge: '',
        stack: ['Python', 'SQL', 'Microsoft Excel', 'Power BI'],
        summary: '',
        highlights: [
          'Cleaned and analyzed sales data using Python and SQL.',
          'Created an interactive Power BI dashboard to track sales, profit, and KPIs.',
          'Identified sales trends, top-performing products, and regional performance.',
          'Generated insights to support data-driven business decisions.',
        ],
        previewType: 'powerbi',
      },
    ],
  },
  {
    id: 'sql-databases',
    slug: 'sql-databases',
    number: '02',
    title: 'SQL & Databases',
    shortNav: 'SQL & Databases',
    color: '#4a3540',
    colorDark: '#3f2d37',
    accentSoft: 'rgba(74, 53, 64, 0.16)',
    tagline: 'Structured relational schemas built for reporting',
    checklist: [
      'Relational table architecture',
      'Primary & Foreign Key integrity',
      'CRUD operations & validation',
      'Multi-table JOIN reporting queries',
      'Accurate operational record retrieval',
    ],
    roomIntro: '',
    projects: [
      {
        id: 'gym-management-db',
        title: 'Gym Management Database',
        badge: '',
        stack: ['SQL', 'Relational Modeling', 'Primary & Foreign Keys', 'JOIN Queries'],
        summary: '',
        highlights: [],
        previewType: 'sql',
      },
    ],
  },
  {
    id: 'iot-engineering',
    slug: 'iot-engineering',
    number: '03',
    title: 'IoT',
    shortNav: 'IoT',
    color: '#a4552c',
    colorDark: '#8c4826',
    accentSoft: 'rgba(164, 85, 44, 0.15)',
    tagline: 'Connected sensors, cloud telemetry & real-time alerts',
    checklist: [
      'Automated portion & control logic',
      'Cloud data storage & remote access',
      'Real-time telemetry monitoring',
      'Low-supply & anomaly alert systems',
      'Embedded C / C++ & ECE foundations',
    ],
    roomIntro: '',
    projects: [
      {
        id: 'pet-sustenance-iot',
        title: 'Cloud Enhanced Intelligence Pet Sustenance System',
        badge: 'IoT & Cloud Project · Real-Time Monitoring',
        stack: ['IoT Hardware', 'Cloud Storage', 'Real-Time Telemetry', 'Alert System'],
        summary: '',
        highlights: [
          'Developed an automated feeding for accurate portion control. Enable a cloud-based platform for secure data storage and remote accessibility.',
          'Provide real-time monitoring for tracking pet feeding activities. Include an alert system for low supplies, misfeedings and abnormalities.',
        ],
        previewType: 'iot',
      },
    ],
  },
];

export const INTERNSHIPS = [
  {
    id: 'bdreamz',
    number: '01',
    role: 'Data Science Intern',
    company: 'BDreamz Global Solutions Pvt. Ltd.',
    duration: 'Data Science & Analytics',
    color: '#22304a',
    points: [
      'Worked with Python, SQL, Excel, and Power BI for data cleaning, analysis, and visualization.',
      'Performed data preprocessing and exploratory data analysis using Pandas and NumPy.',
      'Created interactive dashboards to visualize business trends.',
    ],
    tags: ['Python', 'SQL', 'Excel', 'Power BI', 'Pandas', 'NumPy'],
  },
  {
    id: 'techvolt',
    number: '02',
    role: 'Embedded System',
    company: 'TECHVOLT Software PVT. LTD',
    duration: '15-Day Internship',
    color: '#a4552c',
    points: [
      'Completed a 15-day internship in embedded systems design.',
      'Completed a mini project in embedded systems developing basic applications using C programming to demonstrate core concepts and practical implementation.',
    ],
    tags: ['Embedded Systems', 'C Programming', 'Mini Project'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.E – Electronics and Communication Engineering',
    school: 'Mahendra Engineering College, Namakkal',
    period: '2022 – 2026',
    score: '9.2 CGPA',
  },
  {
    degree: 'Higher Secondary (12th)',
    school: 'Cluny Matric Higher Secondary School, Salem',
    period: '2021 – 2022',
    score: '72.2%',
  },
];

export const SKILLS_GROUPS = [
  {
    label: 'Programming Skills',
    items: ['Python', 'SQL', 'C', 'C++', 'Basic Java'],
  },
  {
    label: 'Data Analysis',
    items: ['Advanced Excel', 'Power BI', 'Tableau', 'Pandas', 'NumPy', 'Data Cleaning', 'Data Manipulation'],
  },
  {
    label: 'Soft Skills',
    items: ['Critical Thinking', 'Effective Communication', 'Problem Solving'],
  },
];

export const CERTIFICATIONS = [
  { title: 'Java Programming', issuer: 'NPTEL', tag: 'Programming' },
  { title: 'Introduction to Internet of Things', issuer: 'NPTEL', tag: 'IoT' },
  { title: 'Web Development', issuer: 'Corizo', tag: 'Web' },
  { title: 'Python Programming', issuer: 'TCES I.T Education', tag: 'Data & Code' },
];

export const ABILITY_CARD = {
  name: 'VARUNA R',
  subtitle: 'DATA ANALYST · FRESHER',
  stats: [
    { label: 'SQL', value: 90 },
    { label: 'Power BI & Excel', value: 88 },
    { label: 'Python (Pandas / NumPy)', value: 85 },
    { label: 'Analytical Problem Solving', value: 92 },
  ],
  meta: [
    { key: 'LOCATION', val: 'Bangalore, India' },
    { key: 'DEGREE', val: 'B.E. ECE · 9.2' },
    { key: 'STATUS', val: 'Fresher' },
  ],
};
