import React from 'react';
import { LucideIcon, TrendingUp, Sparkles, ArrowRight, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export interface ActionItem {
  label: string;
  onClick?: () => void;
  icon?: LucideIcon;
}

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  benefitMetric?: string;
  targetRole?: string;
  primaryAction?: ActionItem;
  secondaryAction?: ActionItem;
  // Backwards compatibility props:
  ctaLabel?: string;
  onCtaClick?: () => void;
  action?: ActionItem;
  accentColor?: 'accent' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet';
  className?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  benefitMetric,
  targetRole,
  primaryAction,
  secondaryAction,
  ctaLabel,
  onCtaClick,
  action,
  className
}: EmptyStateProps) {
  const effectivePrimary: ActionItem | undefined = primaryAction || (action?.label ? action : ctaLabel ? { label: ctaLabel, onClick: onCtaClick } : undefined);
  const effectiveSecondary: ActionItem | undefined = secondaryAction;

  const PrimaryIcon = effectivePrimary?.icon || ArrowRight;
  const SecondaryIcon = effectiveSecondary?.icon || Zap;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "hf-card flex flex-col items-center justify-center p-8 sm:p-12 text-center my-4 relative overflow-hidden",
        className
      )}
    >
      {/* Subtle Architectural Dot Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 hf-dot-canvas opacity-55 hf-radial-mask"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Target Role Tag if available */}
        {targetRole && (
          <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 bg-[var(--hf-mint)] border border-[var(--hf-ai-teal)]/25 rounded-full text-xs font-medium text-[var(--hf-ai-teal)]">
            <Sparkles className="w-3.5 h-3.5" /> Target role: {targetRole}
          </div>
        )}

        {/* Concentric Icon Halo */}
        <div
          className="relative mb-5 flex items-center justify-center w-14 h-14 rounded-2xl border border-[var(--hf-border)] bg-[var(--hf-surface)] shadow-[var(--hf-shadow-ink-sm)] text-[var(--hf-cta)]"
          aria-hidden="true"
        >
          <span className="pointer-events-none absolute -inset-2 rounded-[20px] border border-[var(--hf-border)]/50" />
          <Icon className="w-6 h-6" />
        </div>

        {/* Title & Description */}
        <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[var(--hf-text)] mb-2 tracking-tight">{title}</h3>
        <p className="text-sm text-[var(--hf-text-secondary)] max-w-md leading-relaxed mb-6">{description}</p>

        {/* Conversion Benefit Metric Pill */}
        {benefitMetric && (
          <div className="mb-6 px-4 py-2 bg-[var(--hf-mint)] border border-[var(--hf-ai-teal)]/20 rounded-full text-xs font-medium text-[var(--hf-ai-teal)] flex items-center gap-2 max-w-md">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{benefitMetric}</span>
          </div>
        )}

        {/* Dual Conversion CTA Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {effectivePrimary && effectivePrimary.onClick && (
            <button
              type="button"
              onClick={effectivePrimary.onClick}
              aria-label={effectivePrimary.label}
              className="hf-btn-primary w-full sm:w-auto min-h-[42px] px-5 rounded-full gap-2"
            >
              <span>{effectivePrimary.label}</span>
              <PrimaryIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          {effectiveSecondary && effectiveSecondary.onClick && (
            <button
              type="button"
              onClick={effectiveSecondary.onClick}
              aria-label={effectiveSecondary.label}
              className="hf-btn-secondary w-full sm:w-auto min-h-[42px] px-5 rounded-full gap-2"
            >
              <SecondaryIcon className="w-4 h-4 text-[var(--hf-cta)]" aria-hidden="true" />
              <span>{effectiveSecondary.label}</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}


