import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CursorWaveCanvasProps {
  theme: 'light' | 'dark';
}

export function CursorWaveCanvas({ theme }: CursorWaveCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.PointsMaterial | null>(null);

  // Update dot color smoothly when user toggles Light/Dark theme
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color.set(theme === 'dark' ? '#d4af37' : '#8b7355');
      materialRef.current.opacity = theme === 'dark' ? 0.28 : 0.22;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    camera.position.set(0, 45, 110);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // 2. Build Particle Grid
    const COLS = 65;
    const ROWS = 40;
    const SPACING = 4.2;
    const count = COLS * ROWS;

    const positions = new Float32Array(count * 3);
    let idx = 0;
    for (let ix = 0; ix < COLS; ix++) {
      for (let iz = 0; iz < ROWS; iz++) {
        positions[idx] = (ix - COLS / 2) * SPACING;
        positions[idx + 1] = 0;
        positions[idx + 2] = (iz - ROWS / 2) * SPACING;
        idx += 3;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 1.4,
      color: theme === 'dark' ? '#d4af37' : '#8b7355',
      transparent: true,
      opacity: theme === 'dark' ? 0.28 : 0.22,
    });
    materialRef.current = material;

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 3. Track Normalized Cursor Position
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const onPointerMove = (e: PointerEvent) => {
      // Map cursor to world plane coordinates
      pointer.targetX = ((e.clientX / window.innerWidth) * 2 - 1) * 110;
      pointer.targetY = ((e.clientY / window.innerHeight) * 2 - 1) * 70;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // 4. Animation Loop
    let animationId = 0;
    let time = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.025;

      // Smooth cursor inertia
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      let i = 0;
      for (let ix = 0; ix < COLS; ix++) {
        for (let iz = 0; iz < ROWS; iz++) {
          const x = arr[i];
          const z = arr[i + 2];

          // Distance from cursor in world space
          const dx = x - pointer.x;
          const dz = z - pointer.y;
          const dist = Math.sqrt(dx * dx + dz * dz);

          // Gentle ambient wave + localized cursor ripple
          const ambientWave = Math.sin(ix * 0.22 + time) * 1.4 + Math.cos(iz * 0.22 + time) * 1.4;
          const cursorRipple = Math.exp(-dist * 0.035) * Math.sin(dist * 0.25 - time * 3) * 7.5;

          arr[i + 1] = ambientWave + cursorRipple;
          i += 3;
        }
      }

      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    // 5. Clean Up on Unmount
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
