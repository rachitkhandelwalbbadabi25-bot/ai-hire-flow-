import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout, { PUBLIC_SEO_ROUTES } from './components/Layout';
import { registerSafeWebMcpTools } from './lib/webMcp';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlanProvider } from './context/PlanContext';
import { SystemOSProvider } from './context/SystemOSContext';
import { A11yProvider } from './context/A11yContext';
import { AIProviderProvider } from './context/AIProviderContext';
import HireFlowLogo from './components/HireFlowLogo';
import {
  loadLanding,
  loadResumeAnalyzerSEO,
  loadResumeEditorSEO,
  loadJobFinderSEO,
  loadJobTrackerSEO,
  loadCareerAdvisorSEO,
  loadInterviewLabSEO,
  loadGuidesHub,
  loadSEOGuidePage,
  loadPrivacyPolicy,
  loadTermsAndConditions,
  loadRefundPolicy,
  loadContactUs,
  loadDashboard,
  loadResumeAnalyzer,
  loadJobTracker,
  loadJobFinder,
  loadInterviewSimulator,
  loadLearningPath,
  loadResumeEditor,
  loadProfile,
  loadCampusPlacement,
  loadOutreachHub,
  loadCreditsPage,
} from './lib/routePrefetch';

// Route-level lazy loading for public & SEO pages (keeps authenticated initial bundle lean)
const Landing = lazy(loadLanding);
const ResumeAnalyzerSEO = lazy(loadResumeAnalyzerSEO);
const ResumeEditorSEO = lazy(loadResumeEditorSEO);
const JobFinderSEO = lazy(loadJobFinderSEO);
const JobTrackerSEO = lazy(loadJobTrackerSEO);
const CareerAdvisorSEO = lazy(loadCareerAdvisorSEO);
const InterviewLabSEO = lazy(loadInterviewLabSEO);
const GuidesHub = lazy(loadGuidesHub);
const SEOGuidePage = lazy(loadSEOGuidePage);
const PrivacyPolicy = lazy(loadPrivacyPolicy);
const TermsAndConditions = lazy(loadTermsAndConditions);
const RefundPolicy = lazy(loadRefundPolicy);
const ContactUs = lazy(loadContactUs);
const Pricing = lazy(() => import('./pages/Pricing'));
const About = lazy(() => import('./pages/About'));

// Route-level lazy loading for authenticated application modules
const Dashboard = lazy(loadDashboard);
const ResumeAnalyzer = lazy(loadResumeAnalyzer);
const JobTracker = lazy(loadJobTracker);
const JobFinder = lazy(loadJobFinder);
const InterviewSimulator = lazy(loadInterviewSimulator);
const LearningPath = lazy(loadLearningPath);
const ResumeEditor = lazy(loadResumeEditor);
const Profile = lazy(loadProfile);
const CampusPlacement = lazy(loadCampusPlacement);
const OutreachHub = lazy(loadOutreachHub);
const CreditsPage = lazy(loadCreditsPage);

function hasCachedFirebaseSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('firebase:authUser:')) {
        return true;
      }
    }
  } catch {}
  return false;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center bg-[var(--hf-bg)] text-[var(--hf-text)]">
      <div className="flex flex-col items-center gap-4">
        <HireFlowLogo className="w-12 h-12 animate-pulse" />
        <div className="h-[2px] w-12 bg-[var(--hf-border)] rounded-full overflow-hidden">
          <div className="h-full bg-[var(--hf-cta)] animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
        </div>
      </div>
    </div>
  );
}

function WebMcpBridge() {
  const navigate = useNavigate();
  useEffect(() => {
    registerSafeWebMcpTools((targetUrl) => navigate(targetUrl));
  }, [navigate]);
  return null;
}

function AppRoutes() {
  const { user, loading: authLoading } = useAuth();
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isDedicatedPublicPage = pathname !== '/' && PUBLIC_SEO_ROUTES.includes(pathname);
  // Render immediately for public pages OR guests without a cached Firebase session (enables instant guest exploration)
  const canRenderImmediately = isDedicatedPublicPage || !hasCachedFirebaseSession();

  if (authLoading && !canRenderImmediately) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[var(--hf-bg)] text-[var(--hf-text)] transition-all duration-700">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <HireFlowLogo className="w-16 h-16 animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-[var(--hf-text)] font-sans font-bold uppercase tracking-[0.3em] text-sm ml-[0.3em]">AI HireFlow</h2>
            <div className="h-[2px] w-12 bg-[var(--hf-border)] rounded-full overflow-hidden">
               <div className="h-full bg-[var(--hf-cta)] animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
            </div>
            <p className="text-[var(--hf-text-secondary)] font-sans text-xs tracking-wide mt-2">Loading career platform</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <WebMcpBridge />
      <Layout user={user}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
            
            {/* Public Core AI Feature Landing Pages (Always crawlable & accessible without login) */}
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzerSEO />} />
            <Route path="/resume-editor" element={<ResumeEditorSEO />} />
            <Route path="/job-finder" element={<JobFinderSEO />} />
            <Route path="/job-tracker" element={<JobTrackerSEO />} />
            <Route path="/career-advisor" element={<CareerAdvisorSEO />} />
            <Route path="/interview-lab" element={<InterviewLabSEO />} />

            {/* High-Intent SEO Guides, Role Pages & Additional Public Tool Landings */}
            <Route path="/guides" element={<GuidesHub />} />
            <Route path="/campus-placement-prep" element={<SEOGuidePage slug="/campus-placement-prep" />} />
            <Route path="/outreach-hub" element={<SEOGuidePage slug="/outreach-hub" />} />
            <Route path="/ats-resume-checker-freshers" element={<SEOGuidePage slug="/ats-resume-checker-freshers" />} />
            <Route path="/software-engineer-resume-checker" element={<SEOGuidePage slug="/software-engineer-resume-checker" />} />
            <Route path="/data-analyst-resume-checker" element={<SEOGuidePage slug="/data-analyst-resume-checker" />} />
            <Route path="/product-manager-resume-checker" element={<SEOGuidePage slug="/product-manager-resume-checker" />} />
            <Route path="/resume-vs-job-description-matcher" element={<SEOGuidePage slug="/resume-vs-job-description-matcher" />} />
            <Route path="/tcs-infosys-wipro-placement-prep" element={<SEOGuidePage slug="/tcs-infosys-wipro-placement-prep" />} />
            <Route path="/ai-hireflow-vs-jobscan-resume-worded" element={<SEOGuidePage slug="/ai-hireflow-vs-jobscan-resume-worded" />} />
            <Route path="/guides/how-to-beat-ats-2026" element={<SEOGuidePage slug="/guides/how-to-beat-ats-2026" />} />
            <Route path="/guides/xyz-resume-bullet-examples" element={<SEOGuidePage slug="/guides/xyz-resume-bullet-examples" />} />
            <Route path="/guides/star-method-interview-guide" element={<SEOGuidePage slug="/guides/star-method-interview-guide" />} />
            <Route path="/guides/fresher-resume-format-india-2026" element={<SEOGuidePage slug="/guides/fresher-resume-format-india-2026" />} />
            <Route path="/guides/cold-email-recruiter-templates-india" element={<SEOGuidePage slug="/guides/cold-email-recruiter-templates-india" />} />
            <Route path="/guides/canva-resume-ats-friendly-india" element={<SEOGuidePage slug="/guides/canva-resume-ats-friendly-india" />} />
            <Route path="/guides/90-day-notice-period-resume-india" element={<SEOGuidePage slug="/guides/90-day-notice-period-resume-india" />} />
            <Route path="/guides/service-to-product-company-resume-india" element={<SEOGuidePage slug="/guides/service-to-product-company-resume-india" />} />
            <Route path="/guides/naukri-ats-resume-score-optimization" element={<SEOGuidePage slug="/guides/naukri-ats-resume-score-optimization" />} />
            <Route path="/guides/overleaf-latex-resume-ats-friendly-india" element={<SEOGuidePage slug="/guides/overleaf-latex-resume-ats-friendly-india" />} />
            <Route path="/guides/career-gap-resume-explanation-india-2026" element={<SEOGuidePage slug="/guides/career-gap-resume-explanation-india-2026" />} />
            <Route path="/guides/final-year-btech-project-resume-examples" element={<SEOGuidePage slug="/guides/final-year-btech-project-resume-examples" />} />
            <Route path="/guides/non-tech-to-tech-resume-switch-india" element={<SEOGuidePage slug="/guides/non-tech-to-tech-resume-switch-india" />} />
            <Route path="/guides/off-campus-placement-roadmap-tier-3-india" element={<SEOGuidePage slug="/guides/off-campus-placement-roadmap-tier-3-india" />} />
            <Route path="/guides/google-docs-vs-word-ats-resume-format" element={<SEOGuidePage slug="/guides/google-docs-vs-word-ats-resume-format" />} />
            <Route path="/guides/resume-summary-examples-freshers-india" element={<SEOGuidePage slug="/guides/resume-summary-examples-freshers-india" />} />
            <Route path="/guides/internship-resume-format-2nd-3rd-year-india" element={<SEOGuidePage slug="/guides/internship-resume-format-2nd-3rd-year-india" />} />
            <Route path="/guides/salary-negotiation-email-templates-india-ctc" element={<SEOGuidePage slug="/guides/salary-negotiation-email-templates-india-ctc" />} />
            <Route path="/guides/ats-resume-checklist-mba-freshers-india" element={<SEOGuidePage slug="/guides/ats-resume-checklist-mba-freshers-india" />} />

            {/* Backward-Compatible Public Aliases (Also crawlable & accessible without login) */}
            <Route path="/ats-resume-checker" element={<ResumeAnalyzerSEO />} />
            <Route path="/resume-builder" element={<ResumeEditorSEO />} />
            <Route path="/ai-job-search" element={<JobFinderSEO />} />
            <Route path="/career-roadmap" element={<CareerAdvisorSEO />} />
            <Route path="/ai-interview-preparation" element={<InterviewLabSEO />} />

            {/* Public Legal & Support Pages (Always accessible) */}
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/refund" element={<RefundPolicy />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/refund-and-cancellation" element={<RefundPolicy />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/contact-us" element={<ContactUs />} />

            {/* Interactive Workspace Routes (Open for guest exploration; AI & save actions trigger Sign-In modal) */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analyzer" element={<ResumeAnalyzer />} />
            <Route path="/finder" element={<JobFinder />} />
            <Route path="/interview" element={<InterviewSimulator />} />
            <Route path="/learning" element={<LearningPath />} />
            <Route path="/roadmap" element={<LearningPath />} />
            <Route path="/editor" element={<ResumeEditor />} />
            <Route path="/jobs" element={<JobTracker />} />
            <Route path="/tracker" element={<JobTracker />} />
            <Route path="/campus" element={<CampusPlacement />} />
            <Route path="/outreach" element={<OutreachHub />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/credits" element={<CreditsPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default function App() {
  return (
    <A11yProvider>
      <AuthProvider>
        <PlanProvider>
          <AIProviderProvider>
            <SystemOSProvider>
              <ThemeProvider>
                <AppRoutes />
              </ThemeProvider>
            </SystemOSProvider>
          </AIProviderProvider>
        </PlanProvider>
      </AuthProvider>
    </A11yProvider>
  );
}
