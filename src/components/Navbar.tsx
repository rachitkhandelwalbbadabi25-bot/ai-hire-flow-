import { Link, useLocation } from 'react-router-dom';
import { User, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { cn } from '../lib/utils';
import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PlanBadge from './PlanBadge';
import HireFlowLogo from './HireFlowLogo';
import { ScrollProgressBar } from './AnimatedPrimitives';
import { PUBLIC_SEO_ROUTES } from './Layout';
import { useTheme } from '../context/ThemeContext';
import { prefetchRoute } from '../lib/routePrefetch';

const HeaderQuickSearch = lazy(() => import('./HeaderQuickSearch'));
const MobileBottomNav = lazy(() => import('./MobileBottomNav'));
import { 
  BarChart3, 
  Briefcase, 
  User as UserIcon, 
  LogOut, 
  CreditCard,
  LayoutDashboard,
  Search,
  FileEdit,
  Menu,
  X,
  GraduationCap,
  Mic,
  Award,
  MessageCircle,
  Sun,
  Moon,
  ArrowRight
} from 'lucide-react';

import { usePlan } from '../context/PlanContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  user: User | null;
}

export default function Navbar({ user }: NavbarProps) {
  const { plan, creditWallet } = usePlan();
  const { openAuthModal } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isPublicMenuOpen, setIsPublicMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const isPublicRoute = PUBLIC_SEO_ROUTES.includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSignOut = () => signOut(auth);

  const handleOpenSignIn = () => {
    openAuthModal('unlock 150 daily AI credits & cloud sync');
  };

  const publicNavLinks = [
    { name: 'Resume Analyzer', path: '/resume-analyzer' },
    { name: 'Resume Editor', path: '/resume-editor' },
    { name: 'Job Finder', path: '/job-finder' },
    { name: 'Interview Prep', path: '/interview-lab' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
  ];

  const navGroups = [
    {
      label: 'Overview',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      ]
    },
    {
      label: 'Resume Tools',
      items: [
        { name: 'Resume Analyzer', path: '/analyzer', icon: BarChart3 },
        { name: 'Resume Editor', path: '/editor', icon: FileEdit },
      ]
    },
    {
      label: 'Opportunities',
      items: [
        { name: 'Job Finder', path: '/finder', icon: Search },
        { name: 'Job Tracker', path: '/jobs', icon: Briefcase },
        { name: 'Outreach Hub', path: '/outreach', icon: MessageCircle },
      ]
    },
    {
      label: 'Preparation',
      items: [
        { name: 'Interview Lab', path: '/interview', icon: Mic },
        { name: 'Learning Path', path: '/learning', icon: GraduationCap },
        { name: 'Campus Prep', path: '/campus', icon: Award },
      ]
    },
    {
      label: 'Account',
      items: [
        { name: 'Billing & Credits', path: '/credits', icon: CreditCard },
        { name: 'Profile', path: '/profile', icon: UserIcon },
      ]
    }
  ];

  const getPlanLabel = (p: string) => {
    switch (p) {
      case 'admin': return 'Admin Account';
      case 'premium': return 'Premium Plan';
      case 'pro':
      case 'standard': return 'Pro Plan';
      default: return 'Free Plan';
    }
  };

  const currentModuleName = navGroups
    .flatMap((g) => g.items)
    .find(
      (item) =>
        location.pathname === item.path ||
        (item.path === '/jobs' && location.pathname === '/tracker') ||
        (item.path === '/learning' && location.pathname === '/roadmap')
    )?.name;

  useEffect(() => {
    setIsDrawerOpen(false);
    setIsPublicMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav
        aria-label="Main Navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-200",
          isScrolled || !isPublicRoute
            ? "bg-white/82 dark:bg-[var(--hf-bg)]/86 backdrop-blur-2xl border-b border-[var(--hf-border)] shadow-[0_1px_0_rgba(17,17,19,0.05),0_10px_28px_-14px_rgba(17,17,19,0.12)] dark:shadow-[0_1px_12px_-4px_rgba(0,0,0,0.45)]"
            : "bg-white/45 dark:bg-[var(--hf-bg)]/55 backdrop-blur-md border-b border-transparent"
        )}
      >
        <div className={cn("mx-auto px-3 sm:px-6 lg:px-8", isPublicRoute ? "max-w-7xl" : "max-w-full")}>
          <div className="flex justify-between h-16 items-center gap-2 sm:gap-4">
            {/* Left: Menu Trigger + Brand */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              {!isPublicRoute && (
                <button 
                  onClick={() => setIsDrawerOpen(true)}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center -ml-0.5 sm:-ml-1.5 text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] rounded-lg border border-[var(--hf-border)] transition-colors lg:hidden cursor-pointer shrink-0"
                  aria-label="Open navigation menu"
                  aria-expanded={isDrawerOpen}
                  aria-controls="mobile-navigation-drawer"
                >
                  <Menu className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              {isPublicRoute && (
                <button
                  onClick={() => setIsPublicMenuOpen((prev) => !prev)}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center -ml-0.5 sm:-ml-1.5 text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] rounded-lg border border-[var(--hf-border)] transition-colors lg:hidden cursor-pointer shrink-0"
                  aria-label="Toggle menu"
                  aria-expanded={isPublicMenuOpen}
                >
                  {isPublicMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              )}
              <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2.5 group py-1 min-w-0" aria-label="AI HireFlow Home">
                <HireFlowLogo className="w-7 h-7 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
                <span className="font-sans font-bold text-base sm:text-[17px] tracking-tight text-[var(--hf-text)] truncate">
                  AI HireFlow
                </span>
              </Link>
              {!isPublicRoute && currentModuleName && (
                <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[var(--hf-border)]">
                  <span className="text-xs font-medium text-[var(--hf-text-muted)]">Workspace</span>
                  <span className="text-[var(--hf-border-hover)] text-xs">/</span>
                  <span className="text-xs font-semibold text-[var(--hf-text)] tracking-tight">
                    {currentModuleName}
                  </span>
                </div>
              )}
            </div>

            {/* Center: Clean Public Navigation Pill Bar */}
            {isPublicRoute && (
              <div
                className="hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-[var(--hf-surface-secondary)]/70 border border-[var(--hf-border)]"
                onMouseLeave={() => setHoveredNav(null)}
              >
                {publicNavLinks.map((item) => {
                  const isActive = location.pathname === item.path;
                  const isHighlighted = hoveredNav ? hoveredNav === item.path : isActive;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onMouseEnter={() => {
                        setHoveredNav(item.path);
                        prefetchRoute(item.path);
                      }}
                      onFocus={() => prefetchRoute(item.path)}
                      className={cn(
                        "relative px-3.5 py-1.5 rounded-full font-sans text-[13px] font-medium transition-colors z-10",
                        isActive
                          ? "text-[var(--hf-text)] font-semibold"
                          : "text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]"
                      )}
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId="public-nav-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-xs -z-10"
                        />
                      )}
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Right: Search, Theme Toggle, Account / Enter CTA */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              {!isPublicRoute && (
                <Suspense fallback={null}>
                  <HeaderQuickSearch />
                </Suspense>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={toggleTheme}
                className="min-h-[36px] min-w-[36px] p-2 bg-[var(--hf-surface)] text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] rounded-full border border-[var(--hf-border)] shadow-2xs transition-colors flex items-center justify-center cursor-pointer overflow-hidden"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.span
                      key="theme-sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center justify-center"
                    >
                      <Sun className="w-4 h-4 text-amber-400" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="theme-moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center justify-center"
                    >
                      <Moon className="w-4 h-4 text-[var(--hf-text-secondary)]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {user ? (
                <div className="flex items-center gap-2">
                  {!isPublicRoute && (
                    <div className="hidden sm:block">
                      <PlanBadge />
                    </div>
                  )}
                  {isPublicRoute && (
                    <Link
                      to="/dashboard"
                      onMouseEnter={() => prefetchRoute('/dashboard')}
                      onFocus={() => prefetchRoute('/dashboard')}
                      className="hf-btn-primary min-h-[36px] px-4 py-1.5 text-xs gap-1.5 rounded-full"
                    >
                      <span>Open workspace</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="min-h-[36px] min-w-[36px] p-2 bg-[var(--hf-surface)] text-[var(--hf-text-secondary)] hover:text-[var(--hf-error)] hover:bg-[var(--hf-surface-secondary)] rounded-full border border-[var(--hf-border)] transition-all flex items-center justify-center cursor-pointer"
                    aria-label="Sign out of account"
                    title="Sign out"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : isPublicRoute ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleOpenSignIn}
                    className="hidden sm:inline-flex min-h-[36px] px-3.5 py-1.5 text-xs font-semibold text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] rounded-full transition-colors cursor-pointer items-center"
                    aria-label="Sign in to existing account"
                  >
                    Sign in
                  </button>
                  <Link
                    to="/dashboard"
                    onMouseEnter={() => prefetchRoute('/dashboard')}
                    onFocus={() => prefetchRoute('/dashboard')}
                    className="hf-btn-primary min-h-[38px] px-4 py-1.5 text-xs gap-1.5 rounded-full"
                    aria-label="Explore AI HireFlow workspace"
                  >
                    <span>Explore app</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-[11px] font-medium text-[var(--hf-text-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--hf-cta)]" />
                    Guest preview
                  </span>
                  <button
                    type="button"
                    onClick={handleOpenSignIn}
                    className="hf-btn-primary min-h-[36px] px-4 py-1.5 text-xs gap-1.5 rounded-full cursor-pointer"
                    aria-label="Sign in with Google"
                  >
                    <span>Sign in</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Public Mobile Dropdown Menu */}
        <AnimatePresence>
          {isPublicRoute && isPublicMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-[var(--hf-border)] bg-[var(--hf-surface)] px-4 py-3 space-y-1 overflow-hidden shadow-lg"
            >
              {publicNavLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "block min-h-[42px] px-3.5 py-2.5 rounded-lg font-sans text-sm font-medium transition-colors",
                    location.pathname === item.path
                      ? "bg-[var(--hf-surface-secondary)] text-[var(--hf-text)] font-semibold"
                      : "text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)]/60"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              {!user && (
                <div className="pt-3 mt-2 border-t border-[var(--hf-border)] grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPublicMenuOpen(false);
                      handleOpenSignIn();
                    }}
                    className="hf-btn-secondary min-h-[42px] text-xs cursor-pointer"
                  >
                    Sign in
                  </button>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsPublicMenuOpen(false)}
                    className="hf-btn-primary min-h-[42px] text-xs gap-1.5"
                  >
                    <span>Explore app</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        {/* Scroll reading progress bar */}
        <div className="absolute bottom-0 left-0 right-0">
          <ScrollProgressBar />
        </div>
      </nav>

      {/* Desktop Persistent Workspace Sidebar */}
      {!isPublicRoute && (
        <aside
          aria-label="Sidebar Navigation"
          className="hidden lg:flex lg:w-60 lg:flex-col lg:fixed lg:top-16 lg:bottom-0 lg:left-0 lg:z-40 lg:border-r lg:border-[var(--hf-border)] lg:bg-[var(--hf-bg)]/70 lg:backdrop-blur-md transition-colors"
        >
          <div className="flex-1 min-h-0 px-3 py-3.5 space-y-4 overflow-y-auto custom-scrollbar">
            {navGroups.map((group) => (
              <div key={group.label} className="space-y-0.5">
                <div className="px-3 mb-1">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)]">
                    {group.label}
                  </span>
                </div>
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path || (item.path === '/jobs' && location.pathname === '/tracker') || (item.path === '/learning' && location.pathname === '/roadmap');
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onMouseEnter={() => prefetchRoute(item.path)}
                      onFocus={() => prefetchRoute(item.path)}
                      className={cn(
                        "relative flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 z-10",
                        isActive
                          ? "text-[var(--hf-text)] font-semibold"
                          : "text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)]/70 hover:translate-x-[2px]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs -z-10"
                        >
                          <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[var(--hf-cta)]" />
                        </motion.span>
                      )}
                      <item.icon className={cn(
                        "w-4 h-4 shrink-0 transition-colors",
                        isActive ? "text-[var(--hf-cta)]" : "text-[var(--hf-text-muted)]"
                      )} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Sidebar Bottom Account & Credits Strip */}
          <div className="shrink-0 p-3 border-t border-[var(--hf-border)] space-y-2 bg-[var(--hf-bg)]/80">
            {user ? (
              <>
                {creditWallet && (
                  <Link
                    to="/credits"
                    onMouseEnter={() => prefetchRoute('/credits')}
                    onFocus={() => prefetchRoute('/credits')}
                    className="block px-3 py-2.5 rounded-xl bg-[var(--hf-surface)] hover:bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] transition-colors space-y-1.5 group"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] font-medium text-[var(--hf-text-secondary)]">AI credits</span>
                      <span className="font-mono font-semibold text-[var(--hf-cta)] tabular-nums">
                        {creditWallet.balance.toLocaleString()} CR
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-[var(--hf-surface-secondary)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--hf-cta)] transition-all duration-500"
                        style={{ width: `${Math.min(100, Math.max(6, Math.round((creditWallet.balance / Math.max(150, creditWallet.balance)) * 100)))}%` }}
                      />
                    </div>
                  </Link>
                )}
                <Link
                  to="/profile"
                  onMouseEnter={() => prefetchRoute('/profile')}
                  onFocus={() => prefetchRoute('/profile')}
                  className="p-2 rounded-lg hover:bg-[var(--hf-surface-secondary)] transition-colors flex items-center gap-2.5"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--hf-btn-primary-bg)] text-[var(--hf-btn-primary-text)] flex items-center justify-center shrink-0 font-sans text-xs font-bold overflow-hidden">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      (user?.displayName?.[0] || user?.email?.[0] || 'U').toUpperCase()
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[var(--hf-text)] truncate">{user?.displayName || 'Candidate'}</p>
                    <p className="text-[11px] text-[var(--hf-cta)] font-medium truncate">{getPlanLabel(plan)}</p>
                  </div>
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={handleOpenSignIn}
                className="w-full p-3 rounded-xl bg-[var(--hf-surface)] hover:bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] shadow-2xs transition-all text-left space-y-1 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[var(--hf-cta)]">
                    Free daily credits
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-secondary)] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs font-medium text-[var(--hf-text)] leading-snug">
                  Sign in for 150 credits/day
                </p>
              </button>
            )}
          </div>
        </aside>
      )}

      {/* Side Drawer Overlay (Mobile / Tablet below lg, Workspace Routes) */}
      <AnimatePresence>
        {isDrawerOpen && !isPublicRoute && (
          <div className="lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[110]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Menu"
              className="fixed top-0 left-0 bottom-0 h-[100dvh] w-72 max-w-[85vw] bg-[var(--hf-surface)] border-r border-[var(--hf-border)] z-[120] flex flex-col pt-16 safe-area-pb shadow-2xl"
            >
              <div className="absolute top-3.5 right-3.5">
                <button 
                   onClick={() => setIsDrawerOpen(false)}
                   className="min-h-[36px] min-w-[36px] p-1.5 flex items-center justify-center text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] rounded-lg cursor-pointer"
                   aria-label="Close navigation menu"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="px-4 pb-3.5 border-b border-[var(--hf-border)]">
                <div className="flex items-center gap-2.5">
                  <HireFlowLogo className="w-6 h-6" />
                  <span className="font-sans font-bold text-base text-[var(--hf-text)]">AI HireFlow</span>
                </div>
              </div>

              <div className="flex-1 px-3 py-4 space-y-5 overflow-y-auto custom-scrollbar">
                {navGroups.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <div className="px-3 mb-1">
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)]">
                        {group.label}
                      </span>
                    </div>
                    {group.items.map((item) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={cn(
                            "min-h-[40px] flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors",
                            isActive
                              ? "bg-[var(--hf-surface-secondary)] text-[var(--hf-text)] font-semibold"
                              : "text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)]/60"
                          )}
                        >
                          <item.icon className={cn(
                            "w-4 h-4 shrink-0 transition-colors",
                            isActive ? "text-[var(--hf-cta)]" : "text-[var(--hf-text-muted)]"
                          )} />
                          <span>{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-[var(--hf-border)] mt-auto bg-[var(--hf-surface-secondary)]/50">
                {user ? (
                  <div className="p-2 rounded-lg flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[var(--hf-btn-primary-bg)] text-[var(--hf-btn-primary-text)] flex items-center justify-center shrink-0 font-sans text-xs font-bold">
                      {(user?.displayName?.[0] || user?.email?.[0] || 'U').toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[var(--hf-text)] truncate">{user?.displayName || 'Candidate'}</p>
                      <p className="text-[11px] text-[var(--hf-cta)] font-medium truncate">{getPlanLabel(plan)}</p>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsDrawerOpen(false);
                      handleOpenSignIn();
                    }}
                    className="hf-btn-primary w-full min-h-[42px] text-xs gap-1.5 cursor-pointer"
                  >
                    <span>Sign in · 150 free credits</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Tab Bar (< 768px / mobile, on workspace routes) */}
      {!isPublicRoute && (
        <Suspense fallback={null}>
          <MobileBottomNav onOpenOverflowDrawer={() => setIsDrawerOpen(true)} />
        </Suspense>
      )}
    </>
  );
}
