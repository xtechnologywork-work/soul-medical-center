import type { GalleryId, Lang, TreatmentId } from "./clinic";

type TreatmentCopy = { name: string; short: string; details: string[] };

export type Dictionary = {
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  nav: {
    home: string;
    about: string;
    treatments: string;
    clinic: string;
    reviews: string;
    contact: string;
    book: string;
    menu: string;
    close: string;
    switchTo: string;
    switchLabel: string;
    primary: string;
  };
  wordmarkSub: string;
  hero: {
    title: string[];
    support: string;
    primary: string;
    secondary: string;
    reviews: string;
    place: string;
    scroll: string;
    pause: string;
    play: string;
    videoLabel: string;
  };
  trust: {
    heading: string;
    rating: string;
    reviews: string;
    reviewsLabel: string;
    place: string;
    placeLabel: string;
    hours: string;
    hoursLabel: string;
  };
  about: {
    title: string;
    body: string;
    cta: string;
    imageAlt: string;
    image2Alt: string;
    caption: string;
  };
  treatments: {
    title: string;
    intro: string;
    learnMore: string;
    showLess: string;
    book: string;
    other: string;
    otherCta: string;
    items: Record<TreatmentId, TreatmentCopy>;
    imageAlt: Record<TreatmentId, string>;
  };
  why: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
    imageAlt: string;
  };
  gallery: {
    title: string;
    intro: string;
    open: string;
    close: string;
    prev: string;
    next: string;
    of: string;
    items: Record<GalleryId, { caption: string; alt: string }>;
  };
  reviews: {
    title: string;
    outOf: string;
    count: string;
    intro: string;
    note: string;
    themes: { title: string; body: string }[];
    cta: string;
    starsLabel: string;
  };
  booking: {
    title: string;
    support: string;
    call: string;
    whatsapp: string;
    orForm: string;
    form: {
      name: string;
      phone: string;
      phoneHint: string;
      treatment: string;
      treatmentPlaceholder: string;
      notSure: string;
      date: string;
      time: string;
      timePlaceholder: string;
      times: { value: string; label: string }[];
      message: string;
      messageHint: string;
      optional: string;
      submit: string;
      sending: string;
      confirmNote: string;
      privacy: string;
    };
    errors: {
      name: string;
      phone: string;
      treatment: string;
      date: string;
      datePast: string;
      time: string;
      summary: string;
    };
    preview: { title: string; empty: string };
    success: {
      title: string;
      body: string;
      reopen: string;
      copy: string;
      copied: string;
      again: string;
    };
    message: {
      greeting: string;
      name: string;
      phone: string;
      treatment: string;
      date: string;
      time: string;
      note: string;
      closing: string;
    };
  };
  location: {
    title: string;
    intro: string;
    addressLabel: string;
    plusCode: string;
    phoneLabel: string;
    hoursLabel: string;
    hours: string;
    hoursNote: string;
    directions: string;
    call: string;
    whatsapp: string;
    openMaps: string;
    mapTitle: string;
  };
  faq: {
    title: string;
    intro: string;
    items: { q: string; a: string }[];
  };
  footer: {
    line: string;
    visit: string;
    contact: string;
    explore: string;
    language: string;
    rights: string;
    imagery: string;
    backToTop: string;
    faq: string;
  };
  mobileBar: { call: string; whatsapp: string; book: string; label: string };
};

const en: Dictionary = {
  meta: {
    title: "Soul Medical Center | Beauty, Aesthetics & Medical Care in Lusail",
    description:
      "Discover Soul Medical Center in Lusail, Qatar. Explore our treatments and enjoy a personalized beauty and wellness experience. Contact us to book your appointment.",
    ogAlt: "Soul Medical Center lounge overlooking Lusail at dusk",
  },
  skip: "Skip to content",
  nav: {
    home: "Home",
    about: "About Soul",
    treatments: "Treatments",
    clinic: "Our Clinic",
    reviews: "Reviews",
    contact: "Contact",
    book: "Book Appointment",
    menu: "Open menu",
    close: "Close menu",
    switchTo: "عربي",
    switchLabel: "اقرأ الموقع باللغة العربية",
    primary: "Main navigation",
  },
  wordmarkSub: "Medical Center",
  hero: {
    title: ["Where Beauty", "Meets Wellness."],
    support:
      "Discover a personalized experience of beauty, care, and confidence in a space designed around you.",
    primary: "Book Your Appointment",
    secondary: "Explore Soul",
    reviews: "161 Google reviews",
    place: "Manarat Lusail, Qatar",
    scroll: "Scroll to explore",
    pause: "Pause background video",
    play: "Play background video",
    videoLabel: "A walk through Soul Medical Center: the lounge, reception, skincare shelves and treatment rooms",
  },
  trust: {
    heading: "Soul Medical Center at a glance",
    rating: "Google rating",
    reviews: "161",
    reviewsLabel: "Google reviews",
    place: "Manarat Lusail",
    placeLabel: "Lusail City, Qatar",
    hours: "Until 9 PM",
    hoursLabel: "Listed opening hours",
  },
  about: {
    title: "A Space Designed Around You.",
    body: "At Soul Medical Center, every experience is designed around your comfort, confidence, and individual needs. Discover a welcoming environment where beauty, care, and attention come together to make every visit feel special.",
    cta: "Book Your Appointment",
    imageAlt: "Soul Medical Center reception with the SOUL sign, pendant lights and sea view",
    image2Alt: "The Soul lounge with a glass chandelier, soft sofas and floor-to-ceiling windows",
    caption: "Reception and lounge, Manarat Lusail",
  },
  treatments: {
    title: "Treatments at Soul.",
    intro:
      "Every treatment begins with a conversation about you. Choose a treatment to learn more, or ask the team to guide you.",
    learnMore: "Learn more",
    showLess: "Show less",
    book: "Book this treatment",
    other: "Looking for something else? Ask the team about the full, current treatment menu.",
    otherCta: "Ask on WhatsApp",
    items: {
      "laser-hair-removal": {
        name: "Laser Hair Removal",
        short: "Laser sessions for smoother skin, planned around your skin and hair after a consultation.",
        details: [
          "Results build over a course of sessions. Your specialist will recommend how many you need and how far apart to book them.",
          "Before your appointment, follow the preparation guidance the clinic gives you, and mention any medication or skin concerns.",
        ],
      },
      hydrafacial: {
        name: "HydraFacial",
        short: "A multi-step facial that cleanses, exfoliates and hydrates for a fresh, comfortable glow.",
        details: [
          "A HydraFacial is gentle and usually needs no downtime, so it fits easily into a busy week.",
          "Ask the team whether it suits your skin and how often to return for best results.",
        ],
      },
      dermatology: {
        name: "Dermatology & Skin Care",
        short: "Dermatological consultations and skin care, with recommendations shaped around your skin.",
        details: [
          "Bring a list of the products and any medication you currently use. It helps the team understand your skin.",
          "You will leave with a clear plan and time to ask every question you have.",
        ],
      },
    },
    imageAlt: {
      "laser-hair-removal": "A Soul treatment room with a white treatment bed and sea view",
      hydrafacial: "A bright Soul treatment room with a ring light beside floor-to-ceiling windows",
      dermatology: "Illuminated glass shelves of dermocosmetic skincare at Soul",
    },
  },
  why: {
    title: "Care That Feels Different.",
    intro: "Four things guide every visit to Soul.",
    items: [
      {
        title: "Personalized Experience",
        body: "Every visit is approached with attention to individual needs and preferences.",
      },
      {
        title: "Professional Care",
        body: "A focus on professionalism, hygiene, and responsible care.",
      },
      {
        title: "Comfort & Privacy",
        body: "A welcoming environment where patients feel relaxed, respected, and comfortable.",
      },
      {
        title: "Modern Experience",
        body: "A contemporary clinic environment designed to create a smooth and enjoyable patient experience.",
      },
    ],
    imageAlt: "Evening light over Lusail and its twin towers, seen from the Soul lounge",
  },
  gallery: {
    title: "Inside Soul.",
    intro: "Step inside before your first visit: the lounge, the reception, the treatment rooms and the view.",
    open: "View larger",
    close: "Close gallery",
    prev: "Previous image",
    next: "Next image",
    of: "of",
    items: {
      lounge: { caption: "The lounge", alt: "Long lounge with a glass bubble chandelier, grey sofas and city views" },
      reception: { caption: "Reception", alt: "Reception corner with the SOUL sign and black pendant lights" },
      boutique: { caption: "Skincare shelves", alt: "Lit glass shelves of skincare products beside the windows" },
      suite: { caption: "Treatment room", alt: "White treatment bed in a bright room facing the sea" },
      view: { caption: "Evening view", alt: "Curved windows at dusk looking out to the Lusail towers" },
      suiteA: { caption: "Treatment room", alt: "Treatment room with dark cabinetry and a wide city view" },
      lounge2: { caption: "The chandelier", alt: "Brass and glass bubble chandelier above the lounge sofas" },
      reception2: { caption: "Waiting area", alt: "Waiting area with a library wall, round tables and sea view" },
      view2: { caption: "Treatment room", alt: "Treatment bed and ring light beside windows facing the sea" },
    },
  },
  reviews: {
    title: "What Patients Notice.",
    outOf: "out of 5",
    count: "161 Google reviews",
    intro: "The themes patients return to most often in their Google reviews of Soul.",
    note: "Summarised from public Google reviews. These are themes, not quotations.",
    themes: [
      { title: "Kind, understanding staff", body: "Patients describe a team that listens and puts them at ease." },
      { title: "Comfortable laser sessions", body: "Laser appointments are often described as comfortable and well looked after." },
      { title: "A welcoming environment", body: "The clinic is frequently mentioned as calm, beautiful and welcoming." },
      { title: "Hygienic equipment", body: "Reviewers note clean rooms and well-kept, hygienic equipment." },
      { title: "A positive experience", body: "Many reviews describe a visit they would happily repeat." },
    ],
    cta: "Read the reviews on Google",
    starsLabel: "Rated 4.4 out of 5",
  },
  booking: {
    title: "Your Soul Experience Starts Here.",
    support:
      "Take the first step toward your next beauty and wellness experience. Our team is here to help you find the right treatment and schedule your visit.",
    call: "Call 4444 6388",
    whatsapp: "WhatsApp +974 4444 6388",
    orForm: "Or send a request. It opens WhatsApp with your details written out for you.",
    form: {
      name: "Full name",
      phone: "Phone number",
      phoneHint: "Qatar mobile, e.g. 5555 1234, or include your country code",
      treatment: "Treatment of interest",
      treatmentPlaceholder: "Choose a treatment",
      notSure: "Not sure yet, please advise me",
      date: "Preferred date",
      time: "Preferred time",
      timePlaceholder: "Choose a time",
      times: [
        { value: "morning", label: "Morning" },
        { value: "afternoon", label: "Afternoon" },
        { value: "evening", label: "Evening (until 9 PM)" },
      ],
      message: "Message",
      messageHint: "Anything you would like the team to know. Please don't share medical records here.",
      optional: "optional",
      submit: "Book My Appointment",
      sending: "Opening WhatsApp…",
      confirmNote: "This is a request. The clinic will contact you to confirm your appointment.",
      privacy: "Your details go straight to the clinic's WhatsApp. Nothing is stored on this website.",
    },
    errors: {
      name: "Please enter your full name.",
      phone: "Please enter a valid phone number.",
      treatment: "Please choose a treatment, or select “Not sure yet”.",
      date: "Please choose a preferred date.",
      datePast: "Please choose today or a later date.",
      time: "Please choose a preferred time.",
      summary: "Please check the highlighted fields.",
    },
    preview: { title: "Your message to Soul", empty: "Fill in the form and your message appears here." },
    success: {
      title: "Your request is ready.",
      body: "WhatsApp has opened with your message. Press send, and the Soul team will reply to confirm your appointment.",
      reopen: "Open WhatsApp again",
      copy: "Copy message",
      copied: "Copied",
      again: "Start a new request",
    },
    message: {
      greeting: "Hello Soul Medical Center, I would like to request an appointment.",
      name: "Name",
      phone: "Phone",
      treatment: "Treatment",
      date: "Preferred date",
      time: "Preferred time",
      note: "Message",
      closing: "I understand the appointment needs to be confirmed by the clinic. Thank you.",
    },
  },
  location: {
    title: "Find Your Moment at Soul.",
    intro: "Find us in Manarat Lusail, in the heart of Lusail City.",
    addressLabel: "Address",
    plusCode: "Plus Code",
    phoneLabel: "Phone",
    hoursLabel: "Opening hours",
    hours: "Open until 9:00 PM",
    hoursNote: "As listed on Google. Please call to confirm hours for your day of visit.",
    directions: "Get directions",
    call: "Call the clinic",
    whatsapp: "WhatsApp",
    openMaps: "Open in Google Maps",
    mapTitle: "Map showing Soul Medical Center in Manarat Lusail",
  },
  faq: {
    title: "Questions, Answered.",
    intro: "Can't find what you need? Call 4444 6388 or send us a WhatsApp message.",
    items: [
      {
        q: "What treatments are available at Soul Medical Center?",
        a: "Soul offers laser hair removal, HydraFacial and dermatological skin care. For the full, current treatment menu, call 4444 6388 or message the team on WhatsApp.",
      },
      {
        q: "How can I book an appointment?",
        a: "Send a request with the form on this page, which opens WhatsApp with your details, or call 4444 6388. The clinic will confirm your appointment time with you.",
      },
      {
        q: "Where is the clinic located?",
        a: "Soul Medical Center is in Manarat Lusail, Lusail City, Lusail, Qatar (Plus Code 9GPG+JXC). Use the map on this page for directions.",
      },
      {
        q: "How can I contact Soul Medical Center?",
        a: "Call 4444 6388 (+974 4444 6388 from abroad) or send a WhatsApp message to +974 4444 6388.",
      },
      {
        q: "What should I expect during my first visit?",
        a: "Your first visit starts with a conversation about your goals and any relevant history, so the team can recommend what suits you. Arriving a few minutes early gives you time to settle in.",
      },
      {
        q: "How should I prepare for a laser appointment?",
        a: "Follow the instructions the clinic gives you when you book. Typically you will be asked to shave the area beforehand and avoid tanning and waxing in the weeks before. Tell the team about any medication or skin concerns.",
      },
      {
        q: "How do I choose the right treatment?",
        a: "You don't need to decide alone. Share what you would like to achieve, and the team will advise you on suitable options during your consultation.",
      },
    ],
  },
  footer: {
    line: "Beauty, care and confidence in Lusail.",
    visit: "Visit",
    contact: "Contact",
    explore: "Explore",
    language: "Language",
    rights: "Soul Medical Center. All rights reserved.",
    imagery: "Imagery from the Soul Medical Center clinic walkthrough.",
    backToTop: "Back to top",
    faq: "FAQ",
  },
  mobileBar: { call: "Call", whatsapp: "WhatsApp", book: "Book", label: "Quick contact" },
};

const ar: Dictionary = {
  meta: {
    title: "مركز سول الطبي | الجمال والتجميل والرعاية الطبية في لوسيل",
    description:
      "اكتشف مركز سول الطبي في لوسيل، قطر. تعرّف على علاجاتنا واستمتع بتجربة جمال وعناية مصمّمة لك. تواصل معنا لحجز موعدك.",
    ogAlt: "صالة مركز سول الطبي المطلّة على لوسيل عند الغروب",
  },
  skip: "تخطَّ إلى المحتوى",
  nav: {
    home: "الرئيسية",
    about: "عن سول",
    treatments: "العلاجات",
    clinic: "عيادتنا",
    reviews: "التقييمات",
    contact: "تواصل معنا",
    book: "احجز موعدًا",
    menu: "فتح القائمة",
    close: "إغلاق القائمة",
    switchTo: "English",
    switchLabel: "Read this site in English",
    primary: "القائمة الرئيسية",
  },
  wordmarkSub: "المركز الطبي",
  hero: {
    title: ["جمالك يبدأ", "من هنا"],
    support: "تجربة متكاملة من العناية والجمال، في بيئة تجمع بين الراحة والاهتمام والتخصص الطبي.",
    primary: "احجز موعدك",
    secondary: "اكتشف سول",
    reviews: "161 تقييمًا على Google",
    place: "منارات لوسيل، قطر",
    scroll: "مرّر للاستكشاف",
    pause: "إيقاف الفيديو مؤقتًا",
    play: "تشغيل الفيديو",
    videoLabel: "جولة داخل مركز سول الطبي: الصالة والاستقبال ورفوف العناية بالبشرة وغرف العلاج",
  },
  trust: {
    heading: "مركز سول الطبي في لمحة",
    rating: "تقييم Google",
    reviews: "161",
    reviewsLabel: "تقييمًا على Google",
    place: "منارات لوسيل",
    placeLabel: "مدينة لوسيل، قطر",
    hours: "حتى 9 مساءً",
    hoursLabel: "ساعات العمل المدرجة",
  },
  about: {
    title: "مساحة صُمّمت من أجلك.",
    body: "في مركز سول الطبي، صُمّمت كل تجربة حول راحتك وثقتك واحتياجاتك الخاصة. اكتشف بيئة دافئة يجتمع فيها الجمال والعناية والاهتمام، لتكون كل زيارة مميزة.",
    cta: "احجز موعدك",
    imageAlt: "استقبال مركز سول الطبي مع شعار سول وإضاءة معلّقة وإطلالة على البحر",
    image2Alt: "صالة سول بثريا زجاجية وأرائك ناعمة ونوافذ ممتدة من الأرض إلى السقف",
    caption: "الاستقبال والصالة، منارات لوسيل",
  },
  treatments: {
    title: "العلاجات في سول.",
    intro: "يبدأ كل علاج بحوار عنك. اختر علاجًا لمعرفة المزيد، أو اطلب من فريقنا إرشادك.",
    learnMore: "اعرف المزيد",
    showLess: "عرض أقل",
    book: "احجز هذا العلاج",
    other: "تبحث عن علاج آخر؟ اسأل فريقنا عن قائمة العلاجات الكاملة والمتاحة حاليًا.",
    otherCta: "اسألنا عبر واتساب",
    items: {
      "laser-hair-removal": {
        name: "إزالة الشعر بالليزر",
        short: "جلسات ليزر لبشرة أنعم، يُخطَّط لها وفق طبيعة بشرتك وشعرك بعد الاستشارة.",
        details: [
          "تظهر النتائج تدريجيًا على مدى عدة جلسات، وسيحدّد لك المختص عدد الجلسات والفترة المناسبة بينها.",
          "قبل موعدك، اتبع إرشادات التحضير التي يقدّمها لك المركز، وأخبر الفريق بأي أدوية أو مخاوف تتعلق ببشرتك.",
        ],
      },
      hydrafacial: {
        name: "هيدرافيشل",
        short: "علاج للوجه متعدد الخطوات ينظّف البشرة ويقشّرها ويرطّبها لإشراقة منتعشة ومريحة.",
        details: [
          "الهيدرافيشل علاج لطيف لا يتطلب عادةً فترة تعافٍ، فيسهل إدراجه في أسبوعك المزدحم.",
          "اسأل الفريق إن كان مناسبًا لبشرتك، وعن عدد المرات المناسبة لتكراره.",
        ],
      },
      dermatology: {
        name: "الجلدية والعناية بالبشرة",
        short: "استشارات جلدية وعناية بالبشرة، مع توصيات مصمّمة وفق احتياجات بشرتك.",
        details: [
          "أحضر قائمة بالمنتجات والأدوية التي تستخدمها حاليًا، فهي تساعد الفريق على فهم بشرتك.",
          "ستغادر بخطة واضحة، وبوقت كافٍ لطرح جميع أسئلتك.",
        ],
      },
    },
    imageAlt: {
      "laser-hair-removal": "غرفة علاج في سول بسرير علاج أبيض وإطلالة على البحر",
      hydrafacial: "غرفة علاج مشرقة في سول بجوار نوافذ ممتدة من الأرض إلى السقف",
      dermatology: "رفوف زجاجية مضيئة لمنتجات العناية بالبشرة في سول",
    },
  },
  why: {
    title: "رعاية بإحساس مختلف.",
    intro: "أربعة مبادئ ترافق كل زيارة إلى سول.",
    items: [
      { title: "تجربة شخصية", body: "نتعامل مع كل زيارة باهتمام باحتياجاتك وتفضيلاتك الخاصة." },
      { title: "رعاية احترافية", body: "تركيز على الاحترافية والنظافة والرعاية المسؤولة." },
      { title: "راحة وخصوصية", body: "بيئة مرحّبة يشعر فيها المراجعون بالاسترخاء والاحترام والراحة." },
      { title: "تجربة عصرية", body: "بيئة عيادة معاصرة صُمّمت لتجربة سلسة وممتعة." },
    ],
    imageAlt: "ضوء المساء فوق لوسيل وأبراجها، كما يبدو من صالة سول",
  },
  gallery: {
    title: "داخل سول.",
    intro: "تجوّل في المكان قبل زيارتك الأولى: الصالة والاستقبال وغرف العلاج والإطلالة.",
    open: "عرض بحجم أكبر",
    close: "إغلاق المعرض",
    prev: "الصورة السابقة",
    next: "الصورة التالية",
    of: "من",
    items: {
      lounge: { caption: "الصالة", alt: "صالة طويلة بثريا من الفقاعات الزجاجية وأرائك رمادية وإطلالة على المدينة" },
      reception: { caption: "الاستقبال", alt: "ركن الاستقبال مع شعار سول وإضاءة معلّقة سوداء" },
      boutique: { caption: "رفوف العناية بالبشرة", alt: "رفوف زجاجية مضيئة لمنتجات العناية بالبشرة بجوار النوافذ" },
      suite: { caption: "غرفة العلاج", alt: "سرير علاج أبيض في غرفة مشرقة تطل على البحر" },
      view: { caption: "إطلالة المساء", alt: "نوافذ منحنية عند الغروب تطل على أبراج لوسيل" },
      suiteA: { caption: "غرفة العلاج", alt: "غرفة علاج بخزائن داكنة وإطلالة واسعة على المدينة" },
      lounge2: { caption: "الثريا", alt: "ثريا من النحاس وفقاعات الزجاج فوق أرائك الصالة" },
      reception2: { caption: "منطقة الانتظار", alt: "منطقة انتظار بجدار مكتبة وطاولات دائرية وإطلالة على البحر" },
      view2: { caption: "غرفة العلاج", alt: "سرير علاج وإضاءة دائرية بجوار نوافذ تطل على البحر" },
    },
  },
  reviews: {
    title: "ما يلاحظه مراجعونا.",
    outOf: "من 5",
    count: "161 تقييمًا على Google",
    intro: "أكثر ما يتكرر في تقييمات المراجعين لمركز سول على Google.",
    note: "ملخّص من تقييمات Google العامة. هذه محاور متكررة، وليست اقتباسات.",
    themes: [
      { title: "فريق لطيف ومتفهّم", body: "يصف المراجعون فريقًا يستمع إليهم ويمنحهم الطمأنينة." },
      { title: "جلسات ليزر مريحة", body: "كثيرًا ما توصف مواعيد الليزر بأنها مريحة وتحظى بعناية جيدة." },
      { title: "بيئة مرحّبة", body: "يُذكر المركز كثيرًا بأنه هادئ وجميل ومرحّب." },
      { title: "معدات نظيفة", body: "يشير المراجعون إلى غرف نظيفة ومعدات معتنى بها وفق معايير النظافة." },
      { title: "تجربة إيجابية", body: "تصف تقييمات كثيرة زيارة يرغب أصحابها في تكرارها." },
    ],
    cta: "اقرأ التقييمات على Google",
    starsLabel: "تقييم 4.4 من 5",
  },
  booking: {
    title: "تجربتك في سول تبدأ هنا.",
    support:
      "اتخذ الخطوة الأولى نحو تجربتك القادمة في الجمال والعناية. فريقنا هنا لمساعدتك في اختيار العلاج المناسب وتحديد موعد زيارتك.",
    call: "اتصل على ⁦4444 6388⁩",
    whatsapp: "واتساب ⁦+974 4444 6388⁩",
    orForm: "أو أرسل طلبًا، وسيُفتح واتساب برسالة جاهزة تتضمن بياناتك.",
    form: {
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      phoneHint: "رقم جوال قطري، مثل ⁦5555 1234⁩، أو أضف رمز الدولة",
      treatment: "العلاج المطلوب",
      treatmentPlaceholder: "اختر علاجًا",
      notSure: "لم أقرر بعد، أرجو إرشادي",
      date: "التاريخ المفضّل",
      time: "الوقت المفضّل",
      timePlaceholder: "اختر الوقت",
      times: [
        { value: "morning", label: "صباحًا" },
        { value: "afternoon", label: "بعد الظهر" },
        { value: "evening", label: "مساءً (حتى 9 مساءً)" },
      ],
      message: "رسالتك",
      messageHint: "أي معلومة تود أن يعرفها الفريق. يُرجى عدم مشاركة سجلات طبية هنا.",
      optional: "اختياري",
      submit: "احجز موعدي",
      sending: "جارٍ فتح واتساب…",
      confirmNote: "هذا طلب حجز، وسيتواصل معك المركز لتأكيد موعدك.",
      privacy: "تُرسل بياناتك مباشرة إلى واتساب المركز، ولا يُحفظ أي شيء على هذا الموقع.",
    },
    errors: {
      name: "يُرجى إدخال اسمك الكامل.",
      phone: "يُرجى إدخال رقم هاتف صحيح.",
      treatment: "يُرجى اختيار علاج، أو اختيار «لم أقرر بعد».",
      date: "يُرجى اختيار التاريخ المفضّل.",
      datePast: "يُرجى اختيار تاريخ اليوم أو تاريخ لاحق.",
      time: "يُرجى اختيار الوقت المفضّل.",
      summary: "يُرجى مراجعة الحقول المحدّدة.",
    },
    preview: { title: "رسالتك إلى سول", empty: "املأ النموذج وستظهر رسالتك هنا." },
    success: {
      title: "طلبك جاهز.",
      body: "فُتح واتساب برسالتك. اضغط إرسال، وسيرد عليك فريق سول لتأكيد موعدك.",
      reopen: "افتح واتساب مجددًا",
      copy: "نسخ الرسالة",
      copied: "تم النسخ",
      again: "طلب جديد",
    },
    message: {
      greeting: "مرحبًا مركز سول الطبي، أود طلب موعد.",
      name: "الاسم",
      phone: "الهاتف",
      treatment: "العلاج",
      date: "التاريخ المفضّل",
      time: "الوقت المفضّل",
      note: "رسالة",
      closing: "أعلم أن الموعد يحتاج إلى تأكيد من المركز. شكرًا لكم.",
    },
  },
  location: {
    title: "لحظتك في سول بانتظارك.",
    intro: "تجدنا في منارات لوسيل، في قلب مدينة لوسيل.",
    addressLabel: "العنوان",
    plusCode: "رمز Plus Code",
    phoneLabel: "الهاتف",
    hoursLabel: "ساعات العمل",
    hours: "مفتوح حتى 9:00 مساءً",
    hoursNote: "حسب ما هو مدرج على Google. يُرجى الاتصال لتأكيد ساعات يوم زيارتك.",
    directions: "احصل على الاتجاهات",
    call: "اتصل بالمركز",
    whatsapp: "واتساب",
    openMaps: "افتح في خرائط Google",
    mapTitle: "خريطة توضح موقع مركز سول الطبي في منارات لوسيل",
  },
  faq: {
    title: "أسئلة وأجوبة.",
    intro: "لم تجد ما تبحث عنه؟ اتصل على ⁦4444 6388⁩ أو راسلنا عبر واتساب.",
    items: [
      {
        q: "ما العلاجات المتوفرة في مركز سول الطبي؟",
        a: "يقدّم سول إزالة الشعر بالليزر والهيدرافيشل والعناية الجلدية بالبشرة. لمعرفة قائمة العلاجات الكاملة والحالية، اتصل على ⁦4444 6388⁩ أو راسل الفريق عبر واتساب.",
      },
      {
        q: "كيف يمكنني حجز موعد؟",
        a: "أرسل طلبًا عبر النموذج في هذه الصفحة، وسيفتح واتساب ببياناتك، أو اتصل على ⁦4444 6388⁩. سيؤكد المركز موعدك معك.",
      },
      {
        q: "أين يقع المركز؟",
        a: "يقع مركز سول الطبي في منارات لوسيل، مدينة لوسيل، لوسيل، قطر (رمز Plus Code: ⁦9GPG+JXC⁩). استخدم الخريطة في هذه الصفحة للحصول على الاتجاهات.",
      },
      {
        q: "كيف أتواصل مع مركز سول الطبي؟",
        a: "اتصل على ⁦4444 6388⁩ (⁦+974 4444 6388⁩ من خارج قطر) أو أرسل رسالة واتساب إلى ⁦+974 4444 6388⁩.",
      },
      {
        q: "ماذا أتوقع في زيارتي الأولى؟",
        a: "تبدأ زيارتك الأولى بحوار حول أهدافك وأي تاريخ صحي ذي صلة، ليتمكن الفريق من التوصية بما يناسبك. الوصول قبل الموعد ببضع دقائق يمنحك وقتًا للاسترخاء.",
      },
      {
        q: "كيف أستعد لموعد الليزر؟",
        a: "اتبع التعليمات التي يقدّمها لك المركز عند الحجز. عادةً يُطلب منك حلاقة المنطقة مسبقًا، وتجنّب التسمير وإزالة الشعر بالشمع في الأسابيع السابقة. أخبر الفريق بأي أدوية أو مخاوف تتعلق ببشرتك.",
      },
      {
        q: "كيف أختار العلاج المناسب؟",
        a: "لست مضطرًا للاختيار وحدك. شارك ما تودّ تحقيقه، وسيرشدك الفريق إلى الخيارات المناسبة خلال الاستشارة.",
      },
    ],
  },
  footer: {
    line: "الجمال والعناية والثقة في لوسيل.",
    visit: "زيارتنا",
    contact: "تواصل",
    explore: "استكشف",
    language: "اللغة",
    rights: "مركز سول الطبي. جميع الحقوق محفوظة.",
    imagery: "الصور من جولة داخل مركز سول الطبي.",
    backToTop: "العودة إلى الأعلى",
    faq: "الأسئلة الشائعة",
  },
  mobileBar: { call: "اتصال", whatsapp: "واتساب", book: "احجز", label: "تواصل سريع" },
};

export const dictionaries: Record<Lang, Dictionary> = { en, ar };
