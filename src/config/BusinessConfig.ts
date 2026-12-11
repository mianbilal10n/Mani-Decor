export interface BilingualText {
  en: string;
  ur: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: BilingualText;
  description: BilingualText;
  image: string;
  imageFocus?: string;
  whatsappContextKey: string;
  confirmed: boolean;
}

export interface DecorationStyleItem {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  paletteNote: BilingualText;
  image: string;
  imageFocus?: string;
  confirmed: boolean;
}

export interface PortfolioItem {
  id: string;
  title: BilingualText;
  category: string;
  categoryLabel: BilingualText;
  image: string;
  imageFocus?: string;
  aspect: 'tall' | 'wide' | 'square';
  verifiedClientWork: boolean;
  caption: BilingualText;
}

export interface PackageItem {
  id: string;
  name: BilingualText;
  description: BilingualText;
  inclusions: BilingualText[];
  confirmed: boolean;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  review: string;
  rating: number;
  eventType: string;
  confirmed: boolean;
}

export interface FAQItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface BusinessConfigType {
  brand: {
    name: string;
    category: BilingualText;
    tagline: BilingualText;
    urduHeroAccent: string;
    urduClosingMessage: string;
    logoUrl: string; // Optional owner-supplied original logo URL
  };
  contact: {
    phone: string; // [OWNER TO PROVIDE] e.g. "+923001234567"
    whatsappNumber: string; // [OWNER TO PROVIDE] digits with country code, e.g. "923001234567"
    city: string; // [OWNER TO CONFIRM]
    address: string; // [OWNER TO CONFIRM]
    serviceAreas: string[]; // [OWNER TO CONFIRM]
    businessEmail: string; // [OWNER TO CONFIRM]
    workingHours: string; // [OWNER TO CONFIRM]
    googleMapsEmbedUrl: string; // Optional verified Google Maps embed URL
  };
  social: {
    instagramHandle: string; // [OWNER TO CONFIRM] e.g. "@manidecor"
    instagramUrl: string; // [OWNER TO CONFIRM]
    facebookUrl: string; // [OWNER TO CONFIRM]
    tiktokUrl: string; // [OWNER TO CONFIRM]
  };
  images: {
    heroSlides: Array<{
      id: string;
      src: string;
      alt: BilingualText;
      focus?: string;
    }>;
    aboutPrimary: string;
    aboutSecondary: string;
    beforeRoom: string;
    afterRoom: string;
  };
  services: ServiceItem[];
  styles: DecorationStyleItem[];
  portfolio: PortfolioItem[];
  packages: PackageItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];
}

export const GENERATED_IMAGES = {
  weddingStage: '/src/assets/images/hero_wedding_stage_1796987862571.jpg',
  mehndiSetup: '/src/assets/images/hero_mehndi_setup_1796987864058.jpg',
  floralReception: '/src/assets/images/hero_floral_reception_1796987867007.jpg',
  nikkahFloral: '/src/assets/images/decor_nikkah_floral_1796987866657.jpg',
  transformBefore: '/src/assets/images/transform_before_hall_1796987866110.jpg',
  transformAfter: '/src/assets/images/transform_after_hall_1796987867157.jpg',
} as const;

/**
 * Centralized editable business configuration for Mani Decor.
 * Unconfirmed owner details remain blank until verified by the business owner.
 */
export const businessConfig: BusinessConfigType = {
  brand: {
    name: 'Mani Decor',
    category: {
      en: 'Event Decorator · Event Decoration · Event Styling',
      ur: 'ایونٹ ڈیکوریشن · ایونٹ اسٹائلنگ · تقریبات',
    },
    tagline: {
      en: 'EVENT DECORATION · STYLING · CELEBRATIONS',
      ur: 'ایونٹ ڈیکوریشن · خوبصورت اسٹائلنگ · یادگار تقریبات',
    },
    urduHeroAccent: 'آپ کی خوشیوں کو خوبصورتی سے سجائیں',
    urduClosingMessage: 'آپ کی خوشیوں کو خوبصورت انداز میں سجانا ہمارا مقصد ہے',
    logoUrl: '',
  },
  contact: {
    phone: '',
    whatsappNumber: '',
    city: '',
    address: '',
    serviceAreas: [],
    businessEmail: '',
    workingHours: '',
    googleMapsEmbedUrl: '',
  },
  social: {
    instagramHandle: '',
    instagramUrl: '',
    facebookUrl: '',
    tiktokUrl: '',
  },
  images: {
    heroSlides: [
      {
        id: 'slide-wedding-stage',
        src: GENERATED_IMAGES.weddingStage,
        alt: {
          en: 'Luxury Pakistani wedding stage styled in warm ivory silk, antique gold filigree, and fresh white floral arches',
          ur: 'گرم ہاتھی دانت ریشم، قدیم سنہری نقش و نگار اور تازہ سفید پھولوں سے سجا پرتعیش پاکستانی شادی کا اسٹیج',
        },
        focus: 'center center',
      },
      {
        id: 'slide-mehndi-setup',
        src: GENERATED_IMAGES.mehndiSetup,
        alt: {
          en: 'Pakistani Mehndi stage adorned with cascading marigold garlands, jasmine strands, brass lanterns, and embroidered swing',
          ur: 'گیندے اور چमेلی کے پھولوں، پیتل کے فانوس اور روایتی جھولے سے آراستہ خوبصورت مہندی اسٹیج',
        },
        focus: 'center center',
      },
      {
        id: 'slide-floral-reception',
        src: GENERATED_IMAGES.floralReception,
        alt: {
          en: 'Candlelit wedding reception dining tables with antique gold candelabras and ivory rose centerpieces',
          ur: 'سنہری شمع دانوں اور سفید گلابوں کے گلدستوں سے سجی استقبالیہ عشائیے کی میزیں',
        },
        focus: 'center center',
      },
    ],
    aboutPrimary: GENERATED_IMAGES.weddingStage,
    aboutSecondary: GENERATED_IMAGES.nikkahFloral,
    beforeRoom: GENERATED_IMAGES.transformBefore,
    afterRoom: GENERATED_IMAGES.transformAfter,
  },
  services: [
    {
      id: 'wedding-stage',
      slug: 'wedding-stage-decoration',
      title: { en: 'Wedding Stage Decoration', ur: 'ویڈنگ اسٹیج ڈیکوریشن' },
      description: {
        en: 'Architectural backdrops, draped fabrics, bespoke seating, and sculptural floral framing crafted as the centerpiece of your celebration.',
        ur: 'شاندار بیک ڈراپس، نفیس پردے، دیدہ زیب نشستیں اور تازہ پھولوں کی آرائش جو آپ کی تقریب کا مرکزِ نگاہ بنے۔',
      },
      image: GENERATED_IMAGES.weddingStage,
      imageFocus: 'center center',
      whatsappContextKey: 'wedding-stage',
      confirmed: true,
    },
    {
      id: 'mehndi',
      slug: 'mehndi-decoration',
      title: { en: 'Mehndi Decoration', ur: 'مہندی ڈیکوریشن' },
      description: {
        en: 'Marigold and jasmine canopies, brass lanterns, embroidered bolsters, and warm evening illumination for joyful Mehndi nights.',
        ur: 'گیندے اور موتیا کے جھالروں، پیتل کے فانوس اور کڑھائی والے گاؤ تکیوں سے سجی پرمسرت مہندی کی شامیں۔',
      },
      image: GENERATED_IMAGES.mehndiSetup,
      imageFocus: 'center center',
      whatsappContextKey: 'mehndi',
      confirmed: true,
    },
    {
      id: 'mayun',
      slug: 'mayun-decoration',
      title: { en: 'Mayun Decoration', ur: 'مایوں ڈیکوریشن' },
      description: {
        en: 'Radiant yellow-and-ivory floral curtains, traditional seating accents, and intimate home or courtyard arrangements.',
        ur: 'تازہ پھولوں کی لڑیاں، روایتی نشستیں اور گھر یا صحن کے لیے پُروقار مایوں کی سجاوٹ۔',
      },
      image: GENERATED_IMAGES.mehndiSetup,
      imageFocus: 'center 35%',
      whatsappContextKey: 'mayun',
      confirmed: true,
    },
    {
      id: 'nikkah',
      slug: 'nikkah-decoration',
      title: { en: 'Nikkah Decoration', ur: 'نکاح ڈیکوریشن' },
      description: {
        en: 'Serene ivory drapes, fresh mogra floral partitions, and refined gold framing designed for graceful daytime or evening Nikkah ceremonies.',
        ur: 'سفید موتیا کے پھولوں کے پردے، نازک سنہری آرچ اور پُرسکون نکاح کی تقریب کے لیے نفیس آرائش۔',
      },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'center center',
      whatsappContextKey: 'nikkah',
      confirmed: true,
    },
    {
      id: 'barat',
      slug: 'barat-stage-decoration',
      title: { en: 'Barat Stage Decoration', ur: 'بارات اسٹیج ڈیکوریشن' },
      description: {
        en: 'Regal Barat stage compositions pairing classic grandeur with warm candlelit textures and abundant fresh florals.',
        ur: 'بارات کے پُرشکوہ اسٹیج، شمعوں کی روشنی اور تازہ پھولوں کی دلکش ہم آہنگی۔',
      },
      image: GENERATED_IMAGES.transformAfter,
      imageFocus: 'center 42%',
      whatsappContextKey: 'barat',
      confirmed: true,
    },
    {
      id: 'walima',
      slug: 'walima-decoration',
      title: { en: 'Walima Decoration', ur: 'ولیمہ ڈیکوریشن' },
      description: {
        en: 'Soft ivory palettes, crystal lighting, and refined reception styling tailored for timeless Walima elegance.',
        ur: 'ملائم ہاتھی دانت رنگ، کرسٹل فانوس اور ولیمے کی تقریب کے لیے بے مثال نفاست۔',
      },
      image: GENERATED_IMAGES.floralReception,
      imageFocus: 'center center',
      whatsappContextKey: 'walima',
      confirmed: true,
    },
    {
      id: 'engagement',
      slug: 'engagement-decoration',
      title: { en: 'Engagement Decoration', ur: 'منگنی ڈیکوریشن' },
      description: {
        en: 'Romantic floral arches, curated backdrops, and intimate lounge styling celebrating your engagement milestone.',
        ur: 'خوبصورت فلورل آرچ، منتخب بیک ڈراپ اور منگنی کی خوشیوں کے لیے دلکش ماحول۔',
      },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'center 25%',
      whatsappContextKey: 'engagement',
      confirmed: true,
    },
    {
      id: 'birthday',
      slug: 'birthday-decoration',
      title: { en: 'Birthday Decoration', ur: 'سالگرہ ڈیکوریشن' },
      description: {
        en: 'Tasteful themed backdrops, custom signage framing, and table styling for milestone birthdays.',
        ur: 'منفرد تھیم بیک ڈراپس، دیدہ زیب میز کی سجاوٹ اور یادگار سالگرہ کی تقریبات۔',
      },
      image: GENERATED_IMAGES.floralReception,
      imageFocus: 'center 70%',
      whatsappContextKey: 'birthday',
      confirmed: true,
    },
    {
      id: 'bridal-shower',
      slug: 'bridal-shower-decoration',
      title: { en: 'Bridal Shower Decoration', ur: 'برائیڈل شاور ڈیکوریشن' },
      description: {
        en: 'Soft floral accents, dainty table settings, and photogenic backdrop details crafted for intimate gatherings.',
        ur: 'نازک پھولوں کی آرائش، خوبصورت ٹیبل سیٹنگ اور برائیڈل شاور کی خاص سجاوٹ۔',
      },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'center 60%',
      whatsappContextKey: 'customized',
      confirmed: true,
    },
    {
      id: 'baby-shower',
      slug: 'baby-shower-decoration',
      title: { en: 'Baby Shower Decoration', ur: 'بے بی شاور ڈیکوریشن' },
      description: {
        en: 'Gentle pastel or warm ivory floral compositions and welcoming table displays to celebrate new beginnings.',
        ur: 'نرم رنگوں، تازہ پھولوں اور خوشگوار ماحول کے ساتھ بے بی شاور کی آرائش۔',
      },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'left center',
      whatsappContextKey: 'customized',
      confirmed: true,
    },
    {
      id: 'floral',
      slug: 'floral-decoration',
      title: { en: 'Floral Decoration', ur: 'فلورل ڈیکوریشن' },
      description: {
        en: 'Fresh rose, jasmine, and seasonal botanical installations for stages, ceiling runners, aisles, and centerpieces.',
        ur: 'تازہ گلاب، چमेلی اور موسمی پھولوں سے اسٹیج، چھت، راہداری اور میزوں کی سجاوٹ۔',
      },
      image: GENERATED_IMAGES.transformAfter,
      imageFocus: 'center 20%',
      whatsappContextKey: 'floral',
      confirmed: true,
    },
    {
      id: 'entrance',
      slug: 'event-entrance-decoration',
      title: { en: 'Event Entrance Decoration', ur: 'ایونٹ اینٹرنس ڈیکوریشن' },
      description: {
        en: 'Grand floral walkways, draped arches, and candlelit welcome corridors that set the tone from the first step.',
        ur: 'پھولوں سے سجی راہداریاں، شاندار محرابیں اور مہمانوں کے استقبال کے لیے یادگار داخلی راستے۔',
      },
      image: GENERATED_IMAGES.transformAfter,
      imageFocus: 'center 75%',
      whatsappContextKey: 'customized',
      confirmed: true,
    },
    {
      id: 'home-event',
      slug: 'home-event-decoration',
      title: { en: 'Home Event Decoration', ur: 'گھریلو تقریبات کی سجاوٹ' },
      description: {
        en: 'Thoughtfully scaled floral canopies, lighting, and seating tailored for lawns, rooftops, and drawing rooms.',
        ur: 'گھر کے لان، چھت یا ہال کے مطابق متوازن پھولوں، روشنیوں اور نشستوں کی آرائش۔',
      },
      image: GENERATED_IMAGES.mehndiSetup,
      imageFocus: 'right center',
      whatsappContextKey: 'customized',
      confirmed: true,
    },
    {
      id: 'table',
      slug: 'table-decoration',
      title: { en: 'Table Decoration', ur: 'ٹیبل ڈیکوریشن' },
      description: {
        en: 'Linen layering, antique gold candelabras, floral runners, and coordinated candle accents for dining tables.',
        ur: 'نفیس کپڑوں، سنہری شمع دانوں، پھولوں کے رنرز اور موم بتیوں سے سجی ضیافتی میزیں۔',
      },
      image: GENERATED_IMAGES.floralReception,
      imageFocus: 'center bottom',
      whatsappContextKey: 'walima',
      confirmed: true,
    },
    {
      id: 'customized',
      slug: 'customized-theme-decoration',
      title: { en: 'Customized Theme Decoration', ur: 'کسٹمائزڈ تھیم ڈیکوریشن' },
      description: {
        en: 'Bespoke color palettes, architectural structures, and custom styling concepts built around your vision.',
        ur: 'آپ کی پسند کے رنگوں، منفرد ڈھانچوں اور ذاتی ذوق کے مطابق تیار کردہ خصوصی تھیم۔',
      },
      image: GENERATED_IMAGES.weddingStage,
      imageFocus: 'left center',
      whatsappContextKey: 'customized',
      confirmed: true,
    },
  ],
  styles: [
    {
      id: 'royal-elegance',
      name: { en: 'Royal Elegance', ur: 'شاہانہ وقار' },
      subtitle: {
        en: 'Antique Gold · Crystal Chandeliers · Grand Architectural Drapes',
        ur: 'قدیم سونا · کرسٹل فانوس · پُرشکوہ پردے',
      },
      description: {
        en: 'Sweeping ivory silk backdrops, carved gold lattice panels, abundant white rose arches, and warm chandelier glow designed for majestic Barat and Walima celebrations.',
        ur: 'ہاتھی دانت ریشم کے پردے، سنہری جالی دار پینلز، سفید گلابوں کی محرابیں اور کرسٹل فانوسوں کی مدھم روشنی جو بارات اور ولیمے کو شاہانہ وقار بخشتی ہے۔',
      },
      paletteNote: {
        en: 'Warm Ivory · Antique Gold · Soft Champagne',
        ur: 'ہاتھی دانت · قدیم سونا · شیمپین',
      },
      image: GENERATED_IMAGES.weddingStage,
      imageFocus: 'center center',
      confirmed: true,
    },
    {
      id: 'floral-romance',
      name: { en: 'Floral Romance', ur: 'پھولوں کا رومانوی انداز' },
      subtitle: {
        en: 'Garden Roses · Hanging Mogra · Soft Candlelight',
        ur: 'باغی گلاب · لٹکتے موتیا · نرم شمعیں',
      },
      description: {
        en: 'Lush botanical runners, delicate jasmine curtains, and organic floral silhouettes paired with glowing taper candles for timeless Nikkah and reception atmospheres.',
        ur: 'تازہ پھولوں کی کثرت، موتیا کے نازک پردے اور نرم موم بتیوں کی روشنی جو نکاح اور استقبالیہ تقریبات کو دلکش بناتی ہے۔',
      },
      paletteNote: {
        en: 'Ivory Petals · Sage Foliage · Brushed Gold',
        ur: 'سفید پتیاں · سبز پتے · مدھم سونا',
      },
      image: GENERATED_IMAGES.floralReception,
      imageFocus: 'center center',
      confirmed: true,
    },
    {
      id: 'traditional-pakistani',
      name: { en: 'Traditional Pakistani', ur: 'روایتی پاکستانی انداز' },
      subtitle: {
        en: 'Marigold Canopies · Brass Lanterns · Embroidered Jhoola',
        ur: 'گیندے کے جھالروں · پیتل کے فانوس · روایتی جھولا',
      },
      description: {
        en: 'Warm cultural heritage expressed through cascading marigold and jasmine strings, glowing brass lanterns, ornate cushions, and festive courtyard energy.',
        ur: 'گیندے اور چمیلی کی مہکتی لڑیاں، روشن پیتل کے فانوس، کڑھائی والے تکیے اور پاکستانی تہذیب کی بھرپور جھلک۔',
      },
      paletteNote: {
        en: 'Saffron Marigold · Jasmine White · Burnished Brass',
        ur: 'زعفرانی گیندا · سفید چمیلی · پیتل',
      },
      image: GENERATED_IMAGES.mehndiSetup,
      imageFocus: 'center center',
      confirmed: true,
    },
    {
      id: 'modern-minimal',
      name: { en: 'Modern Minimal', ur: 'جدید سادگی اور نفاست' },
      subtitle: {
        en: 'Clean Geometry · Brushed Gold Frames · Quiet Luxury',
        ur: 'نفیس خطوط · سنہری فریم · پُرسکون وقار',
      },
      description: {
        en: 'Intentional negative space, slender gold circular arches, sheer organza drapes, and curated floral accents for contemporary Nikkah and intimate events.',
        ur: 'متوازن خلا، باریک سنہری دائرے، ہلکے آرگنزا پردے اور منتخب پھولوں کی سجاوٹ جو جدید سادگی اور نفاست کی عکاس ہے۔',
      },
      paletteNote: {
        en: 'Pure Alabaster · Warm Linen · Champagne Gold',
        ur: 'خالص سفید · نرم لِنن · ہلکا سونا',
      },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'center center',
      confirmed: true,
    },
  ],
  portfolio: [
    {
      id: 'port-1',
      title: { en: 'Grand Ivory & Filigree Wedding Stage', ur: 'ہاتھی دانت اور سنہری نقش و نگار کا اسٹیج' },
      category: 'Wedding Stages',
      categoryLabel: { en: 'Wedding Stages', ur: 'ویڈنگ اسٹیج' },
      image: GENERATED_IMAGES.weddingStage,
      imageFocus: 'center center',
      aspect: 'wide',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Ivory Silk, Filigree & Fresh White Roses',
        ur: 'نمائشی تصور · ہاتھی دانت ریشم اور تازہ سفید گلاب',
      },
    },
    {
      id: 'port-2',
      title: { en: 'Marigold & Jasmine Courtyard Mehndi', ur: 'گیندے اور چمیلی سے سجا مہندی صحن' },
      category: 'Mehndi',
      categoryLabel: { en: 'Mehndi', ur: 'مہندی' },
      image: GENERATED_IMAGES.mehndiSetup,
      imageFocus: 'center center',
      aspect: 'tall',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Embroidered Swing & Brass Lanterns',
        ur: 'نمائشی تصور · روایتی جھولا اور پیتل کے فانوس',
      },
    },
    {
      id: 'port-3',
      title: { en: 'Candlelit Walima Dining Hall', ur: 'شمعوں سے روشن ولیمہ ہال' },
      category: 'Walima',
      categoryLabel: { en: 'Walima', ur: 'ولیمہ' },
      image: GENERATED_IMAGES.floralReception,
      imageFocus: 'center center',
      aspect: 'square',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Antique Gold Candelabras & Table Runners',
        ur: 'نمائشی تصور · سنہری شمع دان اور میز کی آرائش',
      },
    },
    {
      id: 'port-4',
      title: { en: 'Serene Garden Nikkah Partition', ur: 'باغ میں پُرسکون نکاح کی آرائش' },
      category: 'Nikkah',
      categoryLabel: { en: 'Nikkah', ur: 'نکاح' },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'center center',
      aspect: 'tall',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Mogra Strands & Minimal Gold Arch',
        ur: 'نمائشی تصور · موتیا کی لڑیاں اور سنہری محراب',
      },
    },
    {
      id: 'port-5',
      title: { en: 'Full Ballroom Floral Canopy & Aisle', ur: 'ہال کی مکمل پھولوں والی چھت اور راہداری' },
      category: 'Barat',
      categoryLabel: { en: 'Barat', ur: 'بارات' },
      image: GENERATED_IMAGES.transformAfter,
      imageFocus: 'center center',
      aspect: 'wide',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Ceiling Florals & Grand Aisle Runner',
        ur: 'نمائشی تصور · چھت کے پھول اور شاندار راہداری',
      },
    },
    {
      id: 'port-6',
      title: { en: 'Saffron & Brass Mayun Corner', ur: 'مایوں کا روایتی کونا' },
      category: 'Mayun',
      categoryLabel: { en: 'Mayun', ur: 'مایوں' },
      image: GENERATED_IMAGES.mehndiSetup,
      imageFocus: 'center 30%',
      aspect: 'square',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Traditional Seating & Warm Fairy Lights',
        ur: 'نمائشی تصور · روایتی نشستیں اور مدھم روشنیاں',
      },
    },
    {
      id: 'port-7',
      title: { en: 'Intimate Engagement Floral Arch', ur: 'منگنی کی نازک پھولوں والی محراب' },
      category: 'Engagement',
      categoryLabel: { en: 'Engagement', ur: 'منگنی' },
      image: GENERATED_IMAGES.nikkahFloral,
      imageFocus: 'center 35%',
      aspect: 'square',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Sheer Organza & Rose Garland',
        ur: 'نمائشی تصور · ہلکے پردے اور گلاب کے ہار',
      },
    },
    {
      id: 'port-8',
      title: { en: 'Ceiling Floral Cascades & Centerpieces', ur: 'چھت اور میزوں کے تازہ پھول' },
      category: 'Floral Decoration',
      categoryLabel: { en: 'Floral Decoration', ur: 'فلورل ڈیکوریشن' },
      image: GENERATED_IMAGES.transformAfter,
      imageFocus: 'center 20%',
      aspect: 'square',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Overhead Botanical Installations',
        ur: 'نمائشی تصور · بالائی پھولوں کی تنصیبات',
      },
    },
    {
      id: 'port-9',
      title: { en: 'Candlelit Grand Entrance Walkway', ur: 'شمعوں سے سجی استقبالیہ راہداری' },
      category: 'Event Entrances',
      categoryLabel: { en: 'Event Entrances', ur: 'ایونٹ اینٹرنس' },
      image: GENERATED_IMAGES.transformAfter,
      imageFocus: 'center 80%',
      aspect: 'tall',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Floral Aisle Borders & Pillar Candles',
        ur: 'نمائشی تصور · پھولوں کی قطار اور روشن شمعیں',
      },
    },
    {
      id: 'port-10',
      title: { en: 'Milestone Celebration Banquet Table', ur: 'سالگرہ اور خاص تقریب کی میز' },
      category: 'Birthdays',
      categoryLabel: { en: 'Birthdays', ur: 'سالگرہ' },
      image: GENERATED_IMAGES.floralReception,
      imageFocus: 'center 75%',
      aspect: 'square',
      verifiedClientWork: false,
      caption: {
        en: 'Visual Showcase Concept · Gold Flatware & Ivory Floral Settings',
        ur: 'نمائشی تصور · سنہری برتن اور سفید پھولوں کی سجاوٹ',
      },
    },
  ],
  // Packages remain hidden until confirmed by the business owner
  packages: [
    {
      id: 'essential-decor',
      name: { en: 'Essential Decor', ur: 'بنیادی ڈیکور' },
      description: {
        en: 'Thoughtfully curated styling for intimate gatherings and home celebrations.',
        ur: 'گھریلو اور مختصر تقریبات کے لیے نفیس سجاوٹ۔',
      },
      inclusions: [],
      confirmed: false,
    },
    {
      id: 'signature-decor',
      name: { en: 'Signature Decor', ur: 'سگنیچر ڈیکور' },
      description: {
        en: 'Balanced stage, floral, and ambient lighting design for weddings and receptions.',
        ur: 'شادی اور استقبالیہ کے لیے متوازن اسٹیج اور پھولوں کی آرائش۔',
      },
      inclusions: [],
      confirmed: false,
    },
    {
      id: 'royal-decor',
      name: { en: 'Royal Decor', ur: 'شاہانہ ڈیکور' },
      description: {
        en: 'Full-venue architectural transformation with bespoke floral and chandelier installations.',
        ur: 'مکمل ہال کی شاہانہ سجاوٹ اور خصوصی پھولوں کی تنصیبات۔',
      },
      inclusions: [],
      confirmed: false,
    },
  ],
  // Testimonials remain hidden until genuine client reviews are supplied by the owner
  testimonials: [],
  faqs: [
    {
      id: 'faq-1',
      question: {
        en: 'How can I book Mani Decor?',
        ur: 'میں مانی ڈیکور کی بکنگ کیسے کروا سکتا ہوں؟',
      },
      answer: {
        en: 'You can organize your event details using our five-step Decoration Inquiry Planner right on this page and send your inquiry directly via WhatsApp once our contact channel is active, or use the direct WhatsApp button on any service.',
        ur: 'آپ اسی صفحے پر موجود پانچ مرحلوں پر مشتمل ڈیکوریشن پلانر کے ذریعے اپنی تقریب کی تفصیلات ترتیب دے کر واٹس ایپ کے ذریعے ہم سے رابطہ کر سکتے ہیں۔',
      },
    },
    {
      id: 'faq-2',
      question: {
        en: 'How early should I book event decoration?',
        ur: 'ایونٹ ڈیکوریشن کی بکنگ کتنی جلدی کروانی چاہیے؟',
      },
      answer: {
        en: 'We encourage reaching out as soon as your event date and venue are decided. Early discussions allow ample time to align on color palettes, floral preferences, and customized setup requirements.',
        ur: 'جیسے ہی آپ کی تقریب کی تاریخ اور مقام طے ہو جائے، رابطہ کرنا بہتر ہے تاکہ رنگوں، پھولوں اور تھیم پر تفصیلی مشاورت ہو سکے۔',
      },
    },
    {
      id: 'faq-3',
      question: {
        en: 'Can I request a customized decoration theme?',
        ur: 'کیا میں اپنی پسند کی کسٹمائزڈ تھیم بنوا سکتا ہوں؟',
      },
      answer: {
        en: 'Yes. Mani Decor offers customized theme decoration across weddings, Mehndi, Mayun, Nikkah, engagements, birthdays, and home celebrations tailored to your preferred colors and venue.',
        ur: 'جی ہاں، شادی، مہندی، مایوں، نکاح، منگنی، سالگرہ اور گھریلو تقریبات کے لیے آپ کی پسند کے مطابق خصوصی تھیم تیار کی جا سکتی ہے۔',
      },
    },
    {
      id: 'faq-4',
      question: {
        en: 'Do you provide wedding stage decoration?',
        ur: 'کیا آپ شادی کے اسٹیج کی سجاوٹ فراہم کرتے ہیں؟',
      },
      answer: {
        en: 'Yes, wedding stage decoration is one of our core specialties—covering Nikkah, Mehndi, Barat, and Walima stages with draped backdrops, floral framing, seating, and lighting.',
        ur: 'جی ہاں، نکاح، مہندی، بارات اور ولیمہ کے اسٹیج کی مکمل سجاوٹ بشمول بیک ڈراپ، پھولوں کی آرائش اور روشنی ہماری بنیادی خدمات میں شامل ہے۔',
      },
    },
    {
      id: 'faq-5',
      question: {
        en: 'Can I share inspiration photographs?',
        ur: 'کیا میں اپنی پسند کی ریفرنس تصاویر شیئر کر سکتا ہوں؟',
      },
      answer: {
        en: 'Certainly. You can paste an inspiration link inside Step 5 of the Decoration Inquiry Planner or send reference images directly during your WhatsApp conversation.',
        ur: 'بالکل، آپ ڈیکوریشن پلانر کے پانچویں مرحلے میں ریفرنس لنک شامل کر سکتے ہیں یا واٹس ایپ پر براہِ راست تصاویر بھیج سکتے ہیں۔',
      },
    },
    {
      id: 'faq-6',
      question: {
        en: 'Can I request floral decoration?',
        ur: 'کیا صرف پھولوں کی سجاوٹ کی درخواست کی جا سکتی ہے؟',
      },
      answer: {
        en: 'Yes. Floral decoration can be arranged for stages, Nikkah floral curtains, entrance walkways, dining table centerpieces, and home celebration backdrops.',
        ur: 'جی ہاں، اسٹیج، نکاح کے پھولوں والے پردے، داخلی راستے، کھانے کی میزیں اور گھر کی سجاوٹ کے لیے تازہ پھولوں کا اہتمام کیا جاتا ہے۔',
      },
    },
    {
      id: 'faq-7',
      question: {
        en: 'How can I discuss my decoration requirements?',
        ur: 'میں اپنی سجاوٹ کی ضروریات پر کیسے بات کر سکتا ہوں؟',
      },
      answer: {
        en: 'Complete the Decoration Inquiry Planner with your event type, date, guest estimate, and preferred style, then share the generated summary with Mani Decor on WhatsApp or via direct contact once published.',
        ur: 'ڈیکوریشن پلانر میں تقریب کی نوعیت، تاریخ، مہمانوں کی تعداد اور پسندیدہ انداز منتخب کریں اور تیار شدہ خلاصہ واٹس ایپ یا رابطہ نمبر پر شیئر کریں۔',
      },
    },
  ],
};

// Validation & URL helper functions
export function sanitizePhoneDigits(value: string): string {
  return value.replace(/[^\d]/g, '');
}

export function isValidWhatsAppNumber(number?: string): boolean {
  const digits = sanitizePhoneDigits(number || '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidPhoneNumber(phone?: string): boolean {
  const digits = sanitizePhoneDigits(phone || '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isAddressConfigured(): boolean {
  return Boolean(businessConfig.contact.address.trim() || businessConfig.contact.city.trim());
}

export function isInstagramConfigured(): boolean {
  return Boolean(businessConfig.social.instagramHandle.trim() && businessConfig.social.instagramUrl.trim());
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!isValidWhatsAppNumber(businessConfig.contact.whatsappNumber)) {
    return null;
  }
  const digits = sanitizePhoneDigits(businessConfig.contact.whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildCallUrl(): string | null {
  if (!isValidPhoneNumber(businessConfig.contact.phone)) {
    return null;
  }
  const cleaned = businessConfig.contact.phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function buildDirectionsUrl(): string | null {
  const query = [businessConfig.contact.address, businessConfig.contact.city]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(', ');
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
