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
    pos.y += sin(uTime * 0.3 + aPhase) * 0.4;
    pos.x += cos(uTime * 0.22 + aPhase * 1.2) * 0.3;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (16.0 / max(1.0, -mvPosition.z));
    vAlpha = 0.45 + 0.35 * sin(uTime * 0.55 + aPhase);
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

const RIBBON_VERTEX = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.32 + uTime * 0.55) * 0.52;
    float w2 = cos(pos.y * 0.45 + uTime * 0.4) * 0.38;
    pos.z += w1 + w2;
    vWave = (w1 + w2) * 0.5 + 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const RIBBON_FRAGMENT = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float edgeFadeX = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
    float edgeFadeY = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
    vec3 color = mix(uColorA, uColorB, clamp(vWave, 0.0, 1.0));
    gl_FragColor = vec4(color, uOpacity * edgeFadeX * edgeFadeY);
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

  const ribbonUniformsRef = useRef<{
    uTime: { value: number };
    uColorA: { value: THREE.Color };
    uColorB: { value: THREE.Color };
    uOpacity: { value: number };
  } | null>(null);

  const particleColorsAttrRef = useRef<THREE.BufferAttribute | null>(null);
  const particleSeedsRef = useRef<Float32Array | null>(null);

  // Sync theme colors dynamically without recreating WebGL context
  useEffect(() => {
    const isDark = theme === 'dark';
    if (uniformsRef.current) {
      uniformsRef.current.uOpacity.value = isDark ? 0.72 : 0.45;
    }
    if (ribbonUniformsRef.current) {
      ribbonUniformsRef.current.uColorA.value.set(isDark ? '#a1a1aa' : '#52525b');
      ribbonUniformsRef.current.uColorB.value.set(isDark ? '#34d399' : '#059669');
      ribbonUniformsRef.current.uOpacity.value = isDark ? 0.055 : 0.035;
    }
    if (particleColorsAttrRef.current && particleSeedsRef.current) {
      const attr = particleColorsAttrRef.current;
      const seeds = particleSeedsRef.current;
      const c1 = new THREE.Color(isDark ? '#e4e4e7' : '#27272a');
      const c2 = new THREE.Color(isDark ? '#71717a' : '#71717a');
      const c3 = new THREE.Color(isDark ? '#34d399' : '#059669');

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
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      80
    );
    camera.position.set(0, 0, 14);

    // 1. GPU-driven Soft Bokeh Particle Field
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 48 : 96;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const seeds = new Float32Array(count);

    const isDark = themeRef.current === 'dark';
    const c1 = new THREE.Color(isDark ? '#e4e4e7' : '#27272a');
    const c2 = new THREE.Color(isDark ? '#71717a' : '#71717a');
    const c3 = new THREE.Color(isDark ? '#34d399' : '#059669');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;

      scales[i] = 1.6 + Math.random() * 3.0;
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
      uOpacity: { value: isDark ? 0.72 : 0.45 },
    };
    uniformsRef.current = uniforms;

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. 100% GPU-animated Flowing Aurora Wireframe Ribbon (zero JS vertex loop)
    const waveGeo = new THREE.PlaneGeometry(32, 14, 32, 14);
    const ribbonUniforms = {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(isDark ? '#a1a1aa' : '#52525b') },
      uColorB: { value: new THREE.Color(isDark ? '#34d399' : '#059669') },
      uOpacity: { value: isDark ? 0.095 : 0.06 },
    };
    ribbonUniformsRef.current = ribbonUniforms;

    const waveMat = new THREE.ShaderMaterial({
      vertexShader: RIBBON_VERTEX,
      fragmentShader: RIBBON_FRAGMENT,
      uniforms: ribbonUniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
    });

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
      const pr = Math.min(window.devicePixelRatio || 1, 1.5);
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
      ribbonUniforms.uTime.value = elapsed;

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const scrollFactor = Math.min(window.scrollY / 2200, 1.4);
      camera.position.x = pointer.x * 0.75;
      camera.position.y = pointer.y * 0.45 - scrollFactor * 0.5;
      camera.lookAt(0, -scrollFactor * 0.25, -1);

      particles.rotation.y = elapsed * 0.012 + pointer.x * 0.04;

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
      className="fixed inset-0 w-screen h-screen z-0 pointer-events-none select-none overflow-hidden"
    />
  );
}
