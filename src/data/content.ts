import type { GalleryPhoto, Locale, ProjectItem, UpdateItem } from "./types";

export const SITE_META = {
  brandName: {
    en: "Amal Relief and Renewal Foundation",
    ar: "مؤسسة أمل للإغاثة والتجديد",
  },
  shortName: {
    en: "Amal Foundation",
    ar: "مؤسسة أمل",
  },
  ein: "39-5151536",
  legalStatus: {
    en: "U.S.-registered 501(c)(3) Public Charity Nonprofit",
    ar: "مؤسسة خيرية عامة غير ربحية مسجلة في الولايات المتحدة بموجب المادة 501(c)(3)",
  },
  founder: {
    en: "Mayadah N. Fseisi",
    ar: "ميادة ن. فسيّسي",
  },
  founderRole: {
    en: "Founder & Director",
    ar: "المؤسِّسة والمديرة",
  },
  location: {
    en: "Alexandria, Virginia",
    ar: "الإسكندرية، فرجينيا",
  },
  focusArea: {
    en: "Humanitarian relief for families in Gaza",
    ar: "الإغاثة الإنسانية للأسر في غزة",
  },
  emails: {
    primary: "mayadah@amal-relief-and-renewal-foundation.com",
    general: "contact@amal-relief-and-renewal-foundation.com",
  },
  social: {
    instagram:
      "https://www.instagram.com/amal_relief_and_renewal?igsh=MTlhbnp2M3ZrNTRocg==",
    instagramHandle: "@amal_relief_and_renewal",
  },
  donationLinks: {
    general:
      "https://www.zeffy.com/en-US/organizations/amal-relief-and-renewal-foundation",
    projectSarsour: "https://www.zeffy.com/en-US/donation-form/project-sarsour-2",
    gazaEducationHub:
      "https://www.zeffy.com/en-US/donation-form/gaza-education-hub",
    zaitonaChampions:
      "https://www.zeffy.com/en-US/donation-form/gaza-champions",
    bazaarFundraiser:
      "https://www.zeffy.com/en-US/donation-form/support-families-in-gaza-bazaar-fundraiser",
  },
  officialSite: "https://amal-relief-and-renewal-foundation.com/",
} as const;

export const HOME_CONTENT = {
  hero: {
    eyebrow: {
      en: "501(c)(3) Public Charity · EIN 39-5151536 · Alexandria, Virginia",
      ar: "مؤسسة خيرية عامة 501(c)(3) · الرقم الضريبي 39-5151536 · الإسكندرية، فرجينيا",
    },
    headline: {
      en: "Direct Relief for Families in Gaza",
      ar: "إغاثة مباشرة للأسر في غزة",
    },
    subheadline: {
      en: "A grassroots 501(c)(3) delivering food, water, shelter, education and hope, with dignity and transparency.",
      ar: "مؤسسة شعبية مسجلة ضمن 501(c)(3) توصل الغذاء والماء والمأوى والتعليم والأمل، بكرامة وشفافية.",
    },
    primaryCta: {
      en: "Donate to Amal",
      ar: "تبرع لمؤسسة أمل",
    },
    secondaryCta: {
      en: "Explore Our Work",
      ar: "استكشف أعمالنا",
    },
    heroFieldCaption: {
      en: "On-the-ground relief presence in Gaza — Ramadan and family relief operations.",
      ar: "حضور إغاثي ميداني في غزة — عمليات الإغاثة الرمضانية ودعم الأسر.",
    },
    videoHighlightTitle: {
      en: "Ramadan Food Parcel Distribution",
      ar: "توزيع الطرود الغذائية في رمضان",
    },
    videoHighlightMeta: {
      en: "Field Video Dispatch · March 7, 2026",
      ar: "توثيق ميداني مصوّر · 7 مارس 2026",
    },
    watchVideo: {
      en: "Watch Field Dispatch",
      ar: "شاهد التوثيق الميداني",
    },
  },
  missionSection: {
    eyebrow: {
      en: "Our Mission",
      ar: "رسالتنا",
    },
    headline: {
      en: "Stewarding grassroots solidarity with structure, dignity, and transparency.",
      ar: "رعاية التضامن المجتمعي بهيكلية مسؤولة وكرامة وشفافية.",
    },
    statement: {
      en: "Amal Relief and Renewal Foundation provides direct humanitarian support to families in Gaza with dignity, transparency, and long-term commitment. Amal formalized community-led relief efforts that were already underway, so that every dollar is stewarded responsibly and reaches the families who need it most.",
      ar: "تقدم مؤسسة أمل للإغاثة والتجديد دعماً إنسانياً مباشراً للأسر في غزة بكرامة وشفافية والتزام طويل الأمد. وقد تأسست «أمل» لإضفاء الطابع المؤسسي على جهود إغاثية يقودها المجتمع كانت قائمة بالفعل، بما يضمن إدارة كل دولار بمسؤولية ووصوله إلى الأسر الأكثر احتياجاً.",
    },
    brandMeaningTitle: {
      en: "Rooted in Hope & Renewal",
      ar: "متجذرة في الأمل والتجديد",
    },
    brandMeaningText: {
      en: "Our emblem pairs the Arabic word Amal (Hope) with protective hands cradling a rooted tree—reflecting care, growth, protection, humanity, and renewal.",
      ar: "يجمع شعارنا الرسمي بين كلمة «أمل» ويدين حانيتين تحتضنان شجرة راسخة الجذور—تعبيراً عن الرعاية والنمو والحماية والإنسانية والتجديد.",
    },
  },
  verifiedFacts: {
    eyebrow: {
      en: "Verified Accountability",
      ar: "مساءلة موثقة",
    },
    title: {
      en: "Every commitment grounded in published operations.",
      ar: "التزامات واضحة مبنية على عملياتنا الموثقة.",
    },
    subtitle: {
      en: "Only verified figures and organizational commitments published by Amal Relief and Renewal Foundation are presented here.",
      ar: "تُعرض هنا فقط الأرقام والالتزامات الموثقة المنشورة رسمياً من قِبل مؤسسة أمل للإغاثة والتجديد.",
    },
    items: [
      {
        value: { en: "100%", ar: "100%" },
        label: {
          en: "Direct to Families in Project Sarsour",
          ar: "مباشرة للأسر في مشروع صرصور",
        },
        note: {
          en: "No salaries or administrative costs deducted on Project Sarsour contributions.",
          ar: "دون خصم أي رواتب أو تكاليف إدارية من تبرعات مشروع صرصور.",
        },
      },
      {
        value: { en: "10+", ar: "+10" },
        label: {
          en: "Displaced & Hardship Families",
          ar: "أُسر نازحة ومتضررة",
        },
        note: {
          en: "Supported directly through Project Sarsour facing displacement and medical emergencies.",
          ar: "تحصل على دعم مباشر عبر مشروع صرصور في مواجهة النزوح والطوارئ الطبية.",
        },
      },
      {
        value: { en: "$60/mo", ar: "60$/شهرياً" },
        label: {
          en: "Sponsors One Education Hub Seat",
          ar: "تكفل مقعداً في مركز غزة التعليمي",
        },
        note: {
          en: "Sustains reliable electricity and internet so students and freelancers keep learning and earning.",
          ar: "يوفر كهرباء وإنترنت موثوقين ليواصل الطلاب والمستقلون التعلم والعمل.",
        },
      },
      {
        value: { en: "501(c)(3)", ar: "501(c)(3)" },
        label: {
          en: "Tax-Deductible Public Charity",
          ar: "مؤسسة خيرية عامة معفاة ضريبياً",
        },
        note: {
          en: "EIN 39-5151536 · Board-governed oversight, nonpolitical and nonreligious.",
          ar: "الرقم الضريبي 39-5151536 · بإشراف مجلس إدارة، مؤسسة غير سياسية وغير دينية.",
        },
      },
    ],
  },
  ramadanActivities: {
    eyebrow: {
      en: "Humanitarian Activities",
      ar: "الأنشطة الإنسانية",
    },
    title: {
      en: "Current Priority: Ramadan Humanitarian Initiative",
      ar: "الأولوية الحالية: المبادرة الإنسانية الرمضانية",
    },
    description: {
      en: "During Ramadan, Amal’s programming focuses on meeting urgent needs while preserving dignity and choice for families. These initiatives are designed to be responsive, culturally grounded, and guided by on-the-ground realities.",
      ar: "خلال شهر رمضان، تركز برامج «أمل» على تلبية الاحتياجات العاجلة مع صون كرامة الأسر وحرية اختيارها، ضمن مبادرات تستجيب للواقع الميداني وتحترم الخصوصية الثقافية.",
    },
    pillars: [
      {
        title: {
          en: "Food Assistance & Iftar Support",
          ar: "المساعدات الغذائية ودعم الإفطار",
        },
        description: {
          en: "Providing essential food supplies and meal support for fasting families.",
          ar: "توفير الإمدادات الغذائية الأساسية ودعم وجبات الإفطار للأسر الصائمة.",
        },
      },
      {
        title: {
          en: "Zakat Distribution",
          ar: "توزيع الزكاة",
        },
        description: {
          en: "Direct financial assistance to vulnerable families, including the sick and displaced, allowing recipients flexibility to meet their most pressing needs.",
          ar: "تقديم مساعدات مالية مباشرة للأسر الأكثر هشاشة، بمن فيهم المرضى والنازحون، بما يمنح المستفيدين مرونة لتلبية احتياجاتهم الأكثر إلحاحاً.",
        },
      },
      {
        title: {
          en: "Eid Support for Children",
          ar: "كسوة العيد للأطفال",
        },
        description: {
          en: "Providing Eid clothing for children to restore a sense of dignity and normalcy during a time of prolonged hardship.",
          ar: "توفير ملابس العيد للأطفال لاستعادة شيء من الكرامة والفرح الطبيعي وسط ظروف المعاناة الممتدة.",
        },
      },
    ],
  },
  donationBanner: {
    eyebrow: {
      en: "Stand With Families in Gaza",
      ar: "قفوا مع الأسر في غزة",
    },
    title: {
      en: "Your generosity becomes direct food, shelter, and learning.",
      ar: "عطاؤكم يتحول إلى غذاء ومأوى وتعليم مباشر.",
    },
    description: {
      en: "Contributions to Amal Relief and Renewal Foundation (EIN 39-5151536) are tax-deductible to the fullest extent permitted by law and processed transparently through Zeffy.",
      ar: "التبرعات المقدمة لمؤسسة أمل للإغاثة والتجديد (EIN 39-5151536) معفاة من الضرائب بالقدر الذي يسمح به القانون، وتُدار بشفافية عبر منصة Zeffy.",
    },
    primaryCta: {
      en: "Donate via Zeffy",
      ar: "تبرع عبر Zeffy",
    },
    secondaryCta: {
      en: "Other Ways to Get Involved",
      ar: "طرق أخرى للمشاركة",
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "project-sarsour",
    name: {
      en: "Project Sarsour",
      ar: "مشروع صرصور",
    },
    shortTag: {
      en: "100% Direct-to-Family Aid",
      ar: "دعم مباشر للأسر بنسبة 100%",
    },
    summary: {
      en: "Direct support for more than ten families facing displacement, medical emergencies and hardship. 100% of donations go to the families.",
      ar: "دعم مباشر لأكثر من عشر أسر تواجه النزوح والطوارئ الطبية ومصاعب الحياة. 100% من التبرعات تصل مباشرة إلى الأسر.",
    },
    purpose: {
      en: "Providing direct financial relief to families navigating displacement, acute medical needs, and everyday survival in Gaza without overhead deductions.",
      ar: "تقديم إغاثة مالية مباشرة للأسر التي تواجه النزوح والاحتياجات الطبية الطارئة ومتطلبات البقاء اليومية في غزة دون أي خصومات إدارية.",
    },
    details: {
      en: [
        "Project Sarsour delivers direct relief for more than ten families coping with displacement, medical emergencies, and severe hardship.",
        "As documented in Amal Relief and Renewal Foundation’s Legal & Transparency Notice, Project Sarsour operates under a dedicated 100% direct-aid policy: every dollar donated goes directly to the families it supports, with zero salaries or administrative costs taken from those contributions.",
      ],
      ar: [
        "يوفر مشروع صرصور دعماً مباشراً لأكثر من عشر أسر تواجه النزوح وحالات الطوارئ الطبية والظروف المعيشية القاسية.",
        "ووفقاً لإشعار الشفافية والقانون الخاص بمؤسسة أمل للإغاثة والتجديد، يخضع مشروع صرصور لاستثناء صريح يضمن وصول 100% من التبرعات مباشرة إلى الأسر المستفيدة دون أي رواتب أو نفقات إدارية.",
      ],
    },
    verifiedHighlights: {
      en: [
        "Supports more than 10 families facing displacement and hardship",
        "Addresses urgent medical emergencies and essential family needs",
        "100% of donations go directly to supported families (no salaries or admin costs)",
      ],
      ar: [
        "يدعم أكثر من 10 أسر تواجه النزوح والشدائد",
        "يستجيب لحالات الطوارئ الطبية والاحتياجات الأسرية العاجلة",
        "100% من التبرعات تذهب مباشرة للأسر دون رواتب أو تكاليف إدارية",
      ],
    },
    transparencyNote: {
      en: "Published transparency commitment: “Donations to Project Sarsour are the exception: 100% goes directly to the families it supports, with no salaries or administrative costs.”",
      ar: "التزام الشفافية المنشور رسمياً: «التبرعات لمشروع صرصور هي الاستثناء: 100% منها تذهب مباشرة إلى الأسر التي يدعمها المشروع، دون أي رواتب أو تكاليف إدارية».",
    },
    image: {
      src: "/images/project-sarsour.jpg",
      alt: {
        en: "Project Sarsour emblem showing interlocking hands beneath a tree and above a watermelon symbol",
        ar: "شعار مشروع صرصور الذي يُظهر أيادي متشابكة تحت شجرة وفوق رمز البطيخ",
      },
      width: 800,
      height: 800,
    },
    ctaLabel: {
      en: "Donate to Project Sarsour",
      ar: "تبرع لمشروع صرصور",
    },
    donateUrl: SITE_META.donationLinks.projectSarsour,
  },
  {
    slug: "gaza-education-hub",
    name: {
      en: "Eduhubgaza",
      ar: "مركز غزة التعلمي",
    },
    shortTag: {
      en: "Learning & Livelihood Sanctuary",
      ar: "مساحة آمنة للتعلم والعمل",
    },
    summary: {
      en: "A safe space with internet and electricity where students and freelancers keep learning and earning. $60 a month sponsors one seat.",
      ar: "مساحة آمنة مزوّدة بالإنترنت والكهرباء تتيح للطلاب والمستقلين مواصلة التعلم والعمل. 60 دولاراً شهرياً تكفل مقعداً واحداً.",
    },
    purpose: {
      en: "Sustaining access to education, remote work, power, and connectivity so students and freelancers in Gaza do not lose their studies or livelihoods.",
      ar: "ضمان استمرارية الوصول إلى التعليم والعمل عن بُعد والكهرباء والإنترنت حتى لا يفقد الطلاب والمستقلون في غزة مسيرتهم الدراسية ومصدر رزقهم.",
    },
    details: {
      en: [
        "Gaza Education Hub offers a dedicated physical safe space equipped with reliable internet connectivity and electricity for university students and remote freelancers.",
        "Through Amal Relief and Renewal Foundation’s dedicated sponsorship channel, supporters can sponsor a full month of connectivity, power, and workspace access for one seat at $60 per month.",
      ],
      ar: [
        "يوفر مركز غزة التعليمي مساحة فعلية آمنة مجهزة باتصال إنترنت موثوق وكهرباء مستقرة لطلبة الجامعات والعاملين المستقلين عن بُعد.",
        "ومن خلال قناة الكفالة المخصصة لدى مؤسسة أمل للإغاثة والتجديد، يمكن للداعمين كفالة مقعد واحد لمدة شهر كامل شامل الكهرباء والإنترنت ومساحة العمل مقابل 60 دولاراً شهرياً.",
      ],
    },
    verifiedHighlights: {
      en: [
        "Equipped safe workspace with reliable electricity and internet",
        "Serves both students continuing studies and freelancers earning online",
        "$60 per month sponsors one complete seat",
      ],
      ar: [
        "مساحة عمل آمنة مجهزة بالكهرباء والإنترنت الموثوق",
        "يخدم الطلبة لمواصلة تعليمهم والمستقلين لمواصلة كسب رزقهم",
        "60 دولاراً شهرياً تكفل مقعداً دراسياً وعملياً كاملاً",
      ],
    },
    transparencyNote: {
      en: "Your $60 monthly sponsorship directly supports Gaza Education Hub access through Amal’s official Zeffy campaign.",
      ar: "كفالتكم الشهرية بقيمة 60 دولاراً تدعم مباشرة تشغيل مقاعد مركز غزة التعليمي عبر حملة مؤسسة أمل الرسمية على Zeffy.",
    },
    image: {
      src: "/images/gaza-education-hub.jpg",
      alt: {
        en: "Students and women working on laptops with headsets inside Gaza Education Hub workspace",
        ar: "طالبات ومشاركات يعملن على أجهزة الحاسوب المحمولة داخل مساحة مركز غزة التعليمي",
      },
      width: 800,
      height: 800,
    },
    ctaLabel: {
      en: "Sponsor a Seat ($60/mo)",
      ar: "اكفل مقعداً (60$ شهرياً)",
    },
    donateUrl: SITE_META.donationLinks.gazaEducationHub,
    websiteUrl: "https://gazaeduhub.com",
  },
  {
    slug: "zaitona-gaza-champions",
    name: {
      en: "Zaitona x Gaza Champions",
      ar: "زيتونة × أبطال غزة",
    },
    shortTag: {
      en: "Food, Kitchens & Winter Shelter",
      ar: "الغذاء والمطبخ المجتمعي والمأوى الشتوي",
    },
    summary: {
      en: "Food parcels, a community kitchen and waterproof winter tents for displaced families in Gaza, delivered by a trusted local team.",
      ar: "طرود غذائية ومطبخ مجتمعي وخيام شتوية مقاومة للماء للأسر النازحة في غزة، تُسلَّم عبر فريق محلي موثوق.",
    },
    purpose: {
      en: "Delivering immediate food security, hot community kitchen meals, clean water distribution, and weather-resistant winter shelter to displaced camps in Gaza.",
      ar: "توفير الأمن الغذائي العاجل ووجبات المطبخ المجتمعي وتوزيع المياه الصالحة والمأوى الشتوي المقاوم للأمطار لمخيمات النازحين في غزة.",
    },
    details: {
      en: [
        "Zaitona x Gaza Champions coordinates essential emergency relief on the ground through a trusted local team working directly inside displaced communities.",
        "Program activities published by Amal Relief and Renewal Foundation cover three urgent lifelines: nourishing food parcels, an active community kitchen, and waterproof winter tents protecting displaced families from harsh seasonal weather.",
      ],
      ar: [
        "تنفذ مبادرة زيتونة × أبطال غزة أعمال إغاثة طارئة على الأرض من خلال فريق محلي موثوق يعمل مباشرة داخل تجمعات الأسر النازحة.",
        "وتشمل الأنشطة المنشورة عبر مؤسسة أمل للإغاثة والتجديد ثلاثة محاور أساسية: توزيع الطرود الغذائية، وتشغيل مطبخ مجتمعي، وتوفير خيام شتوية مقاومة للماء لحماية الأسر النازحة من قسوة الطقس.",
      ],
    },
    verifiedHighlights: {
      en: [
        "Nourishing food parcels distributed to displaced households",
        "Community kitchen preparing and serving warm meals",
        "Waterproof winter tents protecting families in displacement camps",
        "Delivered directly on the ground by a trusted local team",
      ],
      ar: [
        "توزيع طرود غذائية متكاملة على الأسر النازحة",
        "مطبخ مجتمعي لإعداد الوجبات الساخنة وتوزيعها",
        "خيام شتوية مقاومة للماء لحماية الأسر في مخيمات النزوح",
        "التنفيذ والتسليم ميدانياً عبر فريق محلي موثوق",
      ],
    },
    transparencyNote: {
      en: "Funds raised support local procurement, logistics, and direct delivery by trusted community-based partners.",
      ar: "تدعم التبرعات المشتريات المحلية والخدمات اللوجستية والتسليم المباشر عبر شركاء مجتمعيين محليين موثوقين.",
    },
    image: {
      src: "/images/zaitona-champions.jpg",
      alt: {
        en: "Local Zaitona and Gaza Champions relief team filling water containers for displaced families in Gaza",
        ar: "فريق زيتونة وأبطال غزة المحلي يعبئ عبوات المياه للأسر النازحة في مخيمات غزة",
      },
      width: 800,
      height: 800,
    },
    ctaLabel: {
      en: "Support Zaitona",
      ar: "ادعم مبادرة زيتونة",
    },
    donateUrl: SITE_META.donationLinks.zaitonaChampions,
  },
];

export const ABOUT_CONTENT = {
  eyebrow: {
    en: "About Amal Relief and Renewal Foundation",
    ar: "عن مؤسسة أمل للإغاثة والتجديد",
  },
  title: {
    en: "Support Amal Relief and Renewal Foundation's Mission",
    ar: "ادعموا رسالة مؤسسة أمل للإغاثة والتجديد",
  },
  subtitle: {
    en: "Amal Relief and Renewal Foundation — Fighting for a better world",
    ar: "مؤسسة أمل للإغاثة والتجديد — معاً من أجل عالم أكثر إنسانية",
  },
  executiveBriefTitle: {
    en: "Executive Brief",
    ar: "ملخص تعريفي",
  },
  executiveBriefItems: [
    {
      label: { en: "Founder & Director", ar: "المؤسِّسة والمديرة" },
      value: SITE_META.founder,
    },
    {
      label: { en: "Location", ar: "المقر" },
      value: SITE_META.location,
    },
    {
      label: { en: "Legal Status", ar: "الصفة القانونية" },
      value: {
        en: "501(c)(3) Public Charity (EIN 39-5151536)",
        ar: "مؤسسة خيرية عامة 501(c)(3) (EIN 39-5151536)",
      },
    },
    {
      label: { en: "Focus Area", ar: "مجال التركيز" },
      value: SITE_META.focusArea,
    },
  ],
  overviewTitle: {
    en: "Overview",
    ar: "نظرة عامة",
  },
  overviewParagraphs: {
    en: [
      "Amal Relief and Renewal Foundation is a Virginia-based nonprofit dedicated to providing direct humanitarian support to families in Gaza with dignity, transparency, and long-term commitment. Founded by a Palestinian American community organizer, Amal was created to formalize and sustain community-led relief efforts that were already underway prior to incorporation.",
      "The foundation’s work is grounded in ethical practice, cultural sensitivity, and accountability — both to donors and to the families it serves.",
    ],
    ar: [
      "مؤسسة أمل للإغاثة والتجديد هي منظمة غير ربحية مقرها ولاية فرجينيا، مكرسة لتقديم الدعم الإنساني المباشر للأسر في غزة بكرامة وشفافية والتزام طويل الأمد. أسّستها ناشطة مجتمعية فلسطينية أمريكية لإضفاء الطابع المؤسسي المستدام على جهود إغاثية يقودها المجتمع كانت قائمة بالفعل قبل التأسيس الرسمي.",
      "ويرتكز عمل المؤسسة على الممارسة الأخلاقية، ومراعاة الخصوصية الثقافية، والمساءلة الكاملة أمام المتبرعين وأمام الأسر التي نخدمها على حد سواء.",
    ],
  },
  backgroundTitle: {
    en: "Background & Rationale",
    ar: "الخلفية والدافع للتأسيس",
  },
  backgroundParagraphs: {
    en: [
      "Before establishing Amal, the founder organized and led multiple grassroots fundraising initiatives to support families in Gaza. These efforts included cultural gatherings, community events, and screenings, and supported both individual families and groups of families. All funds raised were directed to families in need.",
      "As the crisis continued and the work expanded, it became clear that a formal nonprofit structure was necessary to ensure responsible stewardship, donor confidence, and long-term sustainability. Amal Relief and Renewal Foundation was established as a thoughtful next step — not to scale rapidly, but to carry the work forward with care, structure, and integrity.",
    ],
    ar: [
      "قبل تأسيس «أمل»، نظّمت المؤسِّسة وقادت عدة مبادرات شعبية لجمع التبرعات لدعم الأسر في غزة، وشملت لقاءات ثقافية وفعاليات مجتمعية وعروضاً، ساندت أُسراً فردية ومجموعات من الأسر، مع توجيه كافة الأموال التي جُمعت إلى الأسر المحتاجة.",
      "ومع استمرار الأزمة واتساع نطاق العمل، اتضح أن وجود هيكل غير ربحي رسمي أصبح ضرورة لضمان الإدارة الرشيدة وثقة المتبرعين والاستدامة طويلة الأمد. وهكذا أُنشئت مؤسسة أمل للإغاثة والتجديد كخطوة مدروسة—ليس للتوسع المتسرع، بل لمواصلة العمل بعناية وانضباط ونزاهة.",
    ],
  },
  visionBoxTitle: {
    en: "Humanitarian Mandate & Long-Term Commitment",
    ar: "الرسالة الإنسانية والالتزام طويل الأمد",
  },
  visionBoxText: {
    en: "Amal Relief and Renewal Foundation is a nonpolitical and nonreligious organization carrying humanitarian assistance forward with care, structure, and integrity—focused on restoring dignity, sustaining education and livelihoods, and meeting urgent family needs in Gaza.",
    ar: "مؤسسة أمل للإغاثة والتجديد منظمة غير سياسية وغير دينية تواصل تقديم المساعدة الإنسانية بعناية ومنهجية ونزاهة—مركزة على صون الكرامة، ودعم التعليم وسبل العيش، وتلبية الاحتياجات العاجلة للأسر في غزة.",
  },
  principlesTitle: {
    en: "Operating Principles",
    ar: "مبادئ العمل",
  },
  principlesIntro: {
    en: "Amal Relief and Renewal Foundation operates with the following core principles:",
    ar: "تعمل مؤسسة أمل للإغاثة والتجديد وفق المبادئ الأساسية التالية:",
  },
  principles: [
    {
      title: { en: "Dignity-first aid", ar: "الإغاثة القائمة على الكرامة أولاً" },
      description: {
        en: "Assistance that respects autonomy and avoids exploitative storytelling.",
        ar: "مساعدات تحترم استقلالية المستفيدين وتنأى عن السرد الاستغلالي.",
      },
    },
    {
      title: { en: "Transparency", ar: "الشفافية" },
      description: {
        en: "Clear communication with donors about goals, methods, and use of funds.",
        ar: "تواصل واضح مع المتبرعين حول الأهداف والأساليب وأوجه صرف الأموال.",
      },
    },
    {
      title: { en: "Lean operations", ar: "عمليات رشيقة ومنضبطة" },
      description: {
        en: "Modest administrative costs to maximize program impact.",
        ar: "إبقاء النفقات الإدارية عند حدود متواضعة لتعظيم الأثر المباشر للبرامج.",
      },
    },
    {
      title: { en: "Community-rooted trust", ar: "ثقة متجذرة في المجتمع" },
      description: {
        en: "Built through consistency, accountability, and responsible engagement.",
        ar: "تُبنى عبر الاستمرارية والمساءلة والمشاركة المسؤولة.",
      },
    },
  ],
  governanceTitle: {
    en: "Governance & Oversight",
    ar: "الحوكمة والرقابة",
  },
  governanceText: {
    en: "The foundation is governed by a Board of Directors. Financial decisions, budget oversight, and internal controls are reviewed and approved at the board level. Amal is committed to maintaining strong governance practices as it grows thoughtfully and responsibly.",
    ar: "يدير المؤسسة مجلس إدارة يتولى مراجعة القرارات المالية والرقابة على الميزانية والضوابط الداخلية واعتمادها. وتلتزم «أمل» بالحفاظ على ممارسات حوكمة راسخة مع نموها المدروس والمسؤول.",
  },
  publishedGapNote: {
    en: "Transparency note: Individual Board of Directors member rosters and annual IRS Form 990 filings are not yet published on the website and can be requested by emailing mayadah@amal-relief-and-renewal-foundation.com.",
    ar: "ملاحظة شفافية: لا تُنشر حالياً قائمة أسماء أعضاء مجلس الإدارة أو الإقرارات الضريبية السنوية على الموقع، ويمكن الاستفسار عنها عبر البريد mayadah@amal-relief-and-renewal-foundation.com.",
  },
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "mohammad-gaza",
    src: "/images/mohammad-gaza.jpg",
    width: 593,
    height: 1350,
    alt: {
      en: "Amal field team member standing beside a white relief tent in Gaza wearing an Amal vest and holding the official foundation sign",
      ar: "أحد أعضاء الفريق الميداني في غزة يرتدي سترة مؤسسة أمل ويحمل شعار المؤسسة الرسمي أمام خيمة إغاثية",
    },
    caption: {
      en: "Field presence in Gaza — Amal Relief and Renewal Foundation team member beside family shelter tents.",
      ar: "الحضور الميداني في غزة — عضو فريق مؤسسة أمل للإغاثة والتجديد أمام خيام إيواء الأسر.",
    },
    dateNote: { en: "From the ground in Gaza", ar: "من الميدان في غزة" },
  },
  {
    id: "zaitona-champions-field",
    src: "/images/zaitona-champions.jpg",
    width: 800,
    height: 800,
    alt: {
      en: "Zaitona x Gaza Champions team filling drinking water containers for displaced families and children",
      ar: "فريق زيتونة × أبطال غزة أثناء تعبئة عبوات المياه للأسر والأطفال النازحين",
    },
    caption: {
      en: "Zaitona x Gaza Champions local relief team delivering water and camp support to displaced families.",
      ar: "الفريق المحلي لمبادرة زيتونة × أبطال غزة يوزع المياه والدعم في مخيمات النزوح.",
    },
    dateNote: { en: "Zaitona x Gaza Champions", ar: "زيتونة × أبطال غزة" },
  },
  {
    id: "gaza-education-hub-field",
    src: "/images/gaza-education-hub.jpg",
    width: 800,
    height: 800,
    alt: {
      en: "Students and women studying and working on laptops with headsets at Gaza Education Hub",
      ar: "طالبات يدرسن ويعملن على أجهزة الحاسوب المحمولة داخل مركز غزة التعليمي",
    },
    caption: {
      en: "Gaza Education Hub — students and freelancers using solar-powered electricity and internet.",
      ar: "مركز غزة التعليمي — طالبات ومستقلات يستفدن من الكهرباء والإنترنت لمواصلة التعلم والعمل.",
    },
    dateNote: { en: "Gaza Education Hub", ar: "مركز غزة التعليمي" },
  },
  {
    id: "gaza-coastal-camp",
    src: "/images/gaza-coastal-camp.jpg",
    width: 725,
    height: 1280,
    alt: {
      en: "Coastal displacement camp in Gaza with rows of white shelter tents along the Mediterranean shoreline",
      ar: "مخيم نزوح ساحلي في غزة يضم صفوفاً من الخيام البيضاء على امتداد الشاطئ",
    },
    caption: {
      en: "Coastal displacement tents in Gaza — documenting shelter conditions on the ground.",
      ar: "مخيمات النزوح الساحلية في غزة — توثيق أوضاع الإيواء الميدانية.",
    },
    dateNote: { en: "December 9, 2025", ar: "9 ديسمبر 2025" },
  },
  {
    id: "palestine-flags",
    src: "/images/palestine-flag.jpg",
    width: 1950,
    height: 1460,
    alt: {
      en: "Two individuals raising Palestinian flags against an overcast sky",
      ar: "شخصان يرفعان العلم الفلسطيني في السماء",
    },
    caption: {
      en: "Community solidarity and resilience preserved from Amal’s published field gallery.",
      ar: "لقطة من التضامن والصمود المجتمعي محفوظة من المعرض الميداني المنشور للمؤسسة.",
    },
    dateNote: { en: "Published Gallery", ar: "المعرض المنشور" },
  },
];

export const UPDATES_AND_EVENTS: UpdateItem[] = [
  {
    slug: "a-night-of-magic-april-2026",
    category: "event",
    categoryLabel: {
      en: "Fundraising Event",
      ar: "فعالية خيرية",
    },
    title: {
      en: "A Night of Magic: April 18, 2026",
      ar: "ليلة من السحر: 18 أبريل 2026",
    },
    dateLabel: {
      en: "April 18, 2026",
      ar: "18 أبريل 2026",
    },
    isoDate: "2026-04-18",
    summary: {
      en: "A family-friendly night of magic with Tommy Halladay, with great food and drinks, raising support for Amal's relief work in Gaza.",
      ar: "أمسية عائلية ممتعة لعروض السحر مع تومي هولاداي، برفقة الطعام والمشروبات، لدعم جهود مؤسسة أمل الإغاثية في غزة.",
    },
    body: {
      en: [
        "Published on Amal Relief and Renewal Foundation’s official Events page, “A Night of Magic” brings community members together on April 18, 2026 for a family-friendly evening featuring magician Tommy Halladay alongside great food and drinks.",
        "Proceeds and community support from the evening help sustain Amal’s direct relief initiatives for families in Gaza.",
      ],
      ar: [
        "نُشرت هذه الفعالية على صفحة الفعاليات الرسمية لمؤسسة أمل للإغاثة والتجديد، حيث تجمع أمسية «ليلة من السحر» في 18 أبريل 2026 أفراد المجتمع في فعالية عائلية يقدمها تومي هولاداي مع مأكولات ومشروبات مميزة.",
        "ويخصص ريع الأمسية لدعم برامج الإغاثة المباشرة التي تقدمها مؤسسة أمل للأسر في غزة.",
      ],
    },
    image: {
      src: "/images/night-of-magic.jpg",
      alt: {
        en: "Magician performing a card trick for Tommy Halladay's A Night of Magic fundraising preview",
        ar: "لقطة من عرض الخدع السحرية لتومي هولاداي لفعالية ليلة من السحر الخيرية",
      },
      width: 480,
      height: 270,
    },
    embed: {
      type: "youtube",
      url: "https://www.youtube.com/embed/w4wdbnMewqk?rel=0&showinfo=0&controls=1",
      title: {
        en: "Tommy Halladay Magic preview",
        ar: "عرض تعريفي لتومي هولاداي",
      },
    },
    externalUrl: {
      label: {
        en: "Support Amal Relief",
        ar: "ادعم إغاثة أمل",
      },
      href: SITE_META.donationLinks.general,
    },
  },
  {
    slug: "ramadan-humanitarian-initiative-2026",
    category: "field-update",
    categoryLabel: {
      en: "Field Video Dispatch",
      ar: "توثيق ميداني مصوّر",
    },
    title: {
      en: "Ramadan Food Parcel Distribution & Humanitarian Initiative",
      ar: "توزيع الطرود الغذائية والمبادرة الإنسانية الرمضانية",
    },
    dateLabel: {
      en: "March 7, 2026",
      ar: "7 مارس 2026",
    },
    isoDate: "2026-03-07",
    summary: {
      en: "Field video dispatch documenting Ramadan food parcel distribution in Gaza alongside Amal’s food assistance, Zakat distribution, and Eid support for children.",
      ar: "توثيق ميداني مصوّر لتوزيع الطرود الغذائية الرمضانية في غزة إلى جانب برامج الغذاء وتوزيع الزكاة وكسوة العيد للأطفال.",
    },
    body: {
      en: [
        "Uploaded by Founder & Director Mayadah Fseisi on March 7, 2026, this field video documents Ramadan food parcel distribution reaching families on the ground.",
        "Throughout Ramadan, Amal’s active programming focuses on three pillars published on our About Us page: Food Assistance & Iftar Support for fasting families, direct Zakat Distribution offering vulnerable and displaced families flexibility for urgent needs, and Eid Support for Children providing Eid clothing to restore dignity and normalcy.",
      ],
      ar: [
        "يوثّق هذا التسجيل الميداني الذي نشرته المؤسِّسة والمديرة ميادة فسيّسي في 7 مارس 2026 عملية توزيع الطرود الغذائية الرمضانية ووصولها إلى الأسر على الأرض.",
        "وخلال شهر رمضان، ترتكز برامج «أمل» على ثلاثة مسارات منشورة رسمياً: المساعدات الغذائية ودعم الإفطار للأسر الصائمة، وتوزيع الزكاة مباشرة للأسر المتعففة والنازحة والمرضى بما يتيح لهم تلبية أولوياتهم العاجلة، وكسوة العيد للأطفال لإدخال الفرح وصون الكرامة.",
      ],
    },
    image: {
      src: "/images/ramadan-distribution-poster.jpg",
      alt: {
        en: "Still frame from Amal Relief and Renewal Foundation Ramadan Food Parcel Distribution video in Gaza",
        ar: "لقطة من فيديو توزيع الطرود الغذائية الرمضانية لمؤسسة أمل في غزة",
      },
      width: 392,
      height: 698,
    },
    embed: {
      type: "vimeo",
      url: "https://player.vimeo.com/video/1171432138?title=0&byline=0&portrait=0",
      title: {
        en: "Ramadan Food Parcel Distribution field video",
        ar: "فيديو توزيع الطرود الغذائية الرمضانية",
      },
    },
    externalUrl: {
      label: {
        en: "Donate to Ramadan Relief",
        ar: "ساهم في الإغاثة الرمضانية",
      },
      href: SITE_META.donationLinks.general,
    },
  },
  {
    slug: "gaza-bazaar-fundraiser",
    category: "fundraiser",
    categoryLabel: {
      en: "Active Fundraiser",
      ar: "حملة جمع تبرعات",
    },
    title: {
      en: "Support Families in Gaza — Community Bazaar Fundraiser",
      ar: "حملة البازار المجتمعي لدعم الأسر في غزة",
    },
    dateLabel: {
      en: "Active Campaign · 2026",
      ar: "حملة نشطة · 2026",
    },
    isoDate: "2026-03-01",
    summary: {
      en: "“Stand with families in Gaza this Ramadan — Donate if you are able, share with your community, keep families in your prayers.”",
      ar: "«قفوا مع الأسر في غزة هذا رمضان — تبرعوا إن استطعتم، شاركوا الحملة مع مجتمعكم، واذكروا الأسر في دعائكم».",
    },
    body: {
      en: [
        "Featured in Amal Relief and Renewal Foundation’s Fundraising Opportunities announcement, the Support Families in Gaza Bazaar Fundraiser invites friends and community members to participate through direct contributions, community sharing, and solidarity.",
        "Donations made through the campaign’s official Zeffy page support Amal’s grassroots humanitarian aid for families in Gaza.",
      ],
      ar: [
        "تبرز حملة «دعم الأسر في غزة — البازار المجتمعي» ضمن إعلانات فرص التبرع الرسمية لمؤسسة أمل، داعيةً الأصدقاء وأفراد المجتمع إلى المساهمة عبر التبرع المباشر ومشاركة المبادرة ونشرها في محيطهم.",
        "وتُسخَّر التبرعات المقدمة عبر صفحة الحملة الرسمية على Zeffy لدعم المساعدات الإنسانية الشعبية المباشرة للأسر في غزة.",
      ],
    },
    image: {
      src: "/images/ramadan-bazaar.png",
      alt: {
        en: "Official Stand With Families in Gaza This Ramadan campaign graphic with Amal logo and QR code",
        ar: "الملصق الرسمي لحملة قفوا مع الأسر في غزة هذا رمضان مع شعار أمل ورمز الاستجابة السريعة",
      },
      width: 1080,
      height: 984,
    },
    externalUrl: {
      label: {
        en: "Open Bazaar Fundraiser on Zeffy",
        ar: "افتح حملة البازار على Zeffy",
      },
      href: SITE_META.donationLinks.bazaarFundraiser,
    },
  },
  {
    slug: "field-documentation-december-2025",
    category: "field-update",
    categoryLabel: {
      en: "Field Documentation",
      ar: "توثيق ميداني",
    },
    title: {
      en: "From the Ground in Gaza — Displacement Camp Documentation",
      ar: "من الميدان في غزة — توثيق مخيمات النزوح",
    },
    dateLabel: {
      en: "December 9, 2025",
      ar: "9 ديسمبر 2025",
    },
    isoDate: "2025-12-09",
    summary: {
      en: "Photographs published on Amal’s homepage gallery documenting coastal shelter conditions and field relief presence in Gaza.",
      ar: "صور منشورة في المعرض الميداني للمؤسسة توثق أوضاع مخيمات الإيواء الساحلية والحضور الإغاثي في غزة.",
    },
    body: {
      en: [
        "Shared in the “From the ground in Gaza” visual archive on the official website, these photographs document the scale of coastal tent displacement along Gaza’s shoreline alongside Amal’s on-the-ground relief presence.",
        "For ongoing, day-to-day updates and dispatches from local teams, follow Amal’s official Instagram channel @amal_relief_and_renewal.",
      ],
      ar: [
        "توثق هذه الصور المنشورة في قسم «من الميدان في غزة» على الموقع الرسمي واقع خيام النزوح الممتدة على ساحل غزة إلى جانب الحضور الميداني المباشر لفريق مؤسسة أمل.",
        "ولمتابعة التحديثات اليومية والميدانية المستمرة من الفرق المحلية، يمكنكم متابعة الحساب الرسمي لمؤسسة أمل على إنستغرام @amal_relief_and_renewal.",
      ],
    },
    image: {
      src: "/images/gaza-coastal-camp.jpg",
      alt: {
        en: "Dense rows of white displacement tents along the Gaza coast",
        ar: "صفوف متلاصقة من خيام النزوح البيضاء على ساحل غزة",
      },
      width: 725,
      height: 1280,
    },
    externalUrl: {
      label: {
        en: "Follow Updates on Instagram",
        ar: "تابع التحديثات على إنستغرام",
      },
      href: SITE_META.social.instagram,
    },
  },
];

export const LEGAL_TRANSPARENCY_CONTENT = {
  title: {
    en: "Legal & Transparency Notice",
    ar: "الإشعار القانوني والشفافية",
  },
  paragraphs: {
    en: [
      "Amal Relief and Renewal Foundation is a U.S.-registered 501(c)(3) nonprofit organization (EIN 39-5151536). Donations are tax-deductible to the fullest extent permitted by law.",
      "The foundation’s programs and activities are designed to provide humanitarian assistance based on identified needs, available resources, and local conditions. While Amal Relief and Renewal Foundation makes every effort to deliver aid responsibly and transparently, the timing, scope, and specific outcomes of programs may vary due to factors beyond the foundation’s control, including access limitations, security conditions, and market availability.",
      "Funds raised are used to support humanitarian relief efforts and related operational costs, which may include local procurement, transportation, logistics, administrative expenses, and program coordination. In certain circumstances, assistance may be delivered through trusted local individuals or community-based partners to ensure aid reaches intended beneficiaries efficiently and with dignity. Donations to Project Sarsour are the exception: 100% goes directly to the families it supports, with no salaries or administrative costs.",
      "Amal Relief and Renewal Foundation is a nonpolitical and nonreligious organization. References to specific communities or humanitarian contexts are made solely for the purpose of describing the foundation’s charitable work and do not represent political positions or endorsements.",
      "Information shared on this website, including images, videos, and personal accounts, is provided for informational and educational purposes only. Such content is shared with respect for the privacy and dignity of individuals and does not constitute a guarantee of future outcomes.",
      "By using this website or making a donation, visitors acknowledge and accept these terms.",
    ],
    ar: [
      "مؤسسة أمل للإغاثة والتجديد هي منظمة غير ربحية مسجلة في الولايات المتحدة بموجب المادة 501(c)(3) (الرقم الضريبي EIN 39-5151536). التبرعات معفاة من الضرائب إلى أقصى حد يسمح به القانون.",
      "تُصمَّم برامج المؤسسة وأنشطتها لتقديم المساعدات الإنسانية استناداً إلى الاحتياجات المحددة والموارد المتاحة والظروف المحلية. وبينما تبذل مؤسسة أمل للإغاثة والتجديد قصارى جهدها لإيصال المساعدات بمسؤولية وشفافية، فإن توقيت البرامج ونطاقها ونتائجها المحددة قد تتفاوت بسبب عوامل خارجة عن إرادة المؤسسة، بما في ذلك قيود الوصول والظروف الأمنية وتوفر المواد في الأسواق.",
      "تُستخدم الأموال المجمَّعة لدعم جهود الإغاثة الإنسانية والتكاليف التشغيلية ذات الصلة، والتي قد تشمل المشتريات المحلية والنقل والخدمات اللوجستية والنفقات الإدارية وتنسيق البرامج. وفي بعض الظروف، قد تُسلَّم المساعدات عبر أفراد محليين موثوقين أو شركاء مجتمعيين محليين لضمان وصول الإغاثة إلى مستحقيها بكفاءة وكرامة. وتُعد التبرعات المخصصة لمشروع صرصور الاستثناء الوحيد: إذ يذهب 100% منها مباشرةً إلى الأسر التي يدعمها دون أي رواتب أو تكاليف إدارية.",
      "مؤسسة أمل للإغاثة والتجديد منظمة غير سياسية وغير دينية. وأي إشارات إلى مجتمعات بعينها أو سياقات إنسانية ترد حصراً لغرض وصف العمل الخيري للمؤسسة، ولا تمثل مواقف أو تأييدات سياسية.",
      "تُقدَّم المعلومات المنشورة على هذا الموقع—بما فيها الصور ومقاطع الفيديو والروايات الشخصية—لأغراض إعلامية وتعليمية فقط، وتُشارك مع احترام خصوصية الأفراد وكرامتهم، ولا تشكل ضماناً لنتائج مستقبلية.",
      "باستخدام هذا الموقع أو تقديم أي تبرع، يقر الزوار بهذه الشروط ويوافقون عليها.",
    ],
  },
};

export const PRIVACY_POLICY_CONTENT = {
  title: {
    en: "Privacy Policy",
    ar: "سياسة الخصوصية",
  },
  lastUpdated: {
    en: "Last Updated: August 23, 2026",
    ar: "آخر تحديث: 23 أغسطس 2026",
  },
  intro: {
    en: 'Amal Relief and Renewal Foundation ("ARRF," "we," "our," or "us") respects the privacy of our donors, supporters, volunteers, and visitors. This Privacy Policy explains how we collect, use, protect, and share personal information provided to us through our website, fundraising campaigns, donation platforms, and communications.',
    ar: 'تحترم مؤسسة أمل للإغاثة والتجديد ("ARRF" أو "نحن") خصوصية المتبرعين والداعمين والمتطوعين والزوار. وتوضح سياسة الخصوصية هذه كيفية جمع المعلومات الشخصية المقدمة إلينا عبر موقعنا الإلكتروني أو حملات جمع التبرعات أو منصات التبرع أو مراسلاتنا، وكيفية استخدامها وحمايتها ومشاركتها.',
  },
  sections: [
    {
      heading: { en: "Information We Collect", ar: "المعلومات التي نجمعها" },
      paragraphs: {
        en: [
          "When you make a donation, contact us, sign up to receive communications, participate in an event, or otherwise interact with ARRF, we may collect information such as:",
        ],
        ar: [
          "عند تقديمك تبرعاً أو تواصلك معنا أو اشتراكك لتلقي الرسائل أو مشاركتك في فعالية أو تفاعلك مع المؤسسة بأي شكل آخر، قد نجمع معلومات تشمل:",
        ],
      },
      bullets: {
        en: [
          "Your name",
          "Email address",
          "Mailing address",
          "Telephone number",
          "Donation amount and donation history",
          "Communication preferences",
          "Information you voluntarily provide to us",
        ],
        ar: [
          "الاسم",
          "عنوان البريد الإلكتروني",
          "العنوان البريدي",
          "رقم الهاتف",
          "مبلغ التبرع وسجل التبرعات",
          "تفضيلات التواصل",
          "أي معلومات تقدمها لنا طوعاً",
        ],
      },
      afterBullets: {
        en: "When donations are made through third-party fundraising or payment platforms, those providers may also collect information necessary to process your transaction.",
        ar: "عند إجراء التبرعات عبر منصات جمع التبرعات أو الدفع التابعة لأطراف ثالثة، قد تجمع تلك الجهات أيضاً المعلومات اللازمة لإتمام معاملتك.",
      },
    },
    {
      heading: { en: "How We Use Your Information", ar: "كيف نستخدم معلوماتك" },
      paragraphs: {
        en: ["We may use personal information to:"],
        ar: ["قد نستخدم المعلومات الشخصية للأغراض التالية:"],
      },
      bullets: {
        en: [
          "Process and acknowledge donations",
          "Provide donation receipts and maintain financial records",
          "Communicate with you regarding your donation",
          "Provide updates about programs and humanitarian relief efforts",
          "Respond to questions or requests",
          "Maintain donor and supporter records",
          "Prevent fraud and protect the security of our fundraising activities",
          "Comply with applicable legal, tax, accounting, and regulatory requirements",
        ],
        ar: [
          "معالجة التبرعات وتأكيد استلامها",
          "إصدار إيصالات التبرع وحفظ السجلات المالية",
          "التواصل معك بشأن تبرعك",
          "تزويدك بتحديثات حول البرامج وجهود الإغاثة الإنسانية",
          "الرد على الاستفسارات والطلبات",
          "صيانة سجلات المتبرعين والداعمين",
          "منع الاحتيال وحماية أمن أنشطتنا التمويلية",
          "الامتثال للمتطلبات القانونية والضريبية والمحاسبية والتنظيمية المعمول بها",
        ],
      },
      afterBullets: {
        en: "We will send fundraising or promotional communications when permitted by applicable law and in accordance with your communication preferences. You may unsubscribe from these communications at any time.",
        ar: "نرسل مراسلات جمع التبرعات أو التحديثات عندما يسمح القانون المعمول به بذلك ووفقاً لتفضيلات تواصلك، ويمكنك إلغاء الاشتراك في أي وقت.",
      },
    },
    {
      heading: {
        en: "Donations and Payment Processing",
        ar: "التبرعات ومعالجة المدفوعات",
      },
      paragraphs: {
        en: [
          "ARRF uses third-party service providers, including Zeffy, Donorbox, and payment processors available through their platforms, to facilitate online donations.",
          "These providers may collect and process information necessary to complete your transaction in accordance with their own privacy policies and applicable data-protection requirements.",
          "ARRF does not directly receive or store your complete credit or debit card number when your payment information is processed through these providers.",
        ],
        ar: [
          "تستعين مؤسسة أمل بمزودي خدمات من أطراف ثالثة—بمن في ذلك Zeffy وDonorbox ومعالجو الدفع المتاحون عبر منصاتهما—لتسهيل التبرعات الإلكترونية.",
          "قد يجمع هؤلاء المزودون ويعالجون المعلومات اللازمة لإتمام معاملتك وفقاً لسياسات الخصوصية الخاصة بهم ومتطلبات حماية البيانات المعمول بها.",
          "لا تتلقى مؤسسة أمل أو تخزن مباشرةً رقم بطاقتك الائتمانية أو المصرفية الكامل عند معالجة الدفع عبر هؤلاء المزودين.",
        ],
      },
    },
    {
      heading: {
        en: "Sharing of Personal Information",
        ar: "مشاركة المعلومات الشخصية",
      },
      paragraphs: {
        en: [
          "ARRF does not sell or rent donor personal information.",
          "We may share personal information with trusted service providers when reasonably necessary to operate our organization, process donations, maintain records, communicate with supporters, provide technology services, or comply with legal obligations.",
          "We may also disclose information when required by law or when reasonably necessary to protect the rights, safety, or security of ARRF, our donors, or others.",
        ],
        ar: [
          "لا تبيع مؤسسة أمل المعلومات الشخصية للمتبرعين ولا تؤجرها بأي حال.",
          "قد نشارك المعلومات الشخصية مع مزودي خدمات موثوقين عندما يكون ذلك ضرورياً بشكل معقول لتشغيل المؤسسة أو معالجة التبرعات أو حفظ السجلات أو التواصل مع الداعمين أو توفير الخدمات التقنية أو الامتثال للالتزامات القانونية.",
          "كما قد نفصح عن المعلومات عند اقتضاء القانون ذلك أو عندما يكون الإفصاح ضرورياً بشكل معقول لحماية حقوق مؤسسة أمل أو متبرعيها أو الآخرين أو سلامتهم أو أمنهم.",
        ],
      },
    },
    {
      heading: { en: "Donor Privacy", ar: "خصوصية المتبرعين" },
      paragraphs: {
        en: [
          "We respect the confidentiality of our donors.",
          "If you choose to make your donation anonymous, we will make reasonable efforts not to publicly identify you in connection with that donation.",
          "We do not publish donor names or donation amounts without permission, except when disclosure is required by law.",
        ],
        ar: [
          "نحترم سرية متبرعينا احتراماً كاملاً.",
          "إذا اخترت أن يكون تبرعك مجهول الهوية، فسنبذل جهوداً معقولة لعدم الكشف عن هويتك علناً فيما يتعلق بذلك التبرع.",
          "لا ننشر أسماء المتبرعين أو مبالغ تبرعاتهم دون إذنهم، باستثناء الحالات التي يفرضها القانون.",
        ],
      },
    },
    {
      heading: {
        en: "Data Retention and Security",
        ar: "الاحتفاظ بالبيانات وأمنها",
      },
      paragraphs: {
        en: [
          "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected and to satisfy applicable legal, tax, accounting, recordkeeping, and regulatory obligations.",
          "We take reasonable administrative and technical measures to protect personal information. However, no method of electronic transmission or storage can be guaranteed to be completely secure.",
        ],
        ar: [
          "نحتفظ بالمعلومات الشخصية فقط للمدة اللازمة بشكل معقول للأغراض التي جُمعت من أجلها وللوفاء بالالتزامات القانونية والضريبية والمحاسبية والتنظيمية وحفظ السجلات.",
          "نتخذ تدابير إدارية وتقنية معقولة لحماية المعلومات الشخصية، غير أنه لا يمكن ضمان أمن أي وسيلة نقل أو تخزين إلكتروني بنسبة مطلقة.",
        ],
      },
    },
    {
      heading: { en: "Your Privacy Rights", ar: "حقوق الخصوصية الخاصة بك" },
      paragraphs: {
        en: [
          "Depending on where you live, you may have certain rights concerning your personal information, including the right to:",
        ],
        ar: [
          "اعتماداً على مكان إقامتك، قد تتمتع بحقوق معينة تتعلق بمعلوماتك الشخصية، وتشمل الحق في:",
        ],
      },
      bullets: {
        en: [
          "Request access to personal information we maintain about you",
          "Request correction of inaccurate information",
          "Request deletion of certain personal information, subject to legal and recordkeeping requirements",
          "Object to or request restriction of certain processing",
          "Withdraw consent when our processing is based on your consent",
          "Opt out of fundraising or promotional communications",
        ],
        ar: [
          "طلب الاطلاع على المعلومات الشخصية التي نحتفظ بها عنك",
          "طلب تصحيح أي معلومات غير دقيقة",
          "طلب حذف معلومات شخصية معينة، وفقاً للمتطلبات القانونية وحفظ السجلات",
          "الاعتراض على معالجة معينة أو طلب تقييدها",
          "سحب الموافقة عندما تستند المعالجة إلى موافقتك",
          "إلغاء الاشتراك في مراسلات التبرع أو التحديثات الترويجية",
        ],
      },
      afterBullets: {
        en: "Residents of certain jurisdictions, including the European Union, United Kingdom, and certain U.S. states, may have additional rights under applicable privacy laws.",
        ar: "وقد يتمتع المقيمون في بعض الولايات القضائية، بما فيها الاتحاد الأوروبي والمملكة المتحدة وبعض الولايات الأمريكية، بحقوق إضافية بموجب قوانين الخصوصية المعمول بها.",
      },
    },
    {
      heading: {
        en: "International Donors & Children's Privacy",
        ar: "المتبرعون الدوليون وخصوصية الأطفال",
      },
      paragraphs: {
        en: [
          "ARRF is based in the United States. If you donate or otherwise provide personal information from outside the United States, your information may be processed or stored in the United States or other countries by ARRF and the service providers we use. Where required, appropriate safeguards will be used for international transfers of personal information.",
          "Our fundraising and donation services are intended for adults and are not designed to knowingly collect personal information directly from children without appropriate authorization.",
        ],
        ar: [
          "يقع مقر مؤسسة أمل في الولايات المتحدة. وإذا تبرعت أو قدمت معلومات شخصية من خارج الولايات المتحدة، فقد تُعالج معلوماتك أو تُخزن في الولايات المتحدة أو بلدان أخرى من قِبل المؤسسة ومزودي الخدمات المتعامل معهم، مع تطبيق الضمانات المناسبة عند الاقتضاء.",
          "إن خدمات التبرع وجمع التبرعات لدينا مخصصة للبالغين وليست مصممة لجمع معلومات شخصية عن علم مباشرةً من الأطفال دون تفويض مناسب.",
        ],
      },
    },
    {
      heading: {
        en: "Third-Party Services & Policy Changes",
        ar: "خدمات الأطراف الثالثة وتحديثات السياسة",
      },
      paragraphs: {
        en: [
          "Our website, fundraising pages, or communications may contain links to third-party websites or services. Their privacy practices are governed by their own privacy policies, and ARRF is not responsible for the privacy practices of third parties.",
          'We may update this Privacy Policy periodically to reflect changes in our practices, technology, services, or legal requirements. When we make changes, we will update the "Last Updated" date at the top of this policy.',
        ],
        ar: [
          "قد يحتوي موقعنا أو صفحات جمع التبرعات أو مراسلاتنا على روابط لمواقع أو خدمات أطراف ثالثة، وتخضع ممارساتها لسياسات الخصوصية الخاصة بها، ولا تتحمل مؤسسة أمل مسؤولية ممارسات الخصوصية لتلك الأطراف.",
          "قد نحدّث سياسة الخصوصية هذه دورياً لتعكس التغييرات في ممارساتنا أو تقنياتنا أو خدماتنا أو المتطلبات القانونية، وسنحدّث تاريخ «آخر تحديث» أعلى السياسة عند إجراء أي تعديل.",
        ],
      },
    },
    {
      heading: { en: "Contact Us", ar: "تواصل معنا" },
      paragraphs: {
        en: [
          "If you have questions about this Privacy Policy, would like to exercise a privacy right, or would like us to update or delete information we maintain about you, please contact Amal Relief and Renewal Foundation at contact@amal-relief-and-renewal-foundation.com.",
        ],
        ar: [
          "إذا كانت لديكم أي استفسارات حول سياسة الخصوصية هذه، أو رغبتم في ممارسة أحد حقوق الخصوصية أو تحديث المعلومات التي نحتفظ بها عنكم أو حذفها، يُرجى مراسلة مؤسسة أمل للإغاثة والتجديد عبر البريد الإلكتروني contact@amal-relief-and-renewal-foundation.com.",
        ],
      },
    },
  ],
};

export function pickText(text: { en: string; ar: string }, locale: Locale): string {
  return text[locale];
}
