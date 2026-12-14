import React, { useState, useEffect, useRef, useMemo, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Clock,
  ArrowRight,
  Sparkles,
  Briefcase,
  LayoutDashboard,
  BarChart3,
  FileEdit,
  Mic,
  GraduationCap,
  Award,
  MessageCircle,
  CreditCard,
  User as UserIcon,
  Sun,
  Moon,
  CornerDownLeft,
} from 'lucide-react';
import { useSystemOS } from '../context/SystemOSContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

const RECENT_SEARCHES_KEY = 'ai_hireflow_recent_searches';
const MAX_RECENT_SEARCHES = 5;

const DEFAULT_POPULAR_ROLES = [
  'Full Stack Engineer',
  'Frontend Developer',
  'Backend Engineer',
  'Machine Learning Engineer',
  'DevOps & Cloud Architect',
];

const WORKSPACE_COMMANDS = [
  { id: 'dashboard', label: 'Dashboard', hint: 'Overview & AI coach', path: '/dashboard', icon: LayoutDashboard, keywords: 'home overview stats coach' },
  { id: 'analyzer', label: 'Resume Analyzer', hint: '4-part ATS audit', path: '/analyzer', icon: BarChart3, keywords: 'ats score scan audit cv' },
  { id: 'editor', label: 'Resume Editor', hint: 'Single-column builder', path: '/editor', icon: FileEdit, keywords: 'builder rewrite xyz pdf' },
  { id: 'finder', label: 'Job Finder', hint: 'Semantic job search', path: '/finder', icon: Search, keywords: 'search openings roles apply' },
  { id: 'jobs', label: 'Job Tracker', hint: 'Kanban pipeline', path: '/jobs', icon: Briefcase, keywords: 'tracker applications pipeline kanban' },
  { id: 'interview', label: 'Interview Lab', hint: 'Mock technical & STAR', path: '/interview', icon: Mic, keywords: 'mock practice drill questions' },
  { id: 'learning', label: 'Learning Path', hint: 'Skill gap roadmap', path: '/learning', icon: GraduationCap, keywords: 'roadmap skills courses' },
  { id: 'outreach', label: 'Outreach Hub', hint: 'Recruiter messages', path: '/outreach', icon: MessageCircle, keywords: 'cold email referral linkedin' },
  { id: 'campus', label: 'Campus Prep', hint: 'Placement drives', path: '/campus', icon: Award, keywords: 'placement aptitude tcs infosys' },
  { id: 'credits', label: 'Billing & Credits', hint: 'Plans & credit balance', path: '/credits', icon: CreditCard, keywords: 'upgrade pro plan billing' },
  { id: 'profile', label: 'Profile Settings', hint: 'Account & preferences', path: '/profile', icon: UserIcon, keywords: 'account settings user' },
];

export default function HeaderQuickSearch() {
  const navigate = useNavigate();
  const { activeTargetRole } = useSystemOS();
  const { theme, toggleTheme } = useTheme();

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);

  // Load recent searches from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed.filter((item) => typeof item === 'string' && item.trim().length > 0));
        }
      }
    } catch (e) {
      console.warn('Could not read recent searches from localStorage', e);
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut to open command search
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (window.innerWidth < 768) {
          setIsMobileSearchOpen(true);
          setIsOpen(true);
        } else {
          setIsOpen(true);
          setTimeout(() => inputRef.current?.focus(), 20);
        }
      } else if (e.key === 'Escape' && (isOpen || isMobileSearchOpen)) {
        setIsOpen(false);
        setIsMobileSearchOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, isMobileSearchOpen]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WORKSPACE_COMMANDS.slice(0, 5);
    return WORKSPACE_COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.keywords.includes(q)
    ).slice(0, 6);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  const saveSearchToHistory = (searchQuery: string) => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, MAX_RECENT_SEARCHES);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not write recent searches to localStorage', e);
      }
      return updated;
    });
  };

  const removeSearchItem = (e: React.MouseEvent, itemToRemove: string) => {
    e.stopPropagation();
    setRecentSearches((prev) => {
      const updated = prev.filter((item) => item !== itemToRemove);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      } catch (err) {
        console.warn(err);
      }
      return updated;
    });
  };

  const clearAllRecent = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch (err) {
      console.warn(err);
    }
  };

  const executeSearch = (targetQuery: string) => {
    const finalQuery = targetQuery.trim() || activeTargetRole;
    if (!finalQuery) return;
    saveSearchToHistory(finalQuery);
    setIsOpen(false);
    setIsMobileSearchOpen(false);
    setQuery('');
    inputRef.current?.blur();
    mobileInputRef.current?.blur();

    navigate('/finder', {
      state: {
        query: finalQuery,
        autoSearch: true,
      },
    });
  };

  const executeNavigate = (path: string) => {
    setIsOpen(false);
    setIsMobileSearchOpen(false);
    setQuery('');
    inputRef.current?.blur();
    mobileInputRef.current?.blur();
    navigate(path);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      executeSearch(query);
    } else if (filteredCommands[activeIndex]) {
      executeNavigate(filteredCommands[activeIndex].path);
    } else if (activeTargetRole) {
      executeSearch(activeTargetRole);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) return;
    const total = filteredCommands.length;
    if (e.key === 'ArrowDown' && total > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % total);
    } else if (e.key === 'ArrowUp' && total > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + total) % total);
    } else if (e.key === 'Enter' && !query.trim() && filteredCommands[activeIndex]) {
      e.preventDefault();
      executeNavigate(filteredCommands[activeIndex].path);
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Autofocus mobile search input when expanded
  useEffect(() => {
    if (isMobileSearchOpen) {
      setTimeout(() => {
        mobileInputRef.current?.focus();
      }, 100);
    }
  }, [isMobileSearchOpen]);

  const placeholderText = activeTargetRole
    ? `Jump to tool or search "${activeTargetRole}"...`
    : 'Jump to tool or search jobs...';

  return (
    <div ref={containerRef} className="relative flex items-center">
      {/* Mobile Trigger Button */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => {
            setIsMobileSearchOpen((prev) => !prev);
            setIsOpen(true);
          }}
          className="min-h-[36px] min-w-[36px] p-2 bg-[var(--hf-surface)] text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] rounded-full border border-[var(--hf-border)] shadow-2xs transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Open Quick Command & Job Search"
          title="Quick Search"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {/* Desktop Command & Search Pill */}
      <div className="hidden md:block w-64 lg:w-80">
        <form onSubmit={handleSubmit} className="relative">
          <div
            className={`flex items-center gap-2 bg-[var(--hf-surface)] border ${
              isOpen
                ? 'border-[var(--hf-cta)] ring-3 ring-[var(--hf-cta)]/15 shadow-sm'
                : 'border-[var(--hf-border)] hover:border-[var(--hf-border-hover)] shadow-2xs'
            } rounded-full px-3.5 py-1.5 transition-all`}
          >
            <Search className={`w-3.5 h-3.5 shrink-0 transition-colors ${isOpen ? 'text-[var(--hf-cta)]' : 'text-[var(--hf-text-muted)]'}`} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleInputKeyDown}
              placeholder={placeholderText}
              className="w-full bg-transparent text-xs text-[var(--hf-text)] placeholder:text-[var(--hf-text-muted)] focus:outline-none font-sans"
              aria-label="Command palette and quick job search"
            />

            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="text-[var(--hf-text-muted)] hover:text-[var(--hf-text)] p-0.5 rounded cursor-pointer"
                aria-label="Clear search input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden lg:inline-flex hf-kbd shrink-0">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            )}
          </div>
        </form>
      </div>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSearchOpen(false)}
              className="fixed inset-0 top-16 bg-black/50 backdrop-blur-xs z-[110] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-16 bg-[var(--hf-surface)] border-b border-[var(--hf-border)] p-3.5 z-[115] md:hidden shadow-2xl"
            >
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 bg-[var(--hf-surface-secondary)] border border-[var(--hf-cta)]/40 rounded-xl px-3 py-2">
                  <Search className="w-4 h-4 text-[var(--hf-cta)] shrink-0" />
                  <input
                    ref={mobileInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full bg-transparent text-sm text-[var(--hf-text)] placeholder:text-[var(--hf-text-muted)] focus:outline-none font-sans"
                    aria-label="Quick search input"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="text-[var(--hf-text-muted)] hover:text-[var(--hf-text)] p-0.5 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="hf-btn-primary min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-xl shadow-xs cursor-pointer shrink-0"
                >
                  Search
                </button>

                <button
                  type="button"
                  onClick={() => setIsMobileSearchOpen(false)}
                  className="min-h-[40px] min-w-[40px] p-2 text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] rounded-xl flex items-center justify-center"
                  aria-label="Close search overlay"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              <div className="mt-3 max-h-80 overflow-y-auto no-scrollbar pt-2.5 border-t border-[var(--hf-border)] space-y-3">
                {/* Workspace Modules */}
                {filteredCommands.length > 0 && (
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] px-1 mb-1.5 block">
                      Jump to workspace
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {filteredCommands.slice(0, 4).map((cmd) => {
                        const Icon = cmd.icon;
                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onClick={() => executeNavigate(cmd.path)}
                            className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[var(--hf-surface-secondary)]/65 hover:bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-left cursor-pointer"
                          >
                            <Icon className="w-3.5 h-3.5 text-[var(--hf-cta)] shrink-0" />
                            <span className="text-xs font-medium text-[var(--hf-text)] truncate">{cmd.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between px-1 mb-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[var(--hf-cta)]" /> Recent searches
                      </span>
                      <button
                        type="button"
                        onClick={clearAllRecent}
                        className="text-xs text-[var(--hf-text-muted)] hover:text-[var(--hf-error)]"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="space-y-1">
                      {recentSearches.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => executeSearch(item)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[var(--hf-surface-secondary)]/50 hover:bg-[var(--hf-surface-secondary)] text-[var(--hf-text)] text-xs font-sans transition-colors cursor-pointer"
                        >
                          <span className="truncate">{item}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)]" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] px-1 mb-1.5 block">
                    Popular roles
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTargetRole && (
                      <button
                        type="button"
                        onClick={() => executeSearch(activeTargetRole)}
                        className="px-2.5 py-1 bg-[var(--hf-cta)]/10 border border-[var(--hf-cta)]/25 text-[var(--hf-cta)] rounded-full text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" /> {activeTargetRole}
                      </button>
                    )}
                    {DEFAULT_POPULAR_ROLES.map((role, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => executeSearch(role)}
                        className="px-2.5 py-1 bg-[var(--hf-surface-secondary)] hover:bg-[var(--hf-border)] border border-[var(--hf-border)] text-[var(--hf-text)] rounded-full text-xs font-sans cursor-pointer transition-colors"
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Command Palette Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.985 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block absolute top-full right-0 mt-2 w-[380px] lg:w-[420px] bg-[var(--hf-surface)] border border-[var(--hf-border)] rounded-2xl shadow-[var(--hf-shadow-ink-lg)] z-50 overflow-hidden"
          >
            <div className="p-2.5 space-y-2.5 max-h-[420px] overflow-y-auto custom-scrollbar">
              {/* Instant Live Job Search Action when query is typed */}
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => executeSearch(query)}
                  className="w-full flex items-center justify-between p-2.5 bg-[var(--hf-cta)]/10 hover:bg-[var(--hf-cta)]/15 border border-[var(--hf-cta)]/25 rounded-xl cursor-pointer transition-all group text-left"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-7 h-7 rounded-lg bg-[var(--hf-cta)]/15 text-[var(--hf-cta)] flex items-center justify-center shrink-0">
                      <Search className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-[var(--hf-text)] font-semibold block truncate">
                        Search live jobs for &ldquo;<span className="text-[var(--hf-cta)]">{query}</span>&rdquo;
                      </span>
                      <span className="text-[11px] text-[var(--hf-text-secondary)]">Open in Job Finder</span>
                    </div>
                  </div>
                  <kbd className="hf-kbd shrink-0">
                    <CornerDownLeft className="w-2.5 h-2.5" />
                  </kbd>
                </button>
              )}

              {/* Workspace Quick Navigation */}
              {filteredCommands.length > 0 && (
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] px-2 mb-1 block">
                    Workspace navigation
                  </span>
                  <div className="space-y-0.5">
                    {filteredCommands.map((cmd, idx) => {
                      const Icon = cmd.icon;
                      const isSelected = idx === activeIndex && !query.trim();
                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => executeNavigate(cmd.path)}
                          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer group ${
                            isSelected
                              ? 'bg-[var(--hf-surface-secondary)] text-[var(--hf-text)]'
                              : 'hover:bg-[var(--hf-surface-secondary)]/70 text-[var(--hf-text)]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)] flex items-center justify-center shrink-0">
                              <Icon className="w-3.5 h-3.5 text-[var(--hf-cta)]" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-xs font-semibold text-[var(--hf-text)] block truncate">{cmd.label}</span>
                              <span className="text-[11px] text-[var(--hf-text-muted)] block truncate">{cmd.hint}</span>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--hf-text-muted)] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Target Role Instant Match */}
              {activeTargetRole && !query.trim() && (
                <div className="pt-1 border-t border-[var(--hf-border)]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] px-2 mb-1 block">
                    Target role match
                  </span>
                  <button
                    type="button"
                    onClick={() => executeSearch(activeTargetRole)}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl bg-[var(--hf-surface-secondary)]/65 hover:bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] text-left cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--hf-cta)]" />
                      <span className="text-xs font-semibold text-[var(--hf-text)]">{activeTargetRole}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--hf-cta)] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Find jobs <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                </div>
              )}

              {/* Recent Searches */}
              {recentSearches.length > 0 && !query.trim() && (
                <div className="pt-1 border-t border-[var(--hf-border)]">
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)]">
                      Recent job searches
                    </span>
                    <button
                      type="button"
                      onClick={clearAllRecent}
                      className="text-[11px] text-[var(--hf-text-muted)] hover:text-[var(--hf-error)] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-0.5">
                    {recentSearches.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => executeSearch(item)}
                        className="group flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-[var(--hf-surface-secondary)] text-[var(--hf-text)] text-xs font-sans transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Clock className="w-3 h-3 text-[var(--hf-text-muted)] group-hover:text-[var(--hf-cta)] shrink-0 transition-colors" />
                          <span className="truncate">{item}</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => removeSearchItem(e, item)}
                          className="opacity-0 group-hover:opacity-100 p-0.5 text-[var(--hf-text-muted)] hover:text-[var(--hf-error)] rounded transition-opacity"
                          aria-label={`Remove ${item} from history`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Suggestions */}
              {!query.trim() && (
                <div className="pt-1 border-t border-[var(--hf-border)]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)] px-2 mb-1.5 block">
                    Popular roles
                  </span>
                  <div className="flex flex-wrap gap-1.5 px-1">
                    {DEFAULT_POPULAR_ROLES.map((role, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => executeSearch(role)}
                        className="px-2.5 py-1 bg-[var(--hf-surface-secondary)] hover:bg-[var(--hf-border)] border border-[var(--hf-border)] text-[var(--hf-text)] rounded-full text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Briefcase className="w-3 h-3 text-[var(--hf-text-muted)]" />
                        <span>{role}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Theme Action */}
              <div className="pt-1 border-t border-[var(--hf-border)]">
                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl hover:bg-[var(--hf-surface-secondary)] text-xs text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Moon className="w-3.5 h-3.5 text-[var(--hf-text-muted)]" />
                    )}
                    <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} appearance</span>
                  </span>
                  <span className="text-[10px] font-mono text-[var(--hf-text-muted)] uppercase">{theme}</span>
                </button>
              </div>
            </div>

            {/* Keyboard Hints Footer */}
            <div className="px-3 py-2 border-t border-[var(--hf-border)] bg-[var(--hf-surface-secondary)]/55 flex items-center justify-between text-[11px] text-[var(--hf-text-muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="hf-kbd">↑↓</kbd> navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="hf-kbd">↵</kbd> open
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <kbd className="hf-kbd">Esc</kbd> close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
