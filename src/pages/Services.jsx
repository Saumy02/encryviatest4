// src/pages/Services.jsx
import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  ExternalLink 
} from 'lucide-react';
import SEO from '../components/SEO';
import { LAST_REVIEWED_DATE, buildBreadcrumbSchema } from '../data/siteSchema';

const ConnectNow = lazy(() => import('../components/Home/ConnectNow'));

const servicesData = [
  {
    id: 'web-development',
    number: '01',
    title: 'Web & App Development',
    badge: 'Engineering & Architecture',
    tagline: 'Scalable Platforms With Clean Design and Fast Performance',
    description:
      'We engineer fast, responsive and secure digital products. Our custom website development and web app development cover SaaS dashboards, tailored e-commerce development, mobile apps, AI chatbot development and website code review, including WordPress development and Shopify store development. Every build is tested for performance and security, then aimed at your business goals.',
    features: [
      'Custom full-stack web applications and SaaS dashboards',
      'Native and cross-platform mobile apps for iOS and Android',
      'AI chatbot development for support, lead capture and conversational assistants',
      'Website code review for quality, performance and security',
      'Fast React and Next.js architecture, including Jamstack builds',
      'REST and GraphQL APIs designed for reliability under load',
      'UI/UX design systems and Core Web Vitals optimization',
    ],
    imageUrl: '/image/Web_dev/WEB_Development.webp',
    imageAlt: 'Web & App Development at EncryVia',
    link: '/services/web-and-app-development',
    ctaText: 'Explore Web & App Development',
    accentColor: 'from-blue-500 via-indigo-500 to-purple-500',
    cardBorder: 'border-blue-500/30 hover:border-blue-400/60',
    icon: Code2,
  },
  {
    id: 'cybersecurity',
    number: '02',
    title: 'Cybersecurity & Auditing',
    badge: 'Offensive Security & VAPT',
    tagline: 'Cybersecurity Built In, Not Bolted On',
    description:
      'Protect your data, digital assets and brand trust. Our cybersecurity services include penetration testing (VAPT), cyber security audits, regular vulnerability assessments and OWASP Top 10 audits. We aim to find weaknesses before attackers do.',
    features: [
      'Vulnerability assessment and penetration testing (VAPT)',
      'OWASP Top 10 web application and API security audits',
      'Cloud security and server hardening',
      'Source code review and secure coding guidance',
      'Executive summaries and detailed technical remediation reports',
    ],
    imageUrl: '/image/CyberSecurity/Security.webp',
    imageAlt: 'Cybersecurity and WAPT Audits at EncryVia',
    link: '/services/cybersecurity',
    ctaText: 'Explore Cybersecurity',
    accentColor: 'from-purple-500 via-fuchsia-500 to-indigo-500',
    cardBorder: 'border-purple-500/30 hover:border-purple-400/60',
    icon: ShieldCheck,
  },
  {
    id: 'seo-geo-ads',
    number: '03',
    title: 'SEO, GEO & AI-Powered Ads',
    badge: 'Next-Gen Search & AI Discovery',
    tagline: 'Visible on Google and in AI Answers',
    description:
      'Search keeps changing. Some buyers now ask ChatGPT and Perplexity before they use Google. As a digital marketing agency, we combine technical SEO services, data-driven paid advertising services and Generative Engine Optimization (GEO), so you appear in traditional results and are ready for AI answers. No one controls what an AI tool says. We measure your presence and adjust over time.',
    features: [
      'GEO optimization for ChatGPT and Perplexity',
      'SEO audit, plus technical, on-page and semantic entity SEO',
      'Google Ads management and multi-channel PPC, including Meta Ads management and Facebook Ads services',
      'Landing page and funnel optimization',
      'Brand authority built for AI-era and zero-click search',
    ],
    imageUrl: '/image/SEO_page/SEO_GEO.webp',
    imageAlt: 'SEO, GEO and AI-Powered Ads at EncryVia',
    link: '/services/seo-geo-and-ads',
    ctaText: 'Explore SEO, GEO & Ads',
    accentColor: 'from-pink-500 via-purple-500 to-indigo-500',
    cardBorder: 'border-pink-500/30 hover:border-pink-400/60',
    icon: TrendingUp,
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://encryvia.com/services#webpage",
      "url": "https://encryvia.com/services",
      "name": "Our Services | Web, Cybersecurity, SEO and GEO | EncryVia",
      "description": "Web and app development, cybersecurity services and SEO, GEO and ads from one team. Explore EncryVia services for startups, SMEs and enterprises.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://encryvia.com/#website" },
      "about": { "@id": "https://encryvia.com/#organization" },
      "dateModified": LAST_REVIEWED_DATE,
      "breadcrumb": { "@id": "https://encryvia.com/services#breadcrumb" },
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Web and App Development",
            "url": "https://encryvia.com/services/web-and-app-development"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Cybersecurity and Auditing",
            "url": "https://encryvia.com/services/cybersecurity"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "SEO, GEO and Ads",
            "url": "https://encryvia.com/services/seo-geo-and-ads"
          }
        ]
      }
    },
    buildBreadcrumbSchema("https://encryvia.com/services#breadcrumb", [
      { name: "Home", url: "https://encryvia.com/" },
      { name: "Services", url: "https://encryvia.com/services" }
    ])
  ]
};

const Services = () => {
  return (
    <>
      <SEO 
        title="Our Services | Web, Cybersecurity, SEO and GEO | EncryVia"
        description="Web and app development, cybersecurity services and SEO, GEO and ads from one team. Explore EncryVia services for startups, SMEs and enterprises."
        keywords="web development company India, cybersecurity services, digital marketing agency, SEO audit, website code review, cybersecurity audit services, AI chatbot development, custom website development, e-commerce development, penetration testing, cyber security audit, website security, cloud security, SEO services, GEO optimization, ChatGPT optimization, Google Ads management, Meta Ads management, Facebook Ads services, paid advertising services, online marketing services, digital transformation services"
        ogUrl="https://encryvia.com/services"
        schema={servicesSchema}
      />

      <div className="min-h-screen relative pt-10 sm:pt-14 pb-20 text-white font-sans overflow-x-hidden w-full max-w-full bg-transparent">
        {/* Ambient Purple / Indigo Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-purple-600/15 blur-[140px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-[45%] -left-32 w-[400px] h-[400px] bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-40 -right-32 w-[400px] h-[400px] bg-purple-700/10 blur-[130px] rounded-full pointer-events-none -z-10" />

        {/* Page Hero Header */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight md:whitespace-nowrap px-2"
          >
            Specialized <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-pink-400">Services</span> Built For Growth
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2"
          >
            EncryVia brings web and mobile engineering, proactive cybersecurity auditing and AI search optimization under one roof. As a web development company in India and a digital marketing agency, we plan all three together.
          </motion.p>
        </div>

        {/* Services Showcase List */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 1;
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-3xl bg-white/[0.03] border ${service.cardBorder} backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-2xl transition-all duration-300 overflow-hidden group`}
              >
                {/* Subtle Card Background Glow */}
                <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl ${service.accentColor} opacity-5 blur-3xl pointer-events-none rounded-full transition-opacity duration-500 group-hover:opacity-15`} />

                <div className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 ${
                  isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}>
                  
                  {/* Service Visual Preview */}
                  <div className="lg:w-1/2 w-full flex justify-center items-center">
                    <Link
                      to={service.link}
                      aria-label={`View details for ${service.title}`}
                      className="relative block w-full overflow-hidden rounded-2xl group/img"
                    >
                      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/40 via-indigo-600/30 to-pink-600/40 rounded-2xl blur-md opacity-30 group-hover/img:opacity-70 transition duration-500 pointer-events-none" />
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] w-full bg-purple-950/20">
                        <img
                          src={service.imageUrl}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover transform group-hover/img:scale-105 transition-transform duration-700 ease-out"
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/800x600/1e1035/ffffff?text=' + encodeURIComponent(service.title);
                          }}
                        />
                        {/* Hover Overlay with View Prompt */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-600/90 text-white font-semibold text-sm shadow-xl transform translate-y-2 group-hover/img:translate-y-0 transition-transform duration-300">
                            Explore Service <ArrowRight size={16} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Service Text & Features Details */}
                  <div className="lg:w-1/2 w-full space-y-5 text-left">
                    {/* Service Title */}
                    <Link to={service.link} className="block group/title">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight group-hover/title:text-transparent group-hover/title:bg-clip-text group-hover/title:bg-gradient-to-r group-hover/title:from-purple-300 group-hover/title:via-indigo-200 group-hover/title:to-pink-300 transition-all duration-300">
                        {service.title}
                      </h2>
                    </Link>

                    {/* Tagline / Hook */}
                    <p className="text-sm sm:text-base font-medium text-purple-300/90 italic">
                      "{service.tagline}"
                    </p>

                    {/* Short Description */}
                    <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Key Highlights / Features */}
                    <div className="pt-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                        Key Capabilities:
                      </p>
                      <ul className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-gray-300">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 size={16} className="text-purple-400 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Primary Link Button to Service Page */}
                    <div className="pt-3">
                      <Link
                        to={service.link}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                      >
                        <span>{service.ctaText}</span>
                        <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>

                </div>
              </motion.article>
            );
          })}

          {/* Bottom Connect / Contact Banner */}
          <div className="mt-12 sm:mt-16">
            <Suspense fallback={null}>
              <ConnectNow
                compact
                headingPrefix="Let's Build Your "
                headingHighlight="Digital Growth"
                headingSuffix=" Plan"
                description="Tell us about your goals. We will review your website, security and search presence, then suggest a first step. Whether you need full digital transformation services or one targeted fix, we are ready to talk."
                badges={["Initial Consultation", "Responsive Support", "Custom Solutions"]}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
