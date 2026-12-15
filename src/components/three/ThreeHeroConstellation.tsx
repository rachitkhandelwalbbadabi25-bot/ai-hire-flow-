import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

interface ThreeHeroConstellationProps {
  className?: string;
}

const NODE_VERTEX = `
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vPulse;

  void main() {
    vec3 pos = position;
    float angle = uTime * 0.25 + aPhase;
    float c = cos(angle * 0.15);
    float s = sin(angle * 0.15);
    pos.xz = mat2(c, -s, s, c) * pos.xz;
    pos.y += sin(uTime * 0.9 + aPhase) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vPulse = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase);
    gl_PointSize = (4.2 + vPulse * 2.0) * uPixelRatio * (12.0 / max(1.0, -mvPosition.z));
  }
`;

const NODE_FRAGMENT = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vPulse;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.8);
    gl_FragColor = vec4(uColor, glow * vPulse * uOpacity);
  }
`;

export default function ThreeHeroConstellation({ className = '' }: ThreeHeroConstellationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const materialsRef = useRef<{
    coreMat?: THREE.MeshBasicMaterial;
    innerMat?: THREE.MeshBasicMaterial;
    ring1Mat?: THREE.MeshBasicMaterial;
    ring2Mat?: THREE.MeshBasicMaterial;
    nodeUniforms?: {
      uTime: { value: number };
      uPixelRatio: { value: number };
      uColor: { value: THREE.Color };
      uOpacity: { value: number };
    };
  }>({});

  useEffect(() => {
    const isDark = theme === 'dark';
    const m = materialsRef.current;
    if (m.coreMat) {
      m.coreMat.color.set(isDark ? '#e4e4e7' : '#18181b');
      m.coreMat.opacity = isDark ? 0.22 : 0.19;
    }
    if (m.innerMat) {
      m.innerMat.color.set(isDark ? '#34d399' : '#059669');
      m.innerMat.opacity = isDark ? 0.26 : 0.22;
    }
    if (m.ring1Mat) {
      m.ring1Mat.color.set(isDark ? '#a1a1aa' : '#3f3f46');
      m.ring1Mat.opacity = isDark ? 0.22 : 0.17;
    }
    if (m.ring2Mat) {
      m.ring2Mat.color.set(isDark ? '#34d399' : '#059669');
      m.ring2Mat.opacity = isDark ? 0.22 : 0.19;
    }
    if (m.nodeUniforms) {
      m.nodeUniforms.uColor.value.set(isDark ? '#fafafa' : '#111113');
      m.nodeUniforms.uOpacity.value = isDark ? 0.88 : 0.72;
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

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;
    const pr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pr);
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / Math.max(1, height), 0.1, 60);
    camera.position.set(0, 0, 10.5);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const isDark = themeRef.current === 'dark';

    // 1. Faceted Icosahedral Wireframe Core
    const coreGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: isDark ? '#e4e4e7' : '#27272a',
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.24 : 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Inner Counter-Rotating Octahedral Core
    const innerGeo = new THREE.OctahedronGeometry(1.32, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: isDark ? '#34d399' : '#059669',
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.2 : 0.13,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    // 3. Tilted Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(3.35, 0.015, 8, 72);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: isDark ? '#a1a1aa' : '#52525b',
      transparent: true,
      opacity: isDark ? 0.22 : 0.14,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.15;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(4.0, 0.012, 8, 72);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: isDark ? '#34d399' : '#059669',
      transparent: true,
      opacity: isDark ? 0.18 : 0.12,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    rootGroup.add(ring2);

    // 4. GPU-animated Glowing Constellation Nodes (Zero CPU loop)
    const nodeCount = 32;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodePhases = new Float32Array(nodeCount);
    for (let i = 0; i < nodeCount; i++) {
      const r = 2.6 + (i % 5) * 0.42;
      const theta = (i / nodeCount) * Math.PI * 2;
      const phi = Math.acos(2 * ((i * 0.6180339) % 1) - 1);
      nodePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = r * Math.cos(phi) * 0.75;
      nodePositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      nodePhases[i] = i * 0.7;
    }

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodesGeo.setAttribute('aPhase', new THREE.BufferAttribute(nodePhases, 1));

    const nodeUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pr },
      uColor: { value: new THREE.Color(isDark ? '#fafafa' : '#18181b') },
      uOpacity: { value: isDark ? 0.92 : 0.7 },
    };

    const nodeMat = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX,
      fragmentShader: NODE_FRAGMENT,
      uniforms: nodeUniforms,
      transparent: true,
      depthWrite: false,
    });

    const nodesPoints = new THREE.Points(nodesGeo, nodeMat);
    rootGroup.add(nodesPoints);

    materialsRef.current = { coreMat, innerMat, ring1Mat, ring2Mat, nodeUniforms };

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, spinVelY: 0, spinVelX: 0, spinAngleY: 0, spinAngleX: 0 };
    let pulseEnergy = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = -(e.clientY / window.innerHeight - 0.5) * 2;
      const dx = nx - pointer.targetX;
      const dy = ny - pointer.targetY;
      // Flicking the cursor imparts playful angular momentum to the 3D crystal core
      pointer.spinVelY = Math.max(-0.18, Math.min(0.18, pointer.spinVelY + dx * 0.24));
      pointer.spinVelX = Math.max(-0.14, Math.min(0.14, pointer.spinVelX - dy * 0.18));
      pointer.targetX = nx;
      pointer.targetY = ny;
    };

    const handlePointerDown = () => {
      // Clicking anywhere triggers a harmonic crystal pulse & spin boost
      pulseEnergy = Math.min(1.4, pulseEnergy + 0.95);
      pointer.spinVelY += 0.085;
    };

    const handleResize = () => {
      const w = container.clientWidth || 600;
      const h = Math.max(1, container.clientHeight || 500);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let isHidden = document.hidden;
    let isInViewport = true;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasInView = isInViewport;
        isInViewport = entry.isIntersecting;
        if (!wasInView && isInViewport && !isHidden && !prefersReducedMotion) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const animate = () => {
      if (isHidden || !isInViewport) return;
      const t = clock.getElapsedTime();
      nodeUniforms.uTime.value = t;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      pointer.spinAngleY += pointer.spinVelY;
      pointer.spinAngleX += pointer.spinVelX;
      pointer.spinVelY *= 0.94;
      pointer.spinVelX *= 0.94;
      pulseEnergy *= 0.92;

      const pulseScale = 1 + pulseEnergy * 0.16;
      rootGroup.rotation.y = pointer.x * 0.3 + pointer.spinAngleY + t * 0.07;
      rootGroup.rotation.x = pointer.y * 0.2 + pointer.spinAngleX;

      coreMesh.rotation.y = t * 0.14 + pointer.spinAngleY * 0.5;
      coreMesh.rotation.x = Math.sin(t * 0.2) * 0.16;
      coreMesh.scale.setScalar(1 + pulseEnergy * 0.08);

      innerMesh.rotation.y = -t * 0.24 - pointer.spinAngleY * 1.2;
      innerMesh.rotation.z = t * 0.16;
      innerMesh.scale.setScalar(pulseScale);

      ring1.rotation.z = t * 0.12 + pointer.spinAngleY * 0.8;
      ring1.scale.setScalar(1 + pulseEnergy * 0.11);
      ring2.rotation.y = -t * 0.1 - pointer.spinAngleX * 0.9;
      ring2.scale.setScalar(1 + pulseEnergy * 0.14);

      nodesPoints.scale.setScalar(1 + pulseEnergy * 0.18);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && isInViewport && !prefersReducedMotion) {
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
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodesGeo.dispose();
      nodeMat.dispose();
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
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
