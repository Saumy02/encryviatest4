// Shared JSON-LD schema builders matching EncryVia_All_Pages_SEO_EEAT_Schema.docx

export const ORGANIZATION_SCHEMA = {
  "@type": "ProfessionalService",
  "@id": "https://encryvia.com/#organization",
  "name": "EncryVia",
  "url": "https://encryvia.com",
  "logo": "https://encryvia.com/image/encryvia-logo.webp",
  "image": "https://encryvia.com/image/encryvia-logo-3d.png",
  "slogan": "Build. Secure. Grow.",
  "description": "EncryVia is a full-stack digital agency in Gurugram, India, providing web and app development, cybersecurity services, and SEO, GEO and paid advertising.",
  "email": "info@encryvia.com",
  "telephone": "+91-8796051145",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "39/B Dwarka Expressway, Royal Oak International School, New Palam Vihar Phase 1",
    "addressLocality": "Gurugram",
    "addressRegion": "Haryana",
    "postalCode": "122017",
    "addressCountry": "IN"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "sales",
      "email": "sales@encryvia.com",
      "telephone": "+91-8796051145",
      "areaServed": "IN"
    },
    {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "email": "info@encryvia.com",
      "telephone": "+91-6390215426",
      "areaServed": "IN"
    }
  ],
  "sameAs": [
    "https://x.com/encryvia",
    "https://github.com/EncryVia",
    "https://in.pinterest.com/encryvia/"
  ],
  "knowsAbout": [
    "Web development",
    "Mobile app development",
    "AI chatbot development",
    "Website code review",
    "SEO audit",
    "Cybersecurity",
    "Penetration testing",
    "Search engine optimization",
    "Generative engine optimization",
    "Google Ads",
    "Meta Ads"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Web and App Development",
        "url": "https://encryvia.com/services/web-and-app-development"
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Cybersecurity and Auditing",
        "url": "https://encryvia.com/services/cybersecurity"
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "SEO, GEO and Ads",
        "url": "https://encryvia.com/services/seo-geo-and-ads"
      }
    }
  ]
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": "https://encryvia.com/#website",
  "url": "https://encryvia.com",
  "name": "EncryVia",
  "inLanguage": "en-IN",
  "publisher": {
    "@id": "https://encryvia.com/#organization"
  }
};

export const LAST_REVIEWED_DATE = "2026-12-06";

export function buildBreadcrumbSchema(id, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function buildFaqSchema(id, faqs) {
  return {
    "@type": "FAQPage",
    "@id": id,
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q || faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a || faq.answer
      }
    }))
  };
}
