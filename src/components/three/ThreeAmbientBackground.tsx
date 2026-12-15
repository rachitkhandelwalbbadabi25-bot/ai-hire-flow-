import { useEffect, useRef, useState } from 'react';
import { Magnet, Orbit, Waves, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

type PhysicsMode = 'magnetic' | 'orbit' | 'wave';

interface NodeParticle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
  phase: number;
  baseRadius: number;
}

interface ShockwaveRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  strength: number;
  opacity: number;
  emerald: boolean;
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  emerald: boolean;
}

/**
 * Interactive Playable Physics Background Canvas + Floating Mode Dock
 * Modes:
 *  - Magnetic: cursor parts & swirls dots + emerald constellation filaments (hold for gravity vortex)
 *  - Orbit: cursor continuously pulls nearby nodes into a luminous swirling emerald galaxy ring
 *  - Wave: moving cursor paints concentric liquid shockwave ripples across the matrix
 * Strictly pointer-events-none on canvas so all website interactions pass through seamlessly.
 */
export default function ThreeAmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDarkRef = useRef(theme === 'dark');
  isDarkRef.current = theme === 'dark';

  const [mode, setMode] = useState<PhysicsMode>('magnetic');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const modeRef = useRef<PhysicsMode>('magnetic');
  modeRef.current = mode;

  const triggerPulseRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let nodes: NodeParticle[] = [];
    let ripples: ShockwaveRipple[] = [];
    let sparks: ClickSpark[] = [];
    let spacing = width < 768 ? 54 : 44;
    let lastWaveEmit = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      px: -9999,
      py: -9999,
      vx: 0,
      vy: 0,
      active: false,
      isDown: false,
      downAt: 0,
    };

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = width < 768 ? 54 : 44;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;

      const next: NodeParticle[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * spacing;
          const oy = offsetY + r * spacing;
          next.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            energy: 0,
            phase: (c * 0.35 + r * 0.45) % (Math.PI * 2),
            baseRadius: (c + r) % 4 === 0 ? 1.65 : 1.15,
          });
        }
      }
      nodes = next;
    };

    const spawnRipple = (x: number, y: number, strong = false) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: strong
          ? Math.min(620, Math.max(width, height) * 0.65)
          : Math.min(380, Math.max(width, height) * 0.44),
        speed: strong ? 12 : 8.5,
        strength: strong ? 14.5 : 8.5,
        opacity: strong ? 0.95 : 0.72,
        emerald: true,
      });

      const sparkCount = strong ? 16 : 8;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.4;
        const speed = (strong ? 3.2 : 1.8) + Math.random() * 2.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 36 + Math.random() * 26,
          radius: 1.45 + Math.random() * 1.4,
          emerald: i % 3 !== 0,
        });
      }

      if (ripples.length > 7) ripples.shift();
      if (sparks.length > 72) sparks.splice(0, sparks.length - 72);
    };

    triggerPulseRef.current = () => {
      spawnRipple(width * 0.5, height * 0.46, true);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!pointer.active) {
        pointer.px = e.clientX;
        pointer.py = e.clientY;
      } else {
        pointer.px = pointer.x;
        pointer.py = pointer.y;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.vx = Math.max(-28, Math.min(28, pointer.x - pointer.px));
      pointer.vy = Math.max(-28, Math.min(28, pointer.y - pointer.py));
      pointer.active = true;

      // In Wave mode, moving cursor continuously paints soft concentric liquid ripples
      if (modeRef.current === 'wave' && !prefersReducedMotion) {
        const now = performance.now();
        const speed = Math.hypot(pointer.vx, pointer.vy);
        if (speed > 4 && now - lastWaveEmit > 160) {
          lastWaveEmit = now;
          ripples.push({
            x: pointer.x,
            y: pointer.y,
            radius: 4,
            maxRadius: 230,
            speed: 6.2,
            strength: 5.5,
            opacity: 0.58,
            emerald: true,
          });
          if (ripples.length > 8) ripples.shift();
        }
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      pointer.isDown = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore clicks on the physics dock itself so mode toggles stay crisp
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-physics-dock="true"]')) return;

      pointer.isDown = true;
      pointer.downAt = performance.now();
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      spawnRipple(e.clientX, e.clientY, false);
    };

    const handlePointerUp = (e: PointerEvent) => {
      const heldMs = performance.now() - pointer.downAt;
      const wasDown = pointer.isDown;
      pointer.isDown = false;
      if (wasDown && heldMs > 190) {
        spawnRipple(e.clientX, e.clientY, true);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      pointer.px = pointer.active ? pointer.x : t.clientX;
      pointer.py = pointer.active ? pointer.y : t.clientY;
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      pointer.vx = Math.max(-24, Math.min(24, pointer.x - pointer.px));
      pointer.vy = Math.max(-24, Math.min(24, pointer.y - pointer.py));
      pointer.active = true;
    };

    const handleTouchEnd = () => {
      pointer.active = false;
      pointer.isDown = false;
    };

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildGrid, 120);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('resize', handleResize);

    buildGrid();

    let rafId = 0;
    let isHidden = document.hidden;
    let frame = 0;
    let lastAmbientPulse = performance.now();

    const spring = 0.062;
    const friction = 0.84;
    const mouseRadius = 170;
    const mouseRadiusSq = mouseRadius * mouseRadius;

    const renderFrame = (now: number) => {
      if (isHidden) return;
      frame += 1;
      const t = now * 0.001;
      const isDark = isDarkRef.current;
      const currentMode = modeRef.current;

      if (!prefersReducedMotion && now - lastAmbientPulse > 7500) {
        lastAmbientPulse = now;
        ripples.push({
          x: width * (0.28 + Math.random() * 0.44),
          y: height * (0.2 + Math.random() * 0.45),
          radius: 10,
          maxRadius: Math.min(340, width * 0.36),
          speed: 4.2,
          strength: 3.4,
          opacity: 0.42,
          emerald: true,
        });
      }

      ctx.clearRect(0, 0, width, height);

      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const neutralRgb = isDark ? '228, 228, 231' : '24, 24, 27';
      const baseDotAlpha = isDark ? 0.2 : 0.16;

      // 1. Shockwave Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += rp.speed;
        const progress = rp.radius / rp.maxRadius;
        rp.opacity = Math.max(0, (1 - progress) * 0.72);

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${emeraldRgb}, ${(rp.opacity * (isDark ? 0.4 : 0.35)).toFixed(3)})`;
        ctx.lineWidth = isDark ? 1.4 : 1.5;
        ctx.stroke();

        if (rp.radius > 28) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius - 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${neutralRgb}, ${(rp.opacity * (isDark ? 0.14 : 0.12)).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      const isGravityWell =
        pointer.active &&
        (currentMode === 'orbit' || (pointer.isDown && now - pointer.downAt > 170));

      if (pointer.active && !prefersReducedMotion) {
        const auraRadius = isGravityWell ? 76 + Math.sin(t * 7) * 6 : 96;
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 2, pointer.x, pointer.y, auraRadius);
        grad.addColorStop(
          0,
          `rgba(${emeraldRgb}, ${isGravityWell ? (isDark ? 0.2 : 0.15) : isDark ? 0.085 : 0.075})`
        );
        grad.addColorStop(1, `rgba(${emeraldRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Update Physics & Collect Energized Nodes
      const energized: NodeParticle[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];

        if (!prefersReducedMotion) {
          const ambientX = Math.sin(t * 0.75 + p.phase) * 1.4;
          const ambientY = Math.cos(t * 0.65 + p.phase * 1.1) * 1.4;

          p.vx += (p.ox + ambientX - p.x) * spring;
          p.vy += (p.oy + ambientY - p.y) * spring;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < mouseRadiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / mouseRadius;

              if (isGravityWell) {
                const pull = falloff * (currentMode === 'orbit' ? 1.55 : 2.15);
                const swirl = falloff * (currentMode === 'orbit' ? 1.65 : 1.25);
                p.vx -= (dx / dist) * pull + (dy / dist) * swirl;
                p.vy -= (dy / dist) * pull - (dx / dist) * swirl;
                p.energy = Math.min(1, p.energy + falloff * 0.24);
              } else {
                const push = falloff * falloff * (currentMode === 'wave' ? 2.2 : 3.5);
                p.vx += (dx / dist) * push + pointer.vx * falloff * 0.13;
                p.vy += (dy / dist) * push + pointer.vy * falloff * 0.13;
                p.energy = Math.min(1, p.energy + falloff * 0.2);
              }
            }
          }

          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const dx = p.x - rp.x;
            const dy = p.y - rp.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const band = Math.abs(dist - rp.radius);
            if (band < 38 && dist > 1) {
              const wave = (1 - band / 38) * rp.strength * rp.opacity;
              p.vx += (dx / dist) * wave * 0.42;
              p.vy += (dy / dist) * wave * 0.42;
              p.energy = Math.min(1, p.energy + (1 - band / 38) * 0.45);
            }
          }

          p.vx *= friction;
          p.vy *= friction;
          p.x += p.vx;
          p.y += p.vy;
          p.energy *= 0.94;
        }

        if (p.energy > 0.14) {
          energized.push(p);
        }

        const rSize = p.baseRadius + p.energy * 2.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rSize, 0, Math.PI * 2);

        if (p.energy > 0.08) {
          const alpha = Math.min(0.92, baseDotAlpha + p.energy * (isDark ? 0.72 : 0.66));
          ctx.fillStyle = `rgba(${emeraldRgb}, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${neutralRgb}, ${baseDotAlpha})`;
        }
        ctx.fill();
      }

      // 3. Live Constellation Filaments
      const maxLinkDist = spacing * 1.65;
      const maxLinkDistSq = maxLinkDist * maxLinkDist;
      const limit = Math.min(energized.length, 48);

      for (let i = 0; i < limit; i++) {
        const a = energized[i];

        if (pointer.active) {
          const cdx = a.x - pointer.x;
          const cdy = a.y - pointer.y;
          const cDistSq = cdx * cdx + cdy * cdy;
          if (cDistSq < mouseRadiusSq * 0.68) {
            const cAlpha =
              (1 - Math.sqrt(cDistSq) / (mouseRadius * 0.82)) * a.energy * (isDark ? 0.34 : 0.28);
            if (cAlpha > 0.02) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(${emeraldRgb}, ${cAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }
        }

        for (let j = i + 1; j < limit; j++) {
          const b = energized[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxLinkDistSq) {
            const alpha =
              (1 - Math.sqrt(distSq) / maxLinkDist) *
              Math.min(a.energy, b.energy) *
              (isDark ? 0.42 : 0.34);
            if (alpha > 0.02) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(${emeraldRgb}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
      }

      // 4. Click Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.95;
        s.vy *= 0.95;
        const lifeAlpha = (1 - s.life / s.maxLife) * (isDark ? 0.85 : 0.75);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * (1 - (s.life / s.maxLife) * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = s.emerald
          ? `rgba(${emeraldRgb}, ${lifeAlpha.toFixed(3)})`
          : `rgba(${neutralRgb}, ${(lifeAlpha * 0.7).toFixed(3)})`;
        ctx.fill();
      }

      pointer.vx *= 0.82;
      pointer.vy *= 0.82;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      } else if (frame === 1) {
        return;
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      } else if (isHidden && rafId) {
        cancelAnimationFrame(rafId);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      triggerPulseRef.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const modes: { id: PhysicsMode; label: string; icon: typeof Magnet }[] = [
    { id: 'magnetic', label: 'Magnetic', icon: Magnet },
    { id: 'orbit', label: 'Orbit', icon: Orbit },
    { id: 'wave', label: 'Wave', icon: Waves },
  ];

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-screen h-screen z-0 pointer-events-none select-none"
      />

      {/* Sleek Floating Interactive Field Control Dock (Desktop only, non-intrusive) */}
      <div
        data-physics-dock="true"
        className="hidden md:flex fixed bottom-5 right-5 z-40 items-center"
      >
        {dockCollapsed ? (
          <button
            type="button"
            onClick={() => setDockCollapsed(false)}
            aria-label="Open interactive background controls"
            title="Play with live background field"
            className="h-9 w-9 rounded-full bg-white/88 dark:bg-[#0C0E13]/88 backdrop-blur-xl border border-[var(--hf-border)] hover:border-[var(--hf-border-hover)] shadow-[var(--hf-shadow-ink)] flex items-center justify-center text-[var(--hf-success)] transition-all hover:scale-105 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        ) : (
          <div className="flex items-center gap-1 p-1 rounded-full bg-white/88 dark:bg-[#0C0E13]/88 backdrop-blur-2xl border border-[var(--hf-border)] shadow-[var(--hf-shadow-ink-lg)]">
            {modes.map((m) => {
              const Icon = m.icon;
              const isActive = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  aria-pressed={isActive}
                  className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--hf-btn-primary-text)]'
                      : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="physics-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--hf-btn-primary-bg)]"
                    />
                  )}
                  <Icon className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}

            <div className="w-px h-4 bg-[var(--hf-border)] mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={() => triggerPulseRef.current?.()}
              title="Trigger shockwave pulse"
              aria-label="Trigger shockwave pulse"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold text-[var(--hf-success)] hover:bg-[var(--hf-mint)] transition-colors cursor-pointer active:scale-95"
            >
              <Sparkles className="w-3 h-3" />
              <span>Pulse</span>
            </button>

            <button
              type="button"
              onClick={() => setDockCollapsed(true)}
              title="Minimize field controls"
              aria-label="Minimize field controls"
              className="p-1.5 rounded-full text-[var(--hf-text-muted)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
