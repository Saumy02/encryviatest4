import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles } from 'lucide-react';
import SEO from '../SEO';
import { LAST_REVIEWED_DATE, buildBreadcrumbSchema } from '../../data/siteSchema';

const ConnectNow = lazy(() => import('../Home/ConnectNow'));

// Simplified animation variants for better performance
const containerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18
    }
  }
};

const textVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 20
    }
  },
  hover: {
    scale: 1.01,
    y: -3,
    boxShadow: "0 10px 30px rgba(99,102,241,0.15)"
  }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 }
  }
};

// Clean section wrapper ensuring content is always immediately visible
const AnimatedSection = ({ children, className = "" }) => (
  <section className={className}>
    {children}
  </section>
);

// Icon Components
const StrategyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"/>
    <polyline points="16,7 22,7 22,13"/>
  </svg>
);

const TeamIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const TargetIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

const FunnelIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
  </svg>
);

const seoAdsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://encryvia.com/services/seo-geo-and-ads#webpage",
      "url": "https://encryvia.com/services/seo-geo-and-ads",
      "name": "SEO, GEO and Google Ads Services | EncryVia",
      "description": "SEO services, SEO audit, GEO optimization for ChatGPT and Gemini, plus Google Ads and Meta Ads management from one digital marketing agency.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://encryvia.com/#website" },
      "about": { "@id": "https://encryvia.com/#organization" },
      "dateModified": LAST_REVIEWED_DATE,
      "breadcrumb": { "@id": "https://encryvia.com/services/seo-geo-and-ads#breadcrumb" }
    },
    buildBreadcrumbSchema("https://encryvia.com/services/seo-geo-and-ads#breadcrumb", [
      { name: "Home", url: "https://encryvia.com/" },
      { name: "Services", url: "https://encryvia.com/services" },
      { name: "SEO, GEO and Ads", url: "https://encryvia.com/services/seo-geo-and-ads" }
    ]),
    {
      "@type": "Service",
      "@id": "https://encryvia.com/services/seo-geo-and-ads#service",
      "name": "SEO, GEO and Ads",
      "serviceType": "SEO, GEO and paid advertising",
      "provider": { "@id": "https://encryvia.com/#organization" },
      "areaServed": { "@type": "Country", "name": "India" },
      "description": "SEO services, SEO audit, GEO optimization for ChatGPT and Gemini, plus Google Ads and Meta Ads management from one digital marketing agency.",
      "url": "https://encryvia.com/services/seo-geo-and-ads",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "SEO, GEO and Ads services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO services" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO audit" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "GEO optimization" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Google Ads management" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Meta Ads management" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Local SEO" } }
        ]
      }
    }
  ]
};

function SEOAds() {
  return (
    <>
      <SEO
        title="SEO, GEO and Google Ads Services | EncryVia"
        description="SEO services, SEO audit, GEO optimization for ChatGPT and Gemini, plus Google Ads and Meta Ads management from one digital marketing agency."
        keywords="SEO services, GEO optimization, Google Ads management, SEO audit services, website SEO audit, technical SEO audit, on-page SEO audit, AI search visibility audit, backlink audit, Meta Ads management, Facebook Ads services, ChatGPT optimization, AI search optimization, paid advertising services, SEO company India, technical SEO, local SEO, online marketing services, digital marketing agency"
        ogUrl="https://encryvia.com/services/seo-geo-and-ads"
        schema={seoAdsSchema}
      />

      <div className="min-h-screen text-white relative overflow-hidden bg-transparent">
        {/* Hero Section - Always directly visible */}
        <section className="flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16 text-center">
          <div className="relative z-10 max-w-5xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight break-words px-2 mb-4">
              SEO, GEO & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-pink-400">AI Ads</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
              Search discovery planned across Google rankings, GEO optimization for ChatGPT and Gemini, and multi-channel ad campaigns tied to measurable results.
            </p>
          </div>
        </section>

        {/* Main Image and Description in One Container */}
        <AnimatedSection className="py-12 md:py-16 px-4 sm:px-6 lg:px-8" delay={0.15}>
          <motion.div
            className="max-w-7xl mx-auto"
            variants={containerVariants}
          >
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Main Image - Left Side */}
              <motion.div
                className="w-full lg:w-1/2 flex justify-center"
                variants={imageVariants}
                whileHover={{ scale: 1.01 }}
              >
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-3 shadow-2xl w-full aspect-[16/9] flex items-center justify-center overflow-hidden border border-gray-700/50">
                  <img
                    src="/image/SEO_page/Content_Ads.webp"
                    alt="Team collaborating on digital marketing strategies"
                    className="w-full h-full object-cover rounded-2xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://placehold.co/1200x675/4F46E5/ffffff?text=SEO+%26+Ads";
                    }}
                  />
                </div>
              </motion.div>

              {/* Description - Right Side */}
              <motion.div
                className="w-full lg:w-1/2 space-y-6 text-center lg:text-left"
                variants={containerVariants}
              >
                <motion.h3
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white"
                  variants={textVariants}
                >
                  We Focus on <span className="text-blue-400">Growth</span>, Not <span className="text-blue-400">Traffic</span>
                </motion.h3>
                <motion.p
                  className="text-base sm:text-lg lg:text-xl leading-8 text-gray-300"
                  variants={textVariants}
                >
                  Clicks matter less than conversions. We build SEO campaigns and ad programs designed to make people take action, starting with what your audience already searches for. As a digital marketing agency and SEO company in India, we measure success by leads, calls and sales.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Four Feature Blocks */}
        <AnimatedSection className="py-16 md:py-20 px-4 sm:px-6 lg:px-8" delay={0.2}>
          <motion.div
            className="max-w-7xl mx-auto space-y-10 md:space-y-14"
            variants={containerVariants}
          >
            {/* Cards Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8"
              variants={containerVariants}
            >
              {[
                {
                  icon: <StrategyIcon />,
                  title: "Strategy to Scale",
                  description: "We handle the full journey: technical fixes, keyword strategy, optimized content, ad funnels and measurable results. Every piece connects, because isolated tactics rarely move results."
                },
                {
                  icon: <TeamIcon />,
                  title: "Team of Thinkers and Executors",
                  description: "Our specialists cover crawling and indexing through CPC optimization and multi-channel campaign management. We run ads, write content and scale performance as one team."
                },
                {
                  icon: <TargetIcon />,
                  title: "Platform-Neutral, Performance-Focused",
                  description: "We choose the right channels, not the familiar ones. Whether it is organic search, Google Ads or Facebook retargeting, we tailor campaigns to buyer behavior, not trends."
                },
                {
                  icon: <FunnelIcon />,
                  title: "Built Into Your Funnel",
                  description: "We work with your site structure, analytics, CRM and email flows. We optimize for outcomes such as form fills, sales, calls and leads, not impressions alone."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/15 rounded-2xl p-6 md:p-8 shadow-xl hover:border-white/30 transition-colors duration-300 group"
                  variants={cardVariants}
                  whileHover="hover"
                >
                  <div className="text-blue-400 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    <div className="p-3 bg-blue-500/20 rounded-xl">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold text-white mb-4 text-center group-hover:text-indigo-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-7 text-center">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatedSection>

        {/* Service Detail Sections */}
        <div className="space-y-16 sm:space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-2 sm:pb-4">
          {[
            {
              slug: "seo-services",
              badge: "ORGANIC VISIBILITY",
              title: "SEO Services",
              image: "/image/SEO_page/Easy-to-Read.webp",
              imageAlt: "SEO Services",
              description: "We target keywords which convert into paying customers and skip vanity metrics. Our SEO services range from deep technical SEO audits and on-page optimization to link building with quality sources. We build search visibility step by step, and we do not guarantee positions.",
              listTitle: "Core SEO Capabilities:",
              items: [
                "Full technical SEO audits, crawl and indexing fixes and Core Web Vitals improvements",
                "High-intent keyword research based on buyer search behavior",
                "On-page content optimization, title tags and schema markup",
                "Quality link building and entity trust signals"
              ],
              reverse: false
            },
            {
              slug: "seo-audit",
              badge: "DIAGNOSTIC & ACTION PLAN",
              title: "SEO Audit",
              image: "/image/SEO_page/SEO_GEO.webp",
              imageAlt: "Website SEO Audit & AI Search Visibility Audit",
              description: "An SEO audit shows why your site ranks where it does and what to fix first. Our SEO audit services cover technical SEO, on-page content, internal links, backlinks and search intent. We rank every issue by impact and effort, then give you a plain-language report and a prioritized action plan. We also check how AI tools read your site. This adds an AI search visibility audit to the standard website SEO audit. An audit alone does not guarantee rankings. It tells you where the gains are.",
              listTitle: "SEO Audit Scope:",
              items: [
                "Technical SEO audit: crawling, indexing, site speed, mobile layout and Core Web Vitals",
                "On-page SEO audit: titles, headings, content depth, schema markup and keyword targeting",
                "Content gap analysis against pages ranking for your target terms",
                "Backlink audit: link quality, risky links and new link opportunities",
                "AI search visibility audit: crawler access, entity clarity and brand mentions in AI tools",
                "Prioritized action plan with owners and timelines"
              ],
              reverse: true
            },
            {
              slug: "geo-generative-engine-optimization",
              badge: "AI ENGINE DISCOVERY",
              title: "GEO (Generative Engine Optimization)",
              image: "/image/SEO_page/Search_Generative.webp",
              imageAlt: "Generative Engine Optimization (GEO)",
              description: "Search is shifting toward conversational AI answers. Our GEO optimization, also called ChatGPT optimization or AI search optimization, makes your brand clear and citable for ChatGPT, Perplexity, Claude and Google Gemini. No one controls an AI answer. We test real buyer questions, track whether you appear and adjust your content over time.",
              listTitle: "GEO Strategies:",
              items: [
                "Semantic entity optimization so AI systems understand who you are and what you offer",
                "Brand mention and citation mapping across ChatGPT, Gemini and Claude",
                "Conversational query targeting and answer-ready content structure",
                "Defense for zero-click search and landing funnels for AI-referred visitors"
              ],
              reverse: false
            },
            {
              slug: "meta-and-google-ads",
              badge: "HIGH-ROI PAID ACQUISITION",
              title: "Meta & Google Ads",
              image: "/image/SEO_page/Content_Ads.webp",
              imageAlt: "Meta & Google Ads Management",
              description: "Stop spending budget on clicks which do not convert. Our Google Ads management and Meta Ads management cover Google Search, Performance Max, Instagram and Facebook campaigns, with conversion-focused landing pages and precise retargeting. These paid advertising services include Facebook Ads services from setup to reporting.",
              listTitle: "Paid Ad Features:",
              items: [
                "Google Search, Shopping and Display campaigns for high-intent buyers",
                "Meta (Facebook and Instagram) full-funnel creative and retargeting",
                "Conversion-focused landing page design and A/B testing",
                "ROAS tracking and budget optimization based on live campaign data"
              ],
              reverse: true
            },
            {
              slug: "local-seo",
              badge: "GEO-TARGETED DOMINANCE",
              title: "Local SEO",
              image: "/image/SEO_page/SEO_GEO.webp",
              imageAlt: "Local SEO & Map Pack Optimization",
              description: "Reach customers in your area when they search nearby. Our local SEO covers your Google Business Profile, map pack visibility, geo-targeted landing pages and regional citations, to improve how you appear when nearby clients look for your services.",
              listTitle: "Local SEO Deliverables:",
              items: [
                "Google Business Profile (GBP) optimization",
                "Google Maps visibility and local proximity signals",
                "Consistent NAP (Name, Address, Phone) citation management",
                "Geo-specific landing pages and a review request process"
              ],
              reverse: false
            }
          ].map((section, index) => (
            <AnimatedSection
              key={index}
              delay={0.15 + index * 0.08}
            >
              <div className="relative">
                <div
                  className={`flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-14 ${
                    section.reverse ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image Column (Balanced 5/12 width) */}
                  <motion.div
                    className="w-full lg:w-5/12 flex justify-center"
                    variants={imageVariants}
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="relative w-full max-w-md lg:max-w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl sm:rounded-3xl blur-xl -z-10" />
                      <div className="rounded-2xl sm:rounded-3xl border border-purple-400/30 overflow-hidden aspect-[4/3] sm:aspect-square bg-gray-900/40">
                        <img
                          src={section.image}
                          alt={section.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x600/4F46E5/ffffff?text=SEO+%26+Ads";
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Content Column (Balanced 7/12 width) */}
                  <motion.div
                    className="w-full lg:w-7/12 space-y-6 text-left"
                    variants={containerVariants}
                  >
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight">
                      {section.title}
                    </h2>

                    <motion.p
                      className="text-base sm:text-lg leading-relaxed text-gray-300"
                      variants={textVariants}
                    >
                      {section.description}
                    </motion.p>

                    {section.listTitle && section.items && section.items.length > 0 && (
                      <motion.div
                        className="bg-white/[0.03] hover:bg-white/[0.05] backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/15 hover:border-[rgba(168,85,247,0.5)] space-y-3.5 shadow-xl transition-all duration-300"
                        variants={itemVariants}
                      >
                        <h4 className="text-base sm:text-lg font-bold text-[rgb(168,85,247)] flex items-center gap-2">
                          <Sparkles size={18} className="text-purple-400" />
                          <span>{section.listTitle}</span>
                        </h4>
                        <ul className="space-y-2.5 sm:space-y-3">
                          {section.items.map((item, i) => (
                            <motion.li
                              key={i}
                              className="flex items-start gap-3 text-gray-300 text-xs sm:text-sm md:text-base leading-snug"
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              viewport={{ once: true }}
                            >
                              <div className="w-2 h-2 bg-[rgb(168,85,247)] rounded-full mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom Compact Connect Now Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-1 sm:mt-2 lg:mt-3 mb-4 sm:mb-6 lg:mb-8">
          <Suspense fallback={null}>
            <ConnectNow
              compact
              headingPrefix="Let's Plan "
              headingHighlight="Your Growth"
              headingSuffix=""
              description="Tell us your goals. We will review your search presence, your visibility in AI tools and your ad accounts, then suggest a first step. Our online marketing services fit startups, SMEs and enterprises."
              badges={["Initial Consultation", "Responsive Support", "Custom Solutions"]}
            />
          </Suspense>
        </div>
      </div>
    </>
  );
}

export default SEOAds;
