// SEO Configuration for Arab Stream
export const SEO_CONFIG = {
  site: {
    name: "عرب ستريم",
    nameEn: "Arab Stream",
    url: "https://arabstream.store",
    description: "استمتع بآلاف القنوات المباشرة والأفلام والمسلسلات العربية بجودة عالية. تجربة مجانية ليوم كامل بدون الحاجة إلى بطاقة ائتمان.",
    image: "https://arabstream.store/og-image.png",
    language: "ar",
    locale: "ar_AE",
  },

  pages: {
    home: {
      title: "عرب ستريم - أفضل خدمة IPTV عربية | قنوات مباشرة وأفلام وتسلسلات",
      description: "استمتع بآلاف القنوات المباشرة والأفلام والمسلسلات العربية بجودة عالية. تجربة مجانية ليوم كامل بدون الحاجة إلى بطاقة ائتمان. اشترك الآن وشاهد كل محتواك المفضل!",
      keywords: "IPTV عربي, قنوات مباشرة, أفلام عربية, مسلسلات, بث مباشر, خدمة بث",
    },
    freeTrial: {
      title: "تجربة مجانية ليوم كامل - عرب ستريم | IPTV عربي",
      description: "احصل على تجربة مجانية ليوم كامل من عرب ستريم. لا حاجة إلى بطاقة ائتمان. شاهد آلاف القنوات والأفلام والمسلسلات الآن!",
      keywords: "تجربة مجانية, IPTV, قنوات مباشرة, أفلام",
    },
    setupGuide: {
      title: "كيفية التشغيل - عرب ستريم | شرح التثبيت على جميع الأجهزة",
      description: "اتبع الخطوات البسيطة لتثبيت عرب ستريم على جهازك. ندعم iPhone, Android, Windows, Mac, Smart TV والمزيد. شرح تفصيلي لكل جهاز.",
      keywords: "كيفية التشغيل, التثبيت, IPTV, Smart TV, iPhone, Android",
    },
  },

  keywords: {
    main: [
      "IPTV عربي",
      "قنوات مباشرة",
      "أفلام عربية",
      "مسلسلات",
      "بث مباشر",
      "خدمة بث",
      "كرة قدم مباشرة",
      "محتوى عربي",
      "تسلسل عربي",
      "دراما عربية",
    ],
    features: [
      "جودة عالية",
      "بدون إعلانات",
      "تطبيق متعدد الأجهزة",
      "تجربة مجانية",
      "إلغاء في أي وقت",
      "دعم عملاء 24/7",
    ],
  },

  socialMedia: {
    facebook: "https://www.facebook.com/arabstream",
    twitter: "https://www.twitter.com/arabstream",
    instagram: "https://www.instagram.com/arabstream",
    website: "https://arabstream.store",
    whatsapp: "+20-XXX-XXX-XXXX",
  },

  contact: {
    email: "support@arabstream.com",
    phone: "+20-XXX-XXX-XXXX",
  },

  analytics: {
    googleId: "G-XXXXXXXXXX",
    matomoId: "1", // If using Matomo
  },
};

// Helper function to generate meta tags
export const generateMetaTags = (
  title: string,
  description: string,
  keywords?: string,
  image?: string
) => ({
  title,
  description,
  keywords: keywords || SEO_CONFIG.keywords.main.join(", "),
  image: image || SEO_CONFIG.site.image,
  url: SEO_CONFIG.site.url,
});

// Helper function for structured data
export const generateStructuredData = (type: "Organization" | "Service" | "WebPage", data: any) => {
  const baseContext = {
    "@context": "https://schema.org",
    "@type": type,
  };
  return { ...baseContext, ...data };
};
