/**
 * AI HireFlow — Editorial Architectural Design Tokens
 * Single source of truth synchronized with src/index.css & design-tokens.json
 */

export const designTokens = {
  colors: {
    dark: {
      background: '#050608',
      surface: '#0C0E13',
      surfaceSecondary: '#141820',
      surfaceElevated: '#1C212C',
      border: 'rgba(255, 255, 255, 0.085)',
      textPrimary: '#FAFAFA',
      textSecondary: '#A1A1AA',
      textMuted: '#71717A',
      accent: '#FAFAFA',
      success: '#34D399',
      warning: '#FBBF24',
      error: '#FB7185',
    },
    light: {
      background: '#F7F7F5',
      surface: '#FFFFFF',
      surfaceSecondary: '#F0EFEA',
      surfaceElevated: '#FFFFFF',
      border: 'rgba(17, 17, 19, 0.082)',
      textPrimary: '#111113',
      textSecondary: '#52525B',
      textMuted: '#71717A',
      accent: '#111113',
      success: '#059669',
      warning: '#D97706',
      error: '#E11D48',
    },
  },
  typography: {
    fontSans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSerif: '"Instrument Serif", Georgia, Cambria, "Times New Roman", serif',
    fontMono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    headings: {
      h1: 'font-serif-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--hf-text)]',
      h2: 'font-serif-display text-2xl md:text-3xl font-semibold tracking-tight text-[var(--hf-text)]',
      h3: 'font-sans text-lg font-semibold tracking-tight text-[var(--hf-text)]',
    },
    labels: {
      default: 'text-xs md:text-sm font-medium text-[var(--hf-text-secondary)]',
      tinyCaps: 'text-[11px] font-semibold uppercase tracking-wider text-[var(--hf-text-muted)]',
    },
  },
  radii: {
    none: '0px',
    sm: '0.375rem',
    default: '0.625rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.25rem',
    pill: '9999px',
  },
  borders: {
    default: '1px solid var(--hf-border)',
    focus: '2px solid var(--hf-cta)',
  },
  focusRing: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hf-cta)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hf-bg)]',
  shadows: {
    none: 'none',
    sm: 'var(--hf-shadow-ink-sm)',
    card: 'var(--hf-shadow-ink)',
    lg: 'var(--hf-shadow-ink-lg)',
  },
  editorial: {
    colors: {
      light: {
        background: '#FAF9F6',
        surface: '#FFFFFF',
        surfaceSecondary: '#F3F1EC',
        textPrimary: '#111318',
        textSecondary: '#4A5060',
        textMuted: '#747B8C',
        cta: '#C2410C',
        navy: '#111318',
        darkPanel: '#15171E',
        aiTeal: '#059669',
        mint: 'rgba(5, 150, 105, 0.1)',
        success: '#059669',
        warning: '#D97706',
        error: '#DC2626',
        border: '#E6E3DC',
      },
      dark: {
        background: '#090A0D',
        surface: '#111319',
        surfaceSecondary: '#181B23',
        textPrimary: '#F4F5F7',
        textSecondary: '#A0A7B8',
        textMuted: '#6C7385',
        cta: '#F59E0B',
        navy: '#090A0D',
        darkPanel: '#111319',
        aiTeal: '#34D399',
        mint: 'rgba(52, 211, 153, 0.12)',
        success: '#34D399',
        warning: '#FBBF24',
        error: '#F87171',
        border: 'rgba(255, 255, 255, 0.085)',
      },
    },
    typography: {
      fontSans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSerif: '"Instrument Serif", Georgia, Cambria, "Times New Roman", serif',
      fontMono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
      headings: {
        h1: 'font-serif-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--hf-text)]',
        h2: 'font-serif-display text-2xl md:text-3xl font-semibold tracking-tight text-[var(--hf-text)]',
        h3: 'font-sans text-lg font-semibold tracking-tight text-[var(--hf-text)]',
      },
      body: {
        base: 'font-sans text-sm md:text-base text-[var(--hf-text)] leading-relaxed',
        muted: 'font-sans text-sm text-[var(--hf-text-secondary)] leading-relaxed',
      },
      numbers: 'font-sans tabular-nums font-semibold',
    },
    radii: {
      sm: '0.5rem',
      md: '0.75rem',
      lg: '0.875rem',
      xl: '1.125rem',
    },
    borders: {
      default: '1px solid var(--hf-border)',
      focus: '2px solid var(--hf-cta)',
    },
    shadows: {
      card: 'var(--hf-shadow-ink)',
      dropdown: 'var(--hf-shadow-ink-lg)',
    },
  },
} as const;

export const editorialTokens = designTokens.editorial;

export default designTokens;
