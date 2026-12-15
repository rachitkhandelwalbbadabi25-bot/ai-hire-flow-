import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import SEOHead from '../components/SEOHead';
import { SEO_GUIDES } from '../data/seoGuides';
import {
  SpotlightCard,
  FadeInSection,
  BlurFade,
  AnimatedGridBeams,
} from '../components/AnimatedPrimitives';

export default function GuidesHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const publishedGuides = useMemo(() => SEO_GUIDES.filter((g) => !g.noindex), []);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const g of publishedGuides) {
      counts.set(g.category, (counts.get(g.category) || 0) + 1);
    }
    return [
      { label: 'All', count: publishedGuides.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [publishedGuides]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedGuides.filter((g) => {
      const matchesCat = selectedCategory === 'All' || g.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        g.h1.toLowerCase().includes(q) ||
        g.shortName.toLowerCase().includes(q) ||
        g.metaDescription.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [publishedGuides, selectedCategory, searchQuery]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.aihireflow.in/guides#collection',
        name: 'ATS Resume, Campus Placement & Interview Prep Guides — AI HireFlow',
        url: 'https://www.aihireflow.in/guides',
        description:
          'Practical guides and free AI tools for beating ATS resume filters, writing XYZ bullet points, cracking Indian campus placements, and mastering STAR interviews.',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: publishedGuides.length,
          itemListElement: publishedGuides.map((g, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: g.h1,
            url: `https://www.aihireflow.in${g.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.aihireflow.in/' },
          { '@type': 'ListItem', position: 2, name: 'Career Guides', item: 'https://www.aihireflow.in/guides' },
        ],
      },
    ],
  };

  return (
    <div className="flex flex-col bg-transparent text-[var(--hf-text)] min-h-screen">
      <SEOHead
        title="ATS Resume, Campus Placement & Interview Guides — AI HireFlow"
        description="Free ATS resume checklists, Google XYZ bullet examples, STAR interview frameworks, fresher campus placement prep, and cold outreach guides by AI HireFlow."
        canonicalPath="/guides"
        ogImageAlt="AI HireFlow Career & ATS Resume Guides"
        jsonLd={jsonLd}
      />

      {/* Precision Hero */}
      <section className="relative pt-24 sm:pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] overflow-hidden">
        <div className="hf-dark-horizon" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask opacity-80" aria-hidden="true" />
        <AnimatedGridBeams />

        <div className="relative z-10 max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--hf-text-muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--hf-text)] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3 h-3" />
              </li>
              <li aria-current="page" className="text-[var(--hf-text)] font-semibold">
                Guides
              </li>
            </ol>
          </nav>

          <BlurFade delay={0.04}>
            <div className="hf-badge mb-5">
              <BookOpen className="w-3.5 h-3.5 text-[var(--hf-cta)]" />
              <span>Career Playbooks &amp; Role Guides · {publishedGuides.length} Playbooks</span>
            </div>
          </BlurFade>

          <BlurFade delay={0.08}>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--hf-text)] leading-[1.08] mb-4 max-w-3xl">
              Practical ATS Resume &amp; Interview Guides for 2026
            </h1>
          </BlurFade>

          <BlurFade delay={0.12}>
            <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] max-w-2xl leading-relaxed mb-8">
              No fluff or generic filler — concrete ATS formatting checklists, before-and-after XYZ resume rewrites, STAR interview scripts, and India campus placement playbooks paired directly with free AI HireFlow tools.
            </p>
          </BlurFade>

          {/* Search & Category Filter Bar */}
          <BlurFade delay={0.16}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
              <div
                role="tablist"
                aria-label="Filter guides by category"
                className="flex flex-wrap items-center gap-1.5"
              >
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat.label)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[var(--hf-btn-primary-text)]'
                          : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] bg-[var(--hf-surface)] border border-[var(--hf-border)] hover:border-[var(--hf-border-hover)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="guides-filter-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[var(--hf-btn-primary-bg)] shadow-xs"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>{cat.label}</span>
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'opacity-80' : 'text-[var(--hf-text-muted)]'
                          }`}
                        >
                          {cat.count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-3.5 h-3.5 text-[var(--hf-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guides (e.g. TCS, ATS, STAR)..."
                  aria-label="Search career guides"
                  className="w-full min-h-[38px] pl-9 pr-8 py-1.5 hf-input text-xs rounded-full placeholder:text-[var(--hf-text-muted)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--hf-text-muted)] hover:text-[var(--hf-text)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {filteredGuides.length === 0 ? (
            <div className="hf-card p-10 text-center max-w-md mx-auto space-y-3">
              <p className="text-sm font-semibold text-[var(--hf-text)]">No matching guides found</p>
              <p className="text-xs text-[var(--hf-text-secondary)]">
                Try another keyword or reset your category filter to browse all {publishedGuides.length} playbooks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="hf-btn-secondary px-4 py-2 text-xs cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {filteredGuides.map((guide, idx) => (
                <FadeInSection key={guide.slug} delay={Math.min(idx * 0.03, 0.24)} className="h-full">
                  <Link to={guide.slug} className="block h-full group">
                    <SpotlightCard className="p-6 h-full flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--hf-border)]">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-cta)]">
                            {guide.category}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--hf-text-muted)]">
                            {guide.readTime}
                          </span>
                        </div>
                        <h2 className="text-lg font-semibold tracking-tight text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors leading-snug">
                          {guide.h1}
                        </h2>
                        <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed line-clamp-3">
                          {guide.metaDescription}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[var(--hf-border)] flex items-center justify-between text-xs font-semibold text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors">
                        <span>Open guide</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </SpotlightCard>
                  </Link>
                </FadeInSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
