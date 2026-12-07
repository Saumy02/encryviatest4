import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ShieldCheck, Award, GraduationCap, Building2, CheckCircle2, Handshake, Sparkles, ArrowRight, Users, Layers, TrendingUp, Sliders, GitMerge, FileText, Bot, Check, Lightbulb, LayoutGrid, Cpu } from "lucide-react";
import SEO from "../components/SEO";
import {
  ORGANIZATION_SCHEMA,
  LAST_REVIEWED_DATE,
  buildBreadcrumbSchema
} from "../data/siteSchema";

import WhyTrustUsCards from "../components/Home/WhyTrustUsCards";
import TimelineSection from "../components/Home/TimelineSection";
import ManagementTeam from "../components/AboutUs/ManagementTeam";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.08, delayChildren: 0.04, duration: 0.4, ease: "easeOut" } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 18 } },
};

const textVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// Data for sections
const aboutSections = [
  {
    title: "Development, Security and Marketing Under One Roof",
    image: "/image/About_US/Holistic.webp",
    imageAlt: "Development, Security, and Marketing Approach",
    description:
      "Managing several vendors costs time. Briefs get repeated, priorities compete and gaps open between teams. EncryVia brings web development, security and AI-powered marketing into one plan so each supports the others. Security earns visitor trust. Site architecture supports SEO and GEO performance. AI optimization prepares your content for how people increasingly search.",
    listTitle: "What One Partner Changes",
    items: [
      "Seamless Integration: All services follow one plan instead of running in parallel.",
      "Unified Strategy: One set of goals, so priorities do not compete.",
      "Single Contact: One team means faster decisions.",
      "Cross-Optimization: Each service strengthens the others. A fast, well-structured build helps rankings, and secure pages protect visitor trust.",
      "Complete Coverage: Build, protection and growth handled together, with less coordination work for you.",
    ],
    reverse: false,
  },
  {
    title: "Transparent Processes and Measurable Outcomes",
    image: "/image/About_US/Transparent.webp",
    imageAlt: "Development Process",
    description:
      "You know what to expect at each stage. Every project starts with clear expectations and defined metrics. You then receive regular updates in plain business language. They cover development, security, SEO and conversions, so you make growth decisions with real numbers.",
    listTitle: "Project Transparency and Accountability",
    items: [
      "Milestone-Driven Progress: Clear deliverables with agreed timelines.",
      "Project Dashboards: Status and performance metrics in one place.",
      "Business-Focused Analytics: Technical data translated into return on investment.",
      "Budget Transparency: Itemized costs, agreed in writing before work starts.",
      "Measurable Outcomes: Targets set at the start and reported against throughout.",
    ],
    reverse: true,
  },
  {
    title: "Flexible Packages Built to Scale With Your Business",
    image: "/image/About_US/Flexible Packages That Scale With Your Business.webp",
    imageAlt: "Flexible Packages That Scale With Your Business",
    description:
      "Start small and add services as you grow. Our packages are modular, from security basics for a startup to enterprise-grade protection. Add services when you need them and change direction when your market shifts. We aim to keep contracts light and avoid vendor lock-in.",
    listTitle: "Scalable Solutions",
    items: [
      "Modular Services: Add or change services without disrupting what already runs.",
      "Growth-Stage Fit: Strategy sized for your stage, from first launch to enterprise scale.",
      "Flexible Engagement: Project, retainer or a mix of both.",
      "No Vendor Lock-In: You keep the freedom to scale or change direction.",
      "Forward Planning: Strategy built for fast growth and new technology.",
    ],
    reverse: false,
  },
  {
    title: "Future-Ready with Generative Engine Optimization (GEO)",
    image: "/image/About_US/Future-Ready.webp",
    imageAlt: "Future-Ready with Generative Engine Optimization (GEO)",
    description:
      "Search is changing. Some buyers now ask ChatGPT, Gemini and other AI assistants for recommendations before they open Google. EncryVia's GEO work makes your content clear and easy for those tools to read and cite. No one controls an AI answer, so we measure your presence and adjust over time.",
    listTitle: "How We Approach GEO",
    items: [
      "AI-Ready Content: Written and structured so AI platforms understand it.",
      "Early Authority: Many businesses have not started GEO yet. Starting early gives you time to build authority.",
      "Conversational Queries: Content shaped around the natural-language questions people ask AI assistants.",
      "Multi-Platform Coverage: Content prepared for ChatGPT, Gemini, Claude, Perplexity and other assistants.",
      "Integrated SEO and GEO: Traditional search and AI optimization planned together.",
    ],
    reverse: true,
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION_SCHEMA,
    {
      "@type": "AboutPage",
      "@id": "https://encryvia.com/about-us#webpage",
      "url": "https://encryvia.com/about-us",
      "name": "About Us | EncryVia Integrated Digital Solutions",
      "description": "EncryVia is an integrated digital agency in Gurugram, India. One in-house team handles web development, cybersecurity and SEO/GEO marketing.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://encryvia.com/#website"
      },
      "about": {
        "@id": "https://encryvia.com/#organization"
      },
      "dateModified": LAST_REVIEWED_DATE,
      "breadcrumb": {
        "@id": "https://encryvia.com/about-us#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://encryvia.com/#organization"
      }
    },
    buildBreadcrumbSchema("https://encryvia.com/about-us#breadcrumb", [
      { name: "Home", url: "https://encryvia.com/" },
      { name: "About Us", url: "https://encryvia.com/about-us" }
    ])
  ]
};

const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section ref={ref} className={className}>
      <motion.div
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 15 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay } },
        }}
      >
        {children}
      </motion.div>
    </section>
  );
};

function OurTeam() {
  return (
    <>
      <SEO
        title="About Us | EncryVia Integrated Digital Solutions"
        description="EncryVia is an integrated digital agency in Gurugram, India. One in-house team handles web development, cybersecurity and SEO/GEO marketing."
        keywords="digital transformation services, full-stack digital agency, integrated digital agency, web development and cybersecurity company, SEO and GEO agency India, GEO optimization, AI search marketing, digital marketing agency, website security"
        ogUrl="https://encryvia.com/about-us"
        schema={aboutSchema}
      />

      <div className="min-h-screen bg-transparent text-white pt-10 sm:pt-14 pb-16 overflow-x-clip font-sans max-w-full">
        
        {/* Page Hero Header */}
        <AnimatedSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 sm:mb-20">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight break-words px-2">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-pink-400">EncryVia</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
            EncryVia is an integrated digital agency. One agile team handles web engineering, cybersecurity auditing and AI search marketing.
          </p>
        </AnimatedSection>

        {/* 1. WHY ENCRYVIA - WHY BUSINESSES CHOOSE US FOR GROWTH */}
        <AnimatedSection className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <WhyTrustUsCards />
          </div>
        </AnimatedSection>

        {/* 2. WHAT WE DELIVER & VISION / MISSION */}
        <AnimatedSection className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                What we deliver
              </h2>
            </div>

            {/* 2-Column Delivery Points Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
              {/* Left Column */}
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <Users className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">In-house team:</strong> SEO analysts, full-stack developers and cybersecurity engineers work together. No outsourcing and no hand-offs between companies.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <Layers className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">Hands-on experience:</strong> Work across SaaS platforms, e-commerce stores and enterprise software systems.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">Data-driven strategy:</strong> Plans tied to measurable return on investment, not vanity metrics.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">Built for your size:</strong> Secure, scalable digital solutions for startups, SMBs and enterprise teams.
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">Flexible strategy:</strong> Plans scale as your business grows. We build for long-term durability and avoid quick fixes.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <GitMerge className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">One integrated team:</strong> Web development, cybersecurity and digital marketing work as one. No silos.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <FileText className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">Transparent reporting:</strong> Clear communication and reporting at every project stage.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 text-indigo-400 mt-1 shadow-inner">
                    <Bot className="w-5 h-5" />
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    <strong className="text-white">GEO expertise:</strong> Generative Engine Optimization to improve how ChatGPT, Perplexity and Google AI Overviews understand and cite your business.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-4">
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/15 hover:border-purple-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 text-center space-y-4"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-pink-400 font-extrabold">vision</span>
                </h3>
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                  Help businesses of every size compete in traditional search and in AI-powered discovery. We engineer our solutions for security, speed and long-term growth.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/15 hover:border-purple-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 text-center space-y-4"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-pink-400 font-extrabold">mission</span>
                </h3>
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                  Build, secure and grow your business through in-house web development, cybersecurity and SEO/GEO marketing. We engineer for visibility across Google rankings and AI assistant answers.
                </p>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        {/* 3. ABOUT MAIN CONTENT SECTIONS (TRANSPARENT CONTAINERS) */}
        <div className="space-y-16 sm:space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {aboutSections.map((section, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="relative">
                <div className={`flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-14 ${section.reverse ? "lg:flex-row-reverse" : ""}`}>
                  
                  {/* Image Column (Balanced 5/12 width) */}
                  <motion.div 
                    className="w-full lg:w-5/12 flex justify-center" 
                    variants={imageVariants} 
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="relative w-full max-w-md lg:max-w-full rounded-2xl overflow-hidden shadow-2xl">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl blur-xl -z-10" />
                      <div className="rounded-2xl border border-purple-400/30 overflow-hidden aspect-[4/3] sm:aspect-square">
                        <img
                          src={section.image}
                          alt={section.imageAlt}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x600/4F46E5/ffffff?text=About+EncryVia";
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

                    <motion.p className="text-base sm:text-lg leading-relaxed text-gray-300" variants={textVariants}>
                      {section.description}
                    </motion.p>

                    {section.listTitle && section.items.length > 0 && (
                      <motion.div className="bg-white/[0.03] hover:bg-white/[0.05] backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/15 hover:border-[rgba(168,85,247,0.5)] space-y-3 shadow-xl transition-all duration-300" variants={itemVariants}>
                        <h4 className="text-base sm:text-lg font-bold text-[rgb(168,85,247)] flex items-center gap-2">
                          <Sparkles size={16} className="text-purple-400" />
                          <span>{section.listTitle}</span>
                        </h4>
                        <ul className="space-y-2.5">
                          {section.items.map((item, i) => (
                            <motion.li
                              key={i}
                              className="flex items-start gap-3 text-gray-300 text-xs sm:text-sm"
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              viewport={{ once: true }}
                            >
                              <div className="w-2 h-2 bg-purple-400 rounded-full mt-1.5 flex-shrink-0" />
                              <span className="leading-snug">{item}</span>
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

        {/* EXTRAORDINARY DIGITAL PRODUCTS */}
        <AnimatedSection className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Digital Products Built to Perform
              </h2>
              <p className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto mt-3 leading-relaxed">
                We play to our strengths. We design, build and ship digital products for growing businesses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/15 hover:border-indigo-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Vision-Driven
                    </h3>
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    We build digital assets to grow your company. Every plan, line of code and campaign helps you simplify, secure and scale.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/15 hover:border-indigo-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                      <LayoutGrid className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Problem-Solving Focus
                    </h3>
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    Technology should solve problems, not add them. We offer clear, secure solutions and well-planned campaigns so your business performs, stays protected and grows.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/15 hover:border-indigo-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Human + Data
                    </h3>
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    We pair data with human-centered creativity. From cybersecurity threat analysis to marketing tied to return on investment, we build solutions designed to do the job well for your business.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/15 hover:border-indigo-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                      <Handshake className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Partnership Tone
                    </h3>
                  </div>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    EncryVia works as an extension of your team. We build sites, protect networks and run marketing to move you forward. We stay transparent and proactive, and we measure ourselves by your success.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        {/* MANAGEMENT & LEADERSHIP TEAM */}
        <AnimatedSection>
          <ManagementTeam />
        </AnimatedSection>

        {/* 3. OUR JOURNEY TIMELINE */}
        <AnimatedSection className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <TimelineSection />
          </div>
        </AnimatedSection>

      </div>
    </>
  );
}

export default OurTeam;
