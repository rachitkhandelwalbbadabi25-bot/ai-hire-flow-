import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, CheckCircle2, Mail, Scale, FileSearch } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { FadeInSection } from '../components/AnimatedPrimitives';

export default function About() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://www.aihireflow.in/about#webpage',
        url: 'https://www.aihireflow.in/about',
        name: 'About AI HireFlow — Founder, Scoring Methodology & Editorial Standards',
        description: 'Meet Rachit Khandelwal, founder of AI HireFlow. Learn how our 4-pillar ATS resume scoring works, our evidence-grounded rewrite policy, and our DPDP Act privacy commitment.'
      },
      {
        '@type': 'Person',
        '@id': 'https://www.aihireflow.in/about#founder',
        name: 'Rachit Khandelwal',
        jobTitle: 'Founder & Builder',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://www.aihireflow.in/#organization',
          name: 'AI HireFlow',
          url: 'https://www.aihireflow.in/'
        },
        email: 'mailto:rrachitkhandelwal@gmail.com'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[var(--hf-bg)] text-[var(--hf-text)]">
      <SEOHead
        title="About AI HireFlow — Founder, Scoring Rubric & Editorial Standards"
        description="Meet Rachit Khandelwal, founder of AI HireFlow. Learn why we built a transparent ATS resume checker & career suite for Indian and global job seekers."
        canonicalPath="/about"
        jsonLd={jsonLd}
      />

      <section className="relative pt-28 sm:pt-34 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask" aria-hidden="true" />
        <div className="hf-dark-horizon" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-5">
          <span className="hf-badge">About AI HireFlow</span>
          <h1 className="font-sans font-semibold text-4xl sm:text-5xl tracking-[-0.035em] text-[var(--hf-text)] leading-[1.08]">
            Built for job seekers who want honest feedback—{' '}
            <span className="text-[var(--hf-text-secondary)]">not black-box scores or USD paywalls.</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] leading-relaxed max-w-2xl">
            AI HireFlow is an independent, candidate-first career platform built in India by Rachit Khandelwal. We focus on transparent ATS resume scoring, truthful XYZ bullet rewrites, single-column PDF building, live job matching, and structured interview practice.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <FadeInSection className="md:col-span-5">
            <div className="hf-card p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center font-sans text-lg font-bold text-[var(--hf-text)] shrink-0">
                  RK
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[var(--hf-text)]">Rachit Khandelwal</h2>
                  <p className="text-xs text-[var(--hf-text-secondary)]">Founder &amp; Lead Engineer, AI HireFlow</p>
                  <p className="text-[11px] text-[var(--hf-text-muted)] mt-0.5">India · Built for global &amp; campus candidates</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                AI HireFlow started after seeing how many Indian students and software engineers were locked out of basic resume diagnostics by expensive USD subscriptions, or misled by tools that hallucinated fake revenue numbers onto their resumes.
              </p>
              <a
                href="mailto:rrachitkhandelwal@gmail.com"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--hf-text)] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>rrachitkhandelwal@gmail.com</span>
              </a>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.08} className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--hf-text)]">
                Our Transparent 4-Pillar Scoring Methodology
              </h2>
              <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                Every resume audit inside AI HireFlow uses the exact same weighted formula so you always understand what drove your score:
              </p>
            </div>

            <div className="hf-card divide-y divide-[var(--hf-border)]">
              {[
                { name: 'Core Technical & Skill Match', weight: '40%', desc: 'Explicit and contextual alignment between your documented skills and the target job description.' },
                { name: 'Measurable Impact & Hard Metrics', weight: '25%', desc: 'Concrete outcomes, scale, latency, throughput, or percentages anchored strictly in your actual work.' },
                { name: 'Role & Domain Relevance', weight: '20%', desc: 'Alignment across job title, seniority scope, and domain expectations.' },
                { name: 'Structure & ATS Parsability', weight: '15%', desc: 'Single-column text flow, standard headings, consistent dates, and clean text extractability.' }
              ].map((item) => (
                <div key={item.name} className="p-4 flex items-start justify-between gap-4">
                  <div className="space-y-0.5">
                    <h3 className="text-xs sm:text-sm font-semibold text-[var(--hf-text)]">{item.name}</h3>
                    <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[var(--hf-success)] shrink-0">{item.weight}</span>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: FileSearch,
              title: 'No Fabricated Metrics',
              desc: 'Our XYZ bullet rewrites never invent fake revenue, user counts, or job titles. Every suggestion stays grounded in what you actually built.'
            },
            {
              icon: ShieldCheck,
              title: 'DPDP Act Privacy Commitment',
              desc: 'Resumes contain personal data. We protect candidate records under India’s Digital Personal Data Protection (DPDP) Act, 2023 with full deletion rights.'
            },
            {
              icon: Scale,
              title: 'Candidate-Side Only',
              desc: 'AI HireFlow is built strictly for job seekers and students — not employer surveillance or automated candidate rejection.'
            }
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="hf-card p-6 space-y-3">
                <div className="w-9 h-9 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-[var(--hf-text)]">{card.title}</h3>
                <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--hf-text)]">
            Try the ATS Resume Checker Free
          </h2>
          <p className="text-sm text-[var(--hf-text-secondary)]">
            Get 150 renewing daily AI credits to audit your resume, build a clean single-column PDF, and prepare for interviews.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/analyzer" className="group hf-btn-primary min-h-[44px] px-6 rounded-lg gap-2">
              <span>Analyze my resume</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/pricing" className="hf-btn-secondary min-h-[44px] px-5 rounded-lg">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
