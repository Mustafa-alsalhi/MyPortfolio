import type { LocalizedText } from '../types/portfolio.types';

export interface NavLinkItem {
  id: string;
  label: LocalizedText;
}

export const navLinks: NavLinkItem[] = [
  { id: 'about', label: { ar: 'عنّي', en: 'About' } },
  { id: 'projects', label: { ar: 'المشاريع', en: 'Projects' } },
  { id: 'skills', label: { ar: 'المهارات', en: 'Skills' } },
  { id: 'services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'experience', label: { ar: 'الخبرات', en: 'Experience' } },
  { id: 'education', label: { ar: 'التعليم والشهادات', en: 'Education' } },
  { id: 'contact', label: { ar: 'تواصل معي', en: 'Contact' } },
];

export const uiData = {
  accessibility: {
    skipToMain: {
      ar: 'تخطي إلى المحتوى الرئيسي',
      en: 'Skip to main content',
    },
    toggleThemeDark: {
      ar: 'التبديل إلى الوضع الداكن',
      en: 'Switch to dark mode',
    },
    toggleThemeLight: {
      ar: 'التبديل إلى الوضع الفاتح',
      en: 'Switch to light mode',
    },
    toggleLanguage: {
      ar: 'التبديل إلى الإنجليزية',
      en: 'Switch to Arabic',
    },
    openMenu: {
      ar: 'فتح قائمة التنقل',
      en: 'Open navigation menu',
    },
    closeMenu: {
      ar: 'إغلاق قائمة التنقل',
      en: 'Close navigation menu',
    },
    backToTop: {
      ar: 'العودة إلى الأعلى',
      en: 'Back to top',
    },
    closeModal: {
      ar: 'إغلاق النافذة',
      en: 'Close modal',
    },
    dismissNotification: {
      ar: 'إغلاق الإشعار',
      en: 'Dismiss notification',
    },
  },
  nav: {
    downloadCv: { ar: 'السيرة الذاتية', en: 'Resume / CV' },
    cvComingSoon: {
      ar: 'ملف السيرة الذاتية قيد التحديث حالياً — يمكنك التواصل مباشرة لطلب نسخة محدثة.',
      en: 'Resume PDF is currently being updated — feel free to reach out directly for a copy.',
    },
  },
  hero: {
    availabilityBadge: {
      ar: 'متاح لفرص عمل Full Stack (React & .NET) ومشاريع تطوير الأنظمة (عن بُعد / حضورياً).',
      en: 'Available for Full Stack React & .NET roles & enterprise system projects (Remote / On-site).',
    },
    greeting: {
      ar: 'مرحباً، أنا',
      en: "Hi, I'm",
    },
    name: {
      ar: 'مصطفى محمد ياسين صالح',
      en: 'Mustafa Mohammed Yaseen Saleh',
    },
    roleTitle: {
      ar: 'مطور برمجيات متكامل | Full Stack React & .NET Developer',
      en: 'Full Stack React & .NET Developer',
    },
    techSupportLine: {
      ar: 'Web, Mobile & Enterprise APIs — React · ASP.NET Core · Flutter · SQL Server',
      en: 'Web, Mobile & Enterprise APIs — React · ASP.NET Core · Flutter · SQL Server',
    },
    valueProposition: {
      ar: 'أبني أنظمة مؤسسية متكاملة، ومنصات ERP ومحاسبة قيد مزدوج، وتطبيقات ويب وموبايل مرتبطة بواجهات API آمنة وفق Clean Architecture — من تحليل متطلبات العمل وحتى النشر السحابي.',
      en: 'I build end-to-end enterprise systems, double-entry ERP platforms, and web & mobile applications backed by secure ASP.NET Core APIs with Clean Architecture — from business analysis to cloud deployment.',
    },
    primaryCta: {
      ar: 'استكشف المشاريع',
      en: 'Explore Projects',
    },
    secondaryCta: {
      ar: 'تواصل معي',
      en: 'Contact Me',
    },
    githubCta: {
      ar: 'GitHub',
      en: 'GitHub',
    },
    archCardTitle: {
      ar: 'المعمارية الهندسية المعتمدة',
      en: 'Production Architecture Blueprint',
    },
    archCardSubtitle: {
      ar: 'فصل الطبقات · أمان JWT · قابلية التوسع',
      en: 'Clean Layering · JWT Security · Scalable Core',
    },
  },
  about: {
    eyebrow: { ar: 'نبذة مهنية', en: 'About Me' },
    title: {
      ar: 'هندسة برمجية تركز على منطق الأعمال الحقيقي',
      en: 'Engineering Software Around Real Business Logic',
    },
    subtitle: {
      ar: 'تحويل المتطلبات المعقدة إلى أنظمة موثوقة وسريعة الاستجابة',
      en: 'Turning complex domain requirements into reliable, maintainable systems',
    },
    bio: {
      ar: 'مطور برمجيات متكامل (Full Stack React & .NET) أبني أنظمة إنتاجية شاملة تمتد من قواعد البيانات العلائقية وواجهات ASP.NET Core الآمنة، وصولاً إلى واجهات ويب عصرية وتفاعلية بـ React (مع خبرة عملية أيضاً في أنظمة Angular) وتطبيقات موبايل بـ Flutter، لمعالجة منطق أعمال معقد مثل محاسبة القيد المزدوج، وتعدد المؤسسات، وتتبع الدُفعات (FEFO)، والصلاحيات متعددة الأدوار، وحسابات التوصيل الجغرافية.',
      en: 'Full Stack React & .NET Developer building end-to-end production systems—from relational databases and secure ASP.NET Core APIs to modern web interfaces with React (alongside hands-on delivery in Angular) and Flutter mobile apps—handling complex business logic including double-entry accounting, multi-tenancy, FEFO batch tracking, role-based access control, and geo-based delivery workflows.',
    },
    quickInfoTitle: { ar: 'معلومات سريعة', en: 'Quick Profile' },
    locationLabel: { ar: 'الموقع', en: 'Location' },
    locationValue: {
      ar: 'اليمن (متاح للعمل عن بُعد دولياً أو محلياً)',
      en: 'Yemen (Available for Remote International & Local Roles)',
    },
    languagesLabel: { ar: 'اللغات', en: 'Languages' },
    languagesValue: {
      ar: 'العربية (الأم)، الإنجليزية (جيد جداً)',
      en: 'Arabic (Native), English (Very Good)',
    },
    focusLabel: { ar: 'التخصص الأساسي', en: 'Core Focus' },
    focusValue: {
      ar: 'React · TypeScript · ASP.NET Core · Clean Architecture',
      en: 'React · TypeScript · ASP.NET Core · Clean Architecture',
    },
  },
  projects: {
    eyebrow: { ar: 'أبرز الأنظمة والمنصات', en: 'Featured Systems' },
    title: {
      ar: 'مشاريع هندسية جاهزة للإنتاج',
      en: 'Production-Oriented Engineering Projects',
    },
    subtitle: {
      ar: 'أنظمة ERP ومحاسبة، منصات متعددة المتاجر، وحلول ضيافة بأدوار وصلاحيات متقدمة.',
      en: 'Double-entry ERP systems, multi-vendor commerce platforms, and enterprise hospitality solutions.',
    },
    filters: {
      all: { ar: 'الكل', en: 'All' },
      erp: { ar: 'أنظمة ERP ومحاسبة', en: 'ERP & Accounting' },
      platforms: { ar: 'منصات ويب وموبايل', en: 'Web & Mobile Platforms' },
      hospitality: { ar: 'الضيافة والعمليات', en: 'Hospitality & Ops' },
    },
    viewDetails: { ar: 'دراسة الحالة', en: 'Case Study' },
    sourceCode: { ar: 'الكود على GitHub', en: 'GitHub Repo' },
    liveDemo: { ar: 'معاينة حية', en: 'Live Demo' },
    liveDemoSoon: {
      ar: 'لا تتوفر معاينة عامة حالياً — الكود والمعمارية متاحان في مستودع GitHub.',
      en: 'Public live demo is not hosted — full source and architecture are available on GitHub.',
    },
    modalProblem: { ar: 'التحدي والمشكلة', en: 'Problem Statement' },
    modalSolution: { ar: 'الحل الهندسي', en: 'Engineering Solution' },
    modalArchitecture: { ar: 'المعمارية والتكامل', en: 'Architecture & Integration' },
    modalHighlights: { ar: 'أبرز المزايا المنجزة', en: 'Key Implemented Capabilities' },
    modalTechStack: { ar: 'التقنيات المستخدمة', en: 'Tech Stack' },
    previewLabel: { ar: 'معاينة معمارية للنظام', en: 'System Architecture Preview' },
  },
  skills: {
    eyebrow: { ar: 'الترسانة التقنية', en: 'Technical Stack' },
    title: {
      ar: 'المهارات والأدوات الهندسية',
      en: 'Skills & Engineering Toolkit',
    },
    subtitle: {
      ar: 'تغطية شاملة من تصميم قواعد البيانات وواجهات ASP.NET Core إلى React وTypeScript وFlutter.',
      en: 'Full-stack coverage from relational databases and ASP.NET Core APIs to React, TypeScript, and Flutter.',
    },
    coreBadge: { ar: 'محور أساسي', en: 'Core Focus' },
  },
  services: {
    eyebrow: { ar: 'خدمات CodeMSA', en: 'CodeMSA Services' },
    title: {
      ar: 'ماذا أقدّم للشركات والعملاء؟',
      en: 'What I Deliver for Teams & Clients',
    },
    subtitle: {
      ar: 'تطوير أنظمة برمجية متكاملة بموثوقية عالية وتجربة مستخدم مدروسة.',
      en: 'End-to-end software delivery focused on reliability, clean architecture, and UX clarity.',
    },
  },
  experience: {
    eyebrow: { ar: 'الخبرة الميدانية والتنظيمية', en: 'Experience & Operations' },
    title: {
      ar: 'الخبرات والعمل التطوعي',
      en: 'Experience & Volunteering',
    },
    subtitle: {
      ar: 'تنسيق العمليات، التوثيق الميداني، والعمل ضمن فرق منظمة تحت ضغط الجداول الزمنية.',
      en: 'Operations coordination, structured documentation, and team execution under real deadlines.',
    },
  },
  education: {
    eyebrow: { ar: 'المسار الأكاديمي والشهادات', en: 'Education & Credentials' },
    title: {
      ar: 'التعليم، الشهادات التقنية، وتطوير الذات',
      en: 'Education, Technical Certifications & Growth',
    },
    subtitle: {
      ar: 'تأسيس أكاديمي في تقنية المعلومات مدعوم بشهادات متخصصة في البرمجة والذكاء الاصطناعي والأمن.',
      en: 'Academic foundation in Information Technology backed by specialized credentials in software, AI, and security.',
    },
    tabs: {
      academic: { ar: 'التعليم والدبلومات', en: 'Education & Diplomas' },
      technical: { ar: 'الشهادات التقنية والذكاء الاصطناعي', en: 'Technical & AI Certs' },
      edraak: { ar: 'منصة إدراك والمهارات المهنية', en: 'Edraak & Professional' },
    },
  },
  contact: {
    eyebrow: { ar: 'لنتواصل', en: 'Get In Touch' },
    title: {
      ar: 'هل لديك فرصة عمل Full Stack React & .NET أو مشروع نظام متكامل؟ دعنا نتحدث.',
      en: "Have a Full Stack React & .NET role or an end-to-end system project in mind? Let's talk.",
    },
    subtitle: {
      ar: 'أرسل تفاصيل الفرصة أو المشروع عبر النموذج، أو تواصل مباشرة عبر القنوات المتاحة.',
      en: 'Send your role or project details via the form, or reach out directly through available channels.',
    },
    directChannelsTitle: { ar: 'قنوات التواصل المباشر', en: 'Direct Channels' },
    emailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
    phoneLabel: { ar: 'الهاتف', en: 'Phone' },
    githubLabel: { ar: 'GitHub', en: 'GitHub' },
    linkedinLabel: { ar: 'LinkedIn', en: 'LinkedIn' },
    copyEmail: { ar: 'نسخ البريد', en: 'Copy Email' },
    emailCopied: {
      ar: 'تم نسخ البريد الإلكتروني إلى الحافظة.',
      en: 'Email address copied to clipboard.',
    },
    emailUnavailable: {
      ar: 'البريد الإلكتروني غير مفعّل بعد في ملف الإعدادات — يمكنك التواصل عبر GitHub حالياً.',
      en: 'Email is not configured yet — you can reach out via GitHub in the meantime.',
    },
    channelSoon: { ar: 'سيتم إضافته قريباً', en: 'Coming soon' },
    form: {
      nameLabel: { ar: 'الاسم الكامل', en: 'Full Name' },
      namePlaceholder: { ar: 'أدخل اسمك أو اسم الشركة', en: 'Your name or company' },
      emailLabel: { ar: 'البريد الإلكتروني', en: 'Email Address' },
      emailPlaceholder: { ar: 'name@company.com', en: 'name@company.com' },
      subjectLabel: { ar: 'موضوع الرسالة', en: 'Subject' },
      subjectPlaceholder: {
        ar: 'فرصة عمل Full Stack / تطوير نظام ERP...',
        en: 'Full Stack role / ERP system inquiry...',
      },
      messageLabel: { ar: 'تفاصيل الرسالة', en: 'Message' },
      messagePlaceholder: {
        ar: 'شاركني نبذة عن الفرصة أو المتطلبات التقنية...',
        en: 'Share a brief overview of the role or technical requirements...',
      },
      submitButton: { ar: 'إرسال الرسالة', en: 'Send Message' },
      submittingButton: { ar: 'جارٍ الإرسال...', en: 'Sending...' },
      sendSuccess: {
        ar: 'تم إرسال رسالتك بنجاح. سأرد عليك في أقرب وقت.',
        en: 'Your message has been sent successfully. I will reply shortly.',
      },
      sendErrorNetwork: {
        ar: 'تعذر الاتصال بخدمة الإرسال. يمكنك استخدام البريد المباشر أو واتساب أدناه.',
        en: 'Unable to reach the contact endpoint. Please use direct email or WhatsApp below.',
      },
      fallbackTitle: {
        ar: 'خيار الإرسال المباشر جاهز',
        en: 'Direct Send Options Ready',
      },
      fallbackNotice: {
        ar: 'نموذج الويب غير مربوط بخدمة إرسال خلفية حالياً؛ لتجنب أي إرسال وهمي يمكنك إرسال رسالتك المجهّزة مباشرة عبر:',
        en: 'No backend contact endpoint is configured yet. Rather than faking a submission, you can send your prepared message directly via:',
      },
      openMailto: { ar: 'إرسال عبر تطبيق البريد', en: 'Send via Email App' },
      openWhatsapp: { ar: 'إرسال عبر واتساب', en: 'Send via WhatsApp' },
      openGithub: { ar: 'التواصل عبر GitHub', en: 'Contact via GitHub' },
    },
    validation: {
      nameRequired: { ar: 'يرجى إدخال الاسم.', en: 'Please enter your name.' },
      nameMinLength: {
        ar: 'يجب أن لا يقل الاسم عن حرفين.',
        en: 'Name must be at least 2 characters.',
      },
      emailRequired: {
        ar: 'يرجى إدخال البريد الإلكتروني.',
        en: 'Please enter your email address.',
      },
      emailInvalid: {
        ar: 'صيغة البريد الإلكتروني غير صحيحة.',
        en: 'Please enter a valid email address.',
      },
      subjectRequired: {
        ar: 'يرجى إدخال موضوع الرسالة.',
        en: 'Please enter a subject.',
      },
      subjectMinLength: {
        ar: 'يجب أن لا يقل الموضوع عن 3 أحرف.',
        en: 'Subject must be at least 3 characters.',
      },
      messageRequired: {
        ar: 'يرجى كتابة تفاصيل الرسالة.',
        en: 'Please write your message.',
      },
      messageMinLength: {
        ar: 'يرجى كتابة 10 أحرف على الأقل في الرسالة.',
        en: 'Message must be at least 10 characters.',
      },
    },
  },
  footer: {
    copyright: {
      ar: '© 2026 مصطفى محمد ياسين صالح — CodeMSA. جميع الحقوق محفوظة.',
      en: '© 2026 Mustafa Mohammed Yaseen Saleh — CodeMSA. All rights reserved.',
    },
    tagline: {
      ar: 'مبني بـ React وTypeScript وTailwind CSS وفق معايير Clean UI.',
      en: 'Built with React, TypeScript & Tailwind CSS.',
    },
  },
  notFound: {
    code: '404',
    title: {
      ar: 'الصفحة غير موجودة',
      en: 'Page Not Found',
    },
    description: {
      ar: 'عذراً، المسار الذي طلبته غير متاح أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية لاستعراض المشاريع والخدمات.',
      en: 'Sorry, the page you requested does not exist or has been moved. Return home to explore projects and services.',
    },
    backHome: {
      ar: 'العودة إلى الرئيسية',
      en: 'Back to Home',
    },
  },
};
