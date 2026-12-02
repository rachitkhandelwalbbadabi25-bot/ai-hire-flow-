import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const WAVE_VERTEX = `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aPhase;
  varying float vElevation;

  void main() {
    vec3 pos = position;
    float wave1 = sin(pos.x * 0.45 + uTime * 0.85) * 0.55;
    float wave2 = cos(pos.z * 0.55 + uTime * 0.65) * 0.45;
    pos.y += wave1 + wave2;
    vElevation = pos.y;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (2.6 + sin(aPhase + uTime) * 0.6) * uPixelRatio * (14.0 / max(1.0, -mvPosition.z));
  }
`;

const WAVE_FRAGMENT = `
  uniform vec3 uColorLow;
  uniform vec3 uColorHigh;
  uniform float uOpacity;
  varying float vElevation;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = pow(1.0 - dist * 2.0, 2.0);
    float mixFactor = clamp((vElevation + 1.0) * 0.5, 0.0, 1.0);
    vec3 color = mix(uColorLow, uColorHigh, mixFactor);
    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;

export default function ThreeWaveBanner({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const uniformsRef = useRef<{
    uTime: { value: number };
    uPixelRatio: { value: number };
    uColorLow: { value: THREE.Color };
    uColorHigh: { value: THREE.Color };
    uOpacity: { value: number };
  } | null>(null);

  useEffect(() => {
    if (!uniformsRef.current) return;
    const isDark = theme === 'dark';
    uniformsRef.current.uColorLow.value.set(isDark ? '#34d399' : '#059669');
    uniformsRef.current.uColorHigh.value.set(isDark ? '#f59e0b' : '#c2410c');
    uniformsRef.current.uOpacity.value = isDark ? 0.55 : 0.35;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 360;
    const pr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(pr);
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / Math.max(1, height), 0.1, 100);
    camera.position.set(0, 3.2, 11);
    camera.lookAt(0, 0, 0);

    const cols = 42;
    const rows = 20;
    const total = cols * rows;
    const positions = new Float32Array(total * 3);
    const phases = new Float32Array(total);

    let idx = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        positions[idx * 3] = (x - cols / 2) * 0.55;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = (z - rows / 2) * 0.55;
        phases[idx] = Math.random() * Math.PI * 2;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const isDark = themeRef.current === 'dark';
    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pr },
      uColorLow: { value: new THREE.Color(isDark ? '#34d399' : '#059669') },
      uColorHigh: { value: new THREE.Color(isDark ? '#f59e0b' : '#c2410c') },
      uOpacity: { value: isDark ? 0.55 : 0.35 },
    };
    uniformsRef.current = uniforms;

    const mat = new THREE.ShaderMaterial({
      vertexShader: WAVE_VERTEX,
      fragmentShader: WAVE_FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const handleResize = () => {
      const w = container.clientWidth || 1000;
      const h = Math.max(1, container.clientHeight || 360);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let isHidden = document.hidden;
    const clock = new THREE.Clock();

    const animate = () => {
      if (isHidden) return;
      uniforms.uTime.value = clock.getElapsedTime();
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
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      geo.dispose();
      mat.dispose();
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
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
