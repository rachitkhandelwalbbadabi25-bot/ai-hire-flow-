import { Link, useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ShieldCheck, Sparkles, CreditCard } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { SUBSCRIPTION_PLANS } from '../constants/subscriptionPlans';
import { useAuth } from '../context/AuthContext';
import { usePlan } from '../context/PlanContext';
import { FadeInSection } from '../components/AnimatedPrimitives';

export default function Pricing() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openUpgradeModal } = usePlan();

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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.aihireflow.in/pricing#webpage',
        url: 'https://www.aihireflow.in/pricing',
        name: 'Pricing — AI HireFlow ATS Resume Checker & Career Suite',
        description: 'Transparent INR pricing for AI HireFlow: Free forever with 150 daily credits, Pro at ₹149/month (500 daily credits), and Premium at ₹249/month (800 daily credits) via Razorpay.'
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.aihireflow.in/#software',
        name: 'AI HireFlow ATS Resume Checker & Career Suite',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        offers: [
          { '@type': 'Offer', name: 'Free Plan', price: '0', priceCurrency: 'INR', description: '150 renewing daily AI credits, 5 ATS analyses/week, 10 job searches/day, and 3 interview labs/week.' },
          { '@type': 'Offer', name: 'Pro Plan', price: '149', priceCurrency: 'INR', description: '500 daily AI credits, 20 ATS analyses/month, 30 job searches/day, 15 interview labs/month, and 75 tracked jobs/month.' },
          { '@type': 'Offer', name: 'Premium Plan', price: '249', priceCurrency: 'INR', description: '800 daily AI credits, 50 ATS analyses/month, high/unlimited job searches, 30 interview labs/month, and unlimited job tracker.' }
        ]
      }
    ]
  };

  const faqs = [
    {
      q: 'What is included in the Free plan (₹0)?',
      a: 'Every account receives 150 free AI credits that refresh daily — no credit card required. It includes 5 ATS analyses/week, 10 job searches/day, 3 interview labs/week, 10 tracked jobs/month, 2 resume edits/month, and 5 Career Advisor chats/day.'
    },
    {
      q: 'How are Pro (₹149/month) and Premium (₹249/month) billed in India?',
      a: 'Payments are processed securely in INR via Razorpay (UPI, debit/credit cards, net banking). Pro gives 500 daily AI credits and Premium gives 800 daily AI credits — upgrade only when you need higher daily volume.'
    },
    {
      q: 'What is the refund & cancellation policy?',
      a: 'You can cancel anytime before your next billing cycle. For duplicate charges, failed credit delivery, or eligible refund requests within 7 days of purchase, review our Refund & Cancellation Policy or contact support@aihireflow.in.'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent text-[var(--hf-text)]">
      <SEOHead
        title="Pricing (₹0 Free, ₹149 Pro, ₹249 Premium) — AI HireFlow ATS Resume Checker"
        description="Simple, transparent INR pricing for AI HireFlow. Start free with 150 daily credits, or upgrade to Pro (₹149/mo, 500 credits/day) or Premium (₹249/mo, 800 credits/day) via Razorpay."
        canonicalPath="/pricing"
        jsonLd={jsonLd}
      />

      <section className="relative pt-28 sm:pt-34 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask" aria-hidden="true" />
        <div className="hf-dark-horizon" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-5">
          <span className="hf-badge hf-badge-teal">
            <Sparkles className="w-3.5 h-3.5" /> Transparent INR Pricing · Razorpay &amp; UPI
          </span>
          <h1 className="font-sans font-semibold text-4xl sm:text-5xl tracking-[-0.035em] text-[var(--hf-text)] leading-[1.08]">
            Start free with 150 daily credits—{' '}
            <span className="text-[var(--hf-text-secondary)]">upgrade only when you need more volume.</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            No hidden USD paywalls or 2-scan lifetime caps. Every tier uses the same transparent 4-pillar ATS rubric: Core Technical &amp; Skill Match (40%), Measurable Impact &amp; Hard Metrics (25%), Role &amp; Domain Relevance (20%), and Structure &amp; ATS Parsability (15%).
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Free */}
          <FadeInSection delay={0.04}>
            <div className="hf-card hf-card-interactive p-7 h-full flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-sans text-xl font-semibold text-[var(--hf-text)]">{SUBSCRIPTION_PLANS.free.name}</h2>
                  <span className="hf-badge">Free forever</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">{SUBSCRIPTION_PLANS.free.tagline}</p>
                <div className="pt-1 flex items-baseline gap-1.5">
                  <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[var(--hf-text)]">
                    {SUBSCRIPTION_PLANS.free.priceFormatted.INR}
                  </span>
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
                className="hf-btn-secondary w-full min-h-[44px] rounded-lg"
              >
                {user ? 'Open workspace' : 'Start free'}
              </button>
            </div>
          </FadeInSection>

          {/* Pro */}
          <FadeInSection delay={0.08}>
            <div className="hf-glow-frame hf-border-beam hf-specular-sweep relative overflow-hidden p-7 rounded-2xl bg-[var(--hf-surface)] h-full flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-sans text-xl font-semibold text-[var(--hf-text)]">{SUBSCRIPTION_PLANS.pro.name}</h2>
                  <span className="hf-badge hf-badge-teal">{SUBSCRIPTION_PLANS.pro.badge}</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">{SUBSCRIPTION_PLANS.pro.tagline}</p>
                <div className="pt-1 flex items-baseline gap-1.5">
                  <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[var(--hf-text)]">
                    {SUBSCRIPTION_PLANS.pro.priceFormatted.INR}
                  </span>
                  <span className="text-xs text-[var(--hf-text-muted)]">{SUBSCRIPTION_PLANS.pro.period}</span>
                </div>
                <div className="pt-5 border-t border-[var(--hf-border)] space-y-3">
                  {SUBSCRIPTION_PLANS.pro.bulletFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--hf-text)] font-medium">
                      <Check className="w-4 h-4 text-[var(--hf-success)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handlePlanAction('pro')}
                className="group hf-btn-primary w-full min-h-[44px] rounded-lg gap-1.5"
              >
                <span>Upgrade to Pro</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </FadeInSection>

          {/* Premium */}
          <FadeInSection delay={0.12}>
            <div className="hf-card hf-card-interactive p-7 h-full flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-sans text-xl font-semibold text-[var(--hf-text)]">{SUBSCRIPTION_PLANS.premium.name}</h2>
                  <span className="hf-badge">All-Access</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">{SUBSCRIPTION_PLANS.premium.tagline}</p>
                <div className="pt-1 flex items-baseline gap-1.5">
                  <span className="font-sans text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[var(--hf-text)]">
                    {SUBSCRIPTION_PLANS.premium.priceFormatted.INR}
                  </span>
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
                className="hf-btn-secondary w-full min-h-[44px] rounded-lg"
              >
                Upgrade to Premium
              </button>
            </div>
          </FadeInSection>
        </div>

        <div className="max-w-4xl mx-auto mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--hf-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[var(--hf-success)]" /> Secured by Razorpay (UPI, Cards, Net Banking)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-[var(--hf-text-muted)]" /> No card required for the Free tier
          </span>
          <Link to="/refund" className="underline hover:text-[var(--hf-text)]">
            View Refund &amp; Cancellation Policy
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--hf-text)]">
            Billing &amp; Pricing FAQs
          </h2>
          <div className="divide-y divide-[var(--hf-border)] border-y border-[var(--hf-border)]">
            {faqs.map((item, idx) => (
              <div key={idx} className="py-5 space-y-2">
                <h3 className="text-sm sm:text-base font-semibold text-[var(--hf-text)]">{item.q}</h3>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
