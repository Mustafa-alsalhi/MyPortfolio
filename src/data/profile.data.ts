import type {
  AboutPillar,
  CertificationGroup,
  EducationItem,
  ExperienceItem,
  HeroStat,
  LocalizedText,
  ServiceItem,
  SkillCategory,
} from '../types/portfolio.types';

export const heroStats: HeroStat[] = [
  {
    id: 'systems',
    numericValue: 4,
    label: {
      ar: 'أنظمة ومنصات رئيسية',
      en: 'Core Production Systems',
    },
    detail: {
      ar: 'ERP، ضيافة، تجارة وتوصيل متعددة المتاجر',
      en: 'ERP, hospitality, and multi-vendor commerce',
    },
  },
  {
    id: 'fullstack',
    valueText: {
      ar: 'Full Stack',
      en: 'Full Stack',
    },
    label: {
      ar: 'تغطية متكاملة',
      en: 'End-to-End Coverage',
    },
    detail: {
      ar: 'واجهات ASP.NET Core + ويب (React / Angular) + موبايل (Flutter)',
      en: 'ASP.NET Core APIs + Web (React / Angular) + Mobile (Flutter)',
    },
  },
  {
    id: 'architecture',
    valueText: {
      ar: 'Clean Arch',
      en: 'Clean Arch',
    },
    label: {
      ar: 'هندسة ومنطق أعمال',
      en: 'Architecture & Logic',
    },
    detail: {
      ar: 'Clean Architecture, SOLID, Double-Entry Accounting',
      en: 'Clean Architecture, SOLID, Double-Entry Accounting',
    },
  },
  {
    id: 'bilingual',
    valueText: {
      ar: 'RTL / LTR',
      en: 'RTL / LTR',
    },
    label: {
      ar: 'ثنائية اللغة',
      en: 'Bilingual UX',
    },
    detail: {
      ar: 'تجربة عربية وإنجليزية متكاملة الاتجاهين',
      en: 'Native Arabic & English dual-direction interfaces',
    },
  },
];

export const aboutPillars: AboutPillar[] = [
  {
    id: 'backend-arch',
    title: {
      ar: 'أنظمة متكاملة ومعمارية خلفية نظيفة',
      en: 'End-to-End Systems & Clean Backend Architecture',
    },
    description: {
      ar: 'تصميم وبناء واجهات API آمنة وقابلة للاختبار والتوسع تفصل منطق الأعمال عن البنية التحتية وتتعامل بدقة مع العمليات المالية والمخزنية.',
      en: 'Designing secure, testable APIs that cleanly decouple business rules from infrastructure and handle complex financial and inventory workflows.',
    },
    tags: ['.NET', 'Clean Architecture', 'SOLID', 'EF Core'],
  },
  {
    id: 'modern-web',
    title: {
      ar: 'واجهات ويب حديثة وقابلة للتوسيع',
      en: 'Modern, Scalable Web Interfaces',
    },
    description: {
      ar: 'تطوير واجهات تفاعلية سريعة الاستجابة بهندسة مكونات نظيفة، وإمكانية وصول عالية، ودعم كامل لاتجاهي RTL وLTR.',
      en: 'Building responsive, accessible interfaces with clean component architecture, strict TypeScript typing, and native RTL/LTR support.',
    },
    tags: ['React', 'TypeScript', 'Tailwind', 'RTL-LTR'],
  },
  {
    id: 'mobile-integration',
    title: {
      ar: 'تطبيقات موبايل وتكامل شامل بين الطبقات',
      en: 'Mobile Apps & Cross-Layer Integration',
    },
    description: {
      ar: 'ربط تطبيقات Flutter والويب بـ Backend موحد وموثّق، مع مزامنة فورية وحسابات جغرافية ومصادقة موحدة عبر JWT.',
      en: 'Connecting Flutter mobile apps and web clients to a single documented backend with real-time sync, geo workflows, and JWT auth.',
    },
    tags: ['Flutter', 'RESTful API', 'JWT', 'OpenAPI'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'dotnet-backend',
    title: {
      ar: 'الواجهات الخلفية والمعمارية (.NET Backend)',
      en: '.NET Backend & Architecture',
    },
    subtitle: {
      ar: 'تطوير الأنظمة المؤسسية ومنطق الأعمال الآمن',
      en: 'Enterprise APIs, security & domain modeling',
    },
    items: [
      { name: 'ASP.NET Core', featured: true },
      { name: 'C#', featured: true },
      { name: 'Entity Framework Core' },
      { name: 'LINQ' },
      { name: 'RESTful API' },
      { name: 'Database Migrations' },
      { name: 'JWT' },
      { name: 'Authentication & Authorization' },
      { name: 'CORS' },
      { name: 'Middleware' },
      { name: 'Dependency Injection' },
      { name: 'Clean Architecture' },
      { name: 'SOLID Principles' },
      { name: 'xUnit' },
      { name: 'Laravel' },
    ],
  },
  {
    id: 'frontend-mobile',
    title: {
      ar: 'الواجهات الأمامية وتطبيقات الموبايل',
      en: 'Frontend Web & Mobile Apps',
    },
    subtitle: {
      ar: 'واجهات حديثة وتفاعلية عبر الويب والموبايل',
      en: 'Modern web interfaces & cross-platform mobile',
    },
    items: [
      { name: 'React', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'JavaScript' },
      { name: 'Tailwind CSS' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'DOM' },
      { name: 'Responsive Web Design' },
      { name: 'Bootstrap' },
      { name: 'Angular (18/21)' },
      { name: 'Angular Material' },
      { name: 'Flutter' },
    ],
  },
  {
    id: 'languages',
    title: {
      ar: 'لغات البرمجة',
      en: 'Programming Languages',
    },
    subtitle: {
      ar: 'لغات متعددة لتغطية الخلفية والواجهة والبيانات',
      en: 'Multi-paradigm backend, frontend & query languages',
    },
    items: [
      { name: 'C#' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'PHP' },
      { name: 'Python' },
    ],
  },
  {
    id: 'databases',
    title: {
      ar: 'قواعد البيانات',
      en: 'Databases',
    },
    subtitle: {
      ar: 'نمذجة علائقية وفهرسة واستعلامات محسّنة',
      en: 'Relational modeling, indexing & query optimization',
    },
    items: [
      { name: 'SQL Server' },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    id: 'devops-maps',
    title: {
      ar: 'الأدوات والنشر والخرائط',
      en: 'Tooling, Deployment & Maps',
    },
    subtitle: {
      ar: 'بيئة التطوير، توثيق APIs، والنشر السحابي',
      en: 'IDEs, API documentation, containerization & cloud',
    },
    items: [
      { name: 'Visual Studio' },
      { name: 'VS Code' },
      { name: 'Cursor' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Postman' },
      { name: 'OpenAPI / Swagger' },
      { name: 'Docker' },
      { name: 'Railway' },
      { name: 'Leaflet' },
      { name: 'Google Maps' },
    ],
  },
  {
    id: 'os-docs',
    title: {
      ar: 'الأنظمة والتوثيق',
      en: 'Operating Systems & Documentation',
    },
    subtitle: {
      ar: 'بيئات العمل المتنوعة والتوثيق الهندسي',
      en: 'Multi-OS workflows & technical documentation',
    },
    items: [
      { name: 'Windows 11' },
      { name: 'Ubuntu' },
      { name: 'Kali Linux' },
      { name: 'macOS' },
      { name: 'Microsoft Office (Word, Excel, PowerPoint, Visio)' },
    ],
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: 'fullstack-react-dotnet',
    iconName: 'layers',
    title: {
      ar: 'أنظمة الويب المتكاملة (Full Stack React & .NET)',
      en: 'Full Stack React & .NET Web Systems',
    },
    description: {
      ar: 'بناء تطبيقات ويب حديثة وسريعة الاستجابة بـ React وTypeScript مرتبطة بواجهات ASP.NET Core API آمنة وعالية الأداء.',
      en: 'Building modern, responsive React & TypeScript web applications backed by secure, high-performance ASP.NET Core APIs.',
    },
    deliverables: {
      ar: [
        'معمارية Clean Architecture قابلة للتوسع والصيانة',
        'نظام مصادقة وصلاحيات محمي بـ JWT',
        'واجهات ثنائية اللغة (RTL / LTR) متجاوبة بالكامل',
      ],
      en: [
        'Maintainable Clean Architecture & SOLID codebase',
        'JWT authentication & granular role-based access control',
        'Fully responsive bilingual (RTL / LTR) user interfaces',
      ],
    },
    tags: ['React', 'TypeScript', 'ASP.NET Core', 'SQL Server'],
  },
  {
    id: 'erp-accounting',
    iconName: 'database',
    title: {
      ar: 'أنظمة ERP وإدارة الأعمال والمحاسبة',
      en: 'ERP, Business Operations & Accounting Systems',
    },
    description: {
      ar: 'تصميم وتنفيذ أنظمة تخطيط موارد المؤسسات ونقاط البيع والمخزون بتعقيدات محاسبية وتشغيلية حقيقية.',
      en: 'Designing and delivering enterprise ERP, POS, and inventory platforms tailored to real operational and accounting workflows.',
    },
    deliverables: {
      ar: [
        'دعم تعدد المؤسسات والفروع (Multi-Tenancy)',
        'محاسبة قيد مزدوج وتقارير وقوائم مالية دقيقة',
        'إدارة المخزون والدُفعات والصلاحيات متعددة الأدوار',
      ],
      en: [
        'Multi-Organization & multi-branch tenancy support',
        'Double-entry accounting & financial reporting',
        'Batch/FEFO inventory tracking & multi-role workflows',
      ],
    },
    tags: ['ERP', 'Double-Entry', 'Multi-Tenant', 'EF Core'],
  },
  {
    id: 'mobile-apis',
    iconName: 'smartphone',
    title: {
      ar: 'تطبيقات الموبايل (Flutter) وواجهات API الموثّقة',
      en: 'Flutter Mobile Apps & Documented APIs',
    },
    description: {
      ar: 'تطوير تطبيقات موبايل متصلة بنفس الخادم المركزي مع توثيق كامل لنقاط النهاية عبر OpenAPI/Swagger.',
      en: 'Developing cross-platform Flutter apps connected to a unified backend with complete OpenAPI/Swagger documentation.',
    },
    deliverables: {
      ar: [
        'واجهات RESTful API موثّقة وجاهزة للاختبار عبر Swagger',
        'تكامل خرائط ومواقع جغرافية (Leaflet / Google Maps)',
        'نشر سحابي وإعداد بيئة الإنتاج',
      ],
      en: [
        'Clean RESTful APIs documented via OpenAPI / Swagger',
        'Geo-location & distance-based workflow integration',
        'Cloud deployment & production environment setup',
      ],
    },
    tags: ['Flutter', 'RESTful API', 'OpenAPI/Swagger', 'Docker'],
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    id: 'arf-development',
    role: {
      ar: 'منسق فعاليات وعمليات (متطوع)',
      en: 'Events & Operations Coordinator (Volunteer)',
    },
    organization: {
      ar: 'مؤسسة أرف للتنمية',
      en: 'Arf Development Foundation',
    },
    period: {
      ar: 'أكتوبر 2025 – ديسمبر 2025',
      en: 'Oct 2025 – Dec 2025',
    },
    location: {
      ar: 'تعز، اليمن',
      en: 'Taiz, Yemen',
    },
    description: {
      ar: 'تنسيق الجوانب التشغيلية والتنظيمية للفعاليات والأنشطة المجتمعية وضمان سلاسة تدفق العمل.',
      en: 'Coordinated operational logistics and community event execution to ensure smooth, well-documented workflows.',
    },
    achievements: {
      ar: [
        'تنظيم الفعاليات وتنسيق جداول التنفيذ مع الفرق المشاركة.',
        'استقبال المستفيدين وتوجيههم وفق مسارات منظمة.',
        'إدارة توثيق الأنشطة وإعداد السجلات التشغيلية.',
      ],
      en: [
        'Organized events and coordinated execution schedules across teams.',
        'Managed beneficiary reception and structured onboarding workflows.',
        'Maintained activity documentation and operational records.',
      ],
    },
  },
  {
    id: 'humanitarian-field',
    role: {
      ar: 'مساعد ميداني',
      en: 'Field Assistant',
    },
    organization: {
      ar: 'منظمة إنسانية',
      en: 'Humanitarian Organization',
    },
    period: {
      ar: 'يونيو 2023 – أغسطس 2023',
      en: 'Jun 2023 – Aug 2023',
    },
    location: {
      ar: 'اليمن',
      en: 'Yemen',
    },
    description: {
      ar: 'العمل الميداني المنظم في جمع البيانات والتحقق من السجلات والتنسيق اليومي مع الفريق.',
      en: 'Executed structured field data collection, beneficiary registration, and daily team coordination.',
    },
    achievements: {
      ar: [
        'جمع البيانات الميدانية بدقة ومراجعتها قبل الاعتماد.',
        'تسجيل بيانات المستفيدين وتحديث قواعد البيانات الميدانية.',
        'تنسيق المهام الميدانية مع أعضاء الفريق لضمان الالتزام بالخطة.',
      ],
      en: [
        'Collected and verified field data with high accuracy.',
        'Registered beneficiary records and maintained structured entries.',
        'Coordinated daily field tasks with team members on schedule.',
      ],
    },
  },
];

export const educationsData: EducationItem[] = [
  {
    id: 'taiz-bsc',
    degree: {
      ar: 'بكالوريوس تقنية معلومات',
      en: 'B.Sc. in Information Technology',
    },
    institution: {
      ar: 'كلية الحاسبات وتقنية المعلومات، جامعة تعز (فرع التربة)',
      en: 'Faculty of Computers & Information Technology, Taiz University (Al-Turba Branch)',
    },
    period: {
      ar: 'التخرج المتوقع: 2026–2027',
      en: 'Expected Graduation: 2026–2027',
    },
    details: {
      ar: 'تأسيس أكاديمي في هندسة البرمجيات، قواعد البيانات، الشبكات، وهياكل البيانات والخوارزميات.',
      en: 'Academic foundation in software engineering, database systems, computer networks, and algorithms.',
    },
  },
  {
    id: 'genius-english',
    degree: {
      ar: 'دبلوم دراسات تقنية في اللغة الإنجليزية',
      en: 'Technical Diploma in English Language',
    },
    institution: {
      ar: 'معهد جينياس للتدريب والتأهيل',
      en: 'Genius Training & Rehabilitation Institute',
    },
    period: {
      ar: '2021–2022',
      en: '2021–2022',
    },
    details: {
      ar: 'تطوير مهارات اللغة الإنجليزية التقنية والمهنية للقراءة والتواصل وكتابة الوثائق.',
      en: 'Focused on technical and professional English communication, reading, and documentation.',
    },
  },
  {
    id: 'newskills-icdl',
    degree: {
      ar: 'دبلوم دراسات تقنية ورخصة دولية',
      en: 'Technical Studies Diploma & International License',
    },
    institution: {
      ar: 'معهد نيوسكلز',
      en: 'NewSkills Institute',
    },
    period: {
      ar: 'نوفمبر 2021 – فبراير 2022',
      en: 'Nov 2021 – Feb 2022',
    },
    details: {
      ar: 'مهارات الحاسوب الأساسية والمتقدمة، إدارة الملفات، وأدوات الإنتاجية المكتبية.',
      en: 'Core and advanced computing fundamentals, systems usage, and office productivity tools.',
    },
  },
];

export const certificationGroups: CertificationGroup[] = [
  {
    id: 'cisco',
    issuer: { ar: 'Cisco Networking Academy', en: 'Cisco Networking Academy' },
    badge: 'Cisco',
    items: {
      ar: [
        'برمجة Python',
        'مقدمة في الأمن السيبراني',
        'أساسيات الشبكات',
        'مقدمة في إنترنت الأشياء (IoT)',
        'Kali Linux',
        'مقدمة في الذكاء الاصطناعي',
      ],
      en: [
        'Python Programming',
        'Introduction to Cybersecurity',
        'Networking Essentials',
        'Introduction to IoT',
        'Kali Linux',
        'Introduction to Artificial Intelligence',
      ],
    },
  },
  {
    id: 'dubai-ai',
    issuer: {
      ar: 'مركز دبي لاستخدامات الذكاء الاصطناعي',
      en: 'Dubai Centre for Artificial Intelligence',
    },
    badge: 'One Million Prompters',
    items: {
      ar: [
        'برنامج "مليون خبير في الأوامر التوجيهية" (One Million Prompters) — الذكاء الاصطناعي التطبيقي، هندسة الأوامر، والإنتاجية الرقمية.',
      ],
      en: [
        'One Million Prompters Program — Applied AI, Prompt Engineering, and Digital Productivity.',
      ],
    },
  },
  {
    id: 'newskills-se',
    issuer: { ar: 'معهد نيوسكلز', en: 'NewSkills Institute' },
    badge: 'Software Engineering',
    items: {
      ar: ['شهادة هندسة البرمجيات'],
      en: ['Software Engineering Certificate'],
    },
  },
  {
    id: 'mindluster',
    issuer: { ar: 'Mind Luster', en: 'Mind Luster' },
    badge: 'Full Stack & DB',
    items: {
      ar: [
        'تطوير الواجهات الأمامية والخلفية (Frontend & Backend)',
        'تطوير التطبيقات',
        'ربط قواعد بيانات Java مع MySQL باستخدام JDBC',
      ],
      en: [
        'Frontend & Backend Development',
        'Application Development',
        'Connecting Java Databases with MySQL using JDBC',
      ],
    },
  },
];

export const edraakCourses: { ar: string[]; en: string[] } = {
  ar: [
    'الإنجليزية للتواصل في بيئة العمل',
    'مهارات المحادثة الإنجليزية 1',
    'علم البيانات وتعلم الآلة',
    'مهارات التفويض والتدريب الإداري',
    'اتخاذ القرارات التجارية',
    'مبادئ إدارة الموارد البشرية',
    'نجاح العمل التعاوني',
    'كتابة التقارير',
  ],
  en: [
    'English for Workplace Communication',
    'English Conversation Skills 1',
    'Data Science & Machine Learning',
    'Delegation & Management Coaching Skills',
    'Business Decision Making',
    'Principles of Human Resource Management',
    'Collaborative Teamwork Success',
    'Report Writing',
  ],
};

export const architectureNodes: { label: string; sub: LocalizedText }[] = [
  {
    label: 'React UI',
    sub: { ar: 'TypeScript · Tailwind · RTL/LTR', en: 'TypeScript · Tailwind · RTL/LTR' },
  },
  {
    label: 'ASP.NET Core API',
    sub: { ar: 'Clean Architecture · JWT · SOLID', en: 'Clean Architecture · JWT · SOLID' },
  },
  {
    label: 'SQL Server',
    sub: { ar: 'EF Core · Migrations · Double-Entry', en: 'EF Core · Migrations · Double-Entry' },
  },
];
