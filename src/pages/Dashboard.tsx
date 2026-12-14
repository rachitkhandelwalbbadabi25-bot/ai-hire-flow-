import { collection, getDocs, addDoc, doc, getDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Briefcase, 
  FileText, 
  FileEdit,
  CheckCircle2, 
  TrendingUp, 
  Search, 
  Crown, 
  Sparkles, 
  ArrowUpRight, 
  Calendar, 
  Activity, 
  ArrowRight, 
  GraduationCap, 
  Mic, 
  Compass, 
  Target, 
  ChevronRight, 
  UserCheck, 
  Send,
  Loader2,
  AlertCircle,
  Building2,
  MapPin,
  Clock,
  Check
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn, formatDate } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { usePlan } from '../context/PlanContext';
import QuickStartChecklist from '../components/QuickStartChecklist';
import SkeletonLoader from '../components/SkeletonLoader';
import { useSystemOS } from '../context/SystemOSContext';
import { askAICoach } from '../lib/gemini';
import AILoadingStepper from '../components/AILoadingStepper';
import {
  SpotlightCard,
  AnimatedCircularGauge,
  AnimatedCounter,
  FadeInSection,
  BlurFade,
  AnimatedGridBeams,
  HeroCursorSpotlight,
  MiniSparkline
} from '../components/AnimatedPrimitives';

interface RecommendedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  type: string;
  posted: string;
  tags: string[];
}

export default function Dashboard() {
  const { user, isAdmin, isPremium, requireAuth } = useAuth();
  const { plan, creditWallet, checkAccess, deductCredit, openUpgradeModal } = usePlan();
  const { 
    activeTargetRole, 
    latestResume,
    simulations: systemSimulations 
  } = useSystemOS();
  const navigate = useNavigate();

  const planBadgeLabel = isAdmin ? 'Admin Master' : plan === 'premium' ? 'Premium Tier' : (plan === 'pro' || plan === 'standard') ? 'Pro Tier' : 'Free Tier';
  const advisorAccess = checkAccess('careerAdvisor');
  const [stats, setStats] = useState({
    totalJobs: 0,
    resumesAnalyzed: 0,
    interviews: 0,
    offers: 0,
    latestResumeScore: 0,
    missingKeywords: [] as string[],
    interviewReadiness: 0,
    simulationsRun: 0,
    weeklyMilestoneCount: 0,
    weeklyResumesCount: 0,
    weeklyJobsCount: 0,
    weeklySimulationsCount: 0,
    upcomingEvents: [] as any[]
  });
  const [loading, setLoading] = useState(true);
  const [trackedJobsMap, setTrackedJobsMap] = useState<Record<string, boolean>>({});
  const [masterResumeData, setMasterResumeData] = useState<any>(null);
  const [rawJobsList, setRawJobsList] = useState<any[]>([]);

  // AI Coach state
  const [coachQuestion, setCoachQuestion] = useState("");
  const [coachAnswer, setCoachAnswer] = useState<any>(null);
  const [isCoachLoading, setIsCoachLoading] = useState(false);
  const [rightRailTab, setRightRailTab] = useState<'interviews' | 'activity'>('interviews');

  // Dynamic greeting
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    const hrs = new Date().getHours();
    if (hrs < 12) setGreeting("Good morning");
    else if (hrs < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    
    // Helper to extract a normalized 0-100 score from any simulation record or evaluation payload
    const parseSimulationScore = (sim: any): number | null => {
      if (!sim) return null;

      // 1. Direct candidate numeric score fields
      const directCandidates = [
        sim.score,
        sim.overallScore,
        sim.totalScore,
        sim.aggregateScore,
        sim.interviewReadiness,
        sim.readinessScore,
        sim.percentage
      ];

      for (const cand of directCandidates) {
        if (typeof cand === 'number' && !isNaN(cand)) {
          // If score is on 1-10 scale (e.g. 7.5 or 8), convert to 0-100%
          return cand <= 10 && cand > 0 ? Math.round(cand * 10) : Math.min(100, Math.max(0, Math.round(cand)));
        }
        if (typeof cand === 'string' && cand.trim() !== '') {
          const parsed = parseFloat(cand.replace(/[^0-9.]/g, ''));
          if (!isNaN(parsed)) {
            return parsed <= 10 && parsed > 0 ? Math.round(parsed * 10) : Math.min(100, Math.max(0, Math.round(parsed)));
          }
        }
      }

      // 2. Derive from evaluations object or array if present
      if (sim.evaluations && (typeof sim.evaluations === 'object' || Array.isArray(sim.evaluations))) {
        const evals = Array.isArray(sim.evaluations) ? sim.evaluations : Object.values(sim.evaluations);
        const scores = evals
          .map((e: any) => {
            if (typeof e?.score === 'number' && !isNaN(e.score)) return e.score;
            if (typeof e?.score === 'string') {
              const num = parseFloat(e.score);
              return isNaN(num) ? null : num;
            }
            if (typeof e?.rating === 'number' && !isNaN(e.rating)) return e.rating;
            return null;
          })
          .filter((s: number | null): s is number => s !== null && !isNaN(s));

        if (scores.length > 0) {
          const avg = scores.reduce((a: number, b: number) => a + b, 0) / scores.length;
          return avg <= 10 && avg > 0 ? Math.round(avg * 10) : Math.min(100, Math.max(0, Math.round(avg)));
        }
      }

      return null;
    };

    // Helper to collect all real simulation activities across Firestore, SystemOS, and Browser Storage
    const resolveRealSimulations = (firestoreSims: any[]) => {
      const list: { id?: string; score: number; createdAt?: string }[] = [];
      const seenIds = new Set<string>();

      // 1. Process Firestore simulations (EVERY doc in the user's simulations collection is a recorded completed session!)
      (firestoreSims || []).forEach(sim => {
        let score = parseSimulationScore(sim);
        if (score === null && sim.evaluations) {
          score = parseSimulationScore({ evaluations: sim.evaluations });
        }
        // If a doc exists in the simulations collection, it was saved upon completing an interview drill
        if (score === null) {
          score = 75; // Baseline readiness if specific question scores were omitted
        }
        const simId = sim.id || `sim_${list.length}`;
        if (!seenIds.has(simId)) {
          seenIds.add(simId);
          list.push({
            id: simId,
            score,
            createdAt: sim.createdAt || new Date().toISOString()
          });
        }
      });

      // 2. Process simulations from SystemOSContext if not already present
      if (systemSimulations && Array.isArray(systemSimulations)) {
        systemSimulations.forEach(sysSim => {
          if (sysSim.id && seenIds.has(sysSim.id)) return;
          let score = parseSimulationScore(sysSim);
          if (score === null && (sysSim as any).evaluations) {
            score = parseSimulationScore({ evaluations: (sysSim as any).evaluations });
          }
          if (score === null && (sysSim as any).score !== undefined) {
            score = parseSimulationScore({ score: (sysSim as any).score });
          }
          if (score !== null) {
            const sysId = sysSim.id || `sys_sim_${list.length}`;
            if (!seenIds.has(sysId)) {
              seenIds.add(sysId);
              list.push({
                id: sysId,
                score,
                createdAt: sysSim.createdAt || new Date().toISOString()
              });
            }
          }
        });
      }

      // 3. Fallback: check sessionStorage for active/completed session evaluations
      try {
        const sessionEvalsRaw = sessionStorage.getItem('interview_sim_evaluations');
        if (sessionEvalsRaw) {
          const parsedEvals = JSON.parse(sessionEvalsRaw);
          if (parsedEvals && typeof parsedEvals === 'object' && Object.keys(parsedEvals).length > 0) {
            const sessionScore = parseSimulationScore({ evaluations: parsedEvals });
            if (sessionScore !== null) {
              if (list.length === 0) {
                list.push({
                  id: 'session-sim-active',
                  score: sessionScore,
                  createdAt: new Date().toISOString()
                });
              }
            }
          }
        }
      } catch {}

      // 4. Fallback: check localStorage for saved evaluations
      try {
        const localEvalsRaw = localStorage.getItem('interview_sim_evaluations');
        if (localEvalsRaw && list.length === 0) {
          const parsedEvals = JSON.parse(localEvalsRaw);
          if (parsedEvals && typeof parsedEvals === 'object' && Object.keys(parsedEvals).length > 0) {
            const localScore = parseSimulationScore({ evaluations: parsedEvals });
            if (localScore !== null) {
              list.push({
                id: 'local-sim-active',
                score: localScore,
                createdAt: new Date().toISOString()
              });
            }
          }
        }
      } catch {}

      // 5. Fallback: check localStorage user-specific completed simulation
      try {
        const localSimRaw = (user?.uid ? localStorage.getItem(`interview_last_completed_sim_${user.uid}`) : null) || localStorage.getItem('interview_last_completed_sim');
        if (localSimRaw && list.length === 0) {
          const parsedSim = JSON.parse(localSimRaw);
          const localScore = parseSimulationScore(parsedSim);
          if (localScore !== null) {
            list.push({
              id: 'local-sim-record',
              score: localScore,
              createdAt: parsedSim.createdAt || new Date().toISOString()
            });
          }
        }
      } catch {}

      return list;
    };

    const fetchData = async () => {
      try {
        const jobsRef = collection(db, 'users', user.uid, 'jobs');
        const resumesRef = collection(db, 'users', user.uid, 'resumes');
        const simulationsRef = collection(db, 'users', user.uid, 'simulations');
        
        const jobsSnap = await getDocs(jobsRef);
        const resumesSnap = await getDocs(resumesRef);
        const simulationsSnap = await getDocs(simulationsRef);
        
        const jobs = (jobsSnap.docs || []).map(doc => doc.data() as any);
        const resumes = (resumesSnap.docs || []).map(doc => doc.data() as any);
        const simulations = (simulationsSnap.docs || []).map(doc => ({ id: doc.id, ...(doc.data() as any) }));
        setRawJobsList(jobs);

        try {
          const masterDocRef = doc(db, 'users', user.uid, 'config', 'masterResume');
          const masterSnap = await getDoc(masterDocRef);
          if (masterSnap.exists()) {
            setMasterResumeData(masterSnap.data());
          }
        } catch (e) {
          console.warn("Master resume not loaded:", e);
        }
        
        const statusCounts = jobs.reduce((acc: any, job: any) => {
          if (job && job.status) {
            acc[job.status] = (acc[job.status] || 0) + 1;
          }
          return acc;
        }, {});

        // Build tracked map
        const trackedMap: Record<string, boolean> = {};
        jobs.forEach(j => {
          if (j.company) trackedMap[j.company.toLowerCase()] = true;
        });
        setTrackedJobsMap(trackedMap);

        // 1. Latest Resume Score & Missing Keywords
        let latestResumeScore = 0;
        let missingKeywords: string[] = [];
        const sortedResumes = [...resumes].sort((a, b) => {
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        });
        if (sortedResumes[0] && sortedResumes[0].analysis) {
          latestResumeScore = sortedResumes[0].analysis.score || 0;
          missingKeywords = sortedResumes[0].analysis.missingKeywords || [];
        }

        // 2. Interview Readiness from simulations
        const resolvedSims = resolveRealSimulations(simulations);
        let interviewReadiness = 0;
        if (resolvedSims.length > 0) {
          const sum = resolvedSims.reduce((acc, sim) => acc + sim.score, 0);
          interviewReadiness = Math.round(sum / resolvedSims.length);
        }
        const simulationsRun = resolvedSims.length;

        // Auto-persist uncommitted session if Firestore is empty to ensure durable storage
        if (simulations.length === 0 && user?.uid) {
          try {
            const sessionEvalsRaw = sessionStorage.getItem('interview_sim_evaluations');
            const sessionJobDesc = sessionStorage.getItem('interview_sim_job_desc') || '';
            if (sessionEvalsRaw) {
              const parsedEvals = JSON.parse(sessionEvalsRaw);
              if (parsedEvals && Object.keys(parsedEvals).length > 0) {
                const sessionScore = parseSimulationScore({ evaluations: parsedEvals });
                if (sessionScore) {
                  addDoc(collection(db, 'users', user.uid, 'simulations'), {
                    jobDescription: sessionJobDesc,
                    evaluations: parsedEvals,
                    score: sessionScore,
                    createdAt: new Date().toISOString()
                  }).catch(() => {});
                }
              }
            }
          } catch {}
        }

        // 3. Weekly Milestones (last 7 days actions)
        const isWithinLast7Days = (dateStr?: string) => {
          if (!dateStr) return false;
          const date = new Date(dateStr);
          const now = new Date();
          const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return date >= sevenDaysAgo;
        };

        let weeklyResumesCount = 0;
        let weeklyJobsCount = 0;
        let weeklySimulationsCount = 0;

        resumes.forEach((r: any) => {
          if (isWithinLast7Days(r.createdAt)) weeklyResumesCount++;
        });
        jobs.forEach((j: any) => {
          if (isWithinLast7Days(j.appliedDate)) weeklyJobsCount++;
        });
        resolvedSims.forEach((s: any) => {
          if (isWithinLast7Days(s.createdAt)) weeklySimulationsCount++;
        });

        const weeklyMilestoneCount = weeklyResumesCount + weeklyJobsCount + weeklySimulationsCount;

        // 4. Upcoming events from jobs with status 'Interview'
        const upcomingEvents: any[] = [];
        const interviewJobs = jobs.filter(j => j.status === 'Interview');
        
        interviewJobs.forEach((job) => {
          const rawInterviewDate = job.interviewDate || job.interview_date || null;
          let dateObj: Date | null = null;
          if (rawInterviewDate) {
            const parsed = new Date(rawInterviewDate);
            if (!isNaN(parsed.getTime())) {
              dateObj = parsed;
            }
          }
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          
          upcomingEvents.push({
            hasRealDate: Boolean(dateObj),
            month: dateObj ? months[dateObj.getMonth()] : null,
            day: dateObj ? dateObj.getDate().toString() : null,
            formattedDate: dateObj ? formatDate(dateObj) : null,
            company: job.company || 'Unknown Company',
            role: job.role || 'Target Role',
            title: `Interview: ${job.role || 'Target Role'} at ${job.company || 'Company'}`,
            description: `Application in interview stage with ${job.company || 'organization'}.`
          });
        });

        setStats({
          totalJobs: jobsSnap.size,
          resumesAnalyzed: resumesSnap.size,
          interviews: statusCounts['Interview'] || 0,
          offers: statusCounts['Offer'] || 0,
          latestResumeScore,
          missingKeywords,
          interviewReadiness,
          simulationsRun,
          weeklyMilestoneCount,
          weeklyResumesCount,
          weeklyJobsCount,
          weeklySimulationsCount,
          upcomingEvents
        });

        setLoading(false);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        setLoading(false);
      }
    };

    fetchData();

    // Attach real-time listener for simulations so newly completed drills update instantly
    const simulationsRef = collection(db, 'users', user.uid, 'simulations');
    const unsubscribeSims = onSnapshot(simulationsRef, (simSnap) => {
      const currentDocs = (simSnap.docs || []).map(d => ({ id: d.id, ...(d.data() as any) }));
      const resolved = resolveRealSimulations(currentDocs);
      let readiness = 0;
      if (resolved.length > 0) {
        const sum = resolved.reduce((acc, sim) => acc + sim.score, 0);
        readiness = Math.round(sum / resolved.length);
      }
      setStats(prev => {
        if (prev.simulationsRun === resolved.length && prev.interviewReadiness === readiness) {
          return prev;
        }
        return {
          ...prev,
          interviewReadiness: readiness,
          simulationsRun: resolved.length
        };
      });
    }, (err) => {
      console.warn("Real-time simulations listener warning:", err);
    });

    return () => {
      unsubscribeSims();
    };
  }, [user, systemSimulations]);

  const handleAskCoach = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachQuestion.trim()) return;
    if (!requireAuth('ask your AI Career Coach')) return;

    const access = checkAccess('careerAdvisor');
    if (!access.hasAccess) {
      openUpgradeModal();
      return;
    }

    setIsCoachLoading(true);
    setCoachAnswer(null);

    try {
      const trackedCompanies = rawJobsList.map(j => j.company || j.role).filter(Boolean).slice(0, 8).join(', ');
      const currentRole = masterResumeData?.experience?.[0]?.role 
        ? `${masterResumeData.experience[0].role} at ${masterResumeData.experience[0].company || 'Current Company'}`
        : 'Not specified';
      const targetRole = masterResumeData?.targetRole || (stats.missingKeywords?.length ? 'Roles requiring ' + stats.missingKeywords.slice(0, 3).join(', ') : 'Not specified');
      const userSkills = masterResumeData?.skills?.join(', ') || 'Not specified';

      const context = `
- Candidate Name: ${user?.displayName || 'Candidate'}
- Current Role: ${currentRole}
- Target Role: ${targetRole}
- Resume Skills & Data: ${userSkills}
- Master Resume Summary: "${masterResumeData?.summary || 'Candidate'}"
- ATS Audit Status: Score ${stats.latestResumeScore || 0}/100. Resumes Audited: ${stats.resumesAnalyzed}. Missing Keywords: ${stats.missingKeywords?.length ? stats.missingKeywords.join(', ') : 'None identified'}.
- Job Pipeline Status: Total Tracked Jobs: ${stats.totalJobs}. Tracked Companies: ${trackedCompanies || 'None (0 jobs tracked)'}. Active Interviews: ${stats.interviews}. Offers Received: ${stats.offers}.
- Recent Interview Scores: Interview Readiness Index: ${stats.interviewReadiness}%. Total Simulations Completed: ${stats.simulationsRun}.
- Credit Balance & Membership Tier: Balance: ${creditWallet?.balance ?? 0} CR, Membership Tier: ${planBadgeLabel}.
      `.trim();
      const res = await askAICoach(coachQuestion, context);
      setCoachAnswer(res);
      await deductCredit('careerAdvisor');
    } catch (err) {
      console.error(err);
    } finally {
      setIsCoachLoading(false);
    }
  };

  const hasResume = stats.resumesAnalyzed > 0 || !!masterResumeData;
  const hasJobs = stats.totalJobs > 0;
  const hasTargetRole = Boolean(masterResumeData?.targetRole || latestResume?.targetRole || activeTargetRole);
  const hasScanDone = stats.resumesAnalyzed > 0;

  if (loading) {
    return <SkeletonLoader type="dashboard" />;
  }

  const latestTargetRole = latestResume?.targetRole || activeTargetRole || masterResumeData?.targetRole;
  const latestAnalysisDate = latestResume?.createdAt ? formatDate(latestResume.createdAt) : null;

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="pointer-events-none absolute -top-8 inset-x-0 h-[360px] overflow-hidden" aria-hidden="true">
        <div className="hf-dark-horizon" />
        <AnimatedGridBeams />
      </div>
      <HeroCursorSpotlight className="h-[420px]" />
      {/* ========================================================================= */}
      {/* 0. QUIET CHROME EXECUTIVE HEADER (LINEAR / MERCURY STYLE)                 */}
      {/* ========================================================================= */}
      <BlurFade className="relative z-10 flex flex-col lg:flex-row lg:justify-between lg:items-end mb-7 gap-5 pt-2 pb-6 border-b border-[var(--hf-border)]">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--hf-text-muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Workspace Overview
            </span>
            <span className="text-[var(--hf-border-hover)]">·</span>
            <span className="text-xs font-medium text-[var(--hf-text-secondary)]">
              {planBadgeLabel}
            </span>
            {creditWallet && (
              <>
                <span className="text-[var(--hf-border-hover)]">·</span>
                <button
                  type="button"
                  onClick={() => navigate('/credits')}
                  className="text-xs font-mono font-semibold text-[var(--hf-text)] hover:text-[var(--hf-success)] transition-colors cursor-pointer tabular-nums"
                >
                  {creditWallet.balance.toLocaleString()} CR
                </button>
              </>
            )}
          </div>
          <h1 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[var(--hf-text)]">
            {greeting}, {user?.displayName?.split(' ')[0] || 'Explorer'}
          </h1>
          <p className="text-xs sm:text-sm max-w-xl text-[var(--hf-text-secondary)]">
            {latestTargetRole
              ? `Targeting ${latestTargetRole} — resume diagnostics, active applications, and interview readiness.`
              : 'Resume diagnostics, active applications, and interview readiness in one focused workspace.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/interview')}
            className="hf-btn-secondary min-h-[40px] px-4 py-2 gap-2 rounded-lg text-xs sm:text-sm"
          >
            <Mic className="w-4 h-4 text-[var(--hf-text-secondary)]" />
            <span>Practice interview</span>
          </button>

          {!hasResume ? (
            <button
              onClick={() => navigate('/analyzer')}
              className="hf-btn-primary min-h-[40px] px-4 py-2 gap-2 rounded-lg text-xs sm:text-sm"
            >
              <FileText className="w-4 h-4" /> Upload resume
            </button>
          ) : !hasJobs ? (
            <button
              onClick={() => navigate('/finder')}
              className="hf-btn-primary min-h-[40px] px-4 py-2 gap-2 rounded-lg text-xs sm:text-sm"
            >
              <Search className="w-4 h-4" /> Find jobs
            </button>
          ) : (
            <button
              onClick={() => navigate('/jobs')}
              className="hf-btn-primary min-h-[40px] px-4 py-2 gap-2 rounded-lg text-xs sm:text-sm"
            >
              <Plus className="w-4 h-4" /> Add application
            </button>
          )}
        </div>
      </BlurFade>

      {/* ========================================================================= */}
      {/* 0.5 UNIFIED HAIRLINE KPI LEDGER WITH INLINE SPARKLINES (MERCURY / STRIPE) */}
      {/* ========================================================================= */}
      <BlurFade delay={0.07} className="relative z-10 mb-7">
        <div className="hf-card hf-glow-frame hf-border-beam hf-specular-sweep overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[var(--hf-border)]">
        {[
          {
            label: 'ATS Resume Score',
            value: stats.latestResumeScore,
            suffix: stats.latestResumeScore > 0 ? '/100' : '',
            emptyText: '—',
            delta: stats.latestResumeScore >= 80
              ? 'Strong ATS alignment'
              : stats.missingKeywords.length > 0
              ? `${stats.missingKeywords.length} keyword gaps`
              : 'Upload resume to score',
            tone: stats.latestResumeScore >= 80 ? 'text-[var(--hf-success)]' : 'text-[var(--hf-text-muted)]',
            spark: stats.latestResumeScore > 0 ? [Math.max(40, stats.latestResumeScore - 18), Math.max(45, stats.latestResumeScore - 12), Math.max(50, stats.latestResumeScore - 9), Math.max(55, stats.latestResumeScore - 4), stats.latestResumeScore] : [20, 24, 22, 28, 30],
            sparkColor: stats.latestResumeScore >= 75 ? 'var(--hf-success)' : 'var(--hf-text-muted)',
            path: '/analyzer',
          },
          {
            label: 'Tracked Applications',
            value: stats.totalJobs,
            suffix: '',
            emptyText: '0',
            delta: stats.offers > 0
              ? `${stats.offers} offer${stats.offers === 1 ? '' : 's'} received`
              : stats.totalJobs > 0
              ? `${Math.round(((stats.interviews + stats.offers) / Math.max(1, stats.totalJobs)) * 100)}% interview rate`
              : 'No applications tracked',
            tone: stats.offers > 0 ? 'text-[var(--hf-success)]' : 'text-[var(--hf-text-muted)]',
            spark: stats.totalJobs > 0 ? [1, Math.max(1, Math.round(stats.totalJobs * 0.4)), Math.max(2, Math.round(stats.totalJobs * 0.65)), Math.max(2, Math.round(stats.totalJobs * 0.85)), stats.totalJobs] : [2, 3, 2, 4, 3],
            sparkColor: stats.totalJobs > 0 ? 'var(--hf-text)' : 'var(--hf-text-muted)',
            path: '/jobs',
          },
          {
            label: 'Active Interviews',
            value: stats.interviews,
            suffix: '',
            emptyText: '0',
            delta: stats.upcomingEvents.length > 0 ? `${stats.upcomingEvents.length} scheduled` : 'Move roles to Interview',
            tone: stats.interviews > 0 ? 'text-[var(--hf-warning)]' : 'text-[var(--hf-text-muted)]',
            spark: stats.interviews > 0 ? [0, 1, 1, Math.max(1, stats.interviews - 1), stats.interviews] : [1, 1, 2, 1, 2],
            sparkColor: stats.interviews > 0 ? 'var(--hf-warning)' : 'var(--hf-text-muted)',
            path: '/jobs',
          },
          {
            label: 'Interview Readiness',
            value: stats.interviewReadiness,
            suffix: stats.simulationsRun > 0 ? '%' : '',
            emptyText: '—',
            delta: `${stats.simulationsRun} mock drill${stats.simulationsRun === 1 ? '' : 's'} completed`,
            tone: stats.interviewReadiness >= 75 ? 'text-[var(--hf-success)]' : 'text-[var(--hf-text-muted)]',
            spark: stats.interviewReadiness > 0 ? [Math.max(30, stats.interviewReadiness - 20), Math.max(40, stats.interviewReadiness - 12), Math.max(45, stats.interviewReadiness - 8), Math.max(50, stats.interviewReadiness - 3), stats.interviewReadiness] : [15, 22, 20, 26, 28],
            sparkColor: stats.interviewReadiness >= 75 ? 'var(--hf-success)' : 'var(--hf-text-muted)',
            path: '/interview',
          },
        ].map((kpi) => (
          <button
            key={kpi.label}
            type="button"
            onClick={() => navigate(kpi.path)}
            className="relative p-5 sm:p-6 text-left hover:bg-[var(--hf-surface-secondary)]/60 active:bg-[var(--hf-surface-secondary)] transition-colors duration-150 group cursor-pointer flex flex-col justify-between gap-3"
          >
            <span
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-[var(--hf-success)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--hf-text-secondary)] truncate">
                {kpi.label}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-[var(--hf-text)] leading-none">
                  {kpi.value > 0 ? (
                    <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                  ) : (
                    kpi.emptyText
                  )}
                </p>
                <p className={`text-[11px] font-medium mt-2 truncate ${kpi.tone}`}>
                  {kpi.delta}
                </p>
              </div>
              <MiniSparkline data={kpi.spark} color={kpi.sparkColor} width={64} height={24} className="opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
        </div>
      </BlurFade>

      {/* Quick Launch Command Strip */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
        {[
          { label: 'Analyze resume', sub: '4-part ATS audit', path: '/analyzer', icon: FileText },
          { label: 'Resume editor', sub: 'XYZ bullet rewrites', path: '/editor', icon: FileEdit },
          { label: 'Find live jobs', sub: 'Matched openings', path: '/finder', icon: Search },
          { label: 'Interview lab', sub: 'Mock STAR drills', path: '/interview', icon: Mic },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.path}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 + idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => navigate(item.path)}
              className="hf-card hf-card-interactive p-3.5 text-left flex items-center justify-between gap-2.5 group cursor-pointer active:scale-[0.99]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)] shrink-0 group-hover:border-[var(--hf-border-hover)] transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[var(--hf-text)] block truncate">{item.label}</span>
                  <span className="text-[11px] text-[var(--hf-text-muted)] block truncate">{item.sub}</span>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-text)] transition-colors shrink-0 hidden sm:block" />
            </motion.button>
          );
        })}
      </div>

      <QuickStartChecklist 
        hasResume={hasResume}
        hasTargetRole={hasTargetRole}
        hasScanDone={hasScanDone}
        className="mb-7"
      />

      {/* ========================================================================= */}
      {/* ASYMMETRIC 12-COLUMN EXECUTIVE BENTO COCKPIT (8 COLS ANCHOR + 4 RAIL)     */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-start">
        {/* LEFT 8 COLUMNS: MISSION + PIPELINE LEDGER + SKILL GAPS */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Priority Next Action Mission Card */}
          <FadeInSection>
            {!hasResume ? (
              <div className="hf-card hf-glow-frame p-6 sm:p-7 relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-xl">
                    <span className="hf-badge hf-badge-teal">
                      <Sparkles className="w-3.5 h-3.5" /> Recommended next step
                    </span>
                    <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--hf-text)]">
                      Upload and analyze your master resume
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--hf-text-secondary)]">
                      Calculate your 4-part ATS compatibility score, uncover missing keywords, and unlock personalized job matching.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-[var(--hf-text)]">
                        <span className="w-5 h-5 rounded-full bg-[var(--hf-btn-primary-bg)] text-[var(--hf-btn-primary-text)] text-[11px] font-bold flex items-center justify-center">1</span>
                        Score resume
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)]" />
                      <span className="inline-flex items-center gap-2 text-[var(--hf-text-muted)]">
                        <span className="w-5 h-5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[11px] font-semibold flex items-center justify-center">2</span>
                        Match live jobs
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)]" />
                      <span className="inline-flex items-center gap-2 text-[var(--hf-text-muted)]">
                        <span className="w-5 h-5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[11px] font-semibold flex items-center justify-center">3</span>
                        Practice drills
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 flex flex-col items-stretch md:items-end gap-2">
                    <button 
                      onClick={() => navigate('/analyzer')}
                      className="group hf-btn-primary min-h-[44px] px-5 py-2.5 gap-2 rounded-lg"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Upload resume</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <span className="text-[11px] text-[var(--hf-text-muted)] text-center md:text-right">PDF, DOCX &amp; images</span>
                  </div>
                </div>
              </div>
            ) : !hasJobs ? (
              <div className="hf-card hf-glow-frame p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="hf-badge hf-badge-teal">
                      <Search className="w-3.5 h-3.5" /> Next recommended step
                    </span>
                    <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--hf-text)]">
                      Discover matching jobs for your profile
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                      Your resume is evaluated. Discover curated openings ranked against your skillset and start tracking your pipeline.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigate('/finder')}
                    className="group hf-btn-primary min-h-[44px] px-5 py-2.5 gap-2 rounded-lg shrink-0"
                  >
                    <Search className="w-4 h-4" />
                    <span>Discover jobs</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ) : stats.interviews > 0 ? (
              <div className="hf-card hf-glow-frame p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="hf-badge hf-badge-teal">
                      <Mic className="w-3.5 h-3.5" /> Active interview preparation
                    </span>
                    <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--hf-text)]">
                      Prepare for your upcoming interview
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                      You have {stats.interviews} application{stats.interviews === 1 ? '' : 's'} in the interview stage. Run mock technical and STAR drills to sharpen your answers.
                    </p>
                  </div>
                  <button 
                    onClick={() => navigate('/interview')}
                    className="group hf-btn-primary min-h-[44px] px-5 py-2.5 gap-2 rounded-lg shrink-0"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Practice mock interview</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="hf-card hf-glow-frame p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="hf-badge hf-badge-teal">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Pipeline active
                    </span>
                    <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--hf-text)]">
                      Keep application momentum high
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                      Track new openings or run mock drills to stay interview-ready while applications are under review.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button 
                      onClick={() => navigate('/jobs')}
                      className="hf-btn-primary min-h-[42px] px-4 py-2 gap-2 rounded-lg text-xs sm:text-sm"
                    >
                      <Plus className="w-4 h-4" /> Track job
                    </button>
                    <button 
                      onClick={() => navigate('/interview')}
                      className="hf-btn-secondary min-h-[42px] px-4 py-2 gap-2 rounded-lg text-xs sm:text-sm"
                    >
                      <Mic className="w-4 h-4" /> Practice drill
                    </button>
                  </div>
                </div>
              </div>
            )}
          </FadeInSection>

          {/* 2. Stripe/Linear Style Pipeline Ledger & Recent Applications Table */}
          <FadeInSection delay={0.08}>
            <SpotlightCard hoverLift={false} className="p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--hf-border)]">
                <div>
                  <span className="text-xs font-medium text-[var(--hf-text-muted)] block">Application pipeline</span>
                  <h2 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-[var(--hf-text)] mt-0.5">
                    Recent applications &amp; stage conversion
                  </h2>
                </div>
                <button 
                  onClick={() => navigate('/jobs')}
                  className="hf-btn-secondary min-h-[36px] px-3.5 py-1.5 gap-1.5 rounded-lg text-xs self-start sm:self-center"
                >
                  <span>Open tracker</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-secondary)]" />
                </button>
              </div>

              {/* Funnel Stage Progress Bar */}
              <div className="py-5 border-b border-[var(--hf-border)] space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[var(--hf-text-secondary)]">
                  <span className="font-medium">Stage distribution</span>
                  <span className="font-mono text-[11px] font-semibold text-[var(--hf-text)] tabular-nums">
                    {stats.totalJobs > 0 ? `${Math.round(((stats.interviews + stats.offers) / Math.max(1, stats.totalJobs)) * 100)}% interview rate` : '0 tracked'}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--hf-surface-secondary)] overflow-hidden flex gap-0.5">
                  {stats.totalJobs > 0 ? (
                    <>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(8, ((stats.totalJobs - stats.interviews - stats.offers) / Math.max(1, stats.totalJobs)) * 100)}%` }}
                        transition={{ duration: 0.7 }}
                        className="h-full rounded-full bg-[var(--hf-text)]"
                        title="Applied"
                      />
                      {stats.interviews > 0 && (
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(stats.interviews / Math.max(1, stats.totalJobs)) * 100}%` }}
                          transition={{ duration: 0.7, delay: 0.1 }}
                          className="h-full rounded-full bg-[var(--hf-warning)]"
                          title="Interviewing"
                        />
                      )}
                      {stats.offers > 0 && (
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(stats.offers / Math.max(1, stats.totalJobs)) * 100}%` }}
                          transition={{ duration: 0.7, delay: 0.2 }}
                          className="h-full rounded-full bg-[var(--hf-success)]"
                          title="Offers"
                        />
                      )}
                    </>
                  ) : (
                    <div className="h-full w-1/4 rounded-full bg-[var(--hf-border-hover)]/40" />
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-0.5 text-[11px] text-[var(--hf-text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--hf-text)]" />
                    Applied ({Math.max(0, stats.totalJobs - stats.interviews - stats.offers)})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--hf-warning)]" />
                    Interview ({stats.interviews})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--hf-success)]" />
                    Offer ({stats.offers})
                  </span>
                </div>
              </div>

              {/* Stripe/Linear Hairline Recent Applications Rows */}
              {rawJobsList.length > 0 ? (
                <div className="divide-y divide-[var(--hf-border)] pt-2">
                  {rawJobsList.slice(0, 4).map((job: any, idx: number) => {
                    const statusTone =
                      job.status === 'Offer'
                        ? 'status-pill status-offer'
                        : job.status === 'Interview'
                        ? 'status-pill status-interview'
                        : job.status === 'Rejected'
                        ? 'status-pill status-rejected'
                        : 'status-pill status-applied';
                    return (
                      <div
                        key={job.id || idx}
                        onClick={() => navigate('/jobs')}
                        className="py-3 flex items-center justify-between gap-4 hover:bg-[var(--hf-surface-secondary)]/45 -mx-3 px-3 rounded-lg transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-xs font-semibold text-[var(--hf-text)] shrink-0">
                            {(job.company || 'C')[0].toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[var(--hf-text)] truncate">
                              {job.role || 'Target Role'}
                            </p>
                            <p className="text-[11px] text-[var(--hf-text-muted)] truncate">
                              {job.company || 'Company'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className={statusTone}>{job.status || 'Applied'}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-7 text-center space-y-2">
                  <p className="text-xs font-semibold text-[var(--hf-text)]">No applications tracked yet</p>
                  <p className="text-xs text-[var(--hf-text-secondary)] max-w-sm mx-auto">
                    Add your first target role or save matched openings from Job Finder to track conversion here.
                  </p>
                </div>
              )}
            </SpotlightCard>
          </FadeInSection>

          {/* 3. Skill Gaps & Learning Focus Strip */}
          <FadeInSection delay={0.12}>
            <SpotlightCard className="p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] flex items-center justify-center text-[var(--hf-text)]">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--hf-text)]">Skill gaps from latest audit</h3>
                    <p className="text-[11px] text-[var(--hf-text-muted)]">High-leverage keywords to strengthen role fit</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/learning')}
                  className="hf-btn-secondary min-h-[34px] px-3.5 py-1.5 text-xs rounded-lg gap-1.5 self-start sm:self-center"
                >
                  <span>Learning roadmap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {stats.missingKeywords && stats.missingKeywords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {stats.missingKeywords.slice(0, 10).map((skill, idx) => (
                    <motion.span 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.03 }}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[var(--hf-text)]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed">
                  No skill gaps identified yet. Run a resume audit against a target job description to surface priority skills here.
                </p>
              )}
            </SpotlightCard>
          </FadeInSection>
        </div>

        {/* RIGHT 4 COLUMNS: LIVE TELEMETRY RAIL (ATS RING + TABBED INTERVIEWS / 7-DAY PULSE) */}
        <div className="lg:col-span-4 space-y-6">
          {/* ATS Readiness Anchor Card */}
          <FadeInSection delay={0.06}>
            <SpotlightCard className="p-6 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--hf-text)]">ATS Compatibility</span>
                <span className="hf-badge hf-badge-teal">4-pillar audit</span>
              </div>

              <div className="flex items-center justify-between gap-4 py-2 border-y border-[var(--hf-border)]">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--hf-text)]">
                    {stats.latestResumeScore >= 80
                      ? 'Strong ATS alignment'
                      : stats.latestResumeScore >= 60
                      ? 'Competitive baseline'
                      : stats.latestResumeScore > 0
                      ? 'Needs metric polish'
                      : 'Not evaluated yet'}
                  </p>
                  {latestTargetRole && (
                    <p className="text-xs text-[var(--hf-text-secondary)] mt-1 truncate">
                      {latestTargetRole}
                    </p>
                  )}
                  {latestAnalysisDate && (
                    <p className="text-[11px] text-[var(--hf-text-muted)] mt-0.5">
                      Audited {latestAnalysisDate}
                    </p>
                  )}
                </div>
                <AnimatedCircularGauge score={stats.latestResumeScore} size={74} strokeWidth={6} />
              </div>

              <button 
                onClick={() => navigate('/analyzer')}
                className="hf-btn-secondary min-h-[40px] w-full py-2 px-4 text-xs font-semibold rounded-lg gap-1.5"
              >
                <span>Open resume analyzer</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-secondary)]" />
              </button>
            </SpotlightCard>
          </FadeInSection>

          {/* Progressive Disclosure Tabbed Rail: Upcoming Interviews | 7-Day Activity */}
          <FadeInSection delay={0.12}>
            <SpotlightCard className="p-6 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)]">
                {([
                  { id: 'interviews', label: `Interviews (${stats.upcomingEvents.length})` },
                  { id: 'activity', label: '7-Day Pulse' },
                ] as const).map((tab) => {
                  const isActive = rightRailTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRightRailTab(tab.id)}
                      className={`relative py-1.5 px-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        isActive ? 'text-[var(--hf-text)] font-semibold' : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="dashboard-rail-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-md bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs -z-0"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {rightRailTab === 'interviews' ? (
                  <motion.div
                    key="rail-interviews"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    {stats.upcomingEvents.length > 0 ? (
                      <div className="divide-y divide-[var(--hf-border)]">
                        {stats.upcomingEvents.slice(0, 4).map((event, idx) => (
                          <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="font-semibold text-[var(--hf-text)] text-xs truncate">{event.company}</h4>
                              <p className="text-[11px] text-[var(--hf-text-secondary)] truncate">{event.role}</p>
                            </div>
                            <button
                              onClick={() => navigate('/interview')}
                              className="hf-btn-secondary min-h-[30px] px-2.5 py-1 text-[11px] rounded-md shrink-0"
                            >
                              Prep
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-6 text-center space-y-1.5">
                        <p className="text-xs font-semibold text-[var(--hf-text)]">No interviews scheduled</p>
                        <p className="text-[11px] text-[var(--hf-text-secondary)] leading-relaxed">
                          Move any tracked role to &ldquo;Interview&rdquo; to surface prep shortcuts here.
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="rail-activity"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-3"
                  >
                    <div className="flex items-baseline gap-2 pb-2 border-b border-[var(--hf-border)]">
                      <span className="font-sans text-2xl font-bold tracking-tight tabular-nums text-[var(--hf-text)]">
                        <AnimatedCounter value={stats.weeklyMilestoneCount} />
                      </span>
                      <span className="text-xs text-[var(--hf-text-secondary)]">actions this week</span>
                    </div>
                    <div className="divide-y divide-[var(--hf-border)] text-xs">
                      <div className="py-2 flex items-center justify-between">
                        <span className="text-[var(--hf-text-secondary)]">Applications tracked</span>
                        <span className="font-mono font-semibold tabular-nums text-[var(--hf-text)]">{stats.weeklyJobsCount}</span>
                      </div>
                      <div className="py-2 flex items-center justify-between">
                        <span className="text-[var(--hf-text-secondary)]">Resumes evaluated</span>
                        <span className="font-mono font-semibold tabular-nums text-[var(--hf-text)]">{stats.weeklyResumesCount}</span>
                      </div>
                      <div className="py-2 flex items-center justify-between">
                        <span className="text-[var(--hf-text-secondary)]">Mock interview drills</span>
                        <span className="font-mono font-semibold tabular-nums text-[var(--hf-text)]">{stats.weeklySimulationsCount}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                onClick={() => navigate(rightRailTab === 'interviews' ? '/interview' : '/jobs')}
                className="hf-btn-secondary min-h-[40px] w-full py-2 px-4 text-xs font-semibold rounded-lg gap-1.5"
              >
                <span>{rightRailTab === 'interviews' ? 'Open interview lab' : 'Review full pipeline'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-secondary)]" />
              </button>
            </SpotlightCard>
          </FadeInSection>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 7. AI CAREER ADVISOR — SEAMLESS SPLIT SURFACE                             */}
      {/* ========================================================================= */}
      <FadeInSection delay={0.1} className="hf-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--hf-border)]">
          {/* Left info column */}
          <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-[var(--hf-cta)]">Career advisory</span>
                <span className="hf-badge">
                  {typeof advisorAccess.limit === 'number' && advisorAccess.limit < 9999 ? `${advisorAccess.remaining} left today` : 'Daily allowance'}
                </span>
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl tracking-tight text-[var(--hf-text)] mb-2">
                Career Strategy Advisor
              </h2>
              <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                Ask questions about offer negotiations, addressing employment gaps, or positioning your technical background using your live profile context.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--hf-border)] space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)]">Suggested prompts</p>
              <ul className="space-y-2 text-xs text-[var(--hf-text-secondary)]">
                <li 
                  className="cursor-pointer hover:text-[var(--hf-cta)] transition-colors flex items-center gap-1.5 group/q" 
                  onClick={() => setCoachQuestion("How do I address a 6-month employment gap elegantly?")}
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-cta)] shrink-0 group-hover/q:translate-x-0.5 transition-transform" /> 
                  <span>Addressing employment gaps</span>
                </li>
                <li 
                  className="cursor-pointer hover:text-[var(--hf-cta)] transition-colors flex items-center gap-1.5 group/q" 
                  onClick={() => setCoachQuestion("What are the best negotiation strategies for tech offers?")}
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-cta)] shrink-0 group-hover/q:translate-x-0.5 transition-transform" /> 
                  <span>Offer negotiation strategy</span>
                </li>
                <li 
                  className="cursor-pointer hover:text-[var(--hf-cta)] transition-colors flex items-center gap-1.5 group/q" 
                  onClick={() => setCoachQuestion("How can I frame myself as a tech leader without official title?")}>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-cta)] shrink-0 group-hover/q:translate-x-0.5 transition-transform" /> 
                  <span>Framing informal leadership</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right chat & answer column */}
          <div className="lg:col-span-8 p-6 sm:p-7 bg-[var(--hf-surface-secondary)]/35 flex flex-col justify-between space-y-5">
            <div className="flex-1 min-h-[160px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isCoachLoading ? (
                  <div className="py-4">
                    <AILoadingStepper presetKey="career_coach" title="Preparing tailored career guidance" />
                  </div>
                ) : coachAnswer ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="p-5 bg-[var(--hf-surface)] rounded-xl border border-[var(--hf-border)] shadow-2xs space-y-3.5"
                  >
                    <div className="flex items-center justify-between pb-2.5 border-b border-[var(--hf-border)]">
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-[var(--hf-cta)]" />
                        <span className="text-xs font-semibold text-[var(--hf-text)]">Advisory insight</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCoachAnswer(null);
                          setCoachQuestion("");
                        }}
                        className="text-xs font-medium text-[var(--hf-text-secondary)] hover:text-[var(--hf-cta)] transition-colors cursor-pointer"
                      >
                        New question
                      </button>
                    </div>
                    
                    <div className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed whitespace-pre-line">
                      {coachAnswer.answer}
                    </div>

                    {coachAnswer.actionItems && coachAnswer.actionItems.length > 0 && (
                      <div className="pt-3 border-t border-[var(--hf-border)] mt-3">
                        <p className="text-xs font-semibold text-[var(--hf-cta)] mb-2.5">Recommended next steps</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                          {coachAnswer.actionItems.map((item: string, idx: number) => (
                            <div key={idx} className="p-3 bg-[var(--hf-surface-secondary)]/65 rounded-xl flex items-start gap-2">
                              <span className="bg-[var(--hf-cta)]/15 text-[var(--hf-cta)] text-[11px] font-bold w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span className="text-xs text-[var(--hf-text)] font-medium leading-snug">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <div className="text-center py-6 px-4 space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs flex items-center justify-center mx-auto mb-2.5 text-[var(--hf-cta)]">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-semibold text-[var(--hf-text)]">Ask a question to get started</h4>
                    <p className="text-xs text-[var(--hf-text-secondary)] max-w-md mx-auto">
                      Type below or pick a prompt on the left. Answers adapt to your saved resume, applications, and skill goals.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Clean Pill Chat Input */}
            <form onSubmit={handleAskCoach}>
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={coachQuestion}
                  onChange={(e) => setCoachQuestion(e.target.value)}
                  placeholder="Ask about offer negotiation, career transitions, or interview positioning..."
                  className="w-full hf-input rounded-full pl-4 pr-24 py-3 text-xs sm:text-sm placeholder:text-[var(--hf-text-muted)]"
                />
                <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button 
                    type="submit" 
                    disabled={isCoachLoading || !coachQuestion.trim()}
                    className="hf-btn-primary min-h-[36px] px-4 py-1.5 text-xs rounded-full disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    <span>Ask</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}

