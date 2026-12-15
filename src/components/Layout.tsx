import { User } from 'firebase/auth';
import Navbar from './Navbar';
import { motion } from 'motion/react';
import { useLocation, Link } from 'react-router-dom';
import { ReactNode, lazy, Suspense } from 'react';
import HireFlowLogo from './HireFlowLogo';
import { usePlan } from '../context/PlanContext';

const UpgradeModal = lazy(() => import('./UpgradeModal'));
const OnboardingTour = lazy(() => import('./OnboardingTour'));
const ThreeAmbientBackground = lazy(() => import('./three/ThreeAmbientBackground'));

interface LayoutProps {
  user: User | null;
  children: ReactNode;
}

export const PUBLIC_SEO_ROUTES = [
  '/',
  '/pricing',
  '/about',
  '/resume-analyzer',
  '/resume-editor',
  '/job-finder',
  '/job-tracker',
  '/career-advisor',
  '/interview-lab',
  '/guides',
  '/campus-placement-prep',
  '/outreach-hub',
  '/ats-resume-checker-freshers',
  '/software-engineer-resume-checker',
  '/data-analyst-resume-checker',
  '/product-manager-resume-checker',
  '/resume-vs-job-description-matcher',
  '/tcs-infosys-wipro-placement-prep',
  '/ai-hireflow-vs-jobscan-resume-worded',
  '/guides/how-to-beat-ats-2026',
  '/guides/xyz-resume-bullet-examples',
  '/guides/star-method-interview-guide',
  '/guides/fresher-resume-format-india-2026',
  '/guides/cold-email-recruiter-templates-india',
  '/guides/canva-resume-ats-friendly-india',
  '/guides/90-day-notice-period-resume-india',
  '/guides/service-to-product-company-resume-india',
  '/guides/naukri-ats-resume-score-optimization',
  '/guides/overleaf-latex-resume-ats-friendly-india',
  '/guides/career-gap-resume-explanation-india-2026',
  '/guides/final-year-btech-project-resume-examples',
  '/guides/non-tech-to-tech-resume-switch-india',
  '/guides/off-campus-placement-roadmap-tier-3-india',
  '/guides/google-docs-vs-word-ats-resume-format',
  '/guides/resume-summary-examples-freshers-india',
  '/guides/internship-resume-format-2nd-3rd-year-india',
  '/guides/salary-negotiation-email-templates-india-ctc',
  '/guides/ats-resume-checklist-mba-freshers-india',
  '/ats-resume-checker',
  '/resume-builder',
  '/ai-interview-preparation',
  '/ai-job-search',
  '/career-roadmap',
  '/privacy',
  '/privacy-policy',
  '/terms',
  '/terms-and-conditions',
  '/refund',
  '/refund-policy',
  '/refund-and-cancellation',
  '/contact',
  '/contact-us'
];

export default function Layout({ user, children }: LayoutProps) {
  const location = useLocation();
  const { isUpgradeModalOpen } = usePlan();
  const isPublicRoute = PUBLIC_SEO_ROUTES.includes(location.pathname);
  const showAppSidebar = !isPublicRoute;

  return (
    <div className="hf-noise-overlay relative min-h-screen flex flex-col overflow-x-clip bg-transparent selection:bg-[var(--hf-cta)] selection:text-[var(--hf-btn-primary-text)] text-[var(--hf-text)] transition-colors duration-150">
      <Suspense fallback={null}>
        <ThreeAmbientBackground />
      </Suspense>
      <Navbar user={user} />
      {isUpgradeModalOpen && (
        <Suspense fallback={null}>
          <UpgradeModal />
        </Suspense>
      )}
      {user && showAppSidebar && (
        <Suspense fallback={null}>
          <OnboardingTour />
        </Suspense>
      )}
      <main className={showAppSidebar ? "relative z-10 flex-1 pt-20 sm:pt-22 pb-28 md:pb-12 lg:ml-60 transition-all min-w-0" : "relative z-10 flex-1 min-w-0"}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
      </main>

      {isPublicRoute ? (
        <footer className="relative z-10 border-t border-[var(--hf-border)] bg-[var(--hf-surface)]/85 backdrop-blur-md transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--hf-border)]">
              {/* Brand Column */}
              <div className="md:col-span-4 space-y-3.5">
                <Link to="/" className="inline-flex items-center gap-2.5">
                  <HireFlowLogo className="w-7 h-7" />
                  <span className="font-sans font-bold text-xl tracking-tight text-[var(--hf-text)]">
                    AI HireFlow
                  </span>
                </Link>
                <p className="text-sm text-[var(--hf-text-secondary)] leading-relaxed max-w-sm">
                  Practical resume scoring, clearer bullet rewrites, verified job matching, and structured interview practice in one calm workspace.
                </p>
              </div>

              {/* Platform Column */}
              <div className="md:col-span-3 space-y-3">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-text)]">
                  Resume &amp; Jobs
                </h3>
                <ul className="space-y-2.5 text-sm text-[var(--hf-text-secondary)]">
                  <li>
                    <Link to="/resume-analyzer" className="hover:text-[var(--hf-cta)] transition-colors">Resume Analyzer</Link>
                  </li>
                  <li>
                    <Link to="/resume-editor" className="hover:text-[var(--hf-cta)] transition-colors">Resume Editor</Link>
                  </li>
                  <li>
                    <Link to="/job-finder" className="hover:text-[var(--hf-cta)] transition-colors">Job Finder</Link>
                  </li>
                  <li>
                    <Link to="/job-tracker" className="hover:text-[var(--hf-cta)] transition-colors">Job Tracker</Link>
                  </li>
                </ul>
              </div>

              {/* Preparation Column */}
              <div className="md:col-span-2 space-y-3">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-text)]">
                  Prep &amp; Guides
                </h3>
                <ul className="space-y-2.5 text-sm text-[var(--hf-text-secondary)]">
                  <li>
                    <Link to="/interview-lab" className="hover:text-[var(--hf-cta)] transition-colors">Interview Prep</Link>
                  </li>
                  <li>
                    <Link to="/career-advisor" className="hover:text-[var(--hf-cta)] transition-colors">Career Path</Link>
                  </li>
                  <li>
                    <Link to="/campus-placement-prep" className="hover:text-[var(--hf-cta)] transition-colors">Campus Prep</Link>
                  </li>
                  <li>
                    <Link to="/outreach-hub" className="hover:text-[var(--hf-cta)] transition-colors">Outreach Hub</Link>
                  </li>
                  <li>
                    <Link to="/guides" className="hover:text-[var(--hf-cta)] transition-colors">ATS &amp; Career Guides</Link>
                  </li>
                </ul>
              </div>

              {/* Legal & Support Column */}
              <div className="md:col-span-3 space-y-3">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--hf-text)]">
                  Company &amp; Legal
                </h3>
                <ul className="space-y-2.5 text-sm text-[var(--hf-text-secondary)]">
                  <li>
                    <Link to="/about" className="hover:text-[var(--hf-cta)] transition-colors">About AI HireFlow</Link>
                  </li>
                  <li>
                    <Link to="/pricing" className="hover:text-[var(--hf-cta)] transition-colors">Pricing (INR)</Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="hover:text-[var(--hf-cta)] transition-colors">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to="/terms" className="hover:text-[var(--hf-cta)] transition-colors">Terms &amp; Conditions</Link>
                  </li>
                  <li>
                    <Link to="/refund" className="hover:text-[var(--hf-cta)] transition-colors">Refund &amp; Cancellation</Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-[var(--hf-cta)] transition-colors">Contact Support</Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Popular Role Checkers & 2026 SEO Guides Internal Link Strip */}
            <div className="py-6 border-b border-[var(--hf-border)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--hf-text-secondary)]">
              <span className="font-sans font-semibold uppercase tracking-wider text-[11px] text-[var(--hf-text)]">
                Popular Checkers &amp; Guides:
              </span>
              <Link to="/resume-vs-job-description-matcher" className="hover:text-[var(--hf-cta)] transition-colors">Resume vs JD Matcher</Link>
              <Link to="/ats-resume-checker-freshers" className="hover:text-[var(--hf-cta)] transition-colors">Fresher ATS Checker</Link>
              <Link to="/software-engineer-resume-checker" className="hover:text-[var(--hf-cta)] transition-colors">SDE Resume Checker</Link>
              <Link to="/data-analyst-resume-checker" className="hover:text-[var(--hf-cta)] transition-colors">Data Analyst Checker</Link>
              <Link to="/product-manager-resume-checker" className="hover:text-[var(--hf-cta)] transition-colors">PM Resume Checker</Link>
              <Link to="/tcs-infosys-wipro-placement-prep" className="hover:text-[var(--hf-cta)] transition-colors">TCS/Infosys/Wipro Prep</Link>
              <Link to="/guides/fresher-resume-format-india-2026" className="hover:text-[var(--hf-cta)] transition-colors">Fresher Resume Format 2026</Link>
              <Link to="/guides/canva-resume-ats-friendly-india" className="hover:text-[var(--hf-cta)] transition-colors">Is Canva Resume ATS Friendly?</Link>
              <Link to="/guides/90-day-notice-period-resume-india" className="hover:text-[var(--hf-cta)] transition-colors">90-Day Notice Period Guide</Link>
              <Link to="/guides/service-to-product-company-resume-india" className="hover:text-[var(--hf-cta)] transition-colors">Service to Product Switch</Link>
              <Link to="/guides/naukri-ats-resume-score-optimization" className="hover:text-[var(--hf-cta)] transition-colors">Naukri ATS &amp; Headline Guide</Link>
              <Link to="/guides/overleaf-latex-resume-ats-friendly-india" className="hover:text-[var(--hf-cta)] transition-colors">Overleaf LaTeX ATS Check</Link>
              <Link to="/guides/career-gap-resume-explanation-india-2026" className="hover:text-[var(--hf-cta)] transition-colors">Career Gap Resume Guide</Link>
              <Link to="/guides/final-year-btech-project-resume-examples" className="hover:text-[var(--hf-cta)] transition-colors">B.Tech Project Examples</Link>
              <Link to="/guides/non-tech-to-tech-resume-switch-india" className="hover:text-[var(--hf-cta)] transition-colors">Non-IT to IT Resume</Link>
              <Link to="/guides/off-campus-placement-roadmap-tier-3-india" className="hover:text-[var(--hf-cta)] transition-colors">Tier-3 Off-Campus Roadmap</Link>
              <Link to="/guides/google-docs-vs-word-ats-resume-format" className="hover:text-[var(--hf-cta)] transition-colors">Google Docs vs Word ATS</Link>
              <Link to="/guides/resume-summary-examples-freshers-india" className="hover:text-[var(--hf-cta)] transition-colors">Fresher Resume Summaries</Link>
              <Link to="/guides/internship-resume-format-2nd-3rd-year-india" className="hover:text-[var(--hf-cta)] transition-colors">2nd/3rd Year Internship Resume</Link>
              <Link to="/guides/salary-negotiation-email-templates-india-ctc" className="hover:text-[var(--hf-cta)] transition-colors">India CTC Salary Negotiation</Link>
              <Link to="/guides/ats-resume-checklist-mba-freshers-india" className="hover:text-[var(--hf-cta)] transition-colors">MBA Fresher ATS Checklist</Link>
              <Link to="/guides/cold-email-recruiter-templates-india" className="hover:text-[var(--hf-cta)] transition-colors">Recruiter Cold Emails</Link>
              <Link to="/ai-hireflow-vs-jobscan-resume-worded" className="hover:text-[var(--hf-cta)] transition-colors">vs Jobscan &amp; Resume Worded</Link>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--hf-text-muted)]">
              <p>© {new Date().getFullYear()} AI HireFlow. Built for clearer job applications.</p>
              <div className="flex items-center gap-6">
                <Link to="/privacy" className="hover:text-[var(--hf-text)] transition-colors">Privacy</Link>
                <Link to="/terms" className="hover:text-[var(--hf-text)] transition-colors">Terms</Link>
                <Link to="/contact" className="hover:text-[var(--hf-text)] transition-colors">Support</Link>
              </div>
            </div>
          </div>
        </footer>
      ) : (
        <footer className="relative z-10 py-4 border-t border-[var(--hf-border)] bg-[var(--hf-bg)]/80 backdrop-blur-md mb-16 safe-area-pb md:mb-0 lg:ml-60 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--hf-text-muted)]">
            <span>© {new Date().getFullYear()} AI HireFlow</span>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-[var(--hf-text)] transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-[var(--hf-text)] transition-colors">Terms</Link>
              <Link to="/refund" className="hover:text-[var(--hf-text)] transition-colors">Refunds</Link>
              <Link to="/contact" className="hover:text-[var(--hf-text)] transition-colors">Support</Link>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
