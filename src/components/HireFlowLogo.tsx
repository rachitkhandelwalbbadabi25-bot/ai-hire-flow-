import React from 'react';

interface HireFlowLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
  textClassName?: string;
}

export default function HireFlowLogo({
  className = "w-8 h-8",
  size,
  showText = false,
  textClassName = ""
}: HireFlowLogoProps) {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Precision Editorial Monogram Stamp */}
      <svg
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full shrink-0 rounded-[22%] overflow-hidden shadow-2xs ring-1 ring-black/10 dark:ring-white/15"
        style={style}
        aria-label="AI HireFlow Logo"
      >
        <defs>
          <linearGradient id="hf-logo-bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id="hf-logo-accent" x1="368" y1="52" x2="456" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        {/* Deep Midnight Indigo Monogram Tile */}
        <rect width="512" height="512" rx="112" ry="112" fill="url(#hf-logo-bg)" />
        {/* Luminous Indigo-Cyan Accent Tab */}
        <rect x="368" y="52" width="88" height="28" rx="14" fill="url(#hf-logo-accent)" />

        {/* Brand Ligature Monogram in Warm Ivory */}
        <path
          fill="#F7F4ED"
          fillRule="evenodd"
          clipRule="evenodd"
          d="
            M 132,142
            C 110,142 96,156 96,178
            L 96,334
            C 96,356 110,370 132,370
            C 152,370 164,358 164,338
            L 164,288
            C 164,276 172,268 184,268
            L 204,268
            C 216,268 224,276 224,288
            L 224,370
            L 288,370
            L 288,302
            L 366,302
            C 378,302 386,294 386,281
            C 386,268 378,260 366,260
            L 288,260
            L 288,198
            L 366,198
            C 378,198 386,190 386,177
            C 386,164 378,156 366,156
            L 276,156
            C 238,156 222,180 216,206
            C 210,230 198,240 184,240
            L 164,240
            L 164,178
            C 164,156 152,142 132,142
            Z
          "
        />
      </svg>

      {showText && (
        <div className={`flex flex-col leading-tight ${textClassName}`}>
          <span className="font-serif-display font-semibold text-base tracking-tight text-[var(--hf-text)]">
            AI HireFlow
          </span>
          <span className="text-[11px] font-sans font-medium text-[var(--hf-text-secondary)]">
            Career Workspace
          </span>
        </div>
      )}
    </div>
  );
}
