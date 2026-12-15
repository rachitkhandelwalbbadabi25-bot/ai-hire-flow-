import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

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
 * Interactive Playable Physics Background Canvas
 * - Move cursor: magnetic wake + swirling constellation filaments
 * - Click / tap anywhere: expanding shockwave ripple + physics sparks
 * - Hold & release: gravity vortex pull -> spring burst explosion
 * Strictly pointer-events-none (listens passively on window) so all UI clicks pass through seamlessly.
 */
export default function ThreeAmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDarkRef = useRef(theme === 'dark');
  isDarkRef.current = theme === 'dark';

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
        maxRadius: strong ? Math.min(540, Math.max(width, height) * 0.58) : Math.min(380, Math.max(width, height) * 0.44),
        speed: strong ? 11.5 : 8.5,
        strength: strong ? 13 : 8.5,
        opacity: strong ? 0.9 : 0.72,
        emerald: true,
      });

      const sparkCount = strong ? 14 : 8;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.4;
        const speed = (strong ? 2.8 : 1.8) + Math.random() * 2.6;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 34 + Math.random() * 24,
          radius: 1.4 + Math.random() * 1.4,
          emerald: i % 3 !== 0,
        });
      }

      if (ripples.length > 6) ripples.shift();
      if (sparks.length > 60) sparks.splice(0, sparks.length - 60);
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
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      pointer.isDown = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointer.isDown = true;
      pointer.downAt = performance.now();
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      spawnRipple(e.clientX, e.clientY, false);
    };

    const handlePointerUp = (e: PointerEvent) => {
      const heldMs = performance.now() - pointer.downAt;
      pointer.isDown = false;
      // If user held down to charge a gravity vortex, release a satisfying burst wave!
      if (heldMs > 190) {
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
    const mouseRadius = 165;
    const mouseRadiusSq = mouseRadius * mouseRadius;

    const renderFrame = (now: number) => {
      if (isHidden) return;
      frame += 1;
      const t = now * 0.001;
      const isDark = isDarkRef.current;

      // Subtle living ambient ripple every ~7.5s when user isn't clicking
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

      // Theme-calibrated colors (Emerald + Obsidian in Light, Emerald + Silver in Dark)
      const emeraldRgb = isDark ? '52, 211, 153' : '5, 150, 105';
      const neutralRgb = isDark ? '228, 228, 231' : '24, 24, 27';
      const baseDotAlpha = isDark ? 0.2 : 0.16;

      // 1. Update & Draw Shockwave Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += rp.speed;
        const progress = rp.radius / rp.maxRadius;
        rp.opacity = Math.max(0, (1 - progress) * 0.7);

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        // Outer luminous ring
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${emeraldRgb}, ${(rp.opacity * (isDark ? 0.38 : 0.34)).toFixed(3)})`;
        ctx.lineWidth = isDark ? 1.4 : 1.5;
        ctx.stroke();

        // Inner harmonic echo ring
        if (rp.radius > 28) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius - 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${neutralRgb}, ${(rp.opacity * (isDark ? 0.14 : 0.12)).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Check if holding down for gravity vortex
      const isGravityWell = pointer.isDown && pointer.active && now - pointer.downAt > 170;

      // Draw subtle cursor magnetic aura ring when active
      if (pointer.active && !prefersReducedMotion) {
        const auraRadius = isGravityWell ? 68 + Math.sin(t * 9) * 6 : 96;
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 2, pointer.x, pointer.y, auraRadius);
        grad.addColorStop(0, `rgba(${emeraldRgb}, ${isGravityWell ? (isDark ? 0.18 : 0.14) : (isDark ? 0.08 : 0.07)})`);
        grad.addColorStop(1, `rgba(${emeraldRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Update Physics & Collect Energized Nodes for Constellation Lines
      const energized: NodeParticle[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];

        if (!prefersReducedMotion) {
          // Gentle organic breathing wave
          const ambientX = Math.sin(t * 0.75 + p.phase) * 1.4;
          const ambientY = Math.cos(t * 0.65 + p.phase * 1.1) * 1.4;

          // Spring pull toward home
          p.vx += (p.ox + ambientX - p.x) * spring;
          p.vy += (p.oy + ambientY - p.y) * spring;

          // Cursor magnetic physics (repel + velocity swirl, OR gravity-well pull when holding)
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < mouseRadiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / mouseRadius;

              if (isGravityWell) {
                // Pull inward + tangential orbital swirl!
                const pull = falloff * 2.1;
                p.vx -= (dx / dist) * pull + (dy / dist) * falloff * 1.25;
                p.vy -= (dy / dist) * pull - (dx / dist) * falloff * 1.25;
                p.energy = Math.min(1, p.energy + falloff * 0.25);
              } else {
                // Magnetic push + cursor wake drag
                const push = falloff * falloff * 3.4;
                p.vx += (dx / dist) * push + pointer.vx * falloff * 0.12;
                p.vy += (dy / dist) * push + pointer.vy * falloff * 0.12;
                p.energy = Math.min(1, p.energy + falloff * 0.2);
              }
            }
          }

          // Shockwave ripple physical displacement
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

          // Damping & integration
          p.vx *= friction;
          p.vy *= friction;
          p.x += p.vx;
          p.y += p.vy;
          p.energy *= 0.94;
        }

        if (p.energy > 0.14) {
          energized.push(p);
        }

        // Draw dot
        const rSize = p.baseRadius + p.energy * 2.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rSize, 0, Math.PI * 2);

        if (p.energy > 0.08) {
          const alpha = Math.min(0.92, baseDotAlpha + p.energy * (isDark ? 0.72 : 0.65));
          ctx.fillStyle = `rgba(${emeraldRgb}, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${neutralRgb}, ${baseDotAlpha})`;
        }
        ctx.fill();
      }

      // 3. Draw Live Constellation Filaments Between Energized Nodes & Cursor
      const maxLinkDist = spacing * 1.65;
      const maxLinkDistSq = maxLinkDist * maxLinkDist;
      const limit = Math.min(energized.length, 48);

      for (let i = 0; i < limit; i++) {
        const a = energized[i];

        // Connect energized node to cursor if nearby
        if (pointer.active) {
          const cdx = a.x - pointer.x;
          const cdy = a.y - pointer.y;
          const cDistSq = cdx * cdx + cdy * cdy;
          if (cDistSq < mouseRadiusSq * 0.68) {
            const cAlpha = (1 - Math.sqrt(cDistSq) / (mouseRadius * 0.82)) * a.energy * (isDark ? 0.34 : 0.28);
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

      // 4. Update & Draw Click Sparks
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

      // Smoothly decay pointer velocity so wake settles cleanly when mouse stops
      pointer.vx *= 0.82;
      pointer.vy *= 0.82;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      } else if (frame === 1) {
        // Rendered single crisp static frame for reduced-motion users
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

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen z-0 pointer-events-none select-none"
    />
  );
}
