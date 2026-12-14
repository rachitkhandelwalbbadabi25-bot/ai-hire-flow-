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
  FadeInSection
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      {/* ========================================================================= */}
      {/* 0. EXECUTIVE COMMAND HERO BANNER                                          */}
      {/* ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="hf-command-hero p-6 sm:p-8 mb-7 mt-1"
      >
        <div
          className="pointer-events-none absolute inset-0 hf-dot-canvas opacity-25 hf-radial-mask"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/[0.12] text-[11px] font-semibold text-indigo-200 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Career Command Center
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[11px] font-semibold text-indigo-200">
                <Crown className="w-3 h-3 text-indigo-300" />
                {planBadgeLabel}
              </span>
              {creditWallet && (
                <button
                  type="button"
                  onClick={() => navigate('/credits')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[11px] font-mono font-semibold text-cyan-200 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  {creditWallet.balance.toLocaleString()} CR
                </button>
              )}
            </div>

            <div>
              <h1 className="font-serif-display text-3xl sm:text-4xl tracking-tight text-white leading-tight">
                {greeting}, <em className="hf-gradient-text font-normal">{user?.displayName?.split(' ')[0] || 'Explorer'}</em>
              </h1>
              <p className="text-xs sm:text-sm mt-1.5 text-slate-300/90 leading-relaxed max-w-xl">
                {latestTargetRole
                  ? `Focused on ${latestTargetRole} — track ATS alignment, live opportunities, and interview readiness in real time.`
                  : 'Your AI career command center for ATS resume audits, matched job discovery, and mock interview drills.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {!hasResume ? (
                <button
                  onClick={() => navigate('/analyzer')}
                  className="hf-btn-primary min-h-[42px] px-5 py-2 gap-2 rounded-full text-xs sm:text-sm"
                >
                  <FileText className="w-4 h-4" /> Upload &amp; scan resume
                </button>
              ) : !hasJobs ? (
                <button
                  onClick={() => navigate('/finder')}
                  className="hf-btn-primary min-h-[42px] px-5 py-2 gap-2 rounded-full text-xs sm:text-sm"
                >
                  <Search className="w-4 h-4" /> Find matched jobs
                </button>
              ) : (
                <button
                  onClick={() => navigate('/jobs')}
                  className="hf-btn-primary min-h-[42px] px-5 py-2 gap-2 rounded-full text-xs sm:text-sm"
                >
                  <Plus className="w-4 h-4" /> Add application
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('/interview')}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] backdrop-blur-md transition-all cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5 text-cyan-300" />
                <span>Practice interview</span>
              </button>
            </div>
          </div>

          {/* Right Executive Telemetry Pill */}
          <div className="shrink-0 flex items-center gap-4 p-4 rounded-2xl bg-white/[0.05] border border-white/[0.11] backdrop-blur-xl self-start lg:self-center">
            <AnimatedCircularGauge
              score={stats.latestResumeScore}
              size={72}
              strokeWidth={6}
            />
            <div className="space-y-1 pr-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-300 block">
                ATS Readiness
              </span>
              <p className="text-sm font-semibold text-white">
                {stats.latestResumeScore >= 80
                  ? 'Strong match'
                  : stats.latestResumeScore >= 60
                  ? 'Good baseline'
                  : stats.latestResumeScore > 0
                  ? 'Needs polish'
                  : 'Ready to scan'}
              </p>
              <p className="text-[11px] text-slate-400">
                {stats.resumesAnalyzed > 0 ? `${stats.resumesAnalyzed} audit${stats.resumesAnalyzed === 1 ? '' : 's'} logged` : 'Upload PDF to score'}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 0.5 EXECUTIVE KPI BENTO STRIP                                             */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        {[
          {
            label: 'ATS Resume Score',
            value: stats.latestResumeScore,
            suffix: stats.latestResumeScore > 0 ? '/100' : '',
            emptyText: 'Not scanned',
            meta: stats.missingKeywords.length > 0 ? `${stats.missingKeywords.length} gaps found` : '4-pillar rubric',
            icon: FileText,
            iconBg: 'from-indigo-500/20 to-violet-500/10 border-indigo-500/25 text-indigo-500 dark:text-indigo-400',
            path: '/analyzer',
          },
          {
            label: 'Tracked Applications',
            value: stats.totalJobs,
            suffix: '',
            emptyText: '0',
            meta: stats.offers > 0 ? `${stats.offers} offer${stats.offers === 1 ? '' : 's'} received` : 'Active pipeline',
            icon: Briefcase,
            iconBg: 'from-violet-500/20 to-fuchsia-500/10 border-violet-500/25 text-violet-500 dark:text-violet-400',
            path: '/jobs',
          },
          {
            label: 'Active Interviews',
            value: stats.interviews,
            suffix: '',
            emptyText: '0',
            meta: stats.upcomingEvents.length > 0 ? 'Prep ready' : 'Move jobs to stage',
            icon: Calendar,
            iconBg: 'from-cyan-500/20 to-sky-500/10 border-cyan-500/25 text-cyan-600 dark:text-cyan-400',
            path: '/jobs',
          },
          {
            label: 'Interview Readiness',
            value: stats.interviewReadiness,
            suffix: stats.simulationsRun > 0 ? '%' : '',
            emptyText: '—',
            meta: `${stats.simulationsRun} mock drill${stats.simulationsRun === 1 ? '' : 's'}`,
            icon: Mic,
            iconBg: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400',
            path: '/interview',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <SpotlightCard
              key={kpi.label}
              onClick={() => navigate(kpi.path)}
              className="p-4 sm:p-5 flex flex-col justify-between gap-3 group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[var(--hf-text-secondary)] truncate">
                  {kpi.label}
                </span>
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${kpi.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <p className="font-sans text-2xl sm:text-[1.75rem] font-bold tracking-tight tabular-nums text-[var(--hf-text)] leading-none">
                  {kpi.value > 0 ? (
                    <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                  ) : (
                    kpi.emptyText
                  )}
                </p>
                <p className="text-[11px] text-[var(--hf-text-muted)] mt-1.5 flex items-center justify-between">
                  <span className="truncate">{kpi.meta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[var(--hf-cta)] transition-opacity shrink-0" />
                </p>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Quick Launch Command Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
        {[
          { label: 'Analyze resume', sub: '4-part ATS audit', path: '/analyzer', icon: FileText },
          { label: 'Resume editor', sub: 'XYZ bullet rewrites', path: '/editor', icon: FileEdit },
          { label: 'Find live jobs', sub: 'Matched openings', path: '/finder', icon: Search },
          { label: 'Interview lab', sub: 'Mock STAR drills', path: '/interview', icon: Mic },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className="hf-card hf-card-interactive p-3.5 text-left flex items-center justify-between gap-2.5 group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-cyan-500/10 border border-indigo-500/20 flex items-center justify-center text-[var(--hf-cta)] shrink-0 group-hover:scale-105 group-hover:shadow-[0_0_18px_-4px_rgba(99,102,241,0.45)] transition-all">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[var(--hf-text)] block truncate">{item.label}</span>
                  <span className="text-[11px] text-[var(--hf-text-muted)] block truncate">{item.sub}</span>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-cta)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 hidden sm:block" />
            </button>
          );
        })}
      </div>

      <QuickStartChecklist 
        hasResume={hasResume}
        hasTargetRole={hasTargetRole}
        hasScanDone={hasScanDone}
        className="mb-8"
      />

      {/* ========================================================================= */}
      {/* 1. PRIORITY #1: NEXT ACTION                                               */}
      {/* ========================================================================= */}
      <FadeInSection className="mb-8">
        {!hasResume ? (
          <div className="hf-card p-6 sm:p-8 relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[var(--hf-cta)]/8 blur-3xl" aria-hidden="true" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="hf-badge hf-badge-cta">
                    <AlertCircle className="w-3.5 h-3.5" /> Recommended next step
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl sm:text-3xl tracking-tight text-[var(--hf-text)]">
                  Upload and analyze your master resume
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--hf-text-secondary)]">
                  To calculate ATS match scores, discover tailored roles, and practice focused interview questions, upload your resume or paste its text.
                </p>
                {/* Connected Inline Step Trail (No Nested Boxes) */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-[var(--hf-text)]">
                    <span className="w-5 h-5 rounded-full bg-[var(--hf-cta)] text-white text-[11px] font-bold flex items-center justify-center">1</span>
                    Score resume
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)]" />
                  <span className="inline-flex items-center gap-2 text-[var(--hf-text-muted)]">
                    <span className="w-5 h-5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[11px] font-semibold flex items-center justify-center">2</span>
                    Discover target jobs
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)]" />
                  <span className="inline-flex items-center gap-2 text-[var(--hf-text-muted)]">
                    <span className="w-5 h-5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[11px] font-semibold flex items-center justify-center">3</span>
                    Practice interview
                  </span>
                </div>
              </div>
              <div className="shrink-0 flex flex-col items-stretch md:items-end gap-2">
                <button 
                  onClick={() => navigate('/analyzer')}
                  className="hf-btn-primary min-h-[46px] px-6 py-3 gap-2 rounded-full"
                >
                  <FileText className="w-4 h-4" /> Upload resume
                </button>
                <span className="text-[11px] text-[var(--hf-text-muted)] text-center md:text-right">Supports PDF, DOCX &amp; images</span>
              </div>
            </div>
          </div>
        ) : !hasJobs ? (
          <div className="hf-card p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="hf-badge hf-badge-cta">
                  <Search className="w-3.5 h-3.5" /> Next recommended step
                </span>
                <h2 className="font-serif-display text-2xl sm:text-3xl tracking-tight text-[var(--hf-text)]">
                  Discover matching jobs for your profile
                </h2>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                  Your resume is evaluated. Discover curated positions matching your skillset and start tracking your pipeline.
                </p>
              </div>
              <button 
                onClick={() => navigate('/finder')}
                className="hf-btn-primary min-h-[46px] px-6 py-3 gap-2 rounded-full shrink-0"
              >
                <Search className="w-4 h-4" /> Discover jobs
              </button>
            </div>
          </div>
        ) : stats.interviews > 0 ? (
          <div className="hf-card p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="hf-badge hf-badge-cta">
                  <Mic className="w-3.5 h-3.5" /> Active interview preparation
                </span>
                <h2 className="font-serif-display text-2xl sm:text-3xl tracking-tight text-[var(--hf-text)]">
                  Prepare for your upcoming interview
                </h2>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                  You have {stats.interviews} application{stats.interviews === 1 ? '' : 's'} in the interview stage. Conduct mock behavioral and technical drills to refine your responses.
                </p>
              </div>
              <button 
                onClick={() => navigate('/interview')}
                className="hf-btn-primary min-h-[46px] px-6 py-3 gap-2 rounded-full shrink-0"
              >
                <Mic className="w-4 h-4" /> Practice mock interview
              </button>
            </div>
          </div>
        ) : (
          <div className="hf-card p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="hf-badge hf-badge-teal">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Pipeline active
                </span>
                <h2 className="font-serif-display text-2xl sm:text-3xl tracking-tight text-[var(--hf-text)]">
                  Continue application momentum
                </h2>
                <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                  Track new openings or run mock drills to keep your interview readiness high while applications are reviewed.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button 
                  onClick={() => navigate('/jobs')}
                  className="hf-btn-primary min-h-[44px] px-5 py-2.5 gap-2 rounded-full"
                >
                  <Plus className="w-4 h-4" /> Track job
                </button>
                <button 
                  onClick={() => navigate('/interview')}
                  className="hf-btn-secondary min-h-[44px] px-5 py-2.5 gap-2 rounded-full"
                >
                  <Mic className="w-4 h-4" /> Practice drill
                </button>
              </div>
            </div>
          </div>
        )}
      </FadeInSection>

      {/* ========================================================================= */}
      {/* 2 & 3. RESUME READINESS & UPCOMING INTERVIEWS                              */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* 2. Current Resume Score */}
        <FadeInSection delay={0.05}>
          <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-5">
                <div className="w-9 h-9 bg-[var(--hf-surface-secondary)] rounded-xl flex items-center justify-center text-[var(--hf-cta)]">
                  <FileText className="w-4 h-4 text-[var(--hf-cta)]" />
                </div>
                <span className="hf-badge hf-badge-cta">
                  Resume ATS match
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-[var(--hf-border)]">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] mb-1">
                    Resume compatibility
                  </h3>
                  <p className="text-base font-semibold text-[var(--hf-text)]">
                    {stats.latestResumeScore >= 80
                      ? 'Strong ATS alignment'
                      : stats.latestResumeScore >= 60
                      ? 'Competitive baseline'
                      : stats.latestResumeScore > 0
                      ? 'Needs keyword & metric refinement'
                      : 'Not evaluated yet'}
                  </p>
                  {latestTargetRole && (
                    <p className="text-xs text-[var(--hf-text-secondary)] mt-1">
                      Target: <strong className="text-[var(--hf-text)] font-semibold">{latestTargetRole}</strong>
                    </p>
                  )}
                  {latestAnalysisDate && (
                    <p className="text-[11px] text-[var(--hf-text-muted)] mt-0.5">
                      Audited {latestAnalysisDate}
                    </p>
                  )}
                </div>

                <AnimatedCircularGauge
                  score={stats.latestResumeScore}
                  size={80}
                  strokeWidth={6}
                />
              </div>

              <p className="text-xs leading-relaxed text-[var(--hf-text-secondary)]">
                {stats.latestResumeScore > 0 ? (
                  stats.missingKeywords.length > 0 ? (
                    `Identified skill gaps: ${stats.missingKeywords.slice(0, 3).join(', ')}. Optimize in the Resume Analyzer.`
                  ) : (
                    "Your resume aligns cleanly with target technical job listings."
                  )
                ) : (
                  "Upload your master resume to calculate 4-category ATS scoring and identified keyword gaps."
                )}
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--hf-border)] mt-5">
              <button 
                onClick={() => navigate('/analyzer')}
                className="hf-btn-secondary min-h-[42px] w-full py-2.5 px-4 text-xs sm:text-sm font-semibold gap-2"
              >
                <span>Audit in resume analyzer</span>
                <ArrowRight className="w-4 h-4 text-[var(--hf-text-secondary)]" />
              </button>
            </div>
          </SpotlightCard>
        </FadeInSection>

        {/* 3. Upcoming Interviews — Clean Hairline Rows */}
        <FadeInSection delay={0.1}>
          <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4 pb-3.5 border-b border-[var(--hf-border)]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-[var(--hf-surface-secondary)] rounded-xl flex items-center justify-center text-[var(--hf-cta)]">
                    <Calendar className="w-4 h-4 text-[var(--hf-cta)]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--hf-text)]">Upcoming interviews</h3>
                </div>
                <span className="hf-badge">
                  {stats.upcomingEvents.length} scheduled
                </span>
              </div>

              <div>
                {stats.upcomingEvents.length > 0 ? (
                  <div className="divide-y divide-[var(--hf-border)]">
                    {stats.upcomingEvents.map((event, idx) => (
                      <div 
                        key={idx} 
                        className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {event.hasRealDate && event.month && event.day ? (
                            <div className="bg-[var(--hf-surface-secondary)] px-2.5 py-1.5 rounded-lg border border-[var(--hf-border)] text-center shrink-0 min-w-[44px]">
                              <span className="text-[10px] font-semibold text-[var(--hf-cta)] uppercase block leading-none">{event.month}</span>
                              <span className="text-sm font-bold text-[var(--hf-text)] tabular-nums leading-none mt-1 block">{event.day}</span>
                            </div>
                          ) : (
                            <div className="bg-[var(--hf-surface-secondary)] p-2.5 rounded-xl text-[var(--hf-cta)] shrink-0">
                              <Briefcase className="w-4 h-4 text-[var(--hf-cta)]" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <h4 className="font-semibold text-[var(--hf-text)] text-xs sm:text-sm truncate">{event.title}</h4>
                            <p className="text-[11px] text-[var(--hf-text-secondary)] mt-0.5 truncate">
                              {event.hasRealDate && event.formattedDate ? `Scheduled for ${event.formattedDate}` : 'In interview stage'}
                            </p>
                          </div>
                        </div>

                        <button 
                          onClick={() => navigate('/interview')}
                          className="hf-btn-primary min-h-[36px] px-3.5 py-1.5 text-xs rounded-full shrink-0"
                        >
                          Prep round
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--hf-text)]">No upcoming interviews scheduled</p>
                    <p className="text-xs text-[var(--hf-text-secondary)] max-w-sm mx-auto leading-relaxed">
                      Move any application in your Job Tracker to the &ldquo;Interview&rdquo; stage to surface prep shortcuts here.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-5 border-t border-[var(--hf-border)] mt-5">
              <button 
                onClick={() => navigate('/interview')}
                className="hf-btn-secondary min-h-[42px] w-full py-2.5 px-4 text-xs sm:text-sm font-semibold gap-2"
              >
                <span>Practice in interview lab</span>
                <ArrowRight className="w-4 h-4 text-[var(--hf-text-secondary)]" />
              </button>
            </div>
          </SpotlightCard>
        </FadeInSection>
      </div>

      {/* ========================================================================= */}
      {/* 4. APPLICATION PROGRESS — OPEN HAIRLINE STAT LEDGER (NO NESTED BOXES)     */}
      {/* ========================================================================= */}
      <FadeInSection delay={0.12} className="mb-8">
        <SpotlightCard hoverLift={false} className="p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[var(--hf-border)]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Briefcase className="w-4 h-4 text-[var(--hf-cta)]" />
                <span className="text-xs font-semibold text-[var(--hf-cta)]">Application progress</span>
              </div>
              <h2 className="font-serif-display text-2xl tracking-tight text-[var(--hf-text)]">
                Job pipeline summary
              </h2>
            </div>
            <button 
              onClick={() => navigate('/jobs')}
              className="hf-btn-secondary min-h-[40px] px-4 py-2 gap-2 rounded-full text-xs self-start sm:self-center"
            >
              <span>Manage job tracker</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-secondary)]" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 divide-x divide-[var(--hf-border)]">
            <div className="pr-4 sm:pr-6">
              <p className="text-xs font-medium text-[var(--hf-text-muted)]">Total tracked</p>
              <p className="font-sans text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--hf-text)] mt-1">
                <AnimatedCounter value={stats.totalJobs} />
              </p>
              <p className="text-[11px] text-[var(--hf-text-secondary)] mt-1">Active pipeline</p>
            </div>
            <div className="pl-4 sm:px-6">
              <p className="text-xs font-medium text-[var(--hf-text-muted)]">Interviews</p>
              <p className="font-sans text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--hf-cta)] mt-1">
                <AnimatedCounter value={stats.interviews} />
              </p>
              <p className="text-[11px] text-[var(--hf-text-secondary)] mt-1">In interview stage</p>
            </div>
            <div className="pr-4 sm:px-6 md:border-l border-l-0 border-[var(--hf-border)]">
              <p className="text-xs font-medium text-[var(--hf-text-muted)]">Offers</p>
              <p 
                className="font-sans text-2xl sm:text-3xl font-bold tracking-tight tabular-nums mt-1"
                style={{ color: stats.offers > 0 ? 'var(--hf-success)' : 'var(--hf-text)' }}
              >
                <AnimatedCounter value={stats.offers} />
              </p>
              <p className="text-[11px] text-[var(--hf-text-secondary)] mt-1">Offers received</p>
            </div>
            <div className="pl-4 sm:pl-6">
              <p className="text-xs font-medium text-[var(--hf-text-muted)]">Avg. practice score</p>
              <p className="font-sans text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--hf-text)] mt-1">
                {stats.simulationsRun > 0 ? <AnimatedCounter value={stats.interviewReadiness} suffix="%" /> : '—'}
              </p>
              <p className="text-[11px] text-[var(--hf-text-secondary)] mt-1">
                {stats.simulationsRun} drill{stats.simulationsRun === 1 ? '' : 's'} completed
              </p>
            </div>
          </div>

          {/* Visual Multi-Stage Funnel Progress Bar */}
          {stats.totalJobs > 0 && (
            <div className="mt-6 pt-5 border-t border-[var(--hf-border)] space-y-2">
              <div className="flex items-center justify-between text-xs text-[var(--hf-text-secondary)]">
                <span className="font-medium">Pipeline stage distribution</span>
                <span className="font-mono text-[11px]">
                  {Math.round(((stats.interviews + stats.offers) / Math.max(1, stats.totalJobs)) * 100)}% interview conversion
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--hf-surface-secondary)] overflow-hidden flex gap-0.5">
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
                    className="h-full rounded-full bg-[var(--hf-cta)]"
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
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-[var(--hf-text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--hf-text)]" />
                  Applied ({Math.max(0, stats.totalJobs - stats.interviews - stats.offers)})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--hf-cta)]" />
                  Interview ({stats.interviews})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--hf-success)]" />
                  Offer ({stats.offers})
                </span>
              </div>
            </div>
          )}
        </SpotlightCard>
      </FadeInSection>

      {/* ========================================================================= */}
      {/* 5 & 6. SKILL GAPS & LAST 7 DAYS                                           */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* 5. Skill Gaps from latest analysis */}
        <FadeInSection delay={0.14}>
          <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="w-9 h-9 bg-[var(--hf-surface-secondary)] rounded-xl flex items-center justify-center text-[var(--hf-cta)]">
                  <GraduationCap className="w-4 h-4 text-[var(--hf-cta)]" />
                </div>
                <span className="hf-badge hf-badge-cta">
                  Learning focus
                </span>
              </div>

              <h3 className="text-sm font-semibold text-[var(--hf-text)] mb-1">
                Skill gaps from your latest analysis
              </h3>
              <p className="text-xs text-[var(--hf-text-secondary)] mb-4">
                Identified competencies recommended to strengthen your target role readiness.
              </p>

              {stats.missingKeywords && stats.missingKeywords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {stats.missingKeywords.slice(0, 8).map((skill, idx) => (
                    <motion.span 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.04 }}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[var(--hf-text)]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-xs text-[var(--hf-text-secondary)] leading-relaxed border-t border-[var(--hf-border)]">
                  No skill gaps identified yet. Run a resume analysis against a target job to generate focused learning recommendations.
                </p>
              )}
            </div>

            <div className="pt-5 border-t border-[var(--hf-border)] mt-5">
              <button 
                onClick={() => navigate('/learning')}
                className="hf-btn-secondary min-h-[42px] w-full py-2.5 px-4 gap-2"
              >
                <span>View learning roadmap</span>
                <ArrowRight className="w-4 h-4 text-[var(--hf-text-secondary)]" />
              </button>
            </div>
          </SpotlightCard>
        </FadeInSection>

        {/* 6. Last 7 Days — Clean Hairline Rows */}
        <FadeInSection delay={0.18}>
          <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="w-9 h-9 bg-[var(--hf-surface-secondary)] rounded-xl flex items-center justify-center text-[var(--hf-cta)]">
                  <Activity className="w-4 h-4 text-[var(--hf-cta)]" />
                </div>
                <span className="hf-badge">
                  7-day activity
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-4 pb-3 border-b border-[var(--hf-border)]">
                <span className="font-sans text-3xl font-bold tracking-tight tabular-nums text-[var(--hf-text)]">
                  <AnimatedCounter value={stats.weeklyMilestoneCount} />
                </span>
                <span className="text-xs font-medium text-[var(--hf-text-secondary)]">
                  actions completed this week
                </span>
              </div>

              <div className="divide-y divide-[var(--hf-border)] text-xs">
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-[var(--hf-text-secondary)]">Applications tracked</span>
                  <span className="font-mono font-semibold tabular-nums text-[var(--hf-text)]">{stats.weeklyJobsCount}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-[var(--hf-text-secondary)]">Resumes evaluated</span>
                  <span className="font-mono font-semibold tabular-nums text-[var(--hf-text)]">{stats.weeklyResumesCount}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-[var(--hf-text-secondary)]">Mock interview drills</span>
                  <span className="font-mono font-semibold tabular-nums text-[var(--hf-text)]">{stats.weeklySimulationsCount}</span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[var(--hf-border)] mt-5">
              <button 
                onClick={() => navigate('/jobs')}
                className="hf-btn-secondary min-h-[42px] w-full py-2.5 px-4 gap-2"
              >
                <span>Review pipeline activity</span>
                <ArrowRight className="w-4 h-4 text-[var(--hf-text-secondary)]" />
              </button>
            </div>
          </SpotlightCard>
        </FadeInSection>
      </div>

      {/* ========================================================================= */}
      {/* 7. AI CAREER ADVISOR — SEAMLESS SPLIT SURFACE                             */}
      {/* ========================================================================= */}
      <FadeInSection delay={0.1} className="hf-glow-frame hf-card overflow-hidden">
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

