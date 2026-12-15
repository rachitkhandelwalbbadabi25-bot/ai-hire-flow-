import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight, CheckCircle2, BookOpen, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { SEO_GUIDE_BY_SLUG, SEOGuideConfig } from '../data/seoGuides';
import {
  SpotlightCard,
  FadeInSection,
  BlurFade,
  AnimatedGridBeams,
} from '../components/AnimatedPrimitives';

interface SEOGuidePageProps {
  slug: string;
}

export default function SEOGuidePage({ slug }: SEOGuidePageProps) {
  const guide: SEOGuideConfig | undefined = SEO_GUIDE_BY_SLUG[slug];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const jsonLd = useMemo(() => {
    if (!guide) return undefined;
    const canonicalUrl = `https://www.aihireflow.in${guide.slug}`;
    const isGuideArticle = guide.slug.startsWith('/guides/');

    const breadcrumbs = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.aihireflow.in/' },
      ...(isGuideArticle
        ? [{ '@type': 'ListItem', position: 2, name: 'Career Guides', item: 'https://www.aihireflow.in/guides' }]
        : []),
      { '@type': 'ListItem', position: isGuideArticle ? 3 : 2, name: guide.shortName, item: canonicalUrl }
    ];

    const graph: Record<string, any>[] = [
      {
        '@type': 'Organization',
        '@id': 'https://www.aihireflow.in/#organization',
        name: 'AI HireFlow',
        url: 'https://www.aihireflow.in/',
        logo: { '@type': 'ImageObject', url: 'https://www.aihireflow.in/favicon.png', width: 192, height: 192 }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs
      },
      isGuideArticle
        ? {
            '@type': 'Article',
            '@id': `${canonicalUrl}#article`,
            headline: guide.h1,
            description: guide.metaDescription,
            url: canonicalUrl,
            image: 'https://www.aihireflow.in/og-image.png',
            author: {
              '@type': 'Person',
              name: guide.author ? guide.author.split(',')[0].trim() : 'Rachit Khandelwal',
              url: 'https://www.aihireflow.in/about'
            },
            publisher: { '@id': 'https://www.aihireflow.in/#organization' },
            datePublished: guide.datePublished || '2026-12-01',
            dateModified: guide.dateModified || '2026-12-15'
          }
        : {
            '@type': 'SoftwareApplication',
            '@id': `${canonicalUrl}#software`,
            name: `AI HireFlow — ${guide.shortName}`,
            url: canonicalUrl,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            screenshot: 'https://www.aihireflow.in/og-image.png',
            description: guide.metaDescription,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
              description: 'Free to start with 150 daily renewing AI credits.'
            }
          }
    ];

    if (guide.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    return { '@context': 'https://schema.org', '@graph': graph };
  }, [guide]);

  if (!guide) return null;

  const isGuideArticle = guide.slug.startsWith('/guides/');
  const related = guide.relatedSlugs
    .map((s) => SEO_GUIDE_BY_SLUG[s])
    .filter((g): g is SEOGuideConfig => Boolean(g && !g.noindex));

  return (
    <div className="flex flex-col bg-transparent text-[var(--hf-text)] min-h-screen">
      <SEOHead
        title={guide.title}
        description={guide.metaDescription}
        canonicalPath={guide.slug}
        ogType={isGuideArticle ? 'article' : 'website'}
        ogImageAlt={`${guide.shortName} — AI HireFlow`}
        robots={guide.noindex ? 'noindex, follow' : undefined}
        jsonLd={jsonLd}
      />

      {/* Precision Editorial Hero */}
      <section className="relative pt-24 sm:pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] overflow-hidden">
        <div className="hf-dark-horizon" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 hf-grid-canvas hf-radial-mask opacity-80" aria-hidden="true" />
        <AnimatedGridBeams />

        <div className="relative z-10 max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="inline-flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[var(--hf-text-muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--hf-text)] transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              {isGuideArticle && (
                <>
                  <li>
                    <Link to="/guides" className="hover:text-[var(--hf-text)] transition-colors">Guides</Link>
                  </li>
                  <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
                </>
              )}
              <li aria-current="page" className="text-[var(--hf-text)] font-semibold">{guide.shortName}</li>
            </ol>
          </nav>

          <BlurFade delay={0.04}>
            <div className="hf-badge mb-5">
              <BookOpen className="w-3.5 h-3.5 text-[var(--hf-cta)]" />
              <span>{guide.category} · {guide.readTime}</span>
            </div>
          </BlurFade>

          <BlurFade delay={0.08}>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--hf-text)] leading-[1.08] mb-4">
              {guide.h1}
            </h1>
          </BlurFade>

          <BlurFade delay={0.12}>
            <p className="text-sm sm:text-base text-[var(--hf-text-secondary)] leading-relaxed max-w-2xl mb-6">
              {guide.lead}
            </p>
          </BlurFade>

          {(isGuideArticle || guide.author || guide.dateModified) && (
            <BlurFade delay={0.14}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--hf-text-muted)] mb-7 pb-5 border-b border-[var(--hf-border)]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] font-mono text-[9px] font-bold text-[var(--hf-text)] inline-flex items-center justify-center">
                    RK
                  </span>
                  <span>
                    By{' '}
                    <Link to="/about" className="font-semibold text-[var(--hf-text)] hover:underline">
                      {guide.author || 'Rachit Khandelwal, Founder of AI HireFlow'}
                    </Link>
                  </span>
                </span>
                {guide.datePublished && (
                  <>
                    <span aria-hidden="true" className="text-[var(--hf-border-hover)]">·</span>
                    <span>
                      Published <time dateTime={guide.datePublished}>{guide.datePublished}</time>
                    </span>
                  </>
                )}
                {guide.dateModified && (
                  <>
                    <span aria-hidden="true" className="text-[var(--hf-border-hover)]">·</span>
                    <span>
                      Updated <time dateTime={guide.dateModified}>{guide.dateModified}</time>
                    </span>
                  </>
                )}
              </div>
            </BlurFade>
          )}

          <BlurFade delay={0.16}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link to={guide.primaryCta.to} className="hf-btn-primary hf-specular-sweep min-h-[46px] px-6 w-full sm:w-auto gap-2">
                <span>{guide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to={guide.secondaryCta.to} className="hf-btn-secondary min-h-[46px] px-5 w-full sm:w-auto">
                {guide.secondaryCta.label}
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Deep Guide Content */}
      <article className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)]">
        <div className="max-w-4xl mx-auto space-y-12">
          {guide.sections.map((section, idx) => (
            <FadeInSection key={idx} delay={Math.min(idx * 0.04, 0.2)} className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-semibold text-[var(--hf-cta)] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--hf-text)] leading-snug">
                  {section.heading}
                </h2>
              </div>
              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-[15px] text-[var(--hf-text-secondary)] leading-relaxed">
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-sm text-[var(--hf-text)] bg-[var(--hf-surface)] border border-[var(--hf-border)] hover:border-[var(--hf-border-hover)] transition-colors p-4 rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--hf-success)] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.example && (
                <div className="hf-card hf-glow-frame p-5 sm:p-6 space-y-4 mt-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--hf-border)]">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-cta)]">
                      <Sparkles className="w-3.5 h-3.5" />
                      {section.example.label}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--hf-text-muted)] px-2 py-0.5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)]">
                      Before → After
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[var(--hf-error-bg)] border border-[var(--hf-error)]/25 space-y-1.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--hf-error)] block">
                        Weak / Generic
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--hf-text)] leading-relaxed">{section.example.before}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-[var(--hf-mint)] border border-[var(--hf-success)]/30 space-y-1.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--hf-success)] block">
                        High-Impact Upgrade
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--hf-text)] font-medium leading-relaxed">{section.example.after}</p>
                    </div>
                  </div>
                </div>
              )}
            </FadeInSection>
          ))}

          {guide.sources && guide.sources.length > 0 && (
            <div className="pt-8 border-t border-[var(--hf-border)] space-y-3">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--hf-text-muted)]">
                Sources &amp; References
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--hf-text-secondary)]">
                {guide.sources.map((src, sIdx) => (
                  <li key={sIdx}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--hf-text)] underline decoration-[var(--hf-border-hover)] hover:decoration-[var(--hf-text)] transition-colors"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      {/* FAQs (All answers kept in crawlable DOM) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--hf-border)] bg-[var(--hf-surface)]/50">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-cta)] block mb-1.5">
              Common questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--hf-text)]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {guide.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`hf-card overflow-hidden transition-colors ${
                    isOpen ? 'border-[var(--hf-border-hover)]' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[52px] p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold tracking-tight text-[var(--hf-text)]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[var(--hf-text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--hf-cta)]' : ''
                      }`}
                    />
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-200 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
                        <p className="text-xs sm:text-sm text-[var(--hf-text-secondary)] leading-relaxed border-t border-[var(--hf-border)] pt-3">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Guides & Internal Links */}
      {related.length > 0 && (
        <section className="py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--hf-text)]">
                Related Guides &amp; Career Tools
              </h2>
              <Link
                to="/guides"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--hf-cta)] hover:underline"
              >
                <span>View all guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {related.map((rel) => (
                <Link key={rel.slug} to={rel.slug} className="block h-full group">
                  <SpotlightCard className="p-5 h-full flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--hf-cta)]">
                        {rel.category}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold tracking-tight text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors leading-snug">
                        {rel.shortName}
                      </h3>
                      <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed line-clamp-3">
                        {rel.metaDescription}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--hf-text)] group-hover:text-[var(--hf-cta)] transition-colors">
                      <span>Read guide</span>
                      <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
