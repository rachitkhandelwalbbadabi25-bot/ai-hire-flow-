import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePlan } from '../context/PlanContext';
import { SUBSCRIPTION_PLANS } from '../constants/subscriptionPlans';
import SEOHead from '../components/SEOHead';
import {
  SpotlightCard,
  AnimatedCircularGauge,
  FadeInSection,
  BlurFade,
  AnimatedGridBeams,
  HeroCursorSpotlight
} from '../components/AnimatedPrimitives';
import {
  FileSearch,
  Target,
  Briefcase,
  FileEdit,
  Mic,
  AlertCircle,
  ChevronDown,
  Compass,
  Check,
  X,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';
import { useState, useEffect, lazy, Suspense } from 'react';

const ThreeHeroConstellation = lazy(() => import('../components/three/ThreeHeroConstellation'));

type HeroTabId = 'audit' | 'rewrite' | 'jobs' | 'pipeline';
type RoleBenchmarkId = 'frontend' | 'backend' | 'ai' | 'product';

const ROLE_BENCHMARKS: Record<RoleBenchmarkId, {
  code: string;
  label: string;
  roleTitle: string;
  overallScore: number;
  beforeBullet: string;
  afterBullet: string;
  verbTag: string;
  scopeTag: string;
  metricTag: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  pillars: { code: string; name: string; weight: string; score: number; evidence: string }[];
}> = {
  frontend: {
    code: 'Frontend',
    label: 'Frontend Engineering',
    roleTitle: 'Senior Frontend Engineer',
    overallScore: 84,
    beforeBullet: 'Worked on the customer dashboard and improved page loading performance.',
    afterBullet: 'Architected modular data-fetching in React and optimized bundle splitting, reducing p95 page load latency by 42% across 120,000 monthly active users.',
    verbTag: 'Architected',
    scopeTag: 'React data-fetching & bundle splitting',
    metricTag: '-42% p95 latency (120k MAU)',
    matchedKeywords: ['React 18', 'TypeScript', 'Next.js', 'GraphQL', 'Design Systems', 'Playwright'],
    missingKeywords: ['Core Web Vitals', 'Vite Bundle Analysis'],
    pillars: [
      { code: 'Core Technical & Skill Match', name: 'Core Technical & Skill Match', weight: '40%', score: 85, evidence: 'React, TypeScript, GraphQL, Next.js verified across 4 years.' },
      { code: 'Measurable Impact & Hard Metrics', name: 'Measurable Impact & Hard Metrics', weight: '25%', score: 75, evidence: '5 of 8 bullets include numerical latency or adoption metrics.' },
      { code: 'Role & Domain Relevance', name: 'Role & Domain Relevance', weight: '20%', score: 84, evidence: 'Shows design system ownership and code review leadership.' },
      { code: 'Structure & ATS Parsability', name: 'Structure & ATS Parsability', weight: '15%', score: 86, evidence: 'Single-column hierarchy with machine-readable date ranges.' }
    ]
  },
  backend: {
    code: 'Backend',
    label: 'Backend & Distributed',
    roleTitle: 'Senior Backend Systems Engineer',
    overallScore: 86,
    beforeBullet: 'Built payment microservices in Go and handled database queries for checkout.',
    afterBullet: 'Engineered idempotent payment settlement services in Go and tuned PostgreSQL indexing, sustaining 14,500 TPS at 99.99% availability during peak traffic.',
    verbTag: 'Engineered',
    scopeTag: 'Go microservices & PostgreSQL indexing',
    metricTag: '14,500 TPS @ 99.99% uptime',
    matchedKeywords: ['Golang', 'PostgreSQL', 'Kafka', 'Kubernetes', 'gRPC', 'Redis'],
    missingKeywords: ['OpenTelemetry Tracing', 'Chaos Testing'],
    pillars: [
      { code: 'Core Technical & Skill Match', name: 'Core Technical & Skill Match', weight: '40%', score: 88, evidence: 'Go, PostgreSQL, Kafka, and Kubernetes production architecture.' },
      { code: 'Measurable Impact & Hard Metrics', name: 'Measurable Impact & Hard Metrics', weight: '25%', score: 82, evidence: 'Clear throughput (TPS), SLA uptime, and p99 latency figures.' },
      { code: 'Role & Domain Relevance', name: 'Role & Domain Relevance', weight: '20%', score: 86, evidence: 'Led distributed schema migrations and on-call incident runbooks.' },
      { code: 'Structure & ATS Parsability', name: 'Structure & ATS Parsability', weight: '15%', score: 89, evidence: 'Clean chronological sections with zero multi-column traps.' }
    ]
  },
  ai: {
    code: 'Data & AI',
    label: 'Data & AI Engineering',
    roleTitle: 'Machine Learning & AI Engineer',
    overallScore: 84,
    beforeBullet: 'Created RAG pipelines using Python and vector databases for internal search.',
    afterBullet: 'Designed hybrid RAG retrieval pipeline with Python, Qdrant, and cross-encoder reranking, improving top-3 answer precision from 61% to 89% across 2.4M documents.',
    verbTag: 'Designed',
    scopeTag: 'Hybrid RAG + cross-encoder reranking',
    metricTag: '61% → 89% precision (2.4M docs)',
    matchedKeywords: ['Python', 'PyTorch', 'RAG Architecture', 'Vector Search', 'FastAPI', 'Eval Rubrics'],
    missingKeywords: ['vLLM Quantization', 'Triton Inference'],
    pillars: [
      { code: 'Core Technical & Skill Match', name: 'Core Technical & Skill Match', weight: '40%', score: 86, evidence: 'Python, PyTorch, retrieval pipelines, and evaluation frameworks.' },
      { code: 'Measurable Impact & Hard Metrics', name: 'Measurable Impact & Hard Metrics', weight: '25%', score: 80, evidence: 'Includes retrieval precision lift and corpus scale metrics.' },
      { code: 'Role & Domain Relevance', name: 'Role & Domain Relevance', weight: '20%', score: 83, evidence: 'End-to-end ownership from offline evaluation to production API.' },
      { code: 'Structure & ATS Parsability', name: 'Structure & ATS Parsability', weight: '15%', score: 87, evidence: 'Standardized technical skill taxonomy and section labels.' }
    ]
  },
  product: {
    code: 'Product',
    label: 'Product & Growth',
    roleTitle: 'Senior Technical Product Manager',
    overallScore: 81,
    beforeBullet: 'Managed the onboarding roadmap and worked with engineers to increase activation.',
    afterBullet: 'Spearheaded self-serve onboarding redesign across 3 engineering pods, lifting Day-7 workspace activation by 28% and adding $1.4M in annualized self-serve ARR.',
    verbTag: 'Spearheaded',
    scopeTag: 'Self-serve onboarding across 3 pods',
    metricTag: '+28% D7 activation ($1.4M ARR)',
    matchedKeywords: ['Product Strategy', 'SQL & Funnel Analytics', 'A/B Experimentation', 'PRDs', 'PLG'],
    missingKeywords: ['Enterprise RBAC Scoping', 'Pricing Packaging'],
    pillars: [
      { code: 'Core Technical & Skill Match', name: 'Core Technical & Skill Match', weight: '40%', score: 82, evidence: 'SQL cohort analysis, experimentation, and technical PRD authorship.' },
      { code: 'Measurable Impact & Hard Metrics', name: 'Measurable Impact & Hard Metrics', weight: '25%', score: 78, evidence: 'Strong conversion rate and ARR attribution on key launches.' },
      { code: 'Role & Domain Relevance', name: 'Role & Domain Relevance', weight: '20%', score: 84, evidence: 'Cross-functional leadership across engineering, design, and GTM.' },
      { code: 'Structure & ATS Parsability', name: 'Structure & ATS Parsability', weight: '15%', score: 85, evidence: 'Clear role progression and scannable accomplishment bullets.' }
    ]
  }
};

export default function Landing() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openUpgradeModal } = usePlan();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isLaunching] = useState(false);

  const [activeHeroTab, setActiveHeroTab] = useState<HeroTabId>('audit');
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [heroXyzApplied, setHeroXyzApplied] = useState(false);
  const [bentoBulletMode, setBentoBulletMode] = useState<'before' | 'after'>('after');
  const [selectedRole, setSelectedRole] = useState<RoleBenchmarkId>('frontend');

  useEffect(() => {
    if (isHeroPaused) return;
    const order: HeroTabId[] = ['audit', 'rewrite', 'jobs', 'pipeline'];
    const timer = setInterval(() => {
      setActiveHeroTab((prev) => {
        const nextIdx = (order.indexOf(prev) + 1) % order.length;
        return order[nextIdx];
      });
    }, 6500);
    return () => clearInterval(timer);
  }, [isHeroPaused]);

  const faqItems = [
    {
      q: "What makes AI HireFlow different from standard job boards?",
      a: "Most job boards just show lists of open roles. AI HireFlow puts ATS resume checks, bullet rewriting based on your real work, live job matching, mock interviews, and an application tracker in one connected workspace."
    },
    {
      q: "Are the ATS resume tools free to try?",
      a: "Yes. Every account gets 150 free AI credits that refresh daily, so you can scan resumes, review ATS compatibility, practice interviews, and build career roadmaps without adding a card."
    },
    {
      q: "How does AI HireFlow calculate my resume score?",
      a: "Your score is split across four clear categories: Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%)."
    },
    {
      q: "Does AI HireFlow guarantee job offers?",
      a: "No tool can guarantee an interview or offer. AI HireFlow helps you surface missing keywords, tighten weak resume bullets, and prepare clearer interview stories so your actual experience stands out."
    },
    {
      q: "Is my resume and account data private?",
      a: "Yes. Your resumes, saved searches, and job tracker entries stay scoped to your signed-in Google account in Firebase and are never sold to third parties."
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
        },
        "email": "support@aihireflow.in",
        "description": "AI-powered career platform for ATS resume scoring, single-column resume building, semantic job matching, application tracking, and mock interview practice."
      },
      {
        "@type": "WebSite",
        "@id": "https://www.aihireflow.in/#website",
        "name": "AI HireFlow",
        "url": "https://www.aihireflow.in/",
        "description": "Free ATS Resume Checker, Single-Column Resume Builder, AI Job Finder, Job Tracker, Career Advisor, and AI Interview Lab.",
        "publisher": { "@id": "https://www.aihireflow.in/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.aihireflow.in/job-finder?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.aihireflow.in/#software",
        "name": "AI HireFlow Career Platform",
        "url": "https://www.aihireflow.in/",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "screenshot": "https://www.aihireflow.in/og-image.png",
        "description": "Free ATS resume checker, single-column resume builder, semantic AI job finder, Kanban tracker, and mock interview simulator.",
        "featureList": [
          "Explainable 4-category ATS resume scoring",
          "Evidence-grounded XYZ and STAR bullet rewrites",
          "Single-column ATS resume builder with PDF export",
          "Semantic live job finder with skill match scores",
          "Kanban job application tracker",
          "AI technical and behavioral mock interviews"
        ],
        "offers": [
          {
            "@type": "Offer",
            "name": "Free Plan",
            "price": "0",
            "priceCurrency": "INR",
            "description": "150 renewing daily AI credits, 5 ATS analyses/week, 10 job searches/day, and 3 interview labs/week."
          },
          {
            "@type": "Offer",
            "name": "Pro Plan",
            "price": "149",
            "priceCurrency": "INR",
            "description": "500 daily AI credits, 20 ATS analyses/month, 30 job searches/day, and 15 interview labs/month."
          },
          {
            "@type": "Offer",
            "name": "Premium Plan",
            "price": "249",
            "priceCurrency": "INR",
            "description": "800 daily AI credits, 50 ATS analyses/month, unlimited job tracker, and 30 interview labs/month."
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.aihireflow.in/#faq",
        "mainEntity": faqItems.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a
          }
        }))
      }
    ]
  };

  const handleLaunch = () => {
    navigate('/dashboard');
  };

  const handlePlanAction = (planId: 'free' | 'pro' | 'premium') => {
    if (planId === 'free') {
      navigate('/dashboard');
      return;
    }
    if (!user) {
      navigate('/credits');
      return;
    }
    openUpgradeModal(planId);
  };

  const heroTabs: { id: HeroTabId; label: string }[] = [
    { id: 'audit', label: 'Score' },
    { id: 'rewrite', label: 'Rewrites' },
    { id: 'jobs', label: 'Jobs' },
    { id: 'pipeline', label: 'Tracker' },
  ];

  const activeBenchmark = ROLE_BENCHMARKS[selectedRole];

  const heroScore = heroXyzApplied ? 91 : 74;
  const heroBars = [
    { code: 'Core Technical & Skill Match (40%)', val: heroXyzApplied ? 92 : 82, color: 'bg-[var(--hf-text)]' },
    { code: 'Measurable Impact & Hard Metrics (25%)', val: heroXyzApplied ? 94 : 58, color: heroXyzApplied ? 'bg-[var(--hf-success)]' : 'bg-[var(--hf-cta)]' },
    { code: 'Role & Domain Relevance (20%)', val: heroXyzApplied ? 88 : 79, color: 'bg-[var(--hf-success)]' },
    { code: 'Structure & ATS Parsability (15%)', val: 89, color: 'bg-[var(--hf-success)]' }
  ];

  const tickerSpecs = [
    'Transparent 4-part ATS scoring',
    'XYZ & STAR bullet rewrites',
    'Clean single-column PDF export',
    'Live job match scoring',
    'Application pipeline tracker',
    '100-point interview feedback',
    '150 daily renewing free credits'
  ];

  return (
    <div className="flex flex-col bg-transparent text-[var(--hf-text)] selection:bg-[var(--hf-cta)] selection:text-white min-h-screen">
      <SEOHead
        title="AI HireFlow — Free ATS Resume Checker, Job Finder & Interview Prep"
        description="Free ATS resume checker, single-column resume builder, semantic AI job finder, Kanban tracker, and mock interview simulator. Start with 150 free daily AI credits."
        canonicalPath="/"
        jsonLd={jsonLd}
      />

      {/* ========================================================================= */}
      {/* 1. SPLIT-SCREEN EDITORIAL HERO                                            */}
      {/* ========================================================================= */}
      <section className="relative pt-26 sm:pt-34 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask"
          aria-hidden="true"
        />
        <AnimatedGridBeams />
        <HeroCursorSpotlight />
        <div className="hf-dark-horizon" aria-hidden="true" />
        <div className="hf-ambient-orb" aria-hidden="true" />
        <Suspense fallback={null}>
          <ThreeHeroConstellation className="hidden sm:block absolute -top-6 right-[-4%] w-[62%] h-[620px] opacity-85" />
        </Suspense>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left 6 Columns: Editorial Headline & Open Metric Strip */}
            <div className="lg:col-span-6 space-y-7 text-left">
              <BlurFade delay={0.02}>
                <div className="hf-badge py-1.5 px-3.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-50" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="font-sans text-xs font-medium text-[var(--hf-text-secondary)]">
                    Resume Scoring · Live Jobs · Interview Prep
                  </span>
                </div>
              </BlurFade>

              <BlurFade delay={0.08}>
                <h1 className="font-sans font-semibold text-4xl sm:text-5xl lg:text-[3.75rem] tracking-[-0.035em] text-[var(--hf-text)] leading-[1.05]">
                  Know why your resume gets skipped—{' '}
                  <span className="text-[var(--hf-text-secondary)]">and fix it in minutes.</span>
                </h1>
              </BlurFade>

              <BlurFade delay={0.14}>
                <p className="text-base sm:text-[17px] text-[var(--hf-text-secondary)] leading-relaxed max-w-xl">
                  See an honest 4-part breakdown of how recruiters and ATS filters read your resume, strengthen vague bullet points from your real work, find matching roles, and rehearse interviews in one calm workspace.
                </p>
              </BlurFade>

              <BlurFade delay={0.2}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleLaunch}
                    disabled={isLaunching}
                    className="group hf-btn-primary min-h-[48px] px-6 w-full sm:w-auto gap-2 rounded-full text-sm disabled:opacity-60"
                  >
                    <span>{isLaunching ? 'Opening...' : 'Analyze my resume free'}</span>
                    {!isLaunching && <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />}
                  </button>

                  <a
                    href="#interactive-rubric"
                    className="hf-btn-secondary min-h-[48px] px-6 w-full sm:w-auto rounded-full text-sm"
                  >
                    See how scoring works
                  </a>
                </div>
              </BlurFade>

              {/* Open Typographic Summary Strip (Hairline Divided — Zero Box Clutter) */}
              <BlurFade delay={0.26}>
                <div className="pt-6 border-t border-[var(--hf-border)] grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
                  <div>
                    <span className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[var(--hf-text)] block">
                      4 pillars
                    </span>
                    <span className="text-xs text-[var(--hf-text-secondary)] mt-0.5 block">
                      Weighted ATS rubric
                    </span>
                  </div>
                  <div className="border-l border-[var(--hf-border)] pl-4 sm:pl-6">
                    <span className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[var(--hf-text)] block">
                      XYZ + STAR
                    </span>
                    <span className="text-xs text-[var(--hf-text-secondary)] mt-0.5 block">
                      Grounded rewrites
                    </span>
                  </div>
                  <div className="border-l border-[var(--hf-border)] pl-4 sm:pl-6">
                    <span className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[var(--hf-success)] tabular-nums block">
                      150 / day
                    </span>
                    <span className="text-xs text-[var(--hf-text-secondary)] mt-0.5 block">
                      Free daily credits
                    </span>
                  </div>
                </div>
              </BlurFade>
            </div>

            {/* Right 6 Columns: Unified Interactive Workspace Window */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setIsHeroPaused(true)}
              onMouseLeave={() => setIsHeroPaused(false)}
              className="lg:col-span-6 w-full relative"
            >
              <div className="hf-glow-frame hf-border-beam hf-specular-sweep relative overflow-hidden rounded-2xl bg-[var(--hf-surface)]">
                {/* Auto-Cycle Hairline Progress Indicator */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-transparent overflow-hidden z-20" aria-hidden="true">
                  {!isHeroPaused && (
                    <motion.div
                      key={activeHeroTab}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6.5, ease: 'linear' }}
                      className="h-full w-full origin-left bg-[var(--hf-text)]/60"
                    />
                  )}
                </div>

                {/* Integrated Window Chrome + Segmented Pill Tabs */}
                <div className="px-4 sm:px-6 py-3.5 bg-white/95 dark:bg-[var(--hf-surface-secondary)]/60 border-b border-[var(--hf-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center justify-between sm:justify-start gap-3">
                    <div className="flex items-center gap-1.5 group/dots" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/65 dark:bg-[var(--hf-border-hover)] group-hover/dots:bg-rose-500 transition-colors" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70 dark:bg-[var(--hf-border-hover)] group-hover/dots:bg-amber-400 transition-colors" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75 dark:bg-[var(--hf-border-hover)] group-hover/dots:bg-emerald-500 transition-colors" />
                    </div>
                    <span className="font-sans text-xs font-medium text-[var(--hf-text-secondary)]">
                      Senior Frontend · Audit
                    </span>
                    <span
                      className={`sm:hidden font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full tabular-nums ${
                        heroXyzApplied
                          ? 'bg-[var(--hf-mint)] text-[var(--hf-success)]'
                          : 'bg-[var(--hf-cta)]/12 text-[var(--hf-cta)]'
                      }`}
                    >
                      {heroScore}/100
                    </span>
                  </div>

                  {/* Segmented Pill Control */}
                  <div className="grid grid-cols-4 gap-0.5 p-1 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)]">
                    {heroTabs.map((tab) => {
                      const isActive = activeHeroTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveHeroTab(tab.id)}
                          className={`relative px-3 py-1 rounded-full font-sans text-xs font-medium transition-colors cursor-pointer flex items-center justify-center ${
                            isActive
                              ? 'text-[var(--hf-text)] font-semibold'
                              : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="hero-tab-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs -z-0"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Locked-Height Transition Stage */}
                <div className="p-5 sm:p-6">
                  <div className="relative h-[405px] sm:h-[330px] overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      {activeHeroTab === 'audit' && (
                        <motion.div
                          key="dossier-audit"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="h-full flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between pb-4 border-b border-[var(--hf-border)]">
                            <div className="min-w-0 pr-3">
                              <span className="font-sans text-xs font-semibold text-[var(--hf-cta)] block">
                                {heroXyzApplied ? 'Impact bullet updated (+17 pts)' : 'Candidate baseline review'}
                              </span>
                              <h2 className="font-sans text-lg font-semibold text-[var(--hf-text)] truncate mt-0.5">
                                Alex Rivera — Frontend Engineer
                              </h2>
                            </div>
                            <AnimatedCircularGauge score={heroScore} size={58} strokeWidth={5.5} />
                          </div>

                          {/* Interactive Simulator Bar */}
                          <div className="py-3 px-3.5 rounded-xl bg-[var(--hf-surface-secondary)]/65 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                            <div className="text-xs min-w-0">
                              <span className="font-sans text-[11px] font-medium text-[var(--hf-text-muted)] block">
                                {heroXyzApplied ? 'Strengthened with XYZ metric:' : 'Weak bullet detected:'}
                              </span>
                              <p className={`text-xs truncate mt-0.5 ${heroXyzApplied ? 'text-[var(--hf-success)] font-medium' : 'text-[var(--hf-text-secondary)] italic'}`}>
                                {heroXyzApplied
                                  ? '“Redesigned React data fetching and splitting, cutting p95 load latency by 42%...”'
                                  : '“Worked on the customer dashboard and improved loading speed.”'}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setHeroXyzApplied((v) => !v)}
                              className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold shrink-0 cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                                heroXyzApplied
                                  ? 'hf-btn-secondary py-1.5 px-3.5 text-xs rounded-full'
                                  : 'hf-btn-primary py-1.5 px-4 text-xs rounded-full'
                              }`}
                            >
                              {heroXyzApplied ? (
                                <>
                                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                                </>
                              ) : (
                                <>
                                  <Sparkles className="w-3.5 h-3.5" /> Fix bullet
                                </>
                              )}
                            </button>
                          </div>

                          {/* 4 Clean Rounded Progress Bars */}
                          <div className="space-y-2.5 text-xs pt-1">
                            {heroBars.map((row) => (
                              <div key={row.code} className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="font-medium text-[var(--hf-text-secondary)]">{row.code}</span>
                                  <strong className="font-mono text-[var(--hf-text)] tabular-nums">{row.val}%</strong>
                                </div>
                                <div className="h-1.5 bg-[var(--hf-surface-secondary)] overflow-hidden rounded-full">
                                  <motion.div
                                    initial={false}
                                    animate={{ width: `${row.val}%` }}
                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    className={`h-full rounded-full ${row.color}`}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeHeroTab === 'rewrite' && (
                        <motion.div
                          key="dossier-rewrite"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="h-full flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between pb-3 border-b border-[var(--hf-border)]">
                            <span className="font-sans text-xs font-semibold text-[var(--hf-text)]">
                              Evidence-grounded XYZ rewrite
                            </span>
                            <span className="hf-badge hf-badge-teal">
                              +17 pts impact
                            </span>
                          </div>

                          <div className="border-l-2 border-[var(--hf-error)]/60 pl-4 py-1 space-y-1">
                            <span className="font-sans text-[11px] font-semibold text-[var(--hf-error)] block">
                              Original vague line
                            </span>
                            <p className="text-xs sm:text-sm text-[var(--hf-text-muted)] line-through">
                              &ldquo;Worked on the customer dashboard and improved page loading performance.&rdquo;
                            </p>
                          </div>

                          <div className="p-4 rounded-xl bg-[var(--hf-surface-secondary)]/70 border border-[var(--hf-border)] space-y-3">
                            <span className="font-sans text-[11px] font-semibold text-[var(--hf-success)] flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5" /> Rewritten around your real outcome
                            </span>
                            <p className="font-sans text-sm sm:text-[15px] font-medium text-[var(--hf-text)] leading-relaxed">
                              &ldquo;Architected modular data-fetching in React and optimized bundle splitting, reducing p95 page load latency by 42% across 120,000 monthly active users.&rdquo;
                            </p>
                            <div className="flex flex-wrap gap-1.5 pt-0.5 text-[11px] font-medium">
                              <span className="px-2.5 py-0.5 bg-[var(--hf-surface)] border border-[var(--hf-border)] rounded-full text-[var(--hf-text-secondary)]">Action: Architected</span>
                              <span className="px-2.5 py-0.5 bg-[var(--hf-surface)] border border-[var(--hf-border)] rounded-full text-[var(--hf-text-secondary)]">Result: -42% latency</span>
                              <span className="px-2.5 py-0.5 bg-[var(--hf-mint)] text-[var(--hf-success)] font-semibold rounded-full">Scale: 120k users</span>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeHeroTab === 'jobs' && (
                        <motion.div
                          key="dossier-jobs"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="h-full flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between text-xs pb-2 border-b border-[var(--hf-border)]">
                            <span className="font-semibold text-[var(--hf-text)]">Open roles ranked against your resume</span>
                            <span className="font-medium text-[var(--hf-cta)]">Live feed</span>
                          </div>
                          <div className="divide-y divide-[var(--hf-border)] flex-1 flex flex-col justify-around">
                            {[
                              { company: 'CloudScale Payments', role: 'Senior Frontend Engineer', loc: 'Remote', fit: '94% match' },
                              { company: 'Velocity DevTools', role: 'Staff UI Systems Engineer', loc: 'Bengaluru · Hybrid', fit: '91% match' },
                              { company: 'Nexus Analytics', role: 'Frontend Platform Lead', loc: 'Remote', fit: '88% match' }
                            ].map((job) => (
                              <div key={job.company} className="py-3 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-9 h-9 rounded-xl bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center font-sans text-xs font-bold text-[var(--hf-text-secondary)] shrink-0">
                                    {job.company[0]}
                                  </div>
                                  <div className="min-w-0">
                                    <span className="font-sans text-sm font-semibold text-[var(--hf-text)] block truncate">{job.role}</span>
                                    <span className="font-sans text-xs text-[var(--hf-text-muted)] block truncate">{job.company} · {job.loc}</span>
                                  </div>
                                </div>
                                <span className="hf-badge hf-badge-teal font-mono tabular-nums shrink-0">
                                  {job.fit}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeHeroTab === 'pipeline' && (
                        <motion.div
                          key="dossier-pipeline"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="h-full flex flex-col justify-between space-y-3"
                        >
                          <div className="flex items-center justify-between text-xs pb-2 border-b border-[var(--hf-border)]">
                            <span className="font-semibold text-[var(--hf-text)]">Application pipeline</span>
                            <span className="text-[var(--hf-text-muted)]">8 active roles</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 overflow-y-auto sm:overflow-visible">
                            {[
                              { stage: 'Applied', count: '5', dot: 'bg-[var(--hf-text-muted)]', company: 'CloudScale', note: '94% Match', second: 'MetricFlow', secondNote: 'Reviewed' },
                              { stage: 'Interview', count: '2', dot: 'bg-[var(--hf-cta)]', company: 'Velocity', note: 'Round tomorrow', second: 'StackGrid', secondNote: 'Tech screen' },
                              { stage: 'Offer', count: '1', dot: 'bg-[var(--hf-success)]', company: 'DesignOps', note: '₹36L Base', second: 'Final check', secondNote: 'In review' }
                            ].map((col) => (
                              <div key={col.stage} className="p-3 rounded-xl bg-[var(--hf-surface-secondary)]/60 space-y-2.5">
                                <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[var(--hf-border)]">
                                  <span className="font-semibold text-[var(--hf-text)] flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
                                    {col.stage}
                                  </span>
                                  <span className="font-mono text-[11px] text-[var(--hf-text-muted)]">{col.count}</span>
                                </div>
                                <div className="p-2.5 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs">
                                  <p className="text-xs font-semibold text-[var(--hf-text)]">{col.company}</p>
                                  <p className="text-[11px] font-medium text-[var(--hf-cta)] mt-0.5">{col.note}</p>
                                </div>
                                <div className="px-2.5 py-2 rounded-lg bg-[var(--hf-surface)]/65">
                                  <p className="text-xs font-medium text-[var(--hf-text-secondary)]">{col.second}</p>
                                  <p className="text-[10px] text-[var(--hf-text-muted)] mt-0.5">{col.secondNote}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Preview Footer Note */}
                  <div className="pt-3.5 mt-4 border-t border-[var(--hf-border)] flex items-center justify-between text-[11px] text-[var(--hf-text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${isHeroPaused ? 'bg-[var(--hf-warning)]' : 'bg-[var(--hf-success)]'}`} />
                      {isHeroPaused ? 'Paused while inspecting' : 'Interactive preview · Hover to pause'}
                    </span>
                    <div className="flex items-center gap-2">
                      {heroXyzApplied && (
                        <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[var(--hf-mint)] text-[var(--hf-success)]">
                          +17 pts
                        </span>
                      )}
                      <span className="font-mono font-semibold text-[var(--hf-text-secondary)] tabular-nums">
                        Score: {heroScore}/100
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SUBTLE EDITORIAL FEATURE RIBBON                                           */}
      {/* ========================================================================= */}
      <div className="border-y border-[var(--hf-border)] bg-white/75 dark:bg-[var(--hf-surface)]/70 backdrop-blur-md py-3.5 overflow-hidden select-none hf-marquee-mask">
        <div className="animate-marquee font-sans text-xs font-medium text-[var(--hf-text-secondary)]">
          {[...tickerSpecs, ...tickerSpecs].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-5 mx-5">
              <span>{item}</span>
              <span className="w-1 h-1 rounded-full bg-[var(--hf-cta)]" />
            </span>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CONNECTED WORKSPACE ARCHITECTURE (ASYMMETRIC SHOWCASE + HAIRLINE FLOW) */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-7xl mx-auto space-y-12">
          <FadeInSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
                Connected workflow
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-[-0.032em] text-[var(--hf-text)] leading-[1.12]">
                One continuous flow,{' '}
                <span className="text-[var(--hf-text-secondary)]">from first draft to final offer.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] max-w-md leading-relaxed">
              Your master resume, missing skills, live job matches, and interview drills share context automatically—no copying text across disconnected tabs.
            </p>
          </FadeInSection>

          {/* Top Asymmetric Flagship Pair (7 Cols + 5 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Flagship 1: Resume Analyzer (Wide Split Panel) */}
            <FadeInSection delay={0.04} className="lg:col-span-7">
              <SpotlightCard className="p-6 sm:p-8 h-full">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full">
                  <div className="md:col-span-6 flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-3">
                      <span className="hf-badge hf-badge-cta">
                        <FileSearch className="w-3.5 h-3.5" /> ATS Diagnostic
                      </span>
                      <h3 className="font-serif-display text-2xl sm:text-[1.65rem] text-[var(--hf-text)] leading-tight">
                        Resume Analyzer
                      </h3>
                      <p className="text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                        Audit your resume against any job description with an explainable 4-pillar rubric covering technical skills, measurable impact, seniority scope, and parser readability.
                      </p>
                    </div>
                    <Link
                      to="/resume-analyzer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--hf-text)] hover:text-[var(--hf-cta)] transition-colors group pt-2"
                    >
                      <span>Explore Resume Analyzer</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Clean Open Visual Preview */}
                  <div className="md:col-span-6 rounded-xl bg-[var(--hf-surface-secondary)]/65 p-4 sm:p-5 space-y-3.5 border border-[var(--hf-border)]/70">
                    <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[var(--hf-border)]">
                      <span className="font-medium text-[var(--hf-text-secondary)]">Weighted breakdown</span>
                      <span className="font-mono font-semibold text-[var(--hf-success)]">85 / 100</span>
                    </div>
                    {[
                      { label: 'Core Technical & Skill Match (40%)', pct: 88, tone: 'bg-[var(--hf-text)]' },
                      { label: 'Measurable Impact & Hard Metrics (25%)', pct: 76, tone: 'bg-[var(--hf-cta)]' },
                      { label: 'Role & Domain Relevance (20%)', pct: 84, tone: 'bg-[var(--hf-success)]' },
                      { label: 'Structure & ATS Parsability (15%)', pct: 92, tone: 'bg-[var(--hf-success)]' },
                    ].map((bar) => (
                      <div key={bar.label} className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-[var(--hf-text-secondary)]">{bar.label}</span>
                          <span className="font-mono font-semibold text-[var(--hf-text)]">{bar.pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[var(--hf-surface)] overflow-hidden">
                          <div className={`h-full rounded-full ${bar.tone}`} style={{ width: `${bar.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </FadeInSection>

            {/* Flagship 2: Resume Editor — Interactive Before / After Toggle Bento */}
            <FadeInSection delay={0.08} className="lg:col-span-5">
              <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="hf-badge">
                      <FileEdit className="w-3.5 h-3.5 text-[var(--hf-text)]" /> Single-Column Builder
                    </span>
                    <div className="inline-flex items-center p-0.5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)]">
                      {(['before', 'after'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setBentoBulletMode(mode)}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                            bentoBulletMode === mode
                              ? 'bg-[var(--hf-surface)] text-[var(--hf-text)] font-semibold shadow-2xs'
                              : 'text-[var(--hf-text-muted)] hover:text-[var(--hf-text)]'
                          }`}
                        >
                          {mode === 'before' ? 'Before' : 'After XYZ'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <h3 className="font-sans text-2xl font-semibold tracking-tight text-[var(--hf-text)] leading-tight">
                    Resume Editor
                  </h3>
                  <p className="text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                    Turn passive task descriptions into concrete XYZ accomplishments without fabricating fake metrics.
                  </p>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {bentoBulletMode === 'after' ? (
                    <motion.div
                      key="bento-after"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.16 }}
                      className="border-l-2 border-[var(--hf-success)] pl-4 py-1 space-y-1.5"
                    >
                      <span className="text-[11px] font-semibold text-[var(--hf-success)] block">
                        XYZ Impact Rewrite · +17 ATS pts
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--hf-text)] leading-relaxed">
                        &ldquo;Reduced p95 API latency <strong className="text-[var(--hf-success)]">38%</strong> using Redis read-through caching across 90k daily requests.&rdquo;
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="bento-before"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.16 }}
                      className="border-l-2 border-[var(--hf-error)]/60 pl-4 py-1 space-y-1.5"
                    >
                      <span className="text-[11px] font-semibold text-[var(--hf-error)] block">
                        Original weak bullet
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--hf-text-muted)] line-through leading-relaxed">
                        &ldquo;Worked on backend APIs and helped optimize database performance for the app.&rdquo;
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Link
                  to="/resume-editor"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--hf-text)] hover:text-[var(--hf-success)] transition-colors group"
                >
                  <span>Explore Resume Editor</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </SpotlightCard>
            </FadeInSection>
          </div>

          {/* Bottom Interactive Living Bento Grid (4 Modules with Live Micro-Visuals) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Job Finder */}
            <FadeInSection delay={0.06}>
              <SpotlightCard onClick={() => navigate('/job-finder')} className="p-6 h-full flex flex-col justify-between gap-5 group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)]">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--hf-text)]">Job Finder</h3>
                    <p className="text-xs text-[var(--hf-text-secondary)] mt-1 leading-relaxed">
                      Live roles ranked semantically against your verified resume skills.
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--hf-surface-secondary)]/70 border border-[var(--hf-border)] space-y-2 text-[11px]">
                  {[
                    { role: 'Frontend Lead', pct: 94 },
                    { role: 'Staff UI Eng', pct: 91 },
                  ].map((r) => (
                    <div key={r.role} className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[var(--hf-text)] font-medium">{r.role}</span>
                        <span className="font-mono font-semibold text-[var(--hf-success)]">{r.pct}%</span>
                      </div>
                      <div className="h-1 rounded-full bg-[var(--hf-surface)] overflow-hidden">
                        <div className="h-full rounded-full bg-[var(--hf-success)]" style={{ width: `${r.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </FadeInSection>

            {/* 2. Application Tracker */}
            <FadeInSection delay={0.1}>
              <SpotlightCard onClick={() => navigate('/job-tracker')} className="p-6 h-full flex flex-col justify-between gap-5 group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)]">
                      <Target className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--hf-text)]">Application Tracker</h3>
                    <p className="text-xs text-[var(--hf-text-secondary)] mt-1 leading-relaxed">
                      Visual Kanban pipeline and stage conversion metrics in one place.
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--hf-surface-secondary)]/70 border border-[var(--hf-border)] grid grid-cols-3 gap-1.5 text-center">
                  <div className="p-1.5 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)]">
                    <span className="block font-mono text-xs font-bold text-[var(--hf-text)]">12</span>
                    <span className="block text-[10px] text-[var(--hf-text-muted)]">Applied</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)]">
                    <span className="block font-mono text-xs font-bold text-[var(--hf-warning)]">4</span>
                    <span className="block text-[10px] text-[var(--hf-text-muted)]">Interview</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)]">
                    <span className="block font-mono text-xs font-bold text-[var(--hf-success)]">2</span>
                    <span className="block text-[10px] text-[var(--hf-text-muted)]">Offer</span>
                  </div>
                </div>
              </SpotlightCard>
            </FadeInSection>

            {/* 3. Career Advisor */}
            <FadeInSection delay={0.14}>
              <SpotlightCard onClick={() => navigate('/career-advisor')} className="p-6 h-full flex flex-col justify-between gap-5 group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)]">
                      <Compass className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--hf-text)]">Career Advisor</h3>
                    <p className="text-xs text-[var(--hf-text-secondary)] mt-1 leading-relaxed">
                      Convert missing ATS keywords into a focused learning roadmap.
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--hf-surface-secondary)]/70 border border-[var(--hf-border)] space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-2 text-[var(--hf-text)]">
                    <Check className="w-3.5 h-3.5 text-[var(--hf-success)] shrink-0" />
                    <span className="truncate">System Design Patterns</span>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--hf-text-secondary)]">
                    <span className="w-3.5 h-3.5 rounded-full border border-[var(--hf-border-hover)] shrink-0" />
                    <span className="truncate">Core Web Vitals Audit</span>
                  </div>
                </div>
              </SpotlightCard>
            </FadeInSection>

            {/* 4. Interview Lab — Animated Audio Waveform Micro-Visual */}
            <FadeInSection delay={0.18}>
              <SpotlightCard onClick={() => navigate('/interview-lab')} className="p-6 h-full flex flex-col justify-between gap-5 group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)]">
                      <Mic className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--hf-text)]">Interview Lab</h3>
                    <p className="text-xs text-[var(--hf-text-secondary)] mt-1 leading-relaxed">
                      Role-specific technical &amp; STAR mock drills with 100-point scoring.
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--hf-surface-secondary)]/70 border border-[var(--hf-border)] flex items-center justify-between gap-3">
                  <div className="flex items-end gap-1 h-7">
                    {[12, 22, 16, 26, 18, 24, 14, 20].map((h, i) => (
                      <motion.span
                        key={i}
                        className="w-1 rounded-full bg-[var(--hf-success)]"
                        animate={{ height: [Math.max(6, h * 0.45), h, Math.max(6, h * 0.5)] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.2 + (i % 3) * 0.25,
                          delay: i * 0.08,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[var(--hf-success)]">STAR · 88/100</span>
                </div>
              </SpotlightCard>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE SCORING RUBRIC & BULLET REWRITE DEMO                       */}
      {/* ========================================================================= */}
      <section id="interactive-rubric" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] bg-[var(--hf-surface)]/50">
        <div className="max-w-7xl mx-auto space-y-12">
          <FadeInSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
                Transparent scoring
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl tracking-[-0.032em] text-[var(--hf-text)]">
                See how your score is calculated—{' '}
                <span className="text-[var(--hf-text-secondary)]">and how to raise it.</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] mt-2 leading-relaxed">
                Select a role track to inspect how each weighted pillar works and how vague bullets are sharpened.
              </p>
            </div>

            {/* Unified Segmented Pill Selector */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] self-start">
              {(Object.keys(ROLE_BENCHMARKS) as RoleBenchmarkId[]).map((roleKey) => {
                const isSelected = selectedRole === roleKey;
                return (
                  <button
                    key={roleKey}
                    type="button"
                    onClick={() => setSelectedRole(roleKey)}
                    className={`relative px-4 py-1.5 rounded-full font-sans text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[var(--hf-text)] font-semibold'
                        : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="rubric-role-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs -z-0"
                      />
                    )}
                    <span className="relative z-10">{ROLE_BENCHMARKS[roleKey].code}</span>
                  </button>
                );
              })}
            </div>
          </FadeInSection>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRole}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[var(--hf-border)] bg-[var(--hf-surface)] shadow-[var(--hf-shadow-ink)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--hf-border)]"
            >
              {/* Left 5 Cols: Weighted Rubric Breakdown */}
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--hf-border)]">
                    <div>
                      <span className="font-sans text-[11px] font-medium text-[var(--hf-text-muted)] block">
                        Sample target role
                      </span>
                      <h3 className="font-sans text-lg sm:text-xl font-semibold text-[var(--hf-text)] mt-0.5">
                        {activeBenchmark.roleTitle}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] font-mono text-sm font-bold text-[var(--hf-text)] tabular-nums">
                      {activeBenchmark.overallScore} / 100
                    </span>
                  </div>

                  <div className="space-y-4">
                    {activeBenchmark.pillars.map((pillar, i) => (
                      <div key={pillar.code} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--hf-text)]">
                            {pillar.code} <span className="text-[var(--hf-text-muted)] font-normal">({pillar.weight})</span>
                          </span>
                          <span className="font-mono font-semibold text-[var(--hf-cta)]">{pillar.score}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-[var(--hf-surface-secondary)] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pillar.score}%` }}
                            transition={{ duration: 0.55, delay: i * 0.05 }}
                            className="h-full rounded-full bg-[var(--hf-text)]"
                          />
                        </div>
                        <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed">
                          {pillar.evidence}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--hf-border)] flex items-start gap-2 text-xs text-[var(--hf-text-muted)]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--hf-cta)]" />
                  <span>Scores use fixed category weights across skills, metrics, seniority, and formatting so you always know what to edit next.</span>
                </div>
              </div>

              {/* Right 7 Cols: Before/After Bullet Rewrite + Keyword Summary */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-7 flex flex-col justify-between bg-[var(--hf-bg)]/35">
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--hf-border)]">
                    <span className="font-sans text-xs font-semibold text-[var(--hf-cta)]">
                      Before &amp; after bullet rewrite
                    </span>
                    <span className="font-sans text-xs text-[var(--hf-text-muted)]">XYZ Clarity Framework</span>
                  </div>

                  {/* Before Draft — Editorial Left Accent */}
                  <div className="border-l-2 border-[var(--hf-error)]/60 pl-4 py-1 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--hf-error)] flex items-center gap-1">
                        <X className="w-3.5 h-3.5" /> Before · Vague responsibility
                      </span>
                      <span className="text-[11px] text-[var(--hf-text-muted)]">No measurable scope</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--hf-text-muted)] line-through">
                      &ldquo;{activeBenchmark.beforeBullet}&rdquo;
                    </p>
                  </div>

                  {/* After Revision — Elevated Clean Surface */}
                  <div className="p-5 rounded-xl bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs space-y-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--hf-success)] flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> After · Clear &amp; measurable
                      </span>
                      <span className="hf-badge hf-badge-teal">
                        Quantified result
                      </span>
                    </div>
                    <p className="font-sans text-base sm:text-[17px] font-medium text-[var(--hf-text)] leading-relaxed">
                      &ldquo;{activeBenchmark.afterBullet}&rdquo;
                    </p>
                    <div className="flex flex-wrap gap-2 pt-0.5 text-xs">
                      <span className="px-3 py-1 bg-[var(--hf-surface-secondary)] rounded-full text-[var(--hf-text-secondary)]">
                        <strong className="text-[var(--hf-text)]">Verb:</strong> {activeBenchmark.verbTag}
                      </span>
                      <span className="px-3 py-1 bg-[var(--hf-surface-secondary)] rounded-full text-[var(--hf-text-secondary)]">
                        <strong className="text-[var(--hf-text)]">Scope:</strong> {activeBenchmark.scopeTag}
                      </span>
                      <span className="px-3 py-1 bg-[var(--hf-mint)] text-[var(--hf-success)] font-semibold rounded-full">
                        <strong>Impact:</strong> {activeBenchmark.metricTag}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Keyword Match Summary — Open Hairline Footer */}
                <div className="pt-5 border-t border-[var(--hf-border)] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--hf-text)]">Keywords check ({activeBenchmark.label})</span>
                    <span className="text-[var(--hf-text-muted)]">
                      {activeBenchmark.matchedKeywords.length} matched · {activeBenchmark.missingKeywords.length} to consider
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {activeBenchmark.matchedKeywords.map((kw) => (
                      <span key={kw} className="inline-flex items-center gap-1.5 px-3 py-1 bg-[var(--hf-surface)] text-[var(--hf-text)] border border-[var(--hf-border)] font-medium rounded-full">
                        <Check className="w-3 h-3 text-[var(--hf-success)]" /> {kw}
                      </span>
                    ))}
                    {activeBenchmark.missingKeywords.map((kw) => (
                      <span key={kw} className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--hf-cta)]/10 text-[var(--hf-cta)] border border-[var(--hf-cta)]/25 font-semibold rounded-full">
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Practical Comparison Table — Clean Minimalist Ledger */}
          <FadeInSection className="pt-2">
            <div className="rounded-2xl border border-[var(--hf-border)] bg-[var(--hf-surface)] overflow-hidden">
              <div className="px-5 sm:px-6 py-4 border-b border-[var(--hf-border)] flex items-center justify-between gap-2">
                <span className="font-sans text-sm font-semibold text-[var(--hf-text)]">
                  Why structured checks beat generic AI chat
                </span>
                <span className="text-[11px] text-[var(--hf-cta)] font-medium sm:hidden shrink-0">Swipe →</span>
                <span className="text-xs text-[var(--hf-text-muted)] hidden sm:inline">Side-by-side comparison</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--hf-border)] bg-[var(--hf-surface-secondary)]/50">
                      <th className="py-3.5 px-5 sm:px-6 font-semibold text-[var(--hf-text-secondary)]">Capability</th>
                      <th className="py-3.5 px-5 sm:px-6 font-semibold text-[var(--hf-text-muted)]">Generic Chatbots</th>
                      <th className="py-3.5 px-5 sm:px-6 font-semibold text-[var(--hf-cta)]">AI HireFlow</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hf-border)]">
                    {[
                      ['Resume Scoring', 'Opaque score with no breakdown', '4 weighted pillars (40 / 30 / 15 / 15) with line-level reasons'],
                      ['Bullet Rewriting', 'Often invents fake numbers or fluff', 'Grounded in your real work with clear XYZ prompts'],
                      ['Job Matching', 'Copy-pasting links across 10 tabs', 'Live job search scored directly against your saved resume'],
                      ['Interview Practice', 'Unstructured Q&A chat', '100-point STAR feedback with role-specific example answers'],
                    ].map(([dim, gen, hf]) => (
                      <tr key={dim} className="hover:bg-[var(--hf-surface-secondary)]/35 transition-colors">
                        <td className="py-4 px-5 sm:px-6 font-semibold text-[var(--hf-text)]">{dim}</td>
                        <td className="py-4 px-5 sm:px-6 text-[var(--hf-text-muted)]">{gen}</td>
                        <td className="py-4 px-5 sm:px-6 font-medium text-[var(--hf-text)]">
                          <span className="inline-flex items-center gap-2">
                            <Check className="w-4 h-4 text-[var(--hf-success)] shrink-0" />
                            <span>{hf}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. PRICING (EXACT TIERS, PRICES, AND LIMITS PRESERVED)                    */}
      {/* ========================================================================= */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-6xl mx-auto">
          <FadeInSection className="max-w-2xl mb-14">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
              Pricing
            </span>
            <h2 className="font-sans font-semibold text-3xl sm:text-4xl tracking-[-0.032em] text-[var(--hf-text)]">
              Simple pricing{' '}
              <span className="text-[var(--hf-text-secondary)]">that starts free.</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] mt-2 leading-relaxed">
              Every account starts with 150 daily renewing free credits. Upgrade only when you want higher volume.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Free Plan */}
            <FadeInSection delay={0.05}>
              <div className="hf-card hf-card-interactive p-7 bg-[var(--hf-surface)]/85 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xl font-bold text-[var(--hf-text)]">{SUBSCRIPTION_PLANS.free.name}</h3>
                    <span className="hf-badge">Free forever</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">{SUBSCRIPTION_PLANS.free.tagline}</p>
                  <div className="pt-1 flex items-baseline gap-1.5">
                    <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[var(--hf-text)] tabular-nums">{SUBSCRIPTION_PLANS.free.priceFormatted.INR}</span>
                    <span className="text-xs text-[var(--hf-text-muted)]">{SUBSCRIPTION_PLANS.free.period}</span>
                  </div>

                  <div className="pt-5 border-t border-[var(--hf-border)] space-y-3">
                    {SUBSCRIPTION_PLANS.free.bulletFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                        <Check className="w-4 h-4 text-[var(--hf-success)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlanAction('free')}
                  className="hf-btn-secondary w-full min-h-[46px] rounded-xl"
                >
                  {user ? 'Open workspace' : 'Start free'}
                </button>
              </div>
            </FadeInSection>

            {/* Pro Plan — Featured Elevation */}
            <FadeInSection delay={0.1}>
              <div className="hf-glow-frame hf-border-beam hf-specular-sweep relative overflow-hidden p-7 rounded-2xl bg-[var(--hf-surface)] h-full flex flex-col justify-between space-y-6 transition-transform duration-150 hover:-translate-y-0.5">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-[var(--hf-text)]" aria-hidden="true" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xl font-bold text-[var(--hf-text)]">{SUBSCRIPTION_PLANS.pro.name}</h3>
                    <span className="hf-badge hf-badge-cta">{SUBSCRIPTION_PLANS.pro.badge}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">{SUBSCRIPTION_PLANS.pro.tagline}</p>
                  <div className="pt-1 flex items-baseline gap-1.5">
                    <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[var(--hf-text)] tabular-nums">{SUBSCRIPTION_PLANS.pro.priceFormatted.INR}</span>
                    <span className="text-xs text-[var(--hf-text-muted)]">{SUBSCRIPTION_PLANS.pro.period}</span>
                  </div>

                  <div className="pt-5 border-t border-[var(--hf-border)] space-y-3">
                    {SUBSCRIPTION_PLANS.pro.bulletFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--hf-text)] font-medium">
                        <Check className="w-4 h-4 text-[var(--hf-cta)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlanAction('pro')}
                  className="group hf-btn-primary w-full min-h-[46px] rounded-xl gap-1.5"
                >
                  <span>Upgrade to Pro</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </FadeInSection>

            {/* Premium Plan */}
            <FadeInSection delay={0.15}>
              <div className="hf-card hf-card-interactive p-7 bg-[var(--hf-surface)]/85 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xl font-bold text-[var(--hf-text)]">{SUBSCRIPTION_PLANS.premium.name}</h3>
                    <span className="hf-badge">All-Access</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">{SUBSCRIPTION_PLANS.premium.tagline}</p>
                  <div className="pt-1 flex items-baseline gap-1.5">
                    <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[var(--hf-text)] tabular-nums">{SUBSCRIPTION_PLANS.premium.priceFormatted.INR}</span>
                    <span className="text-xs text-[var(--hf-text-muted)]">{SUBSCRIPTION_PLANS.premium.period}</span>
                  </div>

                  <div className="pt-5 border-t border-[var(--hf-border)] space-y-3">
                    {SUBSCRIPTION_PLANS.premium.bulletFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                        <Check className="w-4 h-4 text-[var(--hf-success)] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handlePlanAction('premium')}
                  className="hf-btn-secondary w-full min-h-[46px] rounded-xl"
                >
                  Upgrade to Premium
                </button>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. OPEN HAIRLINE FAQ ACCORDION (NO STACKED BOXES)                         */}
      {/* ========================================================================= */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] bg-[var(--hf-surface)]/40">
        <div className="max-w-3xl mx-auto">
          <FadeInSection className="mb-10">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-2">
              Common questions
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-[var(--hf-text)]">
              Frequently asked questions
            </h2>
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

      {/* ========================================================================= */}
      {/* 6. FINAL CONVERSION CTA — High-Contrast Obsidian Showcase Block           */}
      {/* ========================================================================= */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <FadeInSection className="max-w-5xl mx-auto">
          <div className="hf-border-beam hf-specular-sweep relative overflow-hidden rounded-3xl bg-[#111113] dark:bg-[var(--hf-surface)] text-white px-6 py-16 sm:px-14 sm:py-20 text-center border border-white/10 shadow-[0_24px_70px_-20px_rgba(17,17,19,0.45)]">
            <div
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] h-[280px] rounded-full opacity-90"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 25%, rgba(52, 211, 153, 0.22) 0%, rgba(255, 255, 255, 0.08) 42%, transparent 72%)',
                filter: 'blur(42px)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse 75% 70% at 50% 40%, #000 35%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 40%, #000 35%, transparent 100%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Free to start · 150 credits daily
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-5xl tracking-[-0.035em] text-white leading-[1.08]">
                Ready to tighten your{' '}
                <span className="text-zinc-400">resume?</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg mx-auto">
                Upload your resume to see your 4-part ATS breakdown, rewrite weak bullet points, and match with live roles.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleLaunch}
                  disabled={isLaunching}
                  className="group inline-flex items-center justify-center min-h-[48px] px-7 w-full sm:w-auto gap-2 rounded-full bg-white text-[#111113] font-semibold text-sm hover:bg-zinc-100 active:scale-[0.985] shadow-[0_8px_28px_-6px_rgba(255,255,255,0.35)] transition-all cursor-pointer disabled:opacity-60"
                >
                  <span>{isLaunching ? 'Signing in...' : 'Analyze my resume free'}</span>
                  {!isLaunching && <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />}
                </button>
                <Link
                  to="/resume-analyzer"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 w-full sm:w-auto rounded-full bg-white/8 hover:bg-white/14 text-white border border-white/16 font-semibold text-sm transition-colors"
                >
                  See how it works
                </Link>
              </div>
              <p className="pt-2 text-[11px] font-mono text-zinc-400">
                Tip: Move cursor, click anywhere, or press &amp; hold to play with the live physics field
              </p>
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
