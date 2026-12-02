import React, { ReactNode, useState, useMemo, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { LucideIcon, ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import SEOHead from './SEOHead';
import { FadeInSection } from './AnimatedPrimitives';

const ThreeHeroConstellation = lazy(() => import('./three/ThreeHeroConstellation'));
const ThreeWaveBanner = lazy(() => import('./three/ThreeWaveBanner'));

export interface SEOFeatureStep {
  step: string;
  title: string;
  desc: string;
}

export interface SEOFeatureCapability {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface SEOFaqItem {
  q: string;
  a: string;
}

export interface SEOFeatureLayoutProps {
  title: string;
  metaDescription: string;
  canonicalPath: string;
  jsonLd: Record<string, any>;

  badgeText: string;
  h1: string;
  heroDescription: string;
  ctaLabel: string;
  onCtaClick: () => Promise<void> | void;
  isCtaLoading?: boolean;

  sampleVisual: ReactNode;

  howItWorksTitle?: string;
  howItWorksSubtitle?: string;
  howItWorks: SEOFeatureStep[];

  capabilitiesTitle?: string;
  capabilitiesSubtitle?: string;
  capabilities: SEOFeatureCapability[];

  extraContent?: ReactNode;

  faqTitle?: string;
  faqSubtitle?: string;
  faqItems: SEOFaqItem[];

  finalCtaTitle: string;
  finalCtaDesc: string;
  finalCtaLabel: string;
}

const ALL_FEATURES = [
  { code: "01", name: "Resume Analyzer", path: "/resume-analyzer", desc: "ATS compatibility & keyword gap diagnostic." },
  { code: "02", name: "Resume Editor", path: "/resume-editor", desc: "Clean single-column ATS builder with bullet refinement." },
  { code: "03", name: "Job Finder", path: "/job-finder", desc: "Live job discovery ranked against your skills." },
  { code: "04", name: "Application Tracker", path: "/job-tracker", desc: "Organize applications across pipeline stages." },
  { code: "05", name: "Career Roadmap", path: "/career-advisor", desc: "Personalized skill roadmaps and milestone learning." },
  { code: "06", name: "Interview Lab", path: "/interview-lab", desc: "Practice mock interview questions with STAR feedback." },
];

export default function SEOFeatureLayout({
  title,
  metaDescription,
  canonicalPath,
  jsonLd,
  badgeText,
  h1,
  heroDescription,
  ctaLabel,
  onCtaClick,
  isCtaLoading = false,
  sampleVisual,
  howItWorksTitle = "How It Works",
  howItWorksSubtitle = "A structured workflow to elevate your preparation.",
  howItWorks,
  capabilitiesTitle = "System Capabilities",
  capabilitiesSubtitle = "Built with clarity for every stage of your search.",
  capabilities,
  extraContent,
  faqTitle = "Frequently Asked Questions",
  faqSubtitle = "Answers to common questions about this tool.",
  faqItems,
  finalCtaTitle,
  finalCtaDesc,
  finalCtaLabel
}: SEOFeatureLayoutProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const otherFeatures = ALL_FEATURES.filter(f => f.path !== canonicalPath);

  // Build comprehensive rich-snippet JSON-LD @graph (SoftwareApplication + BreadcrumbList + HowTo + FAQPage)
  const enrichedJsonLd = useMemo(() => {
    const cleanCanonical = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `https://www.aihireflow.in${cleanCanonical}`;

    const baseSoftware = {
      "@type": "SoftwareApplication",
      "@id": `${canonicalUrl}#software`,
      "name": jsonLd?.name || `AI HireFlow ${h1}`,
      "url": canonicalUrl,
      "applicationCategory": jsonLd?.applicationCategory || "BusinessApplication",
      "operatingSystem": "Web",
      "screenshot": "https://www.aihireflow.in/og-image.png",
      "description": jsonLd?.description || metaDescription,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "description": "Free to start with 150 daily renewing AI credits."
      },
      "publisher": {
        "@id": "https://www.aihireflow.in/#organization"
      }
    };

    const graph: Record<string, any>[] = [
      {
        "@type": "Organization",
        "@id": "https://www.aihireflow.in/#organization",
        "name": "AI HireFlow",
        "url": "https://www.aihireflow.in/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.aihireflow.in/favicon.png",
          "width": 192,
          "height": 192
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.aihireflow.in/#website",
        "url": "https://www.aihireflow.in/",
        "name": "AI HireFlow",
        "publisher": { "@id": "https://www.aihireflow.in/#organization" }
      },
      baseSoftware,
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.aihireflow.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": h1,
            "item": canonicalUrl
          }
        ]
      }
    ];

    if (howItWorks && howItWorks.length > 0) {
      graph.push({
        "@type": "HowTo",
        "@id": `${canonicalUrl}#howto`,
        "name": howItWorksTitle,
        "description": howItWorksSubtitle,
        "step": howItWorks.map((s, idx) => ({
          "@type": "HowToStep",
          "position": idx + 1,
          "name": s.title,
          "text": s.desc
        }))
      });
    }

    if (faqItems && faqItems.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": faqItems.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a
          }
        }))
      });
    }

    return {
      "@context": "https://schema.org",
      "@graph": graph
    };
  }, [canonicalPath, jsonLd, h1, metaDescription, howItWorks, howItWorksTitle, howItWorksSubtitle, faqItems]);

  return (
    <div className="flex flex-col bg-[var(--hf-bg)] text-[var(--hf-text)] selection:bg-[var(--hf-cta)] selection:text-white min-h-screen">
      <SEOHead 
        title={title}
        description={metaDescription}
        canonicalPath={canonicalPath}
        ogImageAlt={`${h1} — AI HireFlow`}
        jsonLd={enrichedJsonLd}
      />

      {/* 1. Editorial Hero Section */}
      <section className="relative pt-26 sm:pt-34 pb-18 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask"
          aria-hidden="true"
        />
        <div className="hf-ambient-orb" aria-hidden="true" />
        <Suspense fallback={null}>
          <ThreeHeroConstellation className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[460px] opacity-45" />
        </Suspense>

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Semantic Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
            <ol className="inline-flex items-center gap-1.5 font-sans text-xs text-[var(--hf-text-muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--hf-cta)] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-[var(--hf-text)] font-medium">
                {h1}
              </li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[var(--hf-surface)]/80 backdrop-blur-md border border-[var(--hf-border)] rounded-full shadow-2xs mb-5">
              <span className="w-2 h-2 rounded-full bg-[var(--hf-cta)] inline-block" />
              <span className="font-sans text-xs font-medium text-[var(--hf-text-secondary)]">
                {badgeText}
              </span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl tracking-tight text-[var(--hf-text)] leading-[1.08] mb-5">
              {h1}
            </h1>

            <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
              {heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <button
                type="button"
                onClick={onCtaClick}
                disabled={isCtaLoading}
                className="hf-btn-primary min-h-[48px] px-7 w-full sm:w-auto gap-2 rounded-full disabled:opacity-60 cursor-pointer"
              >
                <span>{isCtaLoading ? 'Opening...' : ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#how-it-works"
                className="hf-btn-secondary min-h-[48px] px-6 w-full sm:w-auto rounded-full"
              >
                How it works
              </a>
            </div>
          </motion.div>

          {/* Clean Framed Window Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-[var(--hf-shadow-ink-lg)] rounded-2xl overflow-hidden"
          >
            <div className="px-4 sm:px-5 py-3 bg-[var(--hf-surface-secondary)]/55 border-b border-[var(--hf-border)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--hf-border-hover)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--hf-border-hover)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--hf-border-hover)]" />
                </div>
                <span className="font-sans text-xs font-medium text-[var(--hf-text-secondary)]">
                  {badgeText}
                </span>
              </div>
              <span className="hf-badge hf-badge-cta">
                Live preview
              </span>
            </div>
            <div className="p-3 sm:p-5 bg-[var(--hf-bg)]/35">
              {sampleVisual}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Open Numbered Editorial Timeline (No Uniform Box Row) */}
      {howItWorks && howItWorks.length > 0 && (
        <section id="how-it-works" className="py-22 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
          <div className="max-w-6xl mx-auto">
            <FadeInSection className="max-w-2xl mb-14">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
                Workflow
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-[var(--hf-text)]">
                {howItWorksTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] mt-2.5 leading-relaxed">
                {howItWorksSubtitle}
              </p>
            </FadeInSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {howItWorks.map((item, idx) => (
                <FadeInSection key={idx} delay={idx * 0.06}>
                  <div className="pt-5 border-t border-[var(--hf-border)] space-y-3 h-full">
                    <span className="font-mono text-xs font-semibold text-[var(--hf-cta)] block">
                      {item.step}
                    </span>
                    <h3 className="font-sans text-lg font-semibold text-[var(--hf-text)] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Capabilities — Unified Hairline Architectural Ledger */}
      {capabilities && capabilities.length > 0 && (
        <section className="py-22 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] bg-[var(--hf-surface)]/45">
          <div className="max-w-6xl mx-auto">
            <FadeInSection className="max-w-2xl mb-12">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
                Key capabilities
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-[var(--hf-text)]">
                {capabilitiesTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] mt-2.5 leading-relaxed">
                {capabilitiesSubtitle}
              </p>
            </FadeInSection>

            <FadeInSection>
              <div className="rounded-2xl border border-[var(--hf-border)] bg-[var(--hf-surface)] shadow-[var(--hf-shadow-ink)] overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--hf-border)]">
                {capabilities.map((cap, idx) => {
                  const IconComponent = cap.icon;
                  return (
                    <div key={idx} className="p-6 sm:p-8 space-y-3.5">
                      <div className="w-10 h-10 bg-[var(--hf-surface-secondary)] rounded-xl text-[var(--hf-cta)] flex items-center justify-center">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h3 className="font-sans text-lg font-semibold text-[var(--hf-text)] tracking-tight">
                        {cap.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </FadeInSection>
          </div>
        </section>
      )}

      {/* 4. Extra Page-Specific Content */}
      {extraContent}

      {/* 5. Connected Tools — Clean Hairline Directory (Zero Robotic MODULE // Boxes) */}
      <section className="py-18 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-6xl mx-auto">
          <FadeInSection className="mb-8">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-1.5">
              Connected workspace
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl tracking-tight text-[var(--hf-text)]">
              Continue across AI HireFlow
            </h2>
          </FadeInSection>

          <FadeInSection>
            <div className="rounded-2xl border border-[var(--hf-border)] bg-[var(--hf-surface)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hf-border)]">
              {otherFeatures.map((feat) => (
                <Link
                  key={feat.path}
                  to={feat.path}
                  className="group p-5 flex flex-col justify-between gap-4 hover:bg-[var(--hf-surface-secondary)]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-[11px] text-[var(--hf-text-muted)]">
                        {feat.code}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-cta)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="font-sans text-sm font-semibold text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors mb-1">
                      {feat.name}
                    </h3>
                    <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 6. Open Hairline FAQ Accordion */}
      {faqItems && faqItems.length > 0 && (
        <section className="py-22 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] bg-[var(--hf-surface)]/40">
          <div className="max-w-3xl mx-auto">
            <FadeInSection className="mb-10">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
                Common questions
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-[var(--hf-text)]">
                {faqTitle}
              </h2>
              <p className="text-sm text-[var(--hf-text-secondary)] mt-2 leading-relaxed">
                {faqSubtitle}
              </p>
            </FadeInSection>

            <FadeInSection>
              <div className="divide-y divide-[var(--hf-border)] border-y border-[var(--hf-border)]">
                {faqItems.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="py-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        aria-expanded={isOpen}
                      >
                        <span className="font-sans text-base sm:text-[17px] font-semibold text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors">
                          {faq.q}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-[var(--hf-text-secondary)] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[var(--hf-cta)]' : ''}`} />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-5 text-sm text-[var(--hf-text-secondary)] leading-relaxed max-w-2xl">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeInSection>
          </div>
        </section>
      )}

      {/* 7. Final Conversion CTA */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask"
          aria-hidden="true"
        />
        <div className="hf-ambient-orb" aria-hidden="true" />
        <Suspense fallback={null}>
          <ThreeWaveBanner className="absolute inset-x-0 bottom-0 h-[320px] opacity-80" />
        </Suspense>
        <FadeInSection className="relative z-10 max-w-2xl mx-auto space-y-5">
          <h2 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-[var(--hf-text)]">
            {finalCtaTitle}
          </h2>
          <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] leading-relaxed max-w-lg mx-auto">
            {finalCtaDesc}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCtaClick}
              disabled={isCtaLoading}
              className="hf-btn-primary min-h-[48px] px-7 w-full sm:w-auto gap-2 rounded-full cursor-pointer disabled:opacity-60"
            >
              <span>{isCtaLoading ? 'Opening...' : finalCtaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/"
              className="hf-btn-secondary min-h-[48px] px-6 w-full sm:w-auto rounded-full"
            >
              Back to overview
            </Link>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
