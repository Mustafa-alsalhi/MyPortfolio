import type { ProjectItem } from '../types/portfolio.types';

export const projectsData: ProjectItem[] = [
  {
    slug: 'pharmaplus-erp',
    title: {
      ar: 'PharmaPlus — نظام ERP وPOS وSaaS للصيدليات',
      en: 'PharmaPlus — Pharmacy ERP, POS & SaaS',
    },
    subtitle: {
      ar: 'إدارة الصيدليات وسلاسلها بمحاسبة قيد مزدوج وتتبع FEFO',
      en: 'Multi-branch pharmacy management with double-entry accounting & FEFO tracking',
    },
    category: 'erp',
    categoryLabel: {
      ar: 'أنظمة ERP ومحاسبة',
      en: 'ERP & Accounting',
    },
    period: {
      ar: 'نظام إنتاجي متكامل',
      en: 'Enterprise System',
    },
    summary: {
      ar: 'نظام ERP ونقاط بيع (POS) ومنصة SaaS لإدارة الصيدليات وسلاسلها، يدمج محاسبة القيد المزدوج، تتبع الدُفعات والصلاحية وفق مبدأ FEFO، المزامنة المحلية، ودعم كامل للغتين العربية والإنجليزية.',
      en: 'Comprehensive ERP, POS, and SaaS platform for pharmacies and pharmacy chains featuring double-entry accounting, FEFO batch & expiry tracking, local sync support, and full bilingual RTL/LTR experience.',
    },
    problem: {
      ar: 'تعاني الصيدليات وسلاسلها من تشتت البيانات بين نقاط البيع والمخزون والحسابات المالية، مع مخاطر تلف الأدوية منتهية الصلاحية وغياب المزامنة الفورية بين الفروع.',
      en: 'Pharmacies and multi-branch chains face disconnected POS, inventory, and financial ledgers, leading to expired-stock losses and inconsistent branch synchronization.',
    },
    solution: {
      ar: 'بناء منصة موحدة تربط المبيعات والمخزون تلقائياً بدفتر الأستاذ وفق محاسبة القيد المزدوج، مع فرض صرف الدُفعات الأقرب انتهاءً (FEFO) ومزامنة محلية تحافظ على استمرارية العمل.',
      en: 'Engineered a unified system linking POS transactions and stock movements directly to double-entry general ledger entries, enforcing FEFO dispensing and resilient local sync.',
    },
    architecture: {
      ar: 'واجهة برمجية مبنية بـ ASP.NET Core 10 متصلة بقاعدة بيانات SQL Server، مع واجهة أمامية بـ Angular 21 تدعم RTL/LTR بالكامل.',
      en: 'ASP.NET Core 10 backend API backed by SQL Server, paired with a responsive bilingual RTL/LTR Angular 21 frontend.',
    },
    highlights: {
      ar: [
        'محاسبة قيد مزدوج آلية لكل عمليات البيع والشراء والمرتجعات.',
        'تتبع الدُفعات وتواريخ الانتهاء وفق مبدأ FEFO (First Expired, First Out).',
        'دعم العمل على مستوى SaaS متعدد الفروع مع مزامنة محلية.',
        'واجهة ثنائية اللغة (عربي / إنجليزي) باتجاه RTL / LTR كامل.',
      ],
      en: [
        'Automated double-entry accounting for sales, purchases, and returns.',
        'Batch and expiry tracking strictly following FEFO (First Expired, First Out).',
        'Multi-branch SaaS architecture with local synchronization support.',
        'Full bilingual Arabic/English interface with seamless RTL/LTR switching.',
      ],
    },
    techStack: ['ASP.NET Core 10', 'Angular 21', 'SQL Server'],
    githubUrl: 'https://github.com/Mustafa-alsalhi/pharmaplus-erp',
    liveDemoUrl: '',
    screenshots: [],
  },
  {
    slug: 'factory-flow',
    title: {
      ar: 'FactoryFlow ERP — نظام ERP صناعي متعدد المؤسسات',
      en: 'FactoryFlow ERP — Multi-Tenant Industrial ERP',
    },
    subtitle: {
      ar: 'تخطيط الإنتاج، مخزون المواد، الجودة، والقوائم المالية',
      en: 'Production workflows, raw/finished inventory, QA & financial statements',
    },
    category: 'erp',
    categoryLabel: {
      ar: 'أنظمة ERP ومحاسبة',
      en: 'ERP & Accounting',
    },
    period: {
      ar: 'سبتمبر – أكتوبر 2026',
      en: 'Sep – Oct 2026',
    },
    summary: {
      ar: 'نظام ERP صناعي ومحاسبة قيد مزدوج يدعم تعدد المؤسسات (Multi-Organization Tenancy)، سير عمل الإنتاج، مخزون المواد الخام والمنتجات الجاهزة، المشتريات، المبيعات، مراقبة الجودة، وإصدار القوائم المالية.',
      en: 'Industrial ERP and double-entry accounting platform supporting Multi-Organization Tenancy, production workflows, raw & finished goods inventory, procurement, sales, quality control, and financial reporting.',
    },
    problem: {
      ar: 'تحتاج المصانع إلى ربط خطوط الإنتاج ومخزون المواد الخام وفحص الجودة بالتكاليف الفعلية والقيود المحاسبية مع عزل تام لبيانات كل مؤسسة في بيئة متعددة المستأجرين.',
      en: 'Manufacturing businesses need tight coupling between production lines, raw-material consumption, QA checks, and real-time financial costing with strict tenant isolation.',
    },
    solution: {
      ar: 'تصميم معمارية Clean Architecture تدعم تعدد المؤسسات (Multi-Organization Tenancy)، وتوحيد دورة التصنيع من أوامر الإنتاج حتى المنتج النهائي والترحيل المحاسبي وإصدار القوائم المالية.',
      en: 'Implemented Clean Architecture with strict Multi-Organization Tenancy, uniting production orders, inventory valuation, QA gates, and automated financial statements.',
    },
    architecture: {
      ar: 'تطبيق صارم لمبادئ Clean Architecture وEF Core 8 مع ASP.NET Core 8 وJWT للمصادقة، وواجهة أمامية بـ Angular 21 وTypeScript.',
      en: 'Layered Clean Architecture using ASP.NET Core 8, EF Core 8, SQL Server, and JWT authentication, consumed by an Angular 21 + TypeScript frontend.',
    },
    highlights: {
      ar: [
        'عزل كامل للبيانات ودعم تعدد المؤسسات (Multi-Organization Tenancy).',
        'إدارة دورة الإنتاج ومخزون المواد الخام والمنتجات الجاهزة.',
        'تكامل المشتريات والمبيعات ومراقبة الجودة مع محاسبة القيد المزدوج.',
        'توليد القوائم والتقارير المالية بدقة محاسبية عالية.',
      ],
      en: [
        'Strict data isolation supporting Multi-Organization Tenancy.',
        'End-to-end production workflows and raw/finished goods inventory.',
        'Integrated procurement, sales, QA control, and double-entry accounting.',
        'Automated financial statements and operational reporting.',
      ],
    },
    techStack: [
      'ASP.NET Core 8',
      'Angular 21',
      'C#',
      'TypeScript',
      'EF Core 8',
      'SQL Server',
      'Clean Architecture',
      'JWT',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/FactoryFlow',
    liveDemoUrl: '',
    screenshots: [],
  },
  {
    slug: 'shopping-platform',
    title: {
      ar: 'منصة التجارة الإلكترونية والتوصيل متعددة المتاجر (متجر أصالة)',
      en: 'Multi-Vendor E-Commerce & Delivery Platform (Asalah Store)',
    },
    subtitle: {
      ar: 'منصة ويب وتطبيق موبايل مرتبطان على نفس الـ Backend مع تتبع جغرافي',
      en: 'Unified Web & Mobile platform sharing one backend with geo-based delivery',
    },
    category: 'platforms',
    categoryLabel: {
      ar: 'منصات ويب وموبايل',
      en: 'Web & Mobile Platforms',
    },
    period: {
      ar: 'أبريل – يوليو 2026',
      en: 'Apr – Jul 2026',
    },
    summary: {
      ar: 'منصة ويب وتطبيق موبايل مرتبطان على نفس الـ Backend، تدعم عدة متاجر (Multi-Vendor) ونظام توصيل متكامل بواجهات للعملاء والتجار والمناديب والإدارة، مع تتبع فوري، حساب رسوم التوصيل حسب المسافة الجغرافية، ونشر سحابي على Railway.',
      en: 'Unified web platform and mobile app sharing one backend, supporting Multi-Vendor stores and complete delivery operations (Customer, Merchant, Courier, Admin) with real-time tracking, geo-distance fee calculation, and Railway cloud deployment.',
    },
    problem: {
      ar: 'تحدي تنسيق الطلبات بين عدة تجار ومناديب توصيل في وقت واحد، مع الحاجة لحساب تسعير توصيل عادل ودقيق بناءً على المسافة الجغرافية الفعلية.',
      en: 'Coordinating multi-merchant orders and courier dispatch in real time while accurately pricing delivery fees based on geographic distance.',
    },
    solution: {
      ar: 'تطوير RESTful API مركزي يخدم الويب والموبايل معاً، مع خرائط Leaflet لحساب المسافة الجغرافية وتحديد رسوم التوصيل، ولوحات تحكم مخصصة لكل دور.',
      en: 'Built a centralized RESTful API serving both web and mobile clients, integrating Leaflet maps for geo-distance fee calculation and dedicated role-based workflows.',
    },
    architecture: {
      ar: 'خادم ASP.NET Core 8 مع EF Core وقواعد بيانات SQL Server وMySQL، ومصادقة JWT، وواجهة Angular 18 + Tailwind CSS منشورة سحابياً على Railway.',
      en: 'ASP.NET Core 8 API with EF Core, SQL Server / MySQL, JWT auth, and an Angular 18 + Tailwind CSS + Leaflet frontend deployed on Railway.',
    },
    highlights: {
      ar: [
        'منصة ويب وتطبيق موبايل يعملان على نفس الـ Backend الموحد.',
        'بنية Multi-Vendor بأربع واجهات: العملاء، التجار، المناديب، والإدارة.',
        'حساب رسوم التوصيل آلياً وفق المسافة الجغرافية والتتبع الفوري.',
        'نشر سحابي عملي على منصة Railway.',
      ],
      en: [
        'Web platform and mobile app unified on a single backend API.',
        'Multi-Vendor architecture with Customer, Merchant, Courier & Admin flows.',
        'Automated geo-distance delivery fee calculation and live order tracking.',
        'Production cloud deployment on Railway.',
      ],
    },
    techStack: [
      'ASP.NET Core 8',
      'Angular 18',
      'C#',
      'EF Core',
      'SQL Server',
      'MySQL',
      'RESTful API',
      'JWT',
      'Tailwind CSS',
      'Leaflet',
      'Railway',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/shopping_platform',
    liveDemoUrl: '',
    screenshots: [],
  },
  {
    slug: 'hotelpro',
    title: {
      ar: 'HotelPro — نظام إدارة الفنادق والضيافة الشامل',
      en: 'HotelPro — Enterprise Hotel & Hospitality Management',
    },
    subtitle: {
      ar: '9 أدوار مستخدمين بأكثر من 50 صلاحية، تسعير ديناميكي، واختبارات وحدات',
      en: '9 user roles with 50+ granular permissions, dynamic pricing & unit tests',
    },
    category: 'hospitality',
    categoryLabel: {
      ar: 'الضيافة والعمليات',
      en: 'Hospitality & Ops',
    },
    period: {
      ar: 'ديسمبر 2025 – يناير 2026',
      en: 'Dec 2025 – Jan 2026',
    },
    summary: {
      ar: 'نظام إدارة فنادق وضيافة شامل يغطي الحجوزات، الغرف، الاستقبال، الصيانة، الفواتير، المخزون، الموارد البشرية، التسعير الديناميكي، والتقارير المالية، مع 9 أدوار مستخدمين بأكثر من 50 صلاحية، ودعم ثنائي اللغة، واختبارات وحدات.',
      en: 'Comprehensive hospitality management system covering reservations, rooms, front desk, maintenance, billing, inventory, HR, dynamic pricing, and financial reports — featuring 9 user roles, 50+ permissions, bilingual UI, and xUnit tests.',
    },
    problem: {
      ar: 'تحتاج المنشآت الفندقية إلى ضبط دقيق للصلاحيات بين الأقسام التشغيلية والمالية ومنع تضارب الحجوزات مع مرونة في تسعير المواسم.',
      en: 'Hospitality operations require strict cross-department access control, conflict-free reservation scheduling, and flexible seasonal pricing rules.',
    },
    solution: {
      ar: 'تصميم نظام تحكم بالوصول يضم 9 أدوار وأكثر من 50 صلاحية دقيقة، مع محرك تسعير ديناميكي وتغطية اختبارات وحدات عبر xUnit لضمان موثوقية المنطق المالي والتشغيلي.',
      en: 'Engineered granular RBAC across 9 roles and 50+ permissions, paired with a dynamic pricing engine and xUnit test suites validating core business rules.',
    },
    architecture: {
      ar: 'Clean Architecture بـ ASP.NET Core 10 Web API وEF Core 10 وSQL Server وJWT وxUnit، مع واجهة Angular 21 وAngular Material ثنائية اللغة.',
      en: 'Clean Architecture with ASP.NET Core 10 Web API, EF Core 10, SQL Server, JWT, and xUnit, paired with a bilingual Angular 21 & Angular Material UI.',
    },
    highlights: {
      ar: [
        '9 أدوار مستخدمين بأكثر من 50 صلاحية تشغيلية ومالية دقيقة.',
        'تغطية كاملة لدورات الحجز، الاستقبال، الصيانة، الفواتير، والموارد البشرية.',
        'محرك تسعير ديناميكي وتقارير مالية تفصيلية.',
        'اختبارات وحدات آلية باستخدام xUnit لضمان جودة الكود.',
      ],
      en: [
        '9 user roles governed by 50+ granular operational and financial permissions.',
        'Full coverage of reservations, front desk, maintenance, billing, inventory & HR.',
        'Dynamic pricing engine and comprehensive financial reporting.',
        'Automated unit testing with xUnit for business-logic reliability.',
      ],
    },
    metrics: [
      { value: '9', label: { ar: 'أدوار مستخدمين', en: 'User Roles' } },
      { value: '+50', label: { ar: 'صلاحية دقيقة', en: 'Permissions' } },
    ],
    techStack: [
      'ASP.NET Core 10 Web API',
      'Angular 21',
      'C#',
      'TypeScript',
      'EF Core 10',
      'SQL Server',
      'Clean Architecture',
      'JWT',
      'Angular Material',
      'xUnit',
    ],
    githubUrl: 'https://github.com/Mustafa-alsalhi/Hotelpro',
    liveDemoUrl: '',
    screenshots: [],
  },
];
