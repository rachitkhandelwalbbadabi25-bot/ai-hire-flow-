import React, { useRef, useState, useEffect, ReactNode } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import { cn } from '../lib/utils';

/**
 * 1. SpotlightCard — Mouse-tracking radial glow + spring hover elevation (Linear / Stripe style)
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
  tilt?: boolean;
  onClick?: () => void;
  key?: React.Key;
}

export function SpotlightCard({
  children,
  className = '',
  hoverLift = true,
  tilt = false,
  onClick
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const borderGlowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = divRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(480px circle at ${x}px ${y}px, var(--hf-spotlight), transparent 60%)`;
    }
    if (borderGlowRef.current) {
      const isDark = document.documentElement.classList.contains('dark');
      borderGlowRef.current.style.opacity = '1';
      borderGlowRef.current.style.background = isDark
        ? `radial-gradient(260px circle at ${x}px ${y}px, rgba(255, 255, 255, 0.26), transparent 66%)`
        : `radial-gradient(260px circle at ${x}px ${y}px, rgba(5, 150, 105, 0.34), rgba(17, 17, 19, 0.16) 45%, transparent 70%)`;
    }
    if (hoverLift) {
      if (tilt) {
        const nx = (x / Math.max(1, rect.width) - 0.5) * 2;
        const ny = (y / Math.max(1, rect.height) - 0.5) * 2;
        el.style.transform = `perspective(1100px) rotateX(${(-ny * 0.8).toFixed(2)}deg) rotateY(${(nx * 0.8).toFixed(2)}deg) translateY(-2px)`;
      } else {
        el.style.transform = 'translateY(-2px)';
      }
    }
  };

  const handleMouseLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = '0';
    if (borderGlowRef.current) borderGlowRef.current.style.opacity = '0';
    if (divRef.current) {
      divRef.current.style.transform = '';
    }
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(
        'hf-card hf-card-interactive relative overflow-hidden will-change-transform',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0 opacity-0"
        aria-hidden="true"
      />
      <div
        ref={borderGlowRef}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-0 opacity-0"
        style={{
          maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * 2. AnimatedCounter — Smooth number count-up when entering the viewport
 */
interface AnimatedCounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function AnimatedCounter({
  value,
  duration = 900,
  suffix = '',
  prefix = '',
  className = ''
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration, isInView]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

/**
 * 3. AnimatedCircularGauge — Radial SVG progress ring with spring stroke animation
 */
interface AnimatedCircularGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  className?: string;
}

export function AnimatedCircularGauge({
  score,
  size = 88,
  strokeWidth = 7,
  label,
  sublabel,
  className = ''
}: AnimatedCircularGaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const clampedScore = Math.max(0, Math.min(100, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedScore / 100) * circumference;

  const strokeColor =
    clampedScore >= 80
      ? 'var(--hf-success)'
      : clampedScore >= 60
      ? 'var(--hf-cta)'
      : clampedScore > 0
      ? 'var(--hf-warning)'
      : 'var(--hf-border)';

  return (
    <div ref={ref} className={cn('inline-flex items-center gap-3.5', className)}>
      <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90 transform">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="var(--hf-border)"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: isInView ? offset : circumference }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold tracking-tight text-[var(--hf-text)] tabular-nums leading-none">
            {clampedScore > 0 ? <AnimatedCounter value={clampedScore} /> : '—'}
          </span>
          <span className="text-[10px] font-medium text-[var(--hf-text-muted)] mt-0.5">/100</span>
        </div>
      </div>

      {(label || sublabel) && (
        <div className="min-w-0">
          {label && <p className="text-xs font-semibold text-[var(--hf-text)]">{label}</p>}
          {sublabel && <p className="text-[11px] text-[var(--hf-text-secondary)] mt-0.5">{sublabel}</p>}
        </div>
      )}
    </div>
  );
}

/**
 * 4. FadeInSection — Scroll-triggered viewport reveal with subtle spring physics
 */
interface FadeInSectionProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  key?: React.Key;
}

export function FadeInSection({
  children,
  delay = 0,
  y = 10,
  className = ''
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0.01, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.32, delay: Math.min(delay, 0.12), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 5. ScrollProgressBar — Ultra-thin spring-smoothed reading progress bar
 */
export function ScrollProgressBar({ className = '' }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={cn(
        'h-[2px] w-full origin-left bg-[var(--hf-cta)] pointer-events-none',
        className
      )}
      aria-hidden="true"
    />
  );
}

/**
 * 6. StaggerContainer & StaggerItem — Orchestrated viewport grid reveals
 */
export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.05,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.02 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 7. BlurFade — Apple / Framer blurred-to-sharp kinetic entrance
 */
export function BlurFade({
  children,
  delay = 0,
  duration = 0.5,
  y = 12,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(7px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 8. AnimatedGridBeams — Aceternity / Vercel laser-thin light streaks along dark-mode grid lines
 */
export function AnimatedGridBeams({ className = '' }: { className?: string }) {
  const hBeams = [
    { top: '22%', duration: '7.5s', delay: '0s', emerald: false },
    { top: '52%', duration: '9.5s', delay: '2.4s', emerald: true },
    { top: '78%', duration: '8.2s', delay: '4.6s', emerald: false },
  ];
  const vBeams = [
    { left: '18%', duration: '8.8s', delay: '1.1s', emerald: false },
    { left: '54%', duration: '10.2s', delay: '3.2s', emerald: true },
    { left: '82%', duration: '7.8s', delay: '5.1s', emerald: false },
  ];

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden hidden sm:block hf-radial-mask',
        className
      )}
      aria-hidden="true"
    >
      {hBeams.map((beam, i) => (
        <div
          key={`h-${i}`}
          className="absolute inset-x-0 h-px"
          style={{ top: beam.top }}
        >
          <div
            className={cn(
              'h-full w-40 rounded-full',
              beam.emerald
                ? 'bg-gradient-to-r from-transparent via-emerald-600/50 dark:via-emerald-400/80 to-transparent'
                : 'bg-gradient-to-r from-transparent via-zinc-900/28 dark:via-white/65 to-transparent'
            )}
            style={{
              animation: `hf-grid-shoot-x ${beam.duration} cubic-bezier(0.4, 0, 0.2, 1) ${beam.delay} infinite`,
            }}
          />
        </div>
      ))}
      {vBeams.map((beam, i) => (
        <div
          key={`v-${i}`}
          className="absolute inset-y-0 w-px"
          style={{ left: beam.left }}
        >
          <div
            className={cn(
              'w-full h-36 rounded-full',
              beam.emerald
                ? 'bg-gradient-to-b from-transparent via-emerald-600/45 dark:via-emerald-400/75 to-transparent'
                : 'bg-gradient-to-b from-transparent via-zinc-900/24 dark:via-white/60 to-transparent'
            )}
            style={{
              animation: `hf-grid-shoot-y ${beam.duration} cubic-bezier(0.4, 0, 0.2, 1) ${beam.delay} infinite`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * 9. HeroCursorSpotlight — Raycast / Linear mouse-following ambient light beam (Light + Dark)
 */
export function HeroCursorSpotlight({ className = '' }: { className?: string }) {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const handleMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const isDark = document.documentElement.classList.contains('dark');
      el.style.opacity = '1';
      el.style.background = isDark
        ? `radial-gradient(640px circle at ${x}px ${y}px, rgba(255, 255, 255, 0.095), rgba(52, 211, 153, 0.06) 36%, transparent 70%)`
        : `radial-gradient(620px circle at ${x}px ${y}px, rgba(5, 150, 105, 0.09), rgba(217, 119, 6, 0.028) 40%, transparent 72%)`;
    };

    const handleLeave = () => {
      el.style.opacity = '0';
    };

    parent.addEventListener('mousemove', handleMove, { passive: true });
    parent.addEventListener('mouseleave', handleLeave);
    return () => {
      parent.removeEventListener('mousemove', handleMove);
      parent.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      className={cn(
        'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 hidden md:block z-0',
        className
      )}
      aria-hidden="true"
    />
  );
}

/**
 * 10. MiniSparkline — Mercury / Stripe inline animated SVG trend curve
 */
export function MiniSparkline({
  data,
  color = 'var(--hf-success)',
  width = 76,
  height = 26,
  className = '',
}: {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const safe = data.length >= 2 ? data : [0, 0];
  const min = Math.min(...safe);
  const max = Math.max(...safe);
  const range = Math.max(1, max - min);
  const pad = 3;

  const points = safe.map((v, i) => {
    const x = pad + (i / (safe.length - 1)) * (width - pad * 2);
    const y = height - pad - ((v - min) / range) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const d = `M ${points.join(' L ')}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={cn('shrink-0 overflow-visible', className)}
      aria-hidden="true"
    >
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
