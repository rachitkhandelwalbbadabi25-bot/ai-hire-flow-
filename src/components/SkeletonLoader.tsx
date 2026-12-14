import React from 'react';

interface SkeletonLoaderProps {
  lines?: number;
  className?: string;
  type?: 'card' | 'text' | 'roadmap' | 'chat' | 'dashboard';
}

export default function SkeletonLoader({ lines = 4, className = '', type = 'text' }: SkeletonLoaderProps) {
  const barClass = 'hf-shimmer rounded-md';

  if (type === 'dashboard') {
    return (
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-7 ${className}`} aria-busy="true" aria-label="Loading career workspace">
        {/* Header Skeleton */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 pt-2 pb-6 border-b border-[var(--hf-border)]">
          <div className="space-y-2.5">
            <div className={`h-3 w-20 ${barClass}`} />
            <div className={`h-9 w-64 sm:w-80 rounded-lg ${barClass}`} />
            <div className={`h-4 w-72 sm:w-96 ${barClass}`} />
          </div>
          <div className="flex items-center gap-2.5">
            <div className={`h-9 w-28 rounded-full ${barClass}`} />
            <div className={`h-10 w-36 rounded-full ${barClass}`} />
          </div>
        </div>

        {/* Quick Action Strip Skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="hf-card p-3.5 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl shrink-0 ${barClass}`} />
              <div className="space-y-1.5 flex-1">
                <div className={`h-3.5 w-24 ${barClass}`} />
                <div className={`h-2.5 w-16 ${barClass}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Primary Next Action Card Skeleton */}
        <div className="hf-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 flex-1 max-w-xl">
            <div className={`h-6 w-40 rounded-full ${barClass}`} />
            <div className={`h-7 w-3/4 rounded-lg ${barClass}`} />
            <div className={`h-4 w-full ${barClass}`} />
            <div className={`h-4 w-2/3 ${barClass}`} />
          </div>
          <div className={`h-11 w-40 rounded-full shrink-0 ${barClass}`} />
        </div>

        {/* Two Column Readiness & Interviews Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map((col) => (
            <div key={col} className="hf-card p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl ${barClass}`} />
                <div className={`h-6 w-28 rounded-full ${barClass}`} />
              </div>
              <div className="space-y-2.5">
                <div className={`h-5 w-44 ${barClass}`} />
                <div className={`h-3.5 w-full ${barClass}`} />
                <div className={`h-3.5 w-4/5 ${barClass}`} />
              </div>
              <div className={`h-10 w-full rounded-xl ${barClass}`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className={`p-6 hf-card space-y-4 ${className}`} aria-busy="true">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl shrink-0 ${barClass}`} />
          <div className="space-y-2 flex-1">
            <div className={`h-4 ${barClass} w-1/3`} />
            <div className={`h-3 ${barClass} w-1/4`} />
          </div>
        </div>
        <div className="space-y-2 pt-2">
          {Array.from({ length: lines }).map((_, i) => (
            <div
              key={i}
              className={`h-3 ${barClass} ${
                i === lines - 1 ? 'w-1/2' : i % 2 === 0 ? 'w-full' : 'w-5/6'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'roadmap') {
    return (
      <div className={`space-y-5 ${className}`} aria-busy="true">
        {[1, 2, 3].map((section) => (
          <div key={section} className="p-5 hf-card space-y-4">
            <div className={`h-4 ${barClass} w-1/2`} />
            <div className="flex gap-2">
              {[1, 2, 3].map((k) => (
                <div key={k} className={`h-6 w-20 rounded-full ${barClass}`} />
              ))}
            </div>
            <div className={`h-14 rounded-xl ${barClass}`} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 p-5 hf-card ${className}`} aria-busy="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3.5 ${barClass} ${
            i === lines - 1 ? 'w-3/4' : i % 2 === 0 ? 'w-full' : 'w-5/6'
          }`}
        />
      ))}
    </div>
  );
}
