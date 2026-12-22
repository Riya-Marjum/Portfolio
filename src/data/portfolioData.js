export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Riya Marjum',
  initials: 'RM',
  role: 'Full-Stack Developer | Building Modern Web Applications',
  stackTagline: 'Full-Stack Developer | React | Java | Spring Boot | Python',
  location: 'Dubai, UAE',
  visaStatus: 'Visit Visa',
  phone: '+971 56 803 3792',
  email: 'riyamarjum25@gmail.com',
  linkedin: 'https://www.linkedin.com/in/riya-marjum/',
  github: 'https://github.com/Riya-Marjum',
  resumePath: '/Riya_Marjum_Resume.pdf',
  heroIntro:
    'Computer Science graduate crafting secure, scalable full-stack web applications with React, Java Spring Boot, Python Flask, and relational databases. Currently based in Dubai, UAE and open to software engineering opportunities across India and the UAE.',
};

export const ABOUT = {
  summary: [
    'I am a Computer Science and Engineering graduate (B.Tech, CGPA 8.55/10) with hands-on experience in full-stack application development, frontend integration, backend API design, and relational database management across academic and personal projects.',
    'My core stack spans JavaScript, React, HTML5, and CSS3 on the frontend, paired with Java, Spring Boot, Python, Flask, Hibernate, and JDBC on the backend. I have built production-style applications featuring customer and administrator workflows, RESTful APIs, JWT authentication, and role-based authorization.',
    'I enjoy bridging clean, responsive user interfaces with reliable, secure server-side architecture and third-party service integrations—including AI/RAG pipelines with LangChain, Pinecone, and the Gemini API.',
  ],
  highlights: [
    {
      title: 'Full-Stack Architecture',
      detail: 'End-to-end web apps combining React frontends with Spring Boot and Flask REST APIs.',
    },
    {
      title: 'Security & Data Integrity',
      detail: 'Spring Security, JWT authentication, role-based access control, and transactional SQL.',
    },
    {
      title: 'AI & ML Foundations',
      detail: 'RAG chatbots with LangChain & Gemini API, plus applied ML research with TensorFlow & RDKit.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive, accessible interfaces and component-driven UI.',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'RESTful services, ORM persistence, and server-side logic.',
    items: ['Java', 'Spring Boot', 'Python (Basic)', 'Flask', 'Hibernate', 'JDBC'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational schema design, querying, and transactions.',
    items: ['PostgreSQL', 'MySQL', 'Oracle SQL'],
  },
  {
    id: 'security',
    title: 'Security & APIs',
    description: 'Authentication, authorization, and API design.',
    items: ['Spring Security', 'JWT', 'Role-Based Authorization', 'REST APIs'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, build automation, and development IDEs.',
    items: ['Git', 'GitHub', 'Maven', 'Eclipse', 'VS Code'],
  },
];

export const CORE_CONCEPTS = ['OOP', 'DSA', 'DBMS', 'Full-Stack Application Development'];

export const PROJECTS = [
  {
    id: 'shopsphere',
    title: 'ShopSphere',
    subtitle: 'Full-Stack E-Commerce Application',
    description:
      'A complete full-stack e-commerce platform supporting customer shopping journeys, sandboxed Razorpay-mock checkout, and administrator inventory and order management.',
    technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'React', 'PostgreSQL', 'JWT'],
    features: [
      'Customer and administrator functionalities including product browsing, category filtering, shopping cart, and order management.',
      'User registration, login, and role-based authorization powered by Spring Security and JWT authentication.',
      'REST API development using Spring Boot with PostgreSQL persistence via Spring Data JPA and Hibernate.',
      'Transactional checkout, inventory management, cancellation-related stock restoration, and simulated Razorpay payment workflows.',
    ],
    screenshots: [
      { src: '/projects/shopsphere-home.jpg', label: 'Storefront & Featured Products' },
      { src: '/projects/shopsphere-cart.png', label: 'Shopping Cart & Stock Check' },
      { src: '/projects/shopsphere-checkout.png', label: 'Checkout — Shipping Details' },
      { src: '/projects/shopsphere-payment.png', label: 'Payment Sandbox (Mock Gateway)' },
      { src: '/projects/shopsphere-confirmed.png', label: 'Order Confirmed Receipt' },
    ],
    githubUrl: 'https://github.com/Riya-Marjum',
    badge: 'Full-Stack • E-Commerce',
  },
  {
    id: 'lawloom',
    title: 'Lawloom',
    subtitle: 'AI-Powered Legal Chatbot (RAG)',
    description:
      'An AI-enhanced legal advisor chatbot using Retrieval-Augmented Generation (RAG) with Pinecone vector search and Google Gemini AI, achieving 85% accuracy against expert benchmarks.',
    technologies: ['Python', 'Flask', 'LangChain', 'Pinecone', 'Gemini API', 'MySQL'],
    features: [
      'Retrieval-Augmented Generation (RAG) pipeline using Hugging Face embeddings and Pinecone (ipc-guide vector index, top k=3 similarity search).',
      'Context-aware legal response synthesis powered by Google Generative AI (Gemini API) achieving 85% accuracy against expert benchmarks.',
      'Python Flask REST backend (/ and /get routes) with LangChain RAG orchestration and MySQL database integration.',
      'Interactive Legal Advisor web UI built with HTML, CSS, and JavaScript for real-time statute and case-law queries.',
    ],
    screenshots: [
      { src: '/projects/lawloom-ipc304.png', label: 'Legal Advisor UI — IPC Section 304 Query' },
      { src: '/projects/lawloom-criminal.png', label: 'Legal Advisor UI — Criminal Law Query' },
    ],
    githubUrl: 'https://github.com/Riya-Marjum',
    badge: 'AI / RAG • 85% Accuracy',
  },
  {
    id: 'drug-discovery',
    title: 'Drug Discovery Using Machine Learning',
    subtitle: '3-Layer Sequential AI Pipeline & Research',
    description:
      'A multi-stage computational drug discovery framework combining RDKit molecular descriptors, Random Forest drug-likeness screening, dual-branch CNN binding affinity prediction, and XGBoost disease ranking.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'RDKit', 'ChEMBL', 'XGBoost'],
    features: [
      'Layer 1 (Drug-Likeness): RDKit molecular descriptors + Random Forest (800 estimators) achieving 86.36% accuracy, 0.9354 ROC-AUC, 86.91% precision, and 85.62% recall.',
      'Layer 2 (Binding Affinity): Dual-branch CNN (KibaPredictor) trained on KIBA dataset with DeepSMILES & k-mer encoding (Pearson R = 0.8636, CI = 0.8787, RMSE = 0.4251).',
      'Layer 3 (Disease Indication): Multi-class XGBoost trained on 24,000+ drug-gene-disease samples ranking Top-5 treatable diseases with confidence scores.',
      'Published in IJRASET (Vol. 13, Issue XII, Dec 2025) and presented at the AGNI-S Conference.',
    ],
    screenshots: [
      { src: '/projects/drug-ui.jpg', label: 'AI-Driven Drug Discovery Platform UI' },
      { src: '/projects/drug-architecture.jpg', label: '3-Layer Sequential Pipeline Architecture' },
      { src: '/projects/drug-confusion.jpg', label: 'Drug-Likeness Model Confusion Matrix (86.36% Acc)' },
      { src: '/projects/drug-kiba.jpg', label: 'Binding Affinity: Actual vs Predicted KIBA Scores' },
    ],
    githubUrl: 'https://github.com/Riya-Marjum',
    badge: 'ML Research • 0.9354 ROC-AUC',
  },
  {
    id: 'moneylens',
    title: 'MoneyLens',
    subtitle: 'AI-Powered Income Prediction App',
    description:
      'An interactive machine learning web application developed during my AI/ML Internship at ICT Academy of Kerala to predict income categories (<=50K vs >50K) from demographic and financial features.',
    technologies: ['Python', 'Scikit-learn', 'Classification', 'Streamlit', 'Pandas'],
    features: [
      'End-to-end data preprocessing, cleaning, feature preparation, and data-labeling validation.',
      'Classification model predicting income brackets based on age, education, occupation, work hours, capital gain/loss, and country.',
      'Interactive web UI with real-time sliders, dropdowns, and instant prediction output.',
    ],
    screenshots: [
      { src: '/projects/moneylens-ui.png', label: 'MoneyLens Interactive Dashboard' },
      { src: '/projects/moneylens-inputs.png', label: 'Feature Inputs & Prediction' },
    ],
    githubUrl: 'https://github.com/Riya-Marjum',
    badge: 'Internship • AI / ML',
  },
];

export const EXPERIENCE = [
  {
    id: 'jspiders',
    role: 'Java Full Stack Developer Trainee',
    organization: 'JSpiders',
    location: 'Bengaluru',
    period: 'June 2026',
    type: 'Professional Training',
    points: [
      'Received practical training in Core Java, OOP, JDBC, JSP, Spring Boot, Hibernate, and SQL.',
      'Studied end-to-end full-stack application development and modern frontend technologies.',
    ],
  },
  {
    id: 'ict-kerala',
    role: 'AI/ML Intern',
    organization: 'ICT Academy of Kerala',
    location: 'Kerala',
    period: 'June 2025 – July 2025',
    type: 'Internship',
    points: [
      'Performed data preprocessing, cleaning, feature preparation, and data-labeling validation for machine learning tasks.',
      'Developed MoneyLens, an income prediction model built using classification algorithms.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  institution: 'Ahalia School of Engineering and Technology',
  university: 'APJ Abdul Kalam Technological University',
  period: 'April 2026',
  cgpa: '8.55 / 10',
};

export const ACHIEVEMENTS = [
  {
    id: 'tink-her-hack',
    title: '1st Place – Tink-Her-Hack 3.0',
    detail: 'Secured first place among 630+ competing teams.',
    category: 'Award',
  },
  {
    id: 'icaset-2025',
    title: 'Best Presentation Award – ICASET 2025',
    detail: 'Recognized for research presentation excellence.',
    category: 'Award',
  },
  {
    id: 'ibm-ds',
    title: 'IBM – Data Science Methodology',
    detail: 'Verified certification in structured data science workflows.',
    category: 'Certification',
  },
  {
    id: 'meta-fe',
    title: 'Meta – Introduction to Front-End Development',
    detail: 'Certification covering modern web UI and front-end fundamentals.',
    category: 'Certification',
  },
];
