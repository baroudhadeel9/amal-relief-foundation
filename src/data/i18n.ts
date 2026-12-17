import type { Locale } from "./types";

export const NAV_LINKS = [
  { key: "home", sectionId: "home", path: "#home", label: { en: "Home", ar: "الرئيسية" } },
  { key: "about", sectionId: "about", path: "#about", label: { en: "About", ar: "من نحن" } },
  { key: "our-work", sectionId: "our-work", path: "#our-work", label: { en: "Initiatives", ar: "المبادرات" } },
  { key: "impact", sectionId: "impact", path: "#impact", label: { en: "Impact", ar: "الأثر" } },
  { key: "updates", sectionId: "updates", path: "#updates", label: { en: "Updates", ar: "التحديثات" } },
  { key: "get-involved", sectionId: "get-involved", path: "#get-involved", label: { en: "Donate", ar: "تبرع وشارك" } },
  { key: "contact", sectionId: "contact", path: "#contact", label: { en: "Contact", ar: "تواصل" } },
] as const;

export const UI_STRINGS = {
  skipToContent: {
    en: "Skip to main content",
    ar: "تخطي إلى المحتوى الرئيسي",
  },
  menuOpen: {
    en: "Menu",
    ar: "القائمة",
  },
  menuClose: {
    en: "Close navigation menu",
    ar: "إغلاق قائمة التنقل",
  },
  primaryNavLabel: {
    en: "Primary",
    ar: "التنقل الرئيسي",
  },
  footerNavLabel: {
    en: "Footer",
    ar: "روابط التذييل",
  },
  switchLanguageLabel: {
    en: "العربية",
    ar: "English",
  },
  switchLanguageAria: {
    en: "Switch language to Arabic",
    ar: "التبديل إلى اللغة الإنجليزية",
  },
  donateButton: {
    en: "Donate",
    ar: "تبرع الآن",
  },
  learnMore: {
    en: "View Initiative",
    ar: "تفاصيل المبادرة",
  },
  readMore: {
    en: "Read Full Dispatch",
    ar: "اقرأ التفاصيل كاملة",
  },
  backToWork: {
    en: "Back to Our Work",
    ar: "العودة إلى أعمالنا",
  },
  backToUpdates: {
    en: "Back to Updates & Events",
    ar: "العودة إلى التحديثات والفعاليات",
  },
  externalZeffyNote: {
    en: "Opens official Zeffy donation portal",
    ar: "يفتح بوابة التبرع الرسمية عبر Zeffy",
  },
  contactForm: {
    heading: {
      en: "Get In Touch",
      ar: "تواصل معنا",
    },
    intro: {
      en: "Have a question or want to get involved? Whether you'd like to donate, volunteer, host a fundraiser or partner with us, we'd love to hear from you.",
      ar: "هل لديكم استفسار أو ترغبون في المشاركة؟ سواء كنتم تودون التبرع، أو التطوع، أو استضافة فعالية لجمع التبرعات، أو الشراكة معنا، يسعدنا تواصلكم.",
    },
    nameLabel: {
      en: "Full Name",
      ar: "الاسم الكامل",
    },
    namePlaceholder: {
      en: "Your name",
      ar: "أدخل اسمك",
    },
    emailLabel: {
      en: "Email Address",
      ar: "البريد الإلكتروني",
    },
    emailPlaceholder: {
      en: "you@example.com",
      ar: "you@example.com",
    },
    topicLabel: {
      en: "How would you like to connect?",
      ar: "كيف تود التواصل معنا؟",
    },
    topics: [
      { value: "general", label: { en: "General Question", ar: "استفسار عام" } },
      { value: "donate", label: { en: "Donation Inquiry", ar: "استفسار عن التبرع" } },
      { value: "volunteer", label: { en: "Volunteer Interest", ar: "الرغبة في التطوع" } },
      { value: "fundraiser", label: { en: "Host a Fundraiser", ar: "استضافة فعالية لجمع التبرعات" } },
      { value: "partner", label: { en: "Partnership", ar: "شراكة وتعاون" } },
    ],
    messageLabel: {
      en: "Message",
      ar: "الرسالة",
    },
    messagePlaceholder: {
      en: "Share how you would like to connect or support Amal Relief and Renewal Foundation...",
      ar: "شاركنا رسالتك أو كيف ترغب في دعم مؤسسة أمل للإغاثة والتجديد...",
    },
    submit: {
      en: "Send Message",
      ar: "إرسال الرسالة",
    },
    sending: {
      en: "Sending...",
      ar: "جارٍ الإرسال...",
    },
    validationEmail: {
      en: "Please enter a valid email address.",
      ar: "يرجى إدخال بريد إلكتروني صحيح.",
    },
    validationMessage: {
      en: "Please enter your message (at least 10 characters).",
      ar: "يرجى كتابة رسالتك (10 أحرف على الأقل).",
    },
    successTitle: {
      en: "Thank you for your inquiry",
      ar: "شكراً لتواصلكم معنا",
    },
    successText: {
      en: "Your message was delivered to Amal Relief and Renewal Foundation. We will get back to you within 48 hours.",
      ar: "تم استلام رسالتكم بنجاح لدى مؤسسة أمل للإغاثة والتجديد، وسنرد عليكم خلال 48 ساعة.",
    },
    notConfiguredTitle: {
      en: "Direct email delivery not configured in this preview environment",
      ar: "خدمة الإرسال البريدي الفوري غير مفعّلة في بيئة المعاينة المحلية",
    },
    notConfiguredText: {
      en: "To guarantee authenticity, this form never shows a fake confirmation without real delivery. Send your message immediately using your email application below, or configure RESEND_API_KEY / FORMSPREE_ENDPOINT in .env.local for server-side delivery.",
      ar: "حرصاً على المصداقية، لا يعرض هذا النموذج رسالة نجاح وهمية دون إرسال فعلي. يمكنكم إرسال رسالتكم فوراً عبر تطبيق البريد الإلكتروني أدناه، أو تفعيل متغيرات البريد في الخادم عند النشر.",
    },
    openEmailClient: {
      en: "Send via Your Email App",
      ar: "أرسل عبر تطبيق البريد الإلكتروني",
    },
    networkErrorText: {
      en: "We could not reach the submission service. Please email mayadah@amal-relief-and-renewal-foundation.com directly.",
      ar: "تعذر الوصول إلى خدمة الإرسال. يرجى مراسلة البريد mayadah@amal-relief-and-renewal-foundation.com مباشرة.",
    },
  },
  footer: {
    einDisclosure: {
      en: "Amal Relief and Renewal Foundation is a 501(c)(3) nonprofit organization (EIN 39-5151536). Donations are tax-deductible to the fullest extent permitted by law.",
      ar: "مؤسسة أمل للإغاثة والتجديد منظمة غير ربحية مسجلة بموجب 501(c)(3) (الرقم الضريبي EIN 39-5151536). التبرعات معفاة من الضرائب بالقدر الذي يسمح به القانون.",
    },
    copyright: {
      en: "Copyright © 2026 Amal Relief and Renewal Foundation — All Rights Reserved.",
      ar: "حقوق النشر © 2026 مؤسسة أمل للإغاثة والتجديد — جميع الحقوق محفوظة.",
    },
    exploreHeading: {
      en: "Foundation",
      ar: "المؤسسة",
    },
    initiativesHeading: {
      en: "Initiatives",
      ar: "المبادرات",
    },
    governanceHeading: {
      en: "Governance & Contact",
      ar: "الحوكمة والتواصل",
    },
    privacy: {
      en: "Privacy Policy",
      ar: "سياسة الخصوصية",
    },
    legal: {
      en: "Legal & Transparency",
      ar: "الإشعار القانوني والشفافية",
    },
  },
} as const;

export function getSwitchLocalePath(pathname: string, targetLocale: Locale): string {
  if (!pathname) return `/${targetLocale}`;
  const clean = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  return `/${targetLocale}${clean}`;
}
