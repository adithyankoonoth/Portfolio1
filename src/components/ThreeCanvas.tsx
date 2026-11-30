import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const ThreeCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl =
        probeCanvas.getContext('webgl2', { antialias: true }) ||
        probeCanvas.getContext('webgl', { antialias: true });
      if (!gl) {
        setWebglFailed(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        canvas: probeCanvas,
        context: gl,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.032);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 16;

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    container.appendChild(renderer.domElement);

    // 1. Monochrome Starfield / Orbital Particles
    const particleCount = 1100;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // 2. Wireframe Geodesic Sphere (Satellite / Orbital Telemetry Nod)
    const icoGeometry = new THREE.IcosahedronGeometry(4.4, 2);
    const icoWireframe = new THREE.WireframeGeometry(icoGeometry);
    const icoMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
    });
    const geodesic = new THREE.LineSegments(icoWireframe, icoMaterial);
    geodesic.position.set(0, 0, -4);
    scene.add(geodesic);

    // 3. Outer Precision Orbital Ring
    const ringGeometry = new THREE.TorusGeometry(6.8, 0.014, 8, 120);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI * 0.36;
    ring.rotation.y = Math.PI * 0.15;
    ring.position.set(0, 0, -4);
    scene.add(ring);

    let mouseX = 0;
    let mouseY = 0;
    let scrollFactor = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        particles.rotation.y = elapsed * 0.03 + scrollFactor * 1.1;
        particles.rotation.x = elapsed * 0.012;

        geodesic.rotation.y = elapsed * 0.08 + scrollFactor * 2.2;
        geodesic.rotation.x = elapsed * 0.04;

        ring.rotation.z = elapsed * 0.12 + scrollFactor * 1.8;

        camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.035;
        camera.position.y += (-mouseY * 1.1 - camera.position.y) * 0.035;
        camera.position.z += (16 - scrollFactor * 5.5 - camera.position.z) * 0.05;
        camera.lookAt(0, 0, -2);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      icoGeometry.dispose();
      icoWireframe.dispose();
      icoMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-black"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06) 0%, transparent 55%), radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px',
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
};
