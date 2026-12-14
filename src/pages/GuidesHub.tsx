import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { SEO_GUIDES } from '../data/seoGuides';
import { SpotlightCard, FadeInSection } from '../components/AnimatedPrimitives';

export default function GuidesHub() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.aihireflow.in/guides#collection',
        name: 'ATS Resume, Campus Placement & Interview Prep Guides — AI HireFlow',
        url: 'https://www.aihireflow.in/guides',
        description: 'Practical guides and free AI tools for beating ATS resume filters, writing XYZ bullet points, cracking Indian campus placements, and mastering STAR interviews.',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: SEO_GUIDES.length,
          itemListElement: SEO_GUIDES.map((g, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: g.h1,
            url: `https://www.aihireflow.in${g.slug}`
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.aihireflow.in/' },
          { '@type': 'ListItem', position: 2, name: 'Career Guides', item: 'https://www.aihireflow.in/guides' }
        ]
      }
    ]
  };

  return (
    <div className="flex flex-col bg-[var(--hf-bg)] text-[var(--hf-text)] min-h-screen">
      <SEOHead
        title="ATS Resume, Campus Placement & Interview Guides — AI HireFlow"
        description="Free ATS resume checklists, Google XYZ bullet examples, STAR interview frameworks, fresher campus placement prep, and cold outreach guides by AI HireFlow."
        keywords={[
          'ats resume guides 2026',
          'fresher resume format india',
          'xyz resume bullet examples',
          'star method interview answers',
          'campus placement preparation india',
          'free jobscan alternative'
        ]}
        canonicalPath="/guides"
        ogImageAlt="AI HireFlow Career & ATS Resume Guides"
        jsonLd={jsonLd}
      />

      <section className="relative pt-24 sm:pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b-[1.5px] border-[var(--hf-ink-border)] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--hf-text-muted)]">
              <li><Link to="/" className="hover:text-[var(--hf-cta)]">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              <li aria-current="page" className="text-[var(--hf-text)] font-semibold">Guides</li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--hf-surface-secondary)] border-[1.5px] border-[var(--hf-ink-border)] shadow-[2px_2px_0px_var(--hf-shadow-color)] rounded-sm mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[var(--hf-cta)]" />
            <span className="font-sans text-xs font-semibold text-[var(--hf-text)]">Career Playbooks &amp; Role Guides</span>
          </div>

          <h1 className="font-serif-display text-3xl sm:text-5xl font-normal tracking-tight text-[var(--hf-text)] leading-[1.1] mb-4 max-w-3xl">
            Practical ATS Resume &amp; Interview Guides for 2026
          </h1>
          <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] max-w-2xl leading-relaxed">
            No fluff or generic filler — concrete ATS formatting checklists, before-and-after XYZ resume rewrites, STAR interview scripts, and fresher placement playbooks paired directly with free AI HireFlow tools.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEO_GUIDES.map((guide, idx) => (
            <FadeInSection key={guide.slug} delay={idx * 0.04}>
              <Link to={guide.slug} className="block h-full group">
                <SpotlightCard className="p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--hf-border)]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--hf-cta)]">
                        {guide.category}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--hf-text-muted)]">
                        {guide.readTime}
                      </span>
                    </div>
                    <h2 className="font-serif-display text-xl font-semibold text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors">
                      {guide.h1}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed">
                      {guide.metaDescription}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--hf-border)] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--hf-text)] group-hover:text-[var(--hf-cta)]">
                    <span>Open guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </SpotlightCard>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </section>
    </div>
  );
}
