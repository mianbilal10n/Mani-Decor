export type Language = 'en' | 'ur';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    styles: string;
    portfolio: string;
    contact: string;
    menu: string;
    close: string;
  };
  cta: {
    inquireWhatsApp: string;
    exploreDecorations: string;
    planYourDecor: string;
    exploreService: string;
    exploreStyle: string;
    callNow: string;
    copyNumber: string;
    copyAddress: string;
    getDirections: string;
    followInstagram: string;
    saveEventDate: string;
    copySummary: string;
    copiedToast: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineHighlight: string;
    supportingText: string;
    scrollPrompt: string;
  };
  marquee: string[];
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    bodyOne: string;
    bodyTwo: string;
    pillars: Array<{ title: string; detail: string }>;
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filterAll: string;
  };
  styles: {
    eyebrow: string;
    heading: string;
    subheading: string;
    paletteLabel: string;
  };
  planner: {
    eyebrow: string;
    heading: string;
    subheading: string;
    stepOf: string;
    steps: string[];
    previous: string;
    next: string;
    eventTypeLabel: string;
    eventDateLabel: string;
    guestCountLabel: string;
    styleLabel: string;
    contactDetails: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      venue: string;
      venuePlaceholder: string;
      requirements: string;
      requirementsPlaceholder: string;
      inspiration: string;
      inspirationPlaceholder: string;
    };
    validation: {
      selectEventType: string;
      selectEventDate: string;
      selectGuestCount: string;
      selectStyle: string;
      enterName: string;
      enterPhone: string;
    };
    summaryTitle: string;
    pendingWhatsAppNote: string;
    icsDownloaded: string;
    eventTypes: string[];
    guestCounts: string[];
    plannerStyles: string[];
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    subheading: string;
    allCategories: string;
    categories: string[];
    showcaseNotice: string;
    previousImage: string;
    nextImage: string;
    closeLightbox: string;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subheading: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    items: Array<{ title: string; description: string }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: Array<{ number: string; title: string; description: string }>;
  };
  packages: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  instagram: {
    eyebrow: string;
    heading: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    phoneLabel: string;
    whatsappLabel: string;
    locationLabel: string;
    hoursLabel: string;
    emailLabel: string;
    serviceAreasLabel: string;
    pendingContactNote: string;
    pendingNoticeBody: string;
    qrTitle: string;
    qrSubtitle: string;
    openPlanner: string;
  };
  footer: {
    quickNav: string;
    servicesTitle: string;
    connectTitle: string;
    rights: string;
  };
  floatingWa: {
    greeting: string;
    dismiss: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Decoration Services',
      styles: 'Decoration Styles',
      portfolio: 'Portfolio',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    cta: {
      inquireWhatsApp: 'INQUIRE ON WHATSAPP',
      exploreDecorations: 'Explore Our Decorations',
      planYourDecor: 'Plan Your Decor',
      exploreService: 'Explore Service',
      exploreStyle: 'Explore Style',
      callNow: 'Call Now',
      copyNumber: 'Copy Number',
      copyAddress: 'Copy Address',
      getDirections: 'Get Directions',
      followInstagram: 'Follow on Instagram',
      saveEventDate: 'Save Event Date',
      copySummary: 'Copy Inquiry Summary',
      copiedToast: 'Copied to clipboard',
    },
    hero: {
      kicker: 'EVENT DECORATION · CREATIVE STYLING · SPECIAL CELEBRATIONS',
      headlinePrefix: 'Turning Beautiful Spaces Into',
      headlineHighlight: 'Unforgettable Celebrations',
      supportingText:
        'Every special occasion deserves a beautiful setting. Mani Decor brings creativity, elegance and thoughtful details together to transform your celebration into something memorable.',
      scrollPrompt: 'Scroll to discover',
    },
    marquee: [
      'WEDDINGS',
      'MEHNDI',
      'MAYUN',
      'NIKKAH',
      'ENGAGEMENT',
      'BIRTHDAYS',
      'RECEPTIONS',
      'CELEBRATIONS',
    ],
    about: {
      eyebrow: 'About Mani Decor',
      heading: 'Where Creativity Meets Beautiful Decoration',
      lead: 'Thoughtful decoration shapes the atmosphere guests remember long after the celebration concludes.',
      bodyOne:
        'At Mani Decor, every event begins with listening carefully to the occasion you are hosting. Whether preparing a classic Pakistani wedding stage, a vibrant Mehndi gathering, or a tranquil Nikkah setting, our focus rests on harmonious proportions, refined textures, and balanced color palettes.',
      bodyTwo:
        'From hand-selected floral arrangements and draped fabrics to candlelit table accents and welcoming entrances, every element is styled with calm attention to detail so your family can step into a finished, cohesive space.',
      pillars: [
        {
          title: 'Personalized Styling',
          detail: 'Concepts shaped around your venue architecture, occasion tone, and color preferences.',
        },
        {
          title: 'Floral & Spatial Balance',
          detail: 'Deliberate layering of fresh florals, soft drapery, and warm ambient lighting.',
        },
        {
          title: 'Attentive Preparation',
          detail: 'Careful planning of every focal backdrop, walkway, and seating detail ahead of arrival.',
        },
      ],
    },
    services: {
      eyebrow: 'Confirmed Capabilities',
      heading: 'Decoration Services',
      subheading:
        'Curated styling across wedding milestones, intimate ceremonies, floral installations, and custom event themes.',
      filterAll: 'All Services',
    },
    styles: {
      eyebrow: 'Aesthetic Direction',
      heading: 'Signature Decoration Styles',
      subheading:
        'Explore four distinct visual atmospheres—each adaptable to your venue scale, lighting, and floral preferences.',
      paletteLabel: 'Signature Palette',
    },
    planner: {
      eyebrow: 'Interactive Inquiry',
      heading: 'Decoration Inquiry Planner',
      subheading:
        'Organize your celebration details in five guided steps to generate a clear, structured decoration brief.',
      stepOf: 'Step',
      steps: ['Event Type', 'Event Date', 'Guest Count', 'Decoration Style', 'Contact Details'],
      previous: 'Previous',
      next: 'Continue',
      eventTypeLabel: 'Select the occasion you are celebrating',
      eventDateLabel: 'Choose your celebration date',
      guestCountLabel: 'Estimated guest gathering size',
      styleLabel: 'Preferred visual decoration direction',
      contactDetails: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Your full name',
        phone: 'Phone / WhatsApp Number',
        phonePlaceholder: 'e.g. +92 3XX XXXXXXX',
        venue: 'City or Venue Location',
        venuePlaceholder: 'City, marquee, hotel, or home address area',
        requirements: 'Decoration Requirements',
        requirementsPlaceholder: 'Share color preferences, stage ideas, floral wishes, or special seating requests...',
        inspiration: 'Optional Inspiration / Reference Link',
        inspirationPlaceholder: 'Paste a Pinterest, Instagram, or photo link (optional)',
      },
      validation: {
        selectEventType: 'Please select an event type to proceed.',
        selectEventDate: 'Please select an event date.',
        selectGuestCount: 'Please choose an estimated guest count.',
        selectStyle: 'Please select a decoration style.',
        enterName: 'Please enter your full name.',
        enterPhone: 'Please provide a contact phone number.',
      },
      summaryTitle: 'Your Structured Decoration Inquiry',
      pendingWhatsAppNote:
        'Direct WhatsApp sending activates as soon as Mani Decor confirms their official WhatsApp number. You can copy your complete inquiry below or save your event date to your calendar.',
      icsDownloaded: 'Calendar reminder (.ics) downloaded',
      eventTypes: [
        'Wedding',
        'Mehndi',
        'Mayun',
        'Nikkah',
        'Barat',
        'Walima',
        'Engagement',
        'Birthday',
        'Bridal Shower',
        'Baby Shower',
        'Other',
      ],
      guestCounts: ['Under 50', '50–100', '100–200', '200–400', '400–600', '600+', 'Not decided yet'],
      plannerStyles: [
        'Royal Elegance',
        'Floral Romance',
        'Traditional Pakistani',
        'Modern Minimal',
        'Customized Theme',
      ],
    },
    portfolio: {
      eyebrow: 'Visual Archive',
      heading: 'Decoration Portfolio',
      subheading:
        'Browse event styling compositions across stages, floral arrangements, receptions, and grand entrances.',
      allCategories: 'All',
      categories: [
        'Wedding Stages',
        'Mehndi',
        'Mayun',
        'Nikkah',
        'Barat',
        'Walima',
        'Engagement',
        'Birthdays',
        'Floral Decoration',
        'Event Entrances',
      ],
      showcaseNotice:
        'Note: Visual showcase inspirations are displayed for stylistic reference until verified client event photographs are added by Mani Decor.',
      previousImage: 'Previous photograph',
      nextImage: 'Next photograph',
      closeLightbox: 'Close gallery view',
    },
    beforeAfter: {
      eyebrow: 'Spatial Transformation',
      heading: 'See the Beauty of Transformation',
      subheading:
        'Drag the divider across the hall to compare a bare venue before installation with a fully styled wedding setting.',
      beforeLabel: 'Before Styling',
      afterLabel: 'After Transformation',
      dragHint: 'Drag or use Left / Right arrow keys',
    },
    whyChoose: {
      eyebrow: 'Design Principles',
      heading: 'Why Choose Mani Decor',
      items: [
        {
          title: 'Creative Decoration Concepts',
          description: 'Original visual compositions balancing architectural structure with refined ornament.',
        },
        {
          title: 'Personalized Event Styling',
          description: 'Every stage, backdrop, and seating arrangement reflects the tone of your occasion.',
        },
        {
          title: 'Attention to Detail',
          description: 'Measured draping, balanced symmetry, and clean finishing from entrance to head table.',
        },
        {
          title: 'Elegant Floral Arrangements',
          description: 'Fresh roses, jasmine strands, and sculptural florals styled with natural grace.',
        },
        {
          title: 'Customized Decoration Themes',
          description: 'Adaptable color stories and bespoke focal pieces tailored to your venue.',
        },
        {
          title: 'Thoughtful Preparation',
          description: 'Structured planning from initial inquiry through final pre-event setup checks.',
        },
      ],
    },
    process: {
      eyebrow: 'How It Begins',
      heading: 'Our Decoration Process',
      subheading: 'Four calm, structured steps from your first idea to walking into a beautifully styled space.',
      steps: [
        {
          number: '01',
          title: 'Share Your Decoration Ideas',
          description: 'Tell us your occasion, date, venue setting, and any visual inspirations you love.',
        },
        {
          number: '02',
          title: 'Choose Your Preferred Style',
          description: 'Explore Royal Elegance, Floral Romance, Traditional Pakistani, Modern Minimal, or custom themes.',
        },
        {
          number: '03',
          title: 'Finalize Your Decoration Details',
          description: 'Confirm color palettes, stage proportions, floral emphasis, and key entrance accents.',
        },
        {
          number: '04',
          title: 'Enjoy Your Beautiful Celebration',
          description: 'Arrive to a thoughtfully prepared venue styled for unforgettable moments with family and guests.',
        },
      ],
    },
    packages: {
      eyebrow: 'Curated Collections',
      heading: 'Decoration Packages',
      subheading: 'Tailored decoration tiers confirmed directly with our team.',
    },
    testimonials: {
      eyebrow: 'Client Reflections',
      heading: 'Words From Celebrations',
    },
    faq: {
      eyebrow: 'Common Questions',
      heading: 'Frequently Asked Questions',
      subheading: 'Clear answers regarding decoration inquiries, customization, and booking timelines.',
    },
    instagram: {
      eyebrow: 'Social Journal',
      heading: 'Mani Decor on Instagram',
    },
    contact: {
      eyebrow: 'Connect With Us',
      heading: "Let's Make Your Celebration Beautiful",
      subheading:
        'Reach out to discuss your upcoming wedding, Mehndi, Nikkah, reception, or customized celebration setup.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      locationLabel: 'Location & Venue Area',
      hoursLabel: 'Working Hours',
      emailLabel: 'Email',
      serviceAreasLabel: 'Service Areas',
      pendingContactNote: 'Owner Contact Details Pending Confirmation',
      pendingNoticeBody:
        'Phone, WhatsApp, and studio address details are being finalized by Mani Decor. In the meantime, you can prepare your complete event brief in the Decoration Inquiry Planner above.',
      qrTitle: 'Scan for WhatsApp Inquiry',
      qrSubtitle: 'Opens a pre-filled chat with Mani Decor',
      openPlanner: 'Open Inquiry Planner',
    },
    footer: {
      quickNav: 'Navigation',
      servicesTitle: 'Decoration Services',
      connectTitle: 'Contact & Inquiries',
      rights: 'All rights reserved.',
    },
    floatingWa: {
      greeting: "Assalam-o-Alaikum! Planning a beautiful event? Let's discuss your decoration ideas!",
      dismiss: 'Dismiss greeting',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'تعارف',
      services: 'ڈیکوریشن خدمات',
      styles: 'اسٹائلز',
      portfolio: 'پورٹ فولیو',
      contact: 'رابطہ',
      menu: 'مینو',
      close: 'بند کریں',
    },
    cta: {
      inquireWhatsApp: 'واٹس ایپ پر معلومات لیں',
      exploreDecorations: 'سجاوٹ دیکھیں',
      planYourDecor: 'تقریب کی منصوبہ بندی کریں',
      exploreService: 'تفصیلات دیکھیں',
      exploreStyle: 'اسٹائل دیکھیں',
      callNow: 'ابھی کال کریں',
      copyNumber: 'نمبر کاپی کریں',
      copyAddress: 'پتہ کاپی کریں',
      getDirections: 'راستہ دیکھیں',
      followInstagram: 'انسٹاگرام پر فالو کریں',
      saveEventDate: 'تاریخ محفوظ کریں',
      copySummary: 'تفصیلات کاپی کریں',
      copiedToast: 'کلپ بورڈ پر کاپی ہو گیا',
    },
    hero: {
      kicker: 'ایونٹ ڈیکوریشن · تخلیقی اسٹائلنگ · خاص تقریبات',
      headlinePrefix: 'خوبصورت جگہوں کو بدلیں',
      headlineHighlight: 'ناقابلِ فراموش تقریبات میں',
      supportingText:
        'ہر خاص موقع ایک حسین ماحول کا مستحق ہے۔ مانی ڈیکور تخلیقی سوچ، نفاست اور باریک بینی کو یکجا کر کے آپ کی تقریب کو یادگار بناتا ہے۔',
      scrollPrompt: 'مزید دیکھنے کے لیے نیچے اسکرول کریں',
    },
    marquee: [
      'شادیاں',
      'مہندی',
      'مایوں',
      'نکاح',
      'منگنی',
      'سالگرہ',
      'استقبالیہ',
      'تقریبات',
    ],
    about: {
      eyebrow: 'مانی ڈیکور کا تعارف',
      heading: 'جہاں تخلیق اور خوبصورت سجاوٹ یکجا ہوں',
      lead: 'سوچ سمجھ کر کی گئی سجاوٹ وہ ماحول تخلیق کرتی ہے جو تقریب کے بعد بھی مہمانوں کو یاد رہتا ہے۔',
      bodyOne:
        'مانی ڈیکور میں ہر تقریب کا آغاز آپ کے موقع کی نوعیت کو سمجھنے سے ہوتا ہے۔ چاہے وہ روایتی پاکستانی شادی کا اسٹیج ہو، پرمسرت مہندی کی شام ہو یا پُرسکون نکاح کی تقریب، ہماری توجہ متوازن رنگوں اور نفیس انداز پر رہتی ہے۔',
      bodyTwo:
        'تازہ پھولوں کی ترتیب، ملائم پردوں، شمعوں کی روشنی اور استقبالیہ راہداریوں تک ہر عنصر کو نہایت نفاست سے سجایا جاتا ہے تاکہ آپ اور آپ کے مہمان ایک مکمل اور دیدہ زیب ماحول میں قدم رکھیں۔',
      pillars: [
        {
          title: 'ذاتی پسند کے مطابق اسٹائلنگ',
          detail: 'تقریب کے مقام، روشنی اور آپ کے منتخب رنگوں کے مطابق تیار کردہ تصورات۔',
        },
        {
          title: 'پھولوں اور فضا کا توازن',
          detail: 'تازہ پھولوں، نفیس کپڑوں اور مدھم روشنیوں کا دلکش امتزاج۔',
        },
        {
          title: 'توجہ اور تیاری',
          detail: 'اسٹیج، داخلی راستے اور نشستوں کے ہر حصے کی باریک بینی سے تکمیل۔',
        },
      ],
    },
    services: {
      eyebrow: 'ہماری خدمات',
      heading: 'ڈیکوریشن کی خدمات',
      subheading:
        'شادی کی تمام رسومات، نجی تقریبات، پھولوں کی تنصیبات اور خصوصی تھیمز کے لیے مکمل آرائش۔',
      filterAll: 'تمام خدمات',
    },
    styles: {
      eyebrow: 'جمالیاتی انداز',
      heading: 'نمایاں ڈیکوریشن اسٹائلز',
      subheading:
        'چار منفرد انداز دریافت کریں، جنہیں آپ کی تقریب کے مقام اور ذوق کے مطابق ڈھالا جا سکتا ہے۔',
      paletteLabel: 'رنگوں کا انتخاب',
    },
    planner: {
      eyebrow: 'انکوائری پلانر',
      heading: 'ڈیکوریشن انکوائری پلانر',
      subheading:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں اور فوری طور پر ایک منظم خلاصہ حاصل کریں۔',
      stepOf: 'مرحلہ',
      steps: ['تقریب کی قسم', 'تقریب کی تاریخ', 'مہمانوں کی تعداد', 'ڈیکوریشن اسٹائل', 'رابطے کی تفصیلات'],
      previous: 'پچھلا مرحلہ',
      next: 'اگلا مرحلہ',
      eventTypeLabel: 'اپنی تقریب کی نوعیت منتخب کریں',
      eventDateLabel: 'تقریب کی تاریخ منتخب کریں',
      guestCountLabel: 'مہمانوں کی متوقع تعداد',
      styleLabel: 'پسندیدہ ڈیکوریشن انداز منتخب کریں',
      contactDetails: {
        fullName: 'مکمل نام',
        fullNamePlaceholder: 'اپنا نام درج کریں',
        phone: 'فون / واٹس ایپ نمبر',
        phonePlaceholder: 'مثال: 03XX XXXXXXX',
        venue: 'شہر یا تقریب کا مقام',
        venuePlaceholder: 'شہر، مارکی، ہوٹل یا علاقے کا نام',
        requirements: 'سجاوٹ کی تفصیلات',
        requirementsPlaceholder: 'رنگوں کا انتخاب، اسٹیج کا تصور یا پھولوں کی پسند تحریر کریں...',
        inspiration: 'ریفرنس یا انسپریشن لنک (اختیاری)',
        inspirationPlaceholder: 'انسٹاگرام، پنٹرسٹ یا تصویر کا لنک درج کریں',
      },
      validation: {
        selectEventType: 'براہِ کرم تقریب کی قسم منتخب کریں۔',
        selectEventDate: 'براہِ کرم تقریب کی تاریخ منتخب کریں۔',
        selectGuestCount: 'براہِ کرم مہمانوں کی متوقع تعداد منتخب کریں۔',
        selectStyle: 'براہِ کرم ڈیکوریشن کا انداز منتخب کریں۔',
        enterName: 'براہِ کرم اپنا مکمل نام درج کریں۔',
        enterPhone: 'براہِ کرم اپنا رابطہ نمبر درج کریں۔',
      },
      summaryTitle: 'آپ کی انکوائری کا منظم خلاصہ',
      pendingWhatsAppNote:
        'مانی ڈیکور کا آفیشل واٹس ایپ نمبر شامل ہوتے ہی براہِ راست واٹس ایپ پیغام فعال ہو جائے گا۔ فی الحال آپ نیچے سے تفصیلات کاپی کر سکتے ہیں یا کیلنڈر میں تاریخ محفوظ کر سکتے ہیں۔',
      icsDownloaded: 'کیلنڈر فائل (.ics) ڈاؤن لوڈ ہو گئی',
      eventTypes: [
        'شادی',
        'مہندی',
        'مایوں',
        'نکاح',
        'بارات',
        'ولیمہ',
        'منگنی',
        'سالگرہ',
        'برائیڈل شاور',
        'بے بی شاور',
        'دیگر',
      ],
      guestCounts: ['50 سے کم', '50–100', '100–200', '200–400', '400–600', '600+', 'ابھی طے نہیں'],
      plannerStyles: [
        'شاہانہ وقار',
        'پھولوں کا رومانوی انداز',
        'روایتی پاکستانی انداز',
        'جدید سادگی اور نفاست',
        'کسٹمائزڈ تھیم',
      ],
    },
    portfolio: {
      eyebrow: 'تصویری گیلری',
      heading: 'ڈیکوریشن پورٹ فولیو',
      subheading: 'اسٹیج، پھولوں کی سجاوٹ، استقبالیہ اور داخلی راستوں کے منتخب نمونے دیکھیں۔',
      allCategories: 'تمام',
      categories: [
        'Wedding Stages',
        'Mehndi',
        'Mayun',
        'Nikkah',
        'Barat',
        'Walima',
        'Engagement',
        'Birthdays',
        'Floral Decoration',
        'Event Entrances',
      ],
      showcaseNotice:
        'نوٹ: یہ تصاویر اسٹائل کی رہنمائی کے لیے نمائشی تصورات ہیں؛ مانی ڈیکور کے مکمل شدہ اصل منصوبے تصدیق کے بعد شامل کیے جائیں گے۔',
      previousImage: 'پچھلی تصویر',
      nextImage: 'اگلی تصویر',
      closeLightbox: 'گیلری بند کریں',
    },
    beforeAfter: {
      eyebrow: 'تبدیلی کا منظر',
      heading: 'سجاوٹ سے پہلے اور بعد کا فرق دیکھیں',
      subheading:
        'سلائیڈر کو دائیں یا بائیں حرکت دے کر سادہ ہال اور مکمل سجی ہوئی تقریب کا موازنہ کریں۔',
      beforeLabel: 'سجاوٹ سے پہلے',
      afterLabel: 'سجاوٹ کے بعد',
      dragHint: 'کھینچیں یا کی بورڈ تیر استعمال کریں',
    },
    whyChoose: {
      eyebrow: 'ہمارے اصول',
      heading: 'مانی ڈیکور کا انتخاب کیوں کریں',
      items: [
        {
          title: 'تخلیقی ڈیکوریشن تصورات',
          description: 'منفرد ڈھانچے اور نفیس سجاوٹ کا متوازن امتزاج۔',
        },
        {
          title: 'ذاتی نوعیت کی اسٹائلنگ',
          description: 'ہر اسٹیج اور پس منظر آپ کی تقریب کے مزاج کی عکاسی کرتا ہے۔',
        },
        {
          title: 'باریک بینی پر توجہ',
          description: 'داخلی راستے سے لے کر اسٹیج تک ہر تفصیل میں نفاست۔',
        },
        {
          title: 'پھولوں کی دلکش آرائش',
          description: 'تازہ گلاب، موتیا اور موسمی پھولوں کا خوبصورت استعمال۔',
        },
        {
          title: 'کسٹمائزڈ تھیمز',
          description: 'آپ کے مقام اور پسندیدہ رنگوں کے مطابق تیار کردہ ماحول۔',
        },
        {
          title: 'منظم تیاری',
          description: 'ابتدائی مشاورت سے لے کر تقریب کی تکمیل تک پُرسکون ہم آہنگی۔',
        },
      ],
    },
    process: {
      eyebrow: 'طریقہ کار',
      heading: 'سجاوٹ کا عمل',
      subheading: 'آپ کے پہلے خیال سے لے کر خوبصورت تقریب تک چار سادہ اور واضح مراحل۔',
      steps: [
        {
          number: '01',
          title: 'اپنے خیالات شیئر کریں',
          description: 'تقریب کی نوعیت، تاریخ، مقام اور اپنی پسند کی تصاویر بتائیں۔',
        },
        {
          number: '02',
          title: 'پسندیدہ اسٹائل منتخب کریں',
          description: 'شاہانہ وقار، فلورل رومانوی، روایتی پاکستانی یا جدید سادگی میں سے انتخاب کریں۔',
        },
        {
          number: '03',
          title: 'تفصیلات کو حتمی شکل دیں',
          description: 'رنگ، اسٹیج کی ترتیب، پھول اور داخلی راستے کے انداز طے کریں۔',
        },
        {
          number: '04',
          title: 'اپنی خوبصورت تقریب کا لطف اٹھائیں',
          description: 'خاندان اور مہمانوں کے ساتھ ایک پُروقار اور یادگار ماحول میں خوشیاں منائیں۔',
        },
      ],
    },
    packages: {
      eyebrow: 'منتخب پیکجز',
      heading: 'ڈیکوریشن پیکجز',
      subheading: 'تفصیلات کی تصدیق کے بعد دستیاب۔',
    },
    testimonials: {
      eyebrow: 'کلائنٹس کی آراء',
      heading: 'تقریبات کے تاثرات',
    },
    faq: {
      eyebrow: 'عام سوالات',
      heading: 'اکثر پوچھے جانے والے سوالات',
      subheading: 'بکنگ، کسٹمائزیشن اور ڈیکوریشن سے متعلق واضح رہنمائی۔',
    },
    instagram: {
      eyebrow: 'سوشل جرنل',
      heading: 'انسٹاگرام پر مانی ڈیکور',
    },
    contact: {
      eyebrow: 'رابطہ کریں',
      heading: 'آئیے آپ کی تقریب کو خوبصورت بنائیں',
      subheading:
        'شادی، مہندی، نکاح، استقبالیہ یا کسی بھی خصوصی تقریب کی سجاوٹ کے لیے ہم سے رابطہ کریں۔',
      phoneLabel: 'فون',
      whatsappLabel: 'واٹس ایپ',
      locationLabel: 'مقام اور علاقہ',
      hoursLabel: 'اوقاتِ کار',
      emailLabel: 'ای میل',
      serviceAreasLabel: 'سروس کے علاقے',
      pendingContactNote: 'رابطہ تفصیلات کی تصدیق جاری ہے',
      pendingNoticeBody:
        'فون نمبر، واٹس ایپ اور پتہ مانی ڈیکور کی جانب سے حتمی کیے جا رہے ہیں۔ فی الحال آپ اوپر دیے گئے پلانر میں اپنی تقریب کی مکمل تفصیلات محفوظ کر سکتے ہیں۔',
      qrTitle: 'واٹس ایپ کے لیے کیو آر کوڈ اسکین کریں',
      qrSubtitle: 'مانی ڈیکور کے ساتھ پیغام کھولتا ہے',
      openPlanner: 'انکوائری پلانر کھولیں',
    },
    footer: {
      quickNav: 'نیویگیشن',
      servicesTitle: 'ڈیکوریشن خدمات',
      connectTitle: 'رابطہ و معلومات',
      rights: 'جملہ حقوق محفوظ ہیں۔',
    },
    floatingWa: {
      greeting: 'السلام علیکم! کیا آپ کسی خوبصورت تقریب کی تیاری کر رہے ہیں؟ آئیے سجاوٹ پر بات کریں!',
      dismiss: 'بند کریں',
    },
  },
};
