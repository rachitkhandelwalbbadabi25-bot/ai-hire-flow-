import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const PARTICLE_VERTEX = `
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + aPhase) * 0.45;
    pos.x += cos(uTime * 0.25 + aPhase * 1.3) * 0.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(1.0, -mvPosition.z));
    vAlpha = 0.45 + 0.35 * sin(uTime * 0.6 + aPhase);
  }
`;

const PARTICLE_FRAGMENT = `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float strength = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor, strength * vAlpha * uOpacity);
  }
`;

export default function ThreeAmbientBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const uniformsRef = useRef<{
    uTime: { value: number };
    uPixelRatio: { value: number };
    uOpacity: { value: number };
  } | null>(null);
  const waveMaterialRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const particleColorsAttrRef = useRef<THREE.BufferAttribute | null>(null);
  const particleSeedsRef = useRef<Float32Array | null>(null);

  // Sync theme colors dynamically without recreating WebGL context
  useEffect(() => {
    const isDark = theme === 'dark';
    if (uniformsRef.current) {
      uniformsRef.current.uOpacity.value = isDark ? 0.72 : 0.48;
    }
    if (waveMaterialRef.current) {
      waveMaterialRef.current.color.set(isDark ? '#f59e0b' : '#c2410c');
      waveMaterialRef.current.opacity = isDark ? 0.065 : 0.045;
    }
    if (particleColorsAttrRef.current && particleSeedsRef.current) {
      const attr = particleColorsAttrRef.current;
      const seeds = particleSeedsRef.current;
      const c1 = new THREE.Color(isDark ? '#f59e0b' : '#c2410c');
      const c2 = new THREE.Color(isDark ? '#34d399' : '#059669');
      const c3 = new THREE.Color(isDark ? '#818cf8' : '#4a5060');

      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        const col = s < 0.5 ? c1 : s < 0.82 ? c2 : c3;
        attr.setXYZ(i, col.r, col.g, col.b);
      }
      attr.needsUpdate = true;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    // 1. Soft Ambient Particle Field
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 65 : 130;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const seeds = new Float32Array(count);

    const isDark = themeRef.current === 'dark';
    const c1 = new THREE.Color(isDark ? '#f59e0b' : '#c2410c');
    const c2 = new THREE.Color(isDark ? '#34d399' : '#059669');
    const c3 = new THREE.Color(isDark ? '#818cf8' : '#4a5060');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      scales[i] = 1.4 + Math.random() * 2.8;
      phases[i] = Math.random() * Math.PI * 2;
      const s = Math.random();
      seeds[i] = s;
      const col = s < 0.5 ? c1 : s < 0.82 ? c2 : c3;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    particleSeedsRef.current = seeds;
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    particleColorsAttrRef.current = colorAttr;
    particleGeo.setAttribute('aColor', colorAttr);
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: isDark ? 0.72 : 0.48 },
    };
    uniformsRef.current = uniforms;

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. Flowing Architectural Wireframe Ribbon
    const waveGeo = new THREE.PlaneGeometry(30, 14, 36, 18);
    const waveBasePos = new Float32Array(waveGeo.attributes.position.array);
    const waveMat = new THREE.MeshBasicMaterial({
      color: isDark ? '#f59e0b' : '#c2410c',
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.065 : 0.045,
      depthWrite: false,
    });
    waveMaterialRef.current = waveMat;

    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.rotation.x = -Math.PI * 0.36;
    waveMesh.position.set(0, -3.8, -5.5);
    scene.add(waveMesh);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const pr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(pr);
      uniforms.uPixelRatio.value = pr;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let isHidden = document.hidden;
    const clock = new THREE.Clock();

    const animate = () => {
      if (isHidden) return;
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;

      // Smooth pointer parallax + subtle scroll offset
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;

      const scrollFactor = Math.min(window.scrollY / 2000, 1.5);
      camera.position.x = pointer.x * 0.85;
      camera.position.y = pointer.y * 0.55 - scrollFactor * 0.6;
      camera.lookAt(0, -scrollFactor * 0.3, -1);

      particles.rotation.y = elapsed * 0.015 + pointer.x * 0.05;

      // Gentle vertex wave displacement
      const posAttr = waveGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = waveBasePos[i * 3];
        const by = waveBasePos[i * 3 + 1];
        const z =
          Math.sin(bx * 0.32 + elapsed * 0.55) * 0.48 +
          Math.cos(by * 0.45 + elapsed * 0.4) * 0.35;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !prefersReducedMotion) {
        clock.getDelta();
        rafId = requestAnimationFrame(animate);
      } else if (isHidden && rafId) {
        cancelAnimationFrame(rafId);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      particleGeo.dispose();
      particleMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    />
  );
}
