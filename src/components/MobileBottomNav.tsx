import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Layers, 
  User as UserIcon, 
  BarChart3, 
  Mic, 
  GraduationCap, 
  FileEdit,
  Award,
  Search,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { prefetchRoute } from '../lib/routePrefetch';

interface MobileBottomNavProps {
  onOpenOverflowDrawer: () => void;
}

export default function MobileBottomNav({ onOpenOverflowDrawer }: MobileBottomNavProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isPrepSheetOpen, setIsPrepSheetOpen] = useState(false);

  useEffect(() => {
    setIsPrepSheetOpen(false);
  }, [location.pathname]);

  const prepItems = [
    { 
      name: 'Resume Analyzer', 
      desc: 'ATS score & keyword gap audit',
      path: '/analyzer', 
      icon: BarChart3,
      badge: 'Audit'
    },
    { 
      name: 'Resume Editor', 
      desc: 'Single-column builder & AI rewrites',
      path: '/editor', 
      icon: FileEdit,
      badge: 'Builder'
    },
    { 
      name: 'Interview Lab', 
      desc: 'Technical & STAR mock practice',
      path: '/interview', 
      icon: Mic,
      badge: 'Practice'
    },
    { 
      name: 'Job Tracker', 
      desc: 'Kanban pipeline & stage notes',
      path: '/jobs', 
      icon: Briefcase,
      badge: 'Pipeline'
    },
    { 
      name: 'Learning Path', 
      desc: 'Skill gap roadmap & projects',
      path: '/learning', 
      icon: GraduationCap,
      badge: 'Roadmap'
    },
    { 
      name: 'Campus Prep', 
      desc: 'Company drives & aptitude drills',
      path: '/campus', 
      icon: Award,
      badge: 'Campus'
    }
  ];

  const isPrepActive = ['/analyzer', '/editor', '/interview', '/learning', '/roadmap', '/campus'].includes(location.pathname);
  const isJobsActive = location.pathname === '/finder' || location.pathname === '/jobs' || location.pathname === '/tracker';
  const isDashboardActive = location.pathname === '/dashboard' || location.pathname === '/';
  const isProfileActive = location.pathname === '/profile' || location.pathname === '/credits';

  return (
    <>
      <AnimatePresence>
        {isPrepSheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrepSheetOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-[2px] z-[140] md:hidden"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              role="dialog"
              aria-modal="true"
              aria-label="Workspace Tools"
              className="fixed bottom-0 inset-x-0 max-h-[82dvh] overflow-y-auto bg-[var(--hf-surface)] border-t border-[var(--hf-border)] rounded-t-2xl p-4 sm:p-5 z-[150] md:hidden shadow-2xl safe-area-pb"
            >
              <div className="w-10 h-1 bg-[var(--hf-border)] rounded-full mx-auto mb-3.5" />

              <div className="flex items-center justify-between mb-3.5 pb-3 border-b border-[var(--hf-border)]">
                <div>
                  <h3 className="font-semibold text-sm text-[var(--hf-text)] font-sans">Workspace Tools</h3>
                  <p className="text-xs text-[var(--hf-text-secondary)]">Jump straight into any AI HireFlow module</p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPrepSheetOpen(false)}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] rounded-full active:scale-95 transition-transform cursor-pointer"
                  aria-label="Close tools menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1.5 mb-3">
                {prepItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      type="button"
                      onTouchStart={() => prefetchRoute(item.path)}
                      onClick={() => {
                        setIsPrepSheetOpen(false);
                        navigate(item.path);
                      }}
                      className={cn(
                        "w-full min-h-[54px] flex items-center justify-between p-3 rounded-xl border transition-colors text-left cursor-pointer active:scale-[0.99]",
                        isActive
                          ? "bg-[var(--hf-surface-secondary)] border-[var(--hf-cta)]/35"
                          : "bg-transparent hover:bg-[var(--hf-surface-secondary)] border-transparent text-[var(--hf-text)]"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={cn(
                          "p-2 rounded-lg flex items-center justify-center shrink-0 border border-[var(--hf-border)]",
                          isActive ? "bg-[var(--hf-btn-primary-bg)] text-[var(--hf-btn-primary-text)]" : "bg-[var(--hf-surface-secondary)] text-[var(--hf-cta)]"
                        )}>
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold font-sans text-[var(--hf-text)] truncate">{item.name}</span>
                            <span className="text-[10px] font-medium px-2 py-0.5 bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] rounded-full text-[var(--hf-text-secondary)] shrink-0">
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-[var(--hf-text-secondary)] mt-0.5 truncate">{item.desc}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[var(--hf-text-muted)] shrink-0 ml-2" />
                    </button>
                  );
                })}
              </div>

              <div className="pt-2.5 border-t border-[var(--hf-border)] flex items-center justify-between">
                <span className="text-xs text-[var(--hf-text-secondary)]">Outreach, Credits &amp; Settings</span>
                <button
                  type="button"
                  onClick={() => {
                    setIsPrepSheetOpen(false);
                    onOpenOverflowDrawer();
                  }}
                  className="min-h-[40px] px-3 text-xs font-semibold text-[var(--hf-cta)] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Full menu</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 inset-x-0 z-[100] md:hidden bg-[var(--hf-surface)]/92 backdrop-blur-xl border-t border-[var(--hf-border)] safe-area-pb transition-colors"
      >
        <div className="grid grid-cols-4 items-center gap-1 h-16 max-w-md mx-auto px-2">
          <Link
            to="/dashboard"
            onTouchStart={() => prefetchRoute('/dashboard')}
            className={cn(
              "relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer select-none",
              isDashboardActive
                ? "text-[var(--hf-text)] font-semibold bg-[var(--hf-surface-secondary)]/75"
                : "text-[var(--hf-text-secondary)] active:text-[var(--hf-text)]"
            )}
            aria-label="Navigate to Dashboard"
            aria-current={isDashboardActive ? 'page' : undefined}
          >
            {isDashboardActive && (
              <motion.span
                layoutId="mobile-bottom-active-bar"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2.5px] bg-[var(--hf-cta)] rounded-b-full"
              />
            )}
            <LayoutDashboard className={cn("w-[18px] h-[18px]", isDashboardActive && "text-[var(--hf-cta)]")} />
            <span className="text-[11px] font-sans leading-none">Home</span>
          </Link>

          <Link
            to="/finder"
            onTouchStart={() => prefetchRoute('/finder')}
            className={cn(
              "relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer select-none",
              isJobsActive
                ? "text-[var(--hf-text)] font-semibold bg-[var(--hf-surface-secondary)]/75"
                : "text-[var(--hf-text-secondary)] active:text-[var(--hf-text)]"
            )}
            aria-label="Navigate to Job Finder"
            aria-current={isJobsActive ? 'page' : undefined}
          >
            {isJobsActive && (
              <motion.span
                layoutId="mobile-bottom-active-bar"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2.5px] bg-[var(--hf-cta)] rounded-b-full"
              />
            )}
            <Search className={cn("w-[18px] h-[18px]", isJobsActive && "text-[var(--hf-cta)]")} />
            <span className="text-[11px] font-sans leading-none">Jobs</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsPrepSheetOpen(true)}
            className={cn(
              "relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer select-none",
              isPrepActive || isPrepSheetOpen
                ? "text-[var(--hf-text)] font-semibold bg-[var(--hf-surface-secondary)]/75"
                : "text-[var(--hf-text-secondary)] active:text-[var(--hf-text)]"
            )}
            aria-label="Open Workspace Tools"
            aria-expanded={isPrepSheetOpen}
          >
            {(isPrepActive || isPrepSheetOpen) && (
              <motion.span
                layoutId="mobile-bottom-active-bar"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2.5px] bg-[var(--hf-cta)] rounded-b-full"
              />
            )}
            <Layers className={cn("w-[18px] h-[18px]", (isPrepActive || isPrepSheetOpen) && "text-[var(--hf-cta)]")} />
            <span className="text-[11px] font-sans leading-none">Tools</span>
          </button>

          <Link
            to="/profile"
            onTouchStart={() => prefetchRoute('/profile')}
            className={cn(
              "relative min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer select-none",
              isProfileActive
                ? "text-[var(--hf-text)] font-semibold bg-[var(--hf-surface-secondary)]/75"
                : "text-[var(--hf-text-secondary)] active:text-[var(--hf-text)]"
            )}
            aria-label="Navigate to Account"
            aria-current={isProfileActive ? 'page' : undefined}
          >
            {isProfileActive && (
              <motion.span
                layoutId="mobile-bottom-active-bar"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2.5px] bg-[var(--hf-cta)] rounded-b-full"
              />
            )}
            <UserIcon className={cn("w-[18px] h-[18px]", isProfileActive && "text-[var(--hf-cta)]")} />
            <span className="text-[11px] font-sans leading-none">Account</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
