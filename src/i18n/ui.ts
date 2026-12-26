export const locales = [
  'en', // English
  'zh-Hans', // Mandarin Chinese (Simplified - most common base for web/app targeting)
  'hi', // Hindi
  'es', // Spanish
  'ar', // Arabic
  'fr', // French
  'bn', // Bengali
  'ru', // Russian
  'pt', // Portuguese
  'ur', // Urdu
  'id', // Indonesian
] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const localeMeta: Record<Locale, { label: string; dir: 'ltr' | 'rtl' }> = {
  en: { label: 'English', dir: 'ltr' },
  'zh-Hans': { label: '简体中文', dir: 'ltr' },
  hi: { label: 'हिंदी', dir: 'ltr' },
  es: { label: 'Español', dir: 'ltr' },
  ar: { label: 'العربية', dir: 'rtl' },
  fr: { label: 'Français', dir: 'ltr' },
  bn: { label: 'বাংলা', dir: 'ltr' },
  ru: { label: 'Русский', dir: 'ltr' },
  pt: { label: 'Português', dir: 'ltr' },
  ur: { label: 'اُردُو', dir: 'rtl' },
  id: { label: 'Bahasa Indonesia', dir: 'ltr' },
}

const en = {
  siteName: 'Life Security',
  skipToContent: 'Skip to content',
  nav: { home: 'Home', primary: 'Primary', docs: 'Documentation' },
  search: 'Search',
  searchTitle: 'Search the site',
  searchDescription: 'Find pages and sections.',
  searchPlaceholder: 'Search pages and sections…',
  searchEmpty: 'No results found.',
  searchPages: 'Pages',
  toc: 'On this page',
  menu: 'Open menu',
  closeMenu: 'Close menu',
  menuDescription: 'Site navigation',
  theme: { toggle: 'Change theme', light: 'Light', dark: 'Dark', system: 'System' },
  language: 'Language',
  breadcrumb: 'Breadcrumb',
  fallbackNotice: 'This page is not available in your language yet. Showing the English version.',
  home: {
    title: 'A life security wiki for every living being',
    description:
      'Free, open source guides to first aid, disasters, health, money, personal safety, digital and AI safety.',
    cta: 'Start reading',
    explore: 'Explore the guides',
  },
  landing: {
    hero: {
      eyebrow: 'An open source wiki',
      title: 'A life security wiki for every living being.',
      description:
        'Free, practical guides to staying safe and well: first aid, disasters, health, money, personal safety, technology and AI. Written in the open, for anyone to use and improve.',
      cta: 'Browse the wiki',
      tagline: 'Know more. Stay safe. Help others.',
    },
    topics: {
      heading: 'What do you need to protect?',
      viewAll: 'View all topics',
      learnMore: 'Learn more',
      items: [
        {
          title: 'Emergency and Survival',
          description: 'First aid, disasters and getting out alive.',
        },
        { title: 'Personal Safety', description: 'At home, on the move and around other people.' },
        {
          title: 'Health and Environment',
          description: 'Body, mind, water, air, heat and disease.',
        },
        { title: 'Money and Identity', description: 'Stop fraud, recover from theft, plan ahead.' },
        { title: 'Digital', description: 'Protect your accounts, devices and privacy.' },
        { title: 'AI Safety', description: 'Deepfakes, chatbots and risks from AI.' },
      ],
    },
    insights: {
      eyebrow: 'Featured research',
      heading: 'Latest Insights',
      viewAll: 'View all research',
      items: [
        {
          category: 'Digital Privacy',
          title: 'How to Reduce Your Digital Footprint in 2025',
          description:
            'Practical steps to limit data collection, strengthen your privacy and regain control of your online presence.',
        },
        {
          category: 'Personal Safety',
          title: 'The Real Risks in Everyday Places',
          description:
            'What current research tells us about personal safety — and how to reduce risk in common situations.',
        },
        {
          category: 'Financial Security',
          title: 'Building Financial Resilience in an Uncertain World',
          description:
            'Evidence-based strategies to strengthen your financial security and prepare for the unexpected.',
        },
      ],
    },
    approach: {
      eyebrow: 'How this wiki works',
      title: 'Open, practical and honest about its limits.',
      description:
        'Anyone can read it, check it and help fix it. It is general guidance, and no substitute for emergency services or a qualified professional.',
      link: 'Contribute on GitHub',
      items: [
        {
          title: 'Open source',
          description: 'The text and code are public, so changes can be seen and discussed.',
        },
        { title: 'Practical', description: 'Pages focus on what to notice and what to do.' },
        {
          title: 'Checkable',
          description:
            'Follow the sources where a page lists them, and tell us where one is missing.',
        },
        {
          title: 'For all life',
          description:
            'People first need to be safe, and so do the animals and environment around them.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'Stay informed',
      title: 'Get the latest research and insights.',
      description: 'Join our newsletter for new research, practical guides and security tips.',
      label: 'Email address',
      placeholder: 'Your email address',
      subscribe: 'Subscribe',
    },
  },
  blog: {
    title: 'Blog',
    description: 'News, research notes and practical guides from LifeSecurity.',
    readMore: 'Read article',
    minRead: 'min read',
    by: 'By',
    published: 'Published',
    allPosts: 'All posts',
    empty: 'No posts yet.',
    rss: 'RSS feed',
    postsList: 'Posts',
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist.',
    back: 'Back to home',
  },
  lastUpdated: 'Last updated',
  footer: 'Open source. Built in public.',
  copyrightHolders: 'Xerobi Labs and open source contributors',
  sponsoredBy: 'Sponsored by',
  pager: { label: 'Page navigation', previous: 'Previous', next: 'Next' },
  copyLink: 'Copy link to this section',
  linkCopied: 'Link copied',
  back: 'Back',
  faq: 'Frequently asked questions',
}

export type Strings = typeof en

const bn: Strings = {
  siteName: 'লাইফ সিকিউরিটি',
  skipToContent: 'মূল কন্টেন্টে যান',
  nav: { home: 'হোম', primary: 'প্রধান', docs: 'ডকুমেন্টেশন' },
  search: 'অনুসন্ধান',
  searchTitle: 'সাইটে অনুসন্ধান',
  searchDescription: 'পেজ ও বিভাগ খুঁজুন।',
  searchPlaceholder: 'পেজ ও বিভাগ খুঁজুন…',
  searchEmpty: 'কোনো ফলাফল পাওয়া যায়নি।',
  searchPages: 'পেজ',
  toc: 'এই পেজে',
  menu: 'মেনু খুলুন',
  closeMenu: 'মেনু বন্ধ করুন',
  menuDescription: 'সাইট নেভিগেশন',
  theme: { toggle: 'থিম পরিবর্তন করুন', light: 'লাইট', dark: 'ডার্ক', system: 'সিস্টেম' },
  language: 'ভাষা',
  breadcrumb: 'ব্রেডক্রাম্ব',
  fallbackNotice: 'এই পেজটি এখনও আপনার ভাষায় পাওয়া যায় না। ইংরেজি সংস্করণ দেখানো হচ্ছে।',
  home: {
    title: 'অনলাইনে আপনার গোপনীয়তা ও নিরাপত্তা রক্ষা করুন',
    description: 'আপনার ডেটার নিয়ন্ত্রণ ফিরে পেতে সহজ ভাষায় লেখা ব্যবহারিক নির্দেশিকা।',
    cta: 'পড়া শুরু করুন',
    explore: 'নির্দেশিকাগুলো দেখুন',
  },
  landing: {
    hero: {
      eyebrow: 'স্বাধীন গবেষণা। বাস্তব সমাধান।',
      title: 'ভালো তথ্য দিয়েই শুরু হয় নিরাপদ আগামী।',
      description:
        'LifeSecurity একটি স্বাধীন গবেষণা প্রতিষ্ঠান, যা জীবনজুড়ে মানুষের ঝুঁকিগুলো বোঝার কাজ করে এবং নিরাপদ, সুস্থ ও সহনশীল থাকতে প্রমাণভিত্তিক দিকনির্দেশনা দেয়।',
      cta: 'আমাদের গবেষণা দেখুন',
      tagline: 'ভালো গবেষণা। নিরাপদ সিদ্ধান্ত। আরও সুরক্ষিত জীবন।',
    },
    topics: {
      heading: 'আমাদের বিষয়গুলো দেখুন',
      viewAll: 'সব বিষয় দেখুন',
      learnMore: 'আরও জানুন',
      items: [
        { title: 'ডিজিটাল গোপনীয়তা', description: 'আপনার ডেটা, পরিচয় ও অনলাইন জীবন রক্ষা করুন।' },
        { title: 'ব্যক্তিগত নিরাপত্তা', description: 'ঝুঁকি কমান এবং প্রতিদিনের জীবনে নিরাপদ থাকুন।' },
        { title: 'আর্থিক নিরাপত্তা', description: 'স্থিতিশীলতা গড়ুন এবং সচেতন সিদ্ধান্ত নিন।' },
        { title: 'স্বাস্থ্য', description: 'আপনার শারীরিক ও মানসিক সুস্থতাকে সহায়তা করুন।' },
        { title: 'ঘর', description: 'আপনার ঘর, পরিবার ও জিনিসপত্র নিরাপদ রাখুন।' },
        { title: 'সহনশীলতা', description: 'পরিবর্তনের জন্য প্রস্তুত হোন, ধাক্কা থেকে ঘুরে দাঁড়ান।' },
      ],
    },
    insights: {
      eyebrow: 'নির্বাচিত গবেষণা',
      heading: 'সাম্প্রতিক অন্তর্দৃষ্টি',
      viewAll: 'সব গবেষণা দেখুন',
      items: [
        {
          category: 'ডিজিটাল গোপনীয়তা',
          title: '২০২৫ সালে আপনার ডিজিটাল পদচিহ্ন কীভাবে কমাবেন',
          description:
            'ডেটা সংগ্রহ সীমিত করতে, গোপনীয়তা জোরদার করতে এবং অনলাইন উপস্থিতির নিয়ন্ত্রণ ফিরে পেতে ব্যবহারিক ধাপ।',
        },
        {
          category: 'ব্যক্তিগত নিরাপত্তা',
          title: 'প্রতিদিনের জায়গাগুলোর প্রকৃত ঝুঁকি',
          description:
            'ব্যক্তিগত নিরাপত্তা নিয়ে সাম্প্রতিক গবেষণা কী বলে — এবং সাধারণ পরিস্থিতিতে ঝুঁকি কীভাবে কমানো যায়।',
        },
        {
          category: 'আর্থিক নিরাপত্তা',
          title: 'অনিশ্চিত বিশ্বে আর্থিক সহনশীলতা গড়ে তোলা',
          description:
            'আপনার আর্থিক নিরাপত্তা জোরদার করতে এবং অপ্রত্যাশিত পরিস্থিতির জন্য প্রস্তুত হতে প্রমাণভিত্তিক কৌশল।',
        },
      ],
    },
    approach: {
      eyebrow: 'আমাদের পদ্ধতি',
      title: 'স্বাধীন। প্রমাণভিত্তিক। মানুষকেন্দ্রিক।',
      description:
        'দৈনন্দিন জীবনের সবচেয়ে গুরুত্বপূর্ণ ঝুঁকিগুলো নিয়ে ভারসাম্যপূর্ণ ও ব্যবহারিক দিকনির্দেশনা দিতে আমরা বিশেষজ্ঞ বিশ্লেষণ, বাস্তব তথ্য ও কঠোর গবেষণাকে একত্র করি।',
      link: 'আমাদের পদ্ধতি সম্পর্কে জানুন',
      items: [
        {
          title: 'স্বাধীন',
          description:
            'আমাদের কোনো বাণিজ্যিক, রাজনৈতিক বা আর্থিক সংশ্লিষ্টতা নেই। আমাদের গবেষণা বাইরের প্রভাবমুক্ত।',
        },
        {
          title: 'প্রমাণভিত্তিক',
          description:
            'আমরা নির্ভরযোগ্য তথ্য, বিশেষজ্ঞ বিশ্লেষণ ও স্বচ্ছ পদ্ধতির ওপর নির্ভর করি — মতামত বা অনুমানের ওপর নয়।',
        },
        {
          title: 'বহুবিষয়ক',
          description:
            'আমাদের কাজ প্রযুক্তি, স্বাস্থ্য, অর্থনীতি, নীতি, মনোবিজ্ঞান ও আরও অনেক ক্ষেত্রের দক্ষতা কাজে লাগায়।',
        },
        {
          title: 'স্বচ্ছ',
          description: 'আমরা উৎস, পদ্ধতি ও সম্ভাব্য সীমাবদ্ধতা জানাই, যাতে আপনি নিজেই গবেষণাটি যাচাই করতে পারেন।',
        },
      ],
    },
    newsletter: {
      eyebrow: 'আপডেট থাকুন',
      title: 'সর্বশেষ গবেষণা ও অন্তর্দৃষ্টি পান।',
      description: 'নতুন গবেষণা, ব্যবহারিক নির্দেশিকা ও নিরাপত্তা টিপসের জন্য আমাদের নিউজলেটারে যোগ দিন।',
      label: 'ইমেইল ঠিকানা',
      placeholder: 'আপনার ইমেইল ঠিকানা',
      subscribe: 'সাবস্ক্রাইব করুন',
    },
  },
  blog: {
    title: 'ব্লগ',
    description: 'LifeSecurity-র সংবাদ, গবেষণা নোট ও ব্যবহারিক নির্দেশিকা।',
    readMore: 'লেখাটি পড়ুন',
    minRead: 'মিনিটে পড়া যায়',
    by: 'লেখক',
    published: 'প্রকাশিত',
    allPosts: 'সব লেখা',
    empty: 'এখনও কোনো লেখা নেই।',
    rss: 'আরএসএস ফিড',
    postsList: 'লেখাসমূহ',
  },
  notFound: {
    title: 'পেজ পাওয়া যায়নি',
    description: 'আপনি যে পেজটি খুঁজছেন সেটি নেই।',
    back: 'হোমে ফিরে যান',
  },
  lastUpdated: 'সর্বশেষ হালনাগাদ',
  footer: 'সর্বস্বত্ব সংরক্ষিত।',
  copyrightHolders: 'জিরোবি ল্যাবস ও ওপেন সোর্স অবদানকারীরা',
  sponsoredBy: 'স্পনসর করেছে',
  pager: { label: 'পেজ নেভিগেশন', previous: 'পূর্ববর্তী', next: 'পরবর্তী' },
  copyLink: 'এই অংশের লিংক কপি করুন',
  linkCopied: 'লিংক কপি হয়েছে',
  back: 'পিছনে',
  faq: 'সাধারণ জিজ্ঞাসা',
}

const ar: Strings = {
  siteName: 'أمن الحياة',
  skipToContent: 'انتقل إلى المحتوى',
  nav: { home: 'الرئيسية', primary: 'الرئيسي', docs: 'التوثيق' },
  search: 'بحث',
  searchTitle: 'البحث في الموقع',
  searchDescription: 'ابحث عن الصفحات والأقسام.',
  searchPlaceholder: 'ابحث في الصفحات والأقسام…',
  searchEmpty: 'لا توجد نتائج.',
  searchPages: 'الصفحات',
  toc: 'في هذه الصفحة',
  menu: 'فتح القائمة',
  closeMenu: 'إغلاق القائمة',
  menuDescription: 'التنقل في الموقع',
  theme: { toggle: 'تغيير السمة', light: 'فاتح', dark: 'داكن', system: 'النظام' },
  language: 'اللغة',
  breadcrumb: 'مسار التنقل',
  fallbackNotice: 'هذه الصفحة غير متوفرة بلغتك بعد. يتم عرض النسخة الإنجليزية.',
  home: {
    title: 'احمِ خصوصيتك وأمانك على الإنترنت',
    description: 'أدلة عملية بلغة بسيطة لاستعادة السيطرة على بياناتك.',
    cta: 'ابدأ القراءة',
    explore: 'تصفّح الأدلة',
  },
  landing: {
    hero: {
      eyebrow: 'بحث مستقل. حلول واقعية.',
      title: 'غدٌ أكثر أمانًا يبدأ بمعلومات أفضل.',
      description:
        'LifeSecurity معهد بحثي مستقل يسعى إلى فهم المخاطر التي يواجهها الناس طوال حياتهم، ويقدّم إرشادات قائمة على الأدلة لمساعدتهم على البقاء آمنين وأصحّاء وقادرين على الصمود.',
      cta: 'استكشف أبحاثنا',
      tagline: 'بحث أفضل. قرارات أكثر أمانًا. حياة أكثر أمنًا.',
    },
    topics: {
      heading: 'استكشف موضوعاتنا',
      viewAll: 'عرض كل الموضوعات',
      learnMore: 'اعرف المزيد',
      items: [
        { title: 'الخصوصية الرقمية', description: 'احمِ بياناتك وهويتك وحياتك على الإنترنت.' },
        { title: 'السلامة الشخصية', description: 'قلّل المخاطر وابقَ آمنًا في حياتك اليومية.' },
        { title: 'الأمن المالي', description: 'ابنِ الاستقرار واتخذ قرارات مدروسة.' },
        { title: 'الصحة', description: 'ادعم صحتك الجسدية والنفسية.' },
        { title: 'المنزل', description: 'حافظ على أمان منزلك وعائلتك وممتلكاتك.' },
        { title: 'الصمود', description: 'استعد للتغيير وتعافَ من الانتكاسات.' },
      ],
    },
    insights: {
      eyebrow: 'أبحاث مميزة',
      heading: 'أحدث الرؤى',
      viewAll: 'عرض كل الأبحاث',
      items: [
        {
          category: 'الخصوصية الرقمية',
          title: 'كيف تقلّل بصمتك الرقمية في 2025',
          description:
            'خطوات عملية للحد من جمع البيانات وتعزيز خصوصيتك واستعادة السيطرة على حضورك على الإنترنت.',
        },
        {
          category: 'السلامة الشخصية',
          title: 'المخاطر الحقيقية في الأماكن اليومية',
          description:
            'ما تقوله الأبحاث الحالية عن السلامة الشخصية، وكيف تقلّل المخاطر في المواقف الشائعة.',
        },
        {
          category: 'الأمن المالي',
          title: 'بناء المرونة المالية في عالم غير مؤكد',
          description:
            'استراتيجيات قائمة على الأدلة لتعزيز أمنك المالي والاستعداد لما هو غير متوقع.',
        },
      ],
    },
    approach: {
      eyebrow: 'نهجنا',
      title: 'مستقل. قائم على الأدلة. يركّز على الناس.',
      description:
        'نجمع بين تحليل الخبراء والبيانات الواقعية والبحث الدقيق لتقديم إرشادات متوازنة وعملية حول المخاطر الأهم في الحياة اليومية.',
      link: 'تعرّف على منهجيتنا',
      items: [
        {
          title: 'مستقل',
          description:
            'لا ترتبط بنا أي جهات تجارية أو سياسية أو مالية. أبحاثنا خالية من التأثير الخارجي.',
        },
        {
          title: 'قائم على الأدلة',
          description:
            'نعتمد على بيانات موثوقة وتحليل الخبراء ومنهجيات شفافة، لا على الرأي أو التخمين.',
        },
        {
          title: 'متعدد التخصصات',
          description:
            'يستند عملنا إلى خبرات في التقنية والصحة والاقتصاد والسياسات وعلم النفس وغيرها.',
        },
        {
          title: 'شفاف',
          description: 'نشارك مصادرنا ومنهجياتنا وحدودها المحتملة لتتمكن من تقييم البحث بنفسك.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'ابقَ على اطلاع',
      title: 'احصل على أحدث الأبحاث والرؤى.',
      description: 'اشترك في نشرتنا البريدية للحصول على أبحاث جديدة وأدلة عملية ونصائح أمنية.',
      label: 'البريد الإلكتروني',
      placeholder: 'بريدك الإلكتروني',
      subscribe: 'اشترك',
    },
  },
  blog: {
    title: 'المدونة',
    description: 'أخبار وملاحظات بحثية وأدلة عملية من LifeSecurity.',
    readMore: 'اقرأ المقال',
    minRead: 'دقيقة قراءة',
    by: 'بقلم',
    published: 'نُشر',
    allPosts: 'كل المقالات',
    empty: 'لا توجد مقالات بعد.',
    rss: 'خلاصة RSS',
    postsList: 'المقالات',
  },
  notFound: {
    title: 'الصفحة غير موجودة',
    description: 'الصفحة التي تبحث عنها غير موجودة.',
    back: 'العودة إلى الرئيسية',
  },
  lastUpdated: 'آخر تحديث',
  footer: 'جميع الحقوق محفوظة.',
  copyrightHolders: 'Xerobi Labs والمساهمون في المصدر المفتوح',
  sponsoredBy: 'برعاية',
  pager: { label: 'التنقل بين الصفحات', previous: 'السابق', next: 'التالي' },
  copyLink: 'نسخ رابط هذا القسم',
  linkCopied: 'تم نسخ الرابط',
  back: 'رجوع',
  faq: 'الأسئلة الشائعة',
}

const hi = {
  siteName: 'लाइफ सिक्योरिटी',
  skipToContent: 'सामग्री पर जाएं',
  nav: { home: 'होम', primary: 'प्राथमिक', docs: 'दस्तावेज़ीकरण' },
  search: 'खोजें',
  searchTitle: 'साइट खोजें',
  searchDescription: 'पेज और अनुभाग खोजें।',
  searchPlaceholder: 'पेज और अनुभाग खोजें…',
  searchEmpty: 'कोई परिणाम नहीं मिला।',
  searchPages: 'पेज',
  toc: 'इस पेज पर',
  menu: 'मेनू खोलें',
  closeMenu: 'मेनू बंद करें',
  menuDescription: 'साइट नेविगेशन',
  theme: { toggle: 'थीम बदलें', light: 'लाइट', dark: 'डार्क', system: 'सिस्टम' },
  language: 'भाषा',
  breadcrumb: 'ब्रेडक्रंब',
  fallbackNotice: 'यह पेज अभी आपकी भाषा में उपलब्ध नहीं है। अंग्रेज़ी संस्करण दिखाया जा रहा है।',
  home: {
    title: 'ऑनलाइन अपनी गोपनीयता और सुरक्षा सुरक्षित रखें',
    description: 'व्यावहारिक, सरल भाषा में गाइड जो आपको अपने डेटा पर नियंत्रण वापस पाने में मदद करती हैं।',
    cta: 'पढ़ना शुरू करें',
    explore: 'गाइड देखें',
  },
  landing: {
    hero: {
      eyebrow: 'स्वतंत्र शोध। वास्तविक दुनिया के समाधान।',
      title: 'एक सुरक्षित कल की शुरुआत बेहतर जानकारी से होती है।',
      description:
        'लाइफसिक्योरिटी एक स्वतंत्र शोध संस्थान है जो जीवन भर लोगों के सामने आने वाली जोखिमों को समझने और उन्हें सुरक्षित, स्वस्थ और लचीला रहने में मदद करने के लिए साक्ष्य-आधारित मार्गदर्शन प्रदान करने के लिए समर्पित है।',
      cta: 'हमारा शोध देखें',
      tagline: 'बेतर शोध। सुरक्षित निर्णय। एक अधिक सुरक्षित जीवन।',
    },
    topics: {
      heading: 'हमारे विषय देखें',
      viewAll: 'सभी विषय देखें',
      learnMore: 'और जानें',
      items: [
        { title: 'डिजिटल गोपनीयता', description: 'अपने डेटा, पहचान और ऑनलाइन जीवन की रक्षा करें।' },
        { title: 'व्यक्तिगत सुरक्षा', description: 'जोखिम कम करें और दैनिक जीवन में सुरक्षित रहें।' },
        { title: 'वित्तीय सुरक्षा', description: 'स्थिरता बनाएं और सूझबूझ से निर्णय लें।' },
        { title: 'स्वास्थ्य', description: 'अपने शारीरिक और मानसिक कल्याण का समर्थन करें।' },
        { title: 'घर', description: 'अपने घर, परिवार और सामान को सुरक्षित रखें।' },
        { title: 'लचीलापन (रेजिलिएंस)', description: 'बदलाव के लिए तैयार रहें, झटकों से उबरें।' },
      ],
    },
    insights: {
      eyebrow: 'विशेष शोध',
      heading: 'नवीनतम अंतर्दृष्टि',
      viewAll: 'सभी शोध देखें',
      items: [
        {
          category: 'डिजिटल गोपनीयता',
          title: '2025 में अपने डिजिटल फुटप्रिंट को कैसे कम करें',
          description:
            'डेटा संग्रह को सीमित करने, अपनी गोपनीयता को मजबूत करने और अपनी ऑनलाइन उपस्थिति पर नियंत्रण पाने के लिए व्यावहारिक कदम।',
        },
        {
          category: 'व्यक्तिगत सुरक्षा',
          title: 'रोजमर्रा की जगहों पर वास्तविक जोखिम',
          description:
            'वर्तमान शोध हमें व्यक्तिगत सुरक्षा के बारे में क्या बताता है — और आम स्थितियों में जोखिम को कैसे कम करें।',
        },
        {
          category: 'वित्तीय सुरक्षा',
          title: 'एक अनिश्चित दुनिया में वित्तीय लचीलापन का निर्माण',
          description:
            'अपनी वित्तीय सुरक्षा को मजबूत करने और अप्रत्याशित के लिए तैयार होने के लिए साक्ष्य-आधारित रणनीतियाँ।',
        },
      ],
    },
    approach: {
      eyebrow: 'हमारा दृष्टिकोण',
      title: 'स्वतंत्र। साक्ष्य-आधारित। लोग-केंद्रित।',
      description:
        'हम रोजमर्रा के जीवन में सबसे महत्वपूर्ण जोखिमों पर संतुलित, व्यावहारिक मार्गदर्शन प्रदान करने के लिए विशेषज्ञ विश्लेषण, वास्तविक दुनिया के डेटा और कठोर शोध को एक साथ लाते हैं।',
      link: 'हमारी कार्यप्रणाली के बारे में जानें',
      items: [
        {
          title: 'स्वतंत्र',
          description:
            'हमारा कोई व्यावसायिक, राजनीतिक या वित्तीय संबंध नहीं है। हमारा शोध बाहरी प्रभाव से मुक्त है।',
        },
        {
          title: 'साक्ष्य-आधारित',
          description:
            'हम भरोसेमंद डेटा, विशेषज्ञ विश्लेषण और पारदर्शी तरीकों पर भरोसा करते हैं — न कि राय या अटकलों पर।',
        },
        {
          title: 'बहु-विषयक',
          description:
            'हमारा काम प्रौद्योगिकी, स्वास्थ्य, अर्थशास्त्र, नीति, मनोविज्ञान और अन्य क्षेत्रों की विशेषज्ञता पर आधारित है।',
        },
        {
          title: 'पारदर्शी',
          description:
            'हम अपने स्रोतों, तरीकों और संभावित सीमाओं को साझा करते हैं ताकि आप स्वयं शोध का मूल्यांकन कर सकें।',
        },
      ],
    },
    newsletter: {
      eyebrow: 'सूचित रहें',
      title: 'नवीनतम शोध और अंतर्दृष्टि प्राप्त करें।',
      description: 'नए शोध, व्यावहारिक गाइड और सुरक्षा युक्तियों के लिए हमारे न्यूज़लेटर से जुड़ें।',
      label: 'ईमेल पता',
      placeholder: 'आपका ईमेल पता',
      subscribe: 'सदस्यता लें',
    },
  },
  blog: {
    title: 'ब्लॉग',
    description: 'लाइफसिक्योरिटी से समाचार, शोध नोट्स और व्यावहारिक गाइड।',
    readMore: 'लेख पढ़ें',
    minRead: 'मिनट पढ़ना',
    by: 'द्वारा',
    published: 'प्रकाशित',
    allPosts: 'सभी पोस्ट',
    empty: 'अभी कोई पोस्ट नहीं है।',
    rss: 'आरएसएस फ़ीड',
    postsList: 'पोस्ट',
  },
  notFound: {
    title: 'पेज नहीं मिला',
    description: 'आप जिस पेज की तलाश कर रहे हैं वह मौजूद नहीं है.',
    back: 'होम पर वापस जाएं',
  },
  lastUpdated: 'अंतिम बार अपडेट किया गया',
  footer: 'सर्वाधिकार सुरक्षित।',
  copyrightHolders: 'ज़ेरोबी लैब्स और ओपन सोर्स योगदानकर्ता',
  sponsoredBy: 'प्रायोजित',
  pager: { label: 'पेज नेविगेशन', previous: 'पिछला', next: 'अगला' },
  copyLink: 'इस अनुभाग का लिंक कॉपी करें',
  linkCopied: 'लिंक कॉपी हो गया',
  back: 'वापस',
  faq: 'अक्सर पूछे जाने वाले प्रश्न',
}

const zhHans = {
  siteName: 'Life Security',
  skipToContent: '跳转到主要内容',
  nav: { home: '首页', primary: '主要', docs: '文档' },
  search: '搜索',
  searchTitle: '搜索本站',
  searchDescription: '查找页面和板块。',
  searchPlaceholder: '搜索页面和板块…',
  searchEmpty: '未找到相关结果。',
  searchPages: '页面',
  toc: '本页目录',
  menu: '打开菜单',
  closeMenu: '关闭菜单',
  menuDescription: '网站导航',
  theme: { toggle: '切换主题', light: '浅色', dark: '深色', system: '跟随系统' },
  language: '语言',
  breadcrumb: '面包屑导航',
  fallbackNotice: '该页面暂无中文版本，目前显示英文原版。',
  home: {
    title: '保护您的在线隐私与安全',
    description: '通俗易懂的实用指南，助力您重新掌控自己的个人数据。',
    cta: '开始阅读',
    explore: '探索指南',
  },
  landing: {
    hero: {
      eyebrow: '独立研究。切实可行的解决方案。',
      title: '更安全的前景，始于更优质的信息。',
      description:
        'LifeSecurity 是一家独立研究机构，致力于深入理解人们在生活中面临的风险，并提供基于事实证据的指引，帮助人们保持安全、健康与韧性。',
      cta: '探索我们的研究成果',
      tagline: '更严谨的研究。更安全的决策。更具保障的生活。',
    },
    topics: {
      heading: '探索研究主题',
      viewAll: '查看所有主题',
      learnMore: '了解更多',
      items: [
        { title: '数字隐私', description: '保护您的数据、身份与网络生活安全。' },
        { title: '人身安全', description: '降低日常生活中的风险，确保安全。' },
        { title: '财务安全', description: '建立经济稳定性，做出明智的决策。' },
        { title: '健康福祉', description: '关爱您的身心健康。' },
        { title: '居家安全', description: '保障您的房屋、家人及财产安全。' },
        { title: '复原力与应对力', description: '未雨绸缪，从挫折中快速复原。' },
      ],
    },
    insights: {
      eyebrow: '精选研究',
      heading: '最新洞察',
      viewAll: '查看所有研究',
      items: [
        {
          category: '数字隐私',
          title: '如何在 2025 年减少您的数字足迹',
          description: '限制数据收集、强化隐私保护并重新掌控网络痕迹的实用步骤。',
        },
        {
          category: '人身安全',
          title: '日常场所中的真实风险',
          description: '最新研究揭示的人身安全现状，以及如何在常见场景中降低风险。',
        },
        {
          category: '财务安全',
          title: '在不确定的世界中构建财务复原力',
          description: '基于证据的策略，助您巩固财务安全，应对突发状况。',
        },
      ],
    },
    approach: {
      eyebrow: '研究方法',
      title: '独立客观。基于证据。以人为本。',
      description:
        '我们结合专家分析、真实数据与严谨研究，就日常生活中最关键的风险提供客观、实用的指导。',
      link: '了解我们的方法论',
      items: [
        {
          title: '独立客观',
          description: '我们无任何商业、政治或财务背景。我们的研究不受外部干预。',
        },
        {
          title: '基于证据',
          description: '我们依托可靠的数据、专家分析与透明的方法，而非主观臆测或空谈。',
        },
        {
          title: '多学科协作',
          description: '我们的工作汇集了技术、健康、经济、政策、心理学等多领域专业知识。',
        },
        {
          title: '透明公开',
          description: '我们公开数据来源、方法和潜在局限，供您独立评估与评判。',
        },
      ],
    },
    newsletter: {
      eyebrow: '保持关注',
      title: '获取最新研究成果与洞察。',
      description: '订阅我们的通讯，随时接收最新研究、实用指南和安全建议。',
      label: '电子邮箱地址',
      placeholder: '请输入您的电子邮箱',
      subscribe: '订阅',
    },
  },
  blog: {
    title: '博客',
    description: '来自 LifeSecurity 的新闻动态、研究随笔与实用指南。',
    readMore: '阅读文章',
    minRead: '分钟阅读时间',
    by: '作者：',
    published: '发布于',
    allPosts: '所有文章',
    empty: '暂无文章。',
    rss: 'RSS 订阅',
    postsList: '文章列表',
  },
  notFound: { title: '未找到页面', description: '您访问的页面不存在。', back: '返回首页' },
  lastUpdated: '最近更新于',
  footer: '保留所有权利。',
  copyrightHolders: 'Xerobi Labs 及开源贡献者',
  sponsoredBy: '赞助方：',
  pager: { label: '页面导航', previous: '上一页', next: '下一页' },
  copyLink: '复制本节链接',
  linkCopied: '链接已复制',
  back: '返回',
  faq: '常见问题',
}

const es = {
  siteName: 'Life Security',
  skipToContent: 'Saltar al contenido',
  nav: { home: 'Inicio', primary: 'Principal', docs: 'Documentación' },
  search: 'Buscar',
  searchTitle: 'Buscar en el sitio',
  searchDescription: 'Encuentra páginas y secciones.',
  searchPlaceholder: 'Buscar páginas y secciones…',
  searchEmpty: 'No se encontraron resultados.',
  searchPages: 'Páginas',
  toc: 'En esta página',
  menu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  menuDescription: 'Navegación del sitio',
  theme: { toggle: 'Cambiar tema', light: 'Claro', dark: 'Oscuro', system: 'Sistema' },
  language: 'Idioma',
  breadcrumb: 'Migas de pan',
  fallbackNotice:
    'Esta página aún no está disponible en tu idioma. Se muestra la versión en inglés.',
  home: {
    title: 'Protege tu privacidad y seguridad en línea',
    description:
      'Guías prácticas y en lenguaje sencillo para ayudarte a recuperar el control de tus datos.',
    cta: 'Empezar a leer',
    explore: 'Explorar las guías',
  },
  landing: {
    hero: {
      eyebrow: 'Investigación independiente. Soluciones del mundo real.',
      title: 'Un mañana más seguro comienza con mejor información.',
      description:
        'LifeSecurity es un instituto de investigación independiente dedicado a comprender los riesgos a los que se enfrenta la gente a lo largo de la vida, y a proporcionar orientación basada en evidencias para ayudarles a mantenerse seguros, sanos y resilientes.',
      cta: 'Explora nuestra investigación',
      tagline: 'Mejor investigación. Decisiones más seguras. Una vida más protegida.',
    },
    topics: {
      heading: 'Explora nuestros temas',
      viewAll: 'Ver todos los temas',
      learnMore: 'Saber más',
      items: [
        {
          title: 'Privacidad digital',
          description: 'Protege tus datos, identidad y vida en línea.',
        },
        {
          title: 'Seguridad personal',
          description: 'Reduce riesgos y mantente seguro en la vida diaria.',
        },
        {
          title: 'Seguridad financiera',
          description: 'Construye estabilidad y toma decisiones informadas.',
        },
        { title: 'Salud', description: 'Apoya tu bienestar físico y mental.' },
        { title: 'Hogar', description: 'Mantén seguros tu hogar, familia y pertenencias.' },
        {
          title: 'Resiliencia',
          description: 'Prepárate para el cambio y supérate ante los contratiempos.',
        },
      ],
    },
    insights: {
      eyebrow: 'Investigación destacada',
      heading: 'Últimas perspectivas',
      viewAll: 'Ver toda la investigación',
      items: [
        {
          category: 'Privacidad digital',
          title: 'Cómo reducir tu huella digital en 2025',
          description:
            'Pasos prácticos para limitar la recopilación de datos, fortalecer tu privacidad y recuperar el control de tu presencia en línea.',
        },
        {
          category: 'Seguridad personal',
          title: 'Los riesgos reales en lugares cotidianos',
          description:
            'Lo que la investigación actual nos dice sobre la seguridad personal y cómo reducir el riesgo en situaciones comunes.',
        },
        {
          category: 'Seguridad financiera',
          title: 'Construyendo resiliencia financiera en un mundo incierto',
          description:
            'Estrategias basadas en evidencias para fortalecer tu seguridad financiera y prepararte para lo inesperado.',
        },
      ],
    },
    approach: {
      eyebrow: 'Nuestro enfoque',
      title: 'Independiente. Basado en evidencias. Centrado en las personas.',
      description:
        'Reunimos análisis de expertos, datos del mundo real e investigación rigurosa para ofrecer orientación equilibrada y práctica sobre los riesgos que más importan en la vida cotidiana.',
      link: 'Conoce nuestra metodología',
      items: [
        {
          title: 'Independiente',
          description:
            'No tenemos afiliaciones comerciales, políticas o financieras. Nuestra investigación está libre de influencias externas.',
        },
        {
          title: 'Basado en evidencias',
          description:
            'Nos apoyamos en datos confiables, análisis de expertos y métodos transparentes, no en opiniones o especulaciones.',
        },
        {
          title: 'Multidisciplinario',
          description:
            'Nuestro trabajo se nutre de la experiencia en tecnología, salud, economía, políticas, psicología y más.',
        },
        {
          title: 'Transparente',
          description:
            'Compartimos nuestras fuentes, métodos y posibles limitaciones para que puedas juzgar la investigación por ti mismo.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'Mantente informado',
      title: 'Obtén las últimas investigaciones y perspectivas.',
      description:
        'Únete a nuestro boletín para recibir nuevas investigaciones, guías prácticas y consejos de seguridad.',
      label: 'Correo electrónico',
      placeholder: 'Tu dirección de correo electrónico',
      subscribe: 'Suscribirse',
    },
  },
  blog: {
    title: 'Blog',
    description: 'Noticias, notas de investigación y guías prácticas de LifeSecurity.',
    readMore: 'Leer artículo',
    minRead: 'min de lectura',
    by: 'Por',
    published: 'Publicado',
    allPosts: 'Todas las publicaciones',
    empty: 'Aún no hay publicaciones.',
    rss: 'Canal RSS',
    postsList: 'Publicaciones',
  },
  notFound: {
    title: 'Página no encontrada',
    description: 'La página que buscas no existe.',
    back: 'Volver al inicio',
  },
  lastUpdated: 'Última actualización',
  footer: 'Todos los derechos reservados.',
  copyrightHolders: 'Xerobi Labs y colaboradores de código abierto',
  sponsoredBy: 'Patrocinado por',
  pager: { label: 'Navegación de páginas', previous: 'Anterior', next: 'Siguiente' },
  copyLink: 'Copiar enlace a esta sección',
  linkCopied: 'Enlace copiado',
  back: 'Volver',
  faq: 'Preguntas frecuentes',
}

const fr = {
  siteName: 'Life Security',
  skipToContent: 'Aller au contenu principal',
  nav: { home: 'Accueil', primary: 'Principal', docs: 'Documentation' },
  search: 'Rechercher',
  searchTitle: 'Rechercher sur le site',
  searchDescription: 'Rechercher des pages et des sections.',
  searchPlaceholder: 'Rechercher des pages et des sections…',
  searchEmpty: 'Aucun résultat trouvé.',
  searchPages: 'Pages',
  toc: 'Sur cette page',
  menu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  menuDescription: 'Navigation du site',
  theme: { toggle: 'Changer de thème', light: 'Clair', dark: 'Sombre', system: 'Système' },
  language: 'Langue',
  breadcrumb: 'Fil d’Ariane',
  fallbackNotice:
    'Cette page n’est pas encore disponible dans votre langue. La version anglaise est affichée.',
  home: {
    title: 'Protégez votre confidentialité et votre sécurité en ligne',
    description:
      'Des guides pratiques et accessibles pour vous aider à reprendre le contrôle de vos données.',
    cta: 'Commencer la lecture',
    explore: 'Explorer les guides',
  },
  landing: {
    hero: {
      eyebrow: 'Recherche indépendante. Solutions concrètes.',
      title: 'Un avenir plus sûr commence par une meilleure information.',
      description:
        'LifeSecurity est un institut de recherche indépendant dédié à la compréhension des risques auxquels les personnes sont confrontées au cours de leur vie — et à la fourniture de conseils fondés sur des données probantes pour les aider à rester en sécurité, en bonne santé et résilientes.',
      cta: 'Explorer nos recherches',
      tagline: 'De meilleures recherches. Des décisions plus sûres. Une vie plus sereine.',
    },
    topics: {
      heading: 'Explorer nos thématiques',
      viewAll: 'Voir toutes les thématiques',
      learnMore: 'En savoir plus',
      items: [
        {
          title: 'Confidentialité numérique',
          description: 'Protégez vos données, votre identité et votre vie en ligne.',
        },
        {
          title: 'Sécurité personnelle',
          description: 'Réduisez les risques et restez en sécurité au quotidien.',
        },
        {
          title: 'Sécurité financière',
          description: 'Renforcez votre stabilité et prenez des décisions éclairées.',
        },
        { title: 'Santé', description: 'Prenez soin de votre bien-être physique et mental.' },
        { title: 'Foyer', description: 'Protégez votre maison, votre famille et vos biens.' },
        {
          title: 'Résilience',
          description: 'Préparez-vous aux changements et surmontez les aléas de la vie.',
        },
      ],
    },
    insights: {
      eyebrow: 'Recherches à la une',
      heading: 'Dernières analyses',
      viewAll: 'Voir toutes les recherches',
      items: [
        {
          category: 'Confidentialité numérique',
          title: 'Comment réduire votre empreinte numérique en 2025',
          description:
            'Des étapes pratiques pour limiter la collecte de données, renforcer votre confidentialité et reprendre le contrôle de votre présence en ligne.',
        },
        {
          category: 'Sécurité personnelle',
          title: 'Les risques réels dans les lieux du quotidien',
          description:
            'Ce que la recherche actuelle nous apprend sur la sécurité personnelle — et comment réduire les risques dans les situations courantes.',
        },
        {
          category: 'Sécurité financière',
          title: 'Renforcer sa résilience financière dans un monde incertain',
          description:
            'Des stratégies fondées sur des preuves pour consolider votre sécurité financière et faire face aux imprévus.',
        },
      ],
    },
    approach: {
      eyebrow: 'Notre approche',
      title: 'Indépendante. Fondée sur des preuves. Axée sur l’humain.',
      description:
        'Nous réunissons des analyses d’experts, des données du monde réel et des recherches rigoureuses pour fournir des conseils équilibrés et pratiques sur les risques qui comptent le plus au quotidien.',
      link: 'En savoir plus sur notre méthodologie',
      items: [
        {
          title: 'Indépendante',
          description:
            'Nous n’avons aucune affiliation commerciale, politique ou financière. Nos recherches sont exemptes de toute influence extérieure.',
        },
        {
          title: 'Fondée sur des preuves',
          description:
            'Nous nous appuyons sur des données fiables, des analyses d’experts et des méthodes transparentes — et non sur des opinions ou des spéculations.',
        },
        {
          title: 'Multidisciplinaire',
          description:
            'Nos travaux s’appuient sur des expertises issues de la technologie, de la santé, de l’économie, des politiques publiques, de la psychologie et bien plus encore.',
        },
        {
          title: 'Transparente',
          description:
            'Nous partageons nos sources, nos méthodes et nos limites potentielles afin que vous puissiez évaluer la recherche par vous-même.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'Restez informé',
      title: 'Recevez les dernières recherches et analyses.',
      description:
        'Abonnez-vous à notre newsletter pour recevoir de nouvelles recherches, des guides pratiques et des conseils de sécurité.',
      label: 'Adresse e-mail',
      placeholder: 'Votre adresse e-mail',
      subscribe: 'S’abonner',
    },
  },
  blog: {
    title: 'Blog',
    description: 'Actualités, notes de recherche et guides pratiques de LifeSecurity.',
    readMore: 'Lire l’article',
    minRead: 'min de lecture',
    by: 'Par',
    published: 'Publié le',
    allPosts: 'Tous les articles',
    empty: 'Aucun article pour le moment.',
    rss: 'Flux RSS',
    postsList: 'Articles',
  },
  notFound: {
    title: 'Page non trouvée',
    description: 'La page que vous recherchez n’existe pas.',
    back: 'Retour à l’accueil',
  },
  lastUpdated: 'Dernière mise à jour',
  footer: 'Tous droits réservés.',
  copyrightHolders: 'Xerobi Labs et les contributeurs open source',
  sponsoredBy: 'Sponsorisé par',
  pager: { label: 'Navigation de page', previous: 'Précédent', next: 'Suivant' },
  copyLink: 'Copier le lien vers cette section',
  linkCopied: 'Lien copié',
  back: 'Retour',
  faq: 'Foire aux questions',
}

const ru = {
  siteName: 'Life Security',
  skipToContent: 'Перейти к основному содержимому',
  nav: { home: 'Главная', primary: 'Основное', docs: 'Документация' },
  search: 'Поиск',
  searchTitle: 'Поиск по сайту',
  searchDescription: 'Поиск страниц и разделов.',
  searchPlaceholder: 'Поиск страниц и разделов…',
  searchEmpty: 'Ничего не найдено.',
  searchPages: 'Страницы',
  toc: 'На этой странице',
  menu: 'Открыть меню',
  closeMenu: 'Закрыть меню',
  menuDescription: 'Навигация по сайту',
  theme: { toggle: 'Сменить тему', light: 'Светлая', dark: 'Тёмная', system: 'Системная' },
  language: 'Язык',
  breadcrumb: 'Хлебные крошки',
  fallbackNotice: 'Эта страница пока недоступна на вашем языке. Отображается английская версия.',
  home: {
    title: 'Защитите свою конфиденциальность и безопасность в сети',
    description:
      'Практичные руководства, написанные простым языком, которые помогут вам вернуть контроль над своими данными.',
    cta: 'Начать чтение',
    explore: 'Изучить руководства',
  },
  landing: {
    hero: {
      eyebrow: 'Независимые исследования. Реальные решения.',
      title: 'Безопасное завтра начинается с качественной информации.',
      description:
        'LifeSecurity — это независимый исследовательский институт, занимающийся изучением рисков, с которыми люди сталкиваются на протяжении жизни, и предоставлением проверенных рекомендаций для поддержания безопасности, здоровья и устойчивости.',
      cta: 'Ознакомиться с исследованиями',
      tagline: 'Качественные исследования. Безопасные решения. Защищённая жизнь.',
    },
    topics: {
      heading: 'Темы исследований',
      viewAll: 'Все темы',
      learnMore: 'Подробнее',
      items: [
        {
          title: 'Цифровая конфиденциальность',
          description: 'Защитите свои данные, личные сведения и жизнь в сети.',
        },
        {
          title: 'Личная безопасность',
          description: 'Снижайте риски и оставайтесь в безопасности в повседневной жизни.',
        },
        {
          title: 'Финансовая безопасность',
          description: 'Формируйте стабильность и принимайте взвешенные решения.',
        },
        {
          title: 'Здоровье',
          description: 'Заботьтесь о своём физическом и ментальном благополучии.',
        },
        { title: 'Дом', description: 'Обеспечьте безопасность своего дома, семьи и имущества.' },
        {
          title: 'Устойчивость',
          description: 'Готовьтесь к переменам и справляйтесь с трудностями.',
        },
      ],
    },
    insights: {
      eyebrow: 'Избранные исследования',
      heading: 'Последние материалы',
      viewAll: 'Все исследования',
      items: [
        {
          category: 'Цифровая конфиденциальность',
          title: 'Как уменьшить свой цифровой след в 2025 году',
          description:
            'Практические шаги по ограничению сбора данных, укреплению приватности и возврату контроля над своим присутствием в сети.',
        },
        {
          category: 'Личная безопасность',
          title: 'Реальные риски в привычных местах',
          description:
            'Что современные исследования говорят о личной безопасности и как снизить риски в обычных ситуациях.',
        },
        {
          category: 'Финансовая безопасность',
          title: 'Формирование финансовой устойчивости в нестабильном мире',
          description:
            'Проверенные стратегии для укрепления финансовой безопасности и подготовки к непредвиденным обстоятельствам.',
        },
      ],
    },
    approach: {
      eyebrow: 'Наш подход',
      title: 'Независимо. Доказательно. С заботой о людях.',
      description:
        'Мы объединяем экспертный анализ, реальные данные и строгие научные методы, чтобы предоставить объективные и практичные рекомендации по наиболее важным жизненным рискам.',
      link: 'Узнать больше о нашей методологии',
      items: [
        {
          title: 'Независимость',
          description:
            'У нас нет коммерческих, политических или финансовых обязательств. Наши исследования свободны от внешнего влияния.',
        },
        {
          title: 'Доказательность',
          description:
            'Мы опираемся на надежные данные, анализ экспертов и прозрачные методы, а не на мнения или предположения.',
        },
        {
          title: 'Междисциплинарность',
          description:
            'Наша работа объединяет знания в области технологий, здравоохранения, экономики, политики, психологии и других сфер.',
        },
        {
          title: 'Прозрачность',
          description:
            'Мы открыто публикуем источники, методы и возможные ограничения, чтобы вы могли самостоятельно оценить результаты исследований.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'Будьте в курсе',
      title: 'Получайте свежие исследования и материалы.',
      description:
        'Подпишитесь на нашу рассылку, чтобы получать новые исследования, практические руководства и советы по безопасности.',
      label: 'Адрес электронной почты',
      placeholder: 'Ваш email',
      subscribe: 'Подписаться',
    },
  },
  blog: {
    title: 'Блог',
    description: 'Новости, исследовательские заметки и практические руководства от LifeSecurity.',
    readMore: 'Читать статью',
    minRead: 'мин чтения',
    by: 'Автор:',
    published: 'Опубликовано',
    allPosts: 'Все публикации',
    empty: 'Публикаций пока нет.',
    rss: 'RSS-лента',
    postsList: 'Публикации',
  },
  notFound: {
    title: 'Страница не найдена',
    description: 'Запрашиваемая страница не существует.',
    back: 'На главную',
  },
  lastUpdated: 'Последнее обновление',
  footer: 'Все права защищены.',
  copyrightHolders: 'Xerobi Labs и участники проекта с открытым исходным кодом',
  sponsoredBy: 'При поддержке',
  pager: { label: 'Навигация по страницам', previous: 'Назад', next: 'Вперёд' },
  copyLink: 'Скопировать ссылку на этот раздел',
  linkCopied: 'Ссылка скопирована',
  back: 'Назад',
  faq: 'Часто задаваемые вопросы',
}

const pt = {
  siteName: 'Life Security',
  skipToContent: 'Ir para o conteúdo',
  nav: { home: 'Início', primary: 'Principal', docs: 'Documentação' },
  search: 'Pesquisar',
  searchTitle: 'Pesquisar no site',
  searchDescription: 'Encontre páginas e seções.',
  searchPlaceholder: 'Pesquisar páginas e seções…',
  searchEmpty: 'Nenhum resultado encontrado.',
  searchPages: 'Páginas',
  toc: 'Nesta página',
  menu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  menuDescription: 'Navegação do site',
  theme: { toggle: 'Mudar tema', light: 'Claro', dark: 'Escuro', system: 'Sistema' },
  language: 'Idioma',
  breadcrumb: 'Trilha de navegação',
  fallbackNotice:
    'Esta página ainda não está disponível no seu idioma. Exibindo a versão em inglês.',
  home: {
    title: 'Proteja sua privacidade e segurança online',
    description:
      'Guias práticos em linguagem simples para ajudar você a retomar o controle dos seus dados.',
    cta: 'Começar a ler',
    explore: 'Explorar os guias',
  },
  landing: {
    hero: {
      eyebrow: 'Pesquisa independente. Soluções do mundo real.',
      title: 'Um futuro mais seguro começa com melhor informação.',
      description:
        'O LifeSecurity é um instituto de pesquisa independente dedicado a entender os riscos que as pessoas enfrentam ao longo da vida — e a fornecer orientações baseadas em evidências para ajudá-las a se manterem seguras, saudáveis e resilientes.',
      cta: 'Explore nossa pesquisa',
      tagline: 'Melhor pesquisa. Decisões mais seguras. Uma vida mais protegida.',
    },
    topics: {
      heading: 'Explore nossos tópicos',
      viewAll: 'Ver todos os tópicos',
      learnMore: 'Saiba mais',
      items: [
        {
          title: 'Privacidade Digital',
          description: 'Proteja seus dados, identidade e vida online.',
        },
        {
          title: 'Segurança Pessoal',
          description: 'Reduza riscos e mantenha-se seguro no dia a dia.',
        },
        {
          title: 'Segurança Financeira',
          description: 'Construa estabilidade e tome decisões informadas.',
        },
        { title: 'Saúde', description: 'Apoie o seu bem-estar físico e mental.' },
        { title: 'Casa', description: 'Mantenha sua casa, família e pertences seguros.' },
        {
          title: 'Resiliência',
          description: 'Prepare-se para mudanças e recupere-se de contratempos.',
        },
      ],
    },
    insights: {
      eyebrow: 'Pesquisa em destaque',
      heading: 'Últimas análises',
      viewAll: 'Ver todas as pesquisas',
      items: [
        {
          category: 'Privacidade Digital',
          title: 'Como reduzir sua pegada digital em 2025',
          description:
            'Passos práticos para limitar a coleta de dados, fortalecer sua privacidade e retomar o controle da sua presença online.',
        },
        {
          category: 'Segurança Pessoal',
          title: 'Os riscos reais em lugares cotidianos',
          description:
            'O que a pesquisa atual nos diz sobre segurança pessoal — e como reduzir riscos em situações comuns.',
        },
        {
          category: 'Segurança Financeira',
          title: 'Construindo resiliência financeira em um mundo incerto',
          description:
            'Estratégias baseadas em evidências para fortalecer sua segurança financeira e se preparar para o inesperado.',
        },
      ],
    },
    approach: {
      eyebrow: 'Nossa abordagem',
      title: 'Independente. Baseado em evidências. Focado em pessoas.',
      description:
        'Reunimos análises de especialistas, dados do mundo real e pesquisas rigorosas para fornecer orientações equilibradas e práticas sobre os riscos que mais importam na vida cotidiana.',
      link: 'Conheça nossa metodologia',
      items: [
        {
          title: 'Independente',
          description:
            'Não temos afiliações comerciais, políticas ou financeiras. Nossa pesquisa é livre de influência externa.',
        },
        {
          title: 'Baseado em Evidências',
          description:
            'Confiamos em dados confiáveis, análise de especialistas e métodos transparentes — não em opiniões ou especulações.',
        },
        {
          title: 'Multidisciplinar',
          description:
            'Nosso trabalho baseia-se na expertise em tecnologia, saúde, economia, políticas públicas, psicologia e muito mais.',
        },
        {
          title: 'Transparente',
          description:
            'Compartilhamos nossas fontes, métodos e limitações potenciais para que você possa julgar a pesquisa por si mesmo.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'Mantenha-se informado',
      title: 'Receba as pesquisas e análises mais recentes.',
      description:
        'Inscreva-se em nossa newsletter para receber novas pesquisas, guias práticos e dicas de segurança.',
      label: 'Endereço de e-mail',
      placeholder: 'Seu endereço de e-mail',
      subscribe: 'Inscrever-se',
    },
  },
  blog: {
    title: 'Blog',
    description: 'Notícias, notas de pesquisa e guias práticos do LifeSecurity.',
    readMore: 'Ler artigo',
    minRead: 'min de leitura',
    by: 'Por',
    published: 'Publicado',
    allPosts: 'Todas as publicações',
    empty: 'Nenhuma publicação ainda.',
    rss: 'Feed RSS',
    postsList: 'Publicações',
  },
  notFound: {
    title: 'Página não encontrada',
    description: 'A página que você está procurando não existe.',
    back: 'Voltar ao início',
  },
  lastUpdated: 'Última atualização',
  footer: 'Todos os direitos reservados.',
  copyrightHolders: 'Xerobi Labs e colaboradores de código aberto',
  sponsoredBy: 'Patrocinado por',
  pager: { label: 'Navegação de páginas', previous: 'Anterior', next: 'Próxima' },
  copyLink: 'Copiar link para esta seção',
  linkCopied: 'Link copiado',
  back: 'Voltar',
  faq: 'Perguntas frequentes',
}

const ur = {
  siteName: 'لائف سیکیورٹی',
  skipToContent: 'براہ راست مواد پر جائیں',
  nav: { home: 'ہوم', primary: 'بنیادی', docs: 'دستاویزات' },
  search: 'تلاش کریں',
  searchTitle: 'سائٹ پر تلاش کریں',
  searchDescription: 'صفحات اور حصے تلاش کریں۔',
  searchPlaceholder: 'صفحات اور حصے تلاش کریں…',
  searchEmpty: 'کوئی نتائج نہیں ملے۔',
  searchPages: 'صفحات',
  toc: 'اس صفحے پر',
  menu: 'مینو کھولیں',
  closeMenu: 'مینو بند کریں',
  menuDescription: 'سائٹ نیویگیشن',
  theme: { toggle: 'تھیم تبدیل کریں', light: 'لائٹ', dark: 'ڈارک', system: 'سسٹم' },
  language: 'زبان',
  breadcrumb: 'بریڈکرمب',
  fallbackNotice: 'یہ صفحہ ابھی آپ کی زبان میں دستیاب نہیں ہے۔ انگریزی ورژن دکھایا جا رہا ہے۔',
  home: {
    title: 'آن لائن اپنی پرائیویسی اور سیکیورٹی کی حفاظت کریں',
    description:
      'عملی اور آسان زبان میں رہنما ہدایات جو آپ کو اپنے ڈیٹا پر دوبارہ کنٹرول حاصل کرنے میں مدد کرتی ہیں۔',
    cta: 'پڑھنا شروع کریں',
    explore: 'رہنما ہدایات دیکھیں',
  },
  landing: {
    hero: {
      eyebrow: 'خودمختار تحقیق۔ حقیقی دنیا کے حل۔',
      title: 'ایک محفوظ کل کا آغاز بہتر معلومات سے ہوتا ہے۔',
      description:
        'لائف سیکیورٹی ایک خودمختار تحقیقاتی ادارہ ہے جو زندگی بھر لوگوں کو درپیش خطرات کو سمجھنے اور انہیں محفوظ، صحت مند اور باہمت رہنے میں مدد کے لیے شواہد پر مبنی رہنمائی فراہم کرنے کے لیے وقف ہے۔',
      cta: 'ہماری تحقیق دیکھیں',
      tagline: 'بہتر تحقیق۔ محفوظ تر فیصلے؛ زیادہ محفوظ زندگی۔',
    },
    topics: {
      heading: 'ہمارے موضوعات دیکھیں',
      viewAll: 'تمام موضوعات دیکھیں',
      learnMore: 'مزید جانیں',
      items: [
        {
          title: 'ڈیجیٹل پرائیویسی',
          description: 'اپنے ڈیٹا، شناخت اور آن لائن زندگی کی حفاظت کریں۔',
        },
        { title: 'شخصی تحفظ', description: 'خطرات کو کم کریں اور روزمرہ کی زندگی میں محفوظ رہیں۔' },
        { title: 'مالیاتی سیکیورٹی', description: 'استحکام قائم کریں اور باخبر فیصلے کریں۔' },
        { title: 'صحت', description: 'اپنی جسمانی اور ذہنی بہبود کا خیال رکھیں۔' },
        { title: 'گھر', description: 'اپنے گھر، خاندان اور سامان کو محفوظ رکھیں۔' },
        {
          title: 'لچک اور ہمت (ریزلیئنس)',
          description: 'تبدیلی کے لیے تیار رہیں، مشکلات سے ابھریں۔',
        },
      ],
    },
    insights: {
      eyebrow: 'نمایاں تحقیق',
      heading: 'تازہ ترین معلومات و بصیرت',
      viewAll: 'تمام تحقیق دیکھیں',
      items: [
        {
          category: 'ڈیجیٹل پرائیویسی',
          title: '2025 میں اپنا ڈیجیٹل فٹ پرنٹ کیسے کم کریں',
          description:
            'ڈیٹا کے جمع ہونے کو محدود کرنے، اپنی پرائیویسی کو مضبوط بنانے اور اپنی آن لائن موجودگی پر کنٹرول حاصل کرنے کے لیے عملی اقدامات۔',
        },
        {
          category: 'شخصی تحفظ',
          title: 'روزمرہ کی جگہوں پر حقیقی خطرات',
          description:
            'موجودہ تحقیق ہمیں شخصی تحفظ کے بارے میں کیا بتاتی ہے — اور عام حالات میں خطرے کو کیسے کم کیا جائے۔',
        },
        {
          category: 'مالیاتی سیکیورٹی',
          title: 'غیر یقینی دنیا میں مالیاتی استقامت کا قیام',
          description:
            'اپنی مالیاتی سیکیورٹی کو مضبوط بنانے اور غیر متوقع حالات کے لیے تیار رہنے کے لیے شواہد پر مبنی حکمت عملیاں۔',
        },
      ],
    },
    approach: {
      eyebrow: 'ہمارا طریقہ کار',
      title: 'خودمختار۔ شواہد پر مبنی۔ لوگوں پر مرکوز۔',
      description:
        'ہم روزمرہ کی زندگی میں سب سے اہم خطرات پر متوازن اور عملی رہنمائی فراہم کرنے کے لیے ماہرانہ تجزیے، حقیقی دنیا کے ڈیٹا اور جامع تحقیق کو ایک ساتھ لاتے ہیں۔',
      link: 'ہمارے طریقہ کار کے بارے میں جانیں',
      items: [
        {
          title: 'خودمختار',
          description:
            'ہماری کوئی تجارتی، سیاسی یا مالیاتی وابستگی نہیں ہے۔ ہماری تحقیق خارجی اثرات سے پاک ہے۔',
        },
        {
          title: 'شواہد پر مبنی',
          description:
            'ہم قابل اعتماد ڈیٹا، ماہرانہ تجزیے اور شفاف طریقوں پر انحصار کرتے ہیں — نہ کہ رائے یا قیاس آرائیوں پر۔',
        },
        {
          title: 'کثیر شعبہ جاتی',
          description:
            'ہمارا کام ٹیکنالوجی، صحت، معاشیات، پالیسی، نفسیات اور دیگر شعبوں کی مہارت پر مبنی ہے۔',
        },
        {
          title: 'شفاف',
          description:
            'ہم اپنے ذرائع، طریقہ کار اور ممکنہ حدود کو شیئر کرتے ہیں تاکہ آپ خود تحقیق کا اندازہ لگا سکیں۔',
        },
      ],
    },
    newsletter: {
      eyebrow: 'باخبر رہیں',
      title: 'تازہ ترین تحقیق اور بصیرت حاصل کریں۔',
      description:
        'نئی تحقیق، عملی رہنما ہدایات اور سیکیورٹی کی تجاویز کے لیے ہمارے نیوز لیٹر کا حصہ بنیں۔',
      label: 'ای میل ایڈریس',
      placeholder: 'آپ کا ای میل ایڈریس',
      subscribe: 'سبسکرائب کریں',
    },
  },
  blog: {
    title: 'بلاگ',
    description: 'لائف سیکیورٹی کی جانب سے خبریں، تحقیقی نوٹس اور عملی رہنما ہدایات۔',
    readMore: 'مضمون پڑھیں',
    minRead: 'منٹ کا مطالعہ',
    by: 'بذریعہ',
    published: 'شائع شدہ',
    allPosts: 'تمام پوسٹس',
    empty: 'ابھی کوئی پوسٹ نہیں ہے۔',
    rss: 'آر ایس ایس فیڈ',
    postsList: 'پوسٹس',
  },
  notFound: {
    title: 'صفحہ نہیں ملا',
    description: 'جس صفحے کو آپ تلاش کر رہے ہیں وہ موجود نہیں ہے۔',
    back: 'ہوم پر واپس جائیں',
  },
  lastUpdated: 'آخری بار اپ ڈیٹ کیا گیا',
  footer: 'جملہ حقوق محفوظ ہیں۔',
  copyrightHolders: 'Xerobi Labs اور اوپن سورس معاونین',
  sponsoredBy: 'اسپانسر شدہ از',
  pager: { label: 'پیج نیویگیشن', previous: 'پچھلا', next: 'اگلا' },
  copyLink: 'اس حصے کا لنک کاپی کریں',
  linkCopied: 'لنک کاپی ہو گیا',
  back: 'واپس',
  faq: 'اکثر پوچھے گئے سوالات',
}

const id = {
  siteName: 'Life Security',
  skipToContent: 'Lewati ke konten utama',
  nav: { home: 'Beranda', primary: 'Utama', docs: 'Dokumentasi' },
  search: 'Cari',
  searchTitle: 'Cari di situs',
  searchDescription: 'Temukan halaman dan bagian.',
  searchPlaceholder: 'Cari halaman dan bagian…',
  searchEmpty: 'Tidak ada hasil yang ditemukan.',
  searchPages: 'Halaman',
  toc: 'Di halaman ini',
  menu: 'Buka menu',
  closeMenu: 'Tutup menu',
  menuDescription: 'Navigasi situs',
  theme: { toggle: 'Ubah tema', light: 'Terang', dark: 'Gelap', system: 'Sistem' },
  language: 'Bahasa',
  breadcrumb: 'Jejak navigasi',
  fallbackNotice: 'Halaman ini belum tersedia dalam bahasa Anda. Menampilkan versi bahasa Inggris.',
  home: {
    title: 'Lindungi privasi dan keamanan Anda secara online',
    description:
      'Panduan praktis dengan bahasa yang mudah dipahami untuk membantu Anda mengendalikan kembali data Anda.',
    cta: 'Mulai membaca',
    explore: 'Jelajahi panduan',
  },
  landing: {
    hero: {
      eyebrow: 'Riset independen. Solusi dunia nyata.',
      title: 'Masa depan yang lebih aman dimulai dari informasi yang lebih baik.',
      description:
        'LifeSecurity adalah lembaga riset independen yang mendedikasikan diri untuk memahami berbagai risiko yang dihadapi orang sepanjang hidup — serta menyediakan panduan berbasis bukti untuk membantu mereka tetap aman, sehat, dan tangguh.',
      cta: 'Jelajahi Riset Kami',
      tagline: 'Riset yang lebih baik. Keputusan yang lebih aman. Kehidupan yang lebih terjamin.',
    },
    topics: {
      heading: 'Jelajahi Topik Kami',
      viewAll: 'Lihat semua topik',
      learnMore: 'Pelajari lebih lanjut',
      items: [
        {
          title: 'Privasi Digital',
          description: 'Lindungi data, identitas, dan kehidupan online Anda.',
        },
        {
          title: 'Keselamatan Pribadi',
          description: 'Kurangi risiko dan tetap aman dalam kehidupan sehari-hari.',
        },
        {
          title: 'Keamanan Finansial',
          description: 'Bangun stabilitas dan buat keputusan yang tepat.',
        },
        { title: 'Kesehatan', description: 'Dukung kesejahteraan fisik dan mental Anda.' },
        { title: 'Rumah', description: 'Jaga keamanan rumah, keluarga, dan barang-barang Anda.' },
        {
          title: 'Ketangguhan (Resiliensi)',
          description: 'Bersiaplah menghadapi perubahan, bangkit dari kemunduran.',
        },
      ],
    },
    insights: {
      eyebrow: 'Riset unggulan',
      heading: 'Wawasan Terbaru',
      viewAll: 'Lihat semua riset',
      items: [
        {
          category: 'Privasi Digital',
          title: 'Cara Mengurangi Jejak Digital Anda pada 2025',
          description:
            'Langkah praktis untuk membatasi pengumpulan data, memperkuat privasi, dan mengambil kembali kendali atas kehadiran online Anda.',
        },
        {
          category: 'Keselamatan Pribadi',
          title: 'Risiko Nyata di Tempat Sehari-hari',
          description:
            'Apa kata riset terkini tentang keselamatan pribadi — dan cara mengurangi risiko dalam situasi umum.',
        },
        {
          category: 'Keamanan Finansial',
          title: 'Membangun Ketangguhan Finansial di Dunia yang Tidak Pasti',
          description:
            'Strategi berbasis bukti untuk memperkuat keamanan finansial Anda dan bersiap menghadapi hal tak terduga.',
        },
      ],
    },
    approach: {
      eyebrow: 'Pendekatan kami',
      title: 'Independen. Berbasis Bukti. Berfokus pada Manusia.',
      description:
        'Kami menyatukan analisis ahli, data dunia nyata, dan riset mendalam untuk memberikan panduan yang seimbang dan praktis mengenai risiko yang paling penting dalam kehidupan sehari-hari.',
      link: 'Pelajari metodologi kami',
      items: [
        {
          title: 'Independen',
          description:
            'Kami tidak memiliki afiliasi komersial, politik, atau finansial. Riset kami bebas dari pengaruh luar.',
        },
        {
          title: 'Berbasis Bukti',
          description:
            'Kami mengandalkan data terpercaya, analisis ahli, dan metode transparan — bukan opini atau spekulasi.',
        },
        {
          title: 'Multidisiplin',
          description:
            'Pekerjaan kami memanfaatkan keahlian dari bidang teknologi, kesehatan, ekonomi, kebijakan, psikologi, dan lainnya.',
        },
        {
          title: 'Transparan',
          description:
            'Kami membagikan sumber, metode, dan potensi keterbatasan kami agar Anda dapat menilai riset tersebut sendiri.',
        },
      ],
    },
    newsletter: {
      eyebrow: 'Tetap terinformasi',
      title: 'Dapatkan riset dan wawasan terbaru.',
      description:
        'Bergabunglah dengan buletin kami untuk mendapatkan riset baru, panduan praktis, dan tips keamanan.',
      label: 'Alamat email',
      placeholder: 'Alamat email Anda',
      subscribe: 'Berlangganan',
    },
  },
  blog: {
    title: 'Blog',
    description: 'Berita, catatan riset, dan panduan praktis dari LifeSecurity.',
    readMore: 'Baca artikel',
    minRead: 'mnt baca',
    by: 'Oleh',
    published: 'Dipublikasikan',
    allPosts: 'Semua postingan',
    empty: 'Belum ada postingan.',
    rss: 'Umpan RSS',
    postsList: 'Postingan',
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    description: 'Halaman yang Anda cari tidak ada.',
    back: 'Kembali ke beranda',
  },
  lastUpdated: 'Terakhir diperbarui',
  footer: 'Hak cipta dilindungi undang-undang.',
  copyrightHolders: 'Xerobi Labs dan kontributor sumber terbuka',
  sponsoredBy: 'Disponsori oleh',
  pager: { label: 'Navigasi halaman', previous: 'Sebelumnya', next: 'Berikutnya' },
  copyLink: 'Salin tautan ke bagian ini',
  linkCopied: 'Tautan disalin',
  back: 'Kembali',
  faq: 'Pertanyaan yang sering diajukan',
}

export const ui: Record<Locale, Strings> = {
  en,
  'zh-Hans': zhHans,
  hi,
  es,
  ar,
  fr,
  bn,
  ru,
  pt,
  ur,
  id,
}

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value)
}

export function getStrings(locale: Locale): Strings {
  return ui[locale]
}

/** `localePath('bn', 'basic-knowledge')` → `/bn/basic-knowledge/` ; default locale has no prefix. */
export function localePath(locale: Locale, path = ''): string {
  const parts = [locale === defaultLocale ? '' : locale, path].filter(Boolean)
  return parts.length ? `/${parts.join('/')}/` : '/'
}
