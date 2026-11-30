import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Dark crimson-to-black 3D orbital starfield + rotating geodesic wireframe sphere.
 * Uses Three.js WebGL when available, and seamlessly falls back to a 60fps
 * 3D-projected HTML5 2D Canvas renderer when WebGL is disabled.
 */
export const ThreeCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2', { antialias: true }) ||
      probeCanvas.getContext('webgl', { antialias: true });

    if (gl) {
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: probeCanvas,
          context: gl,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return startFallback2D(container, prefersReducedMotion);
      }

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050102, 0.032);

      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.z = 16;

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x030102, 1);
      container.appendChild(renderer.domElement);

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
        color: 0xfecaca,
        size: 0.065,
        transparent: true,
        opacity: 0.55,
      });
      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particles);

      const icoGeometry = new THREE.IcosahedronGeometry(4.4, 2);
      const icoWireframe = new THREE.WireframeGeometry(icoGeometry);
      const icoMaterial = new THREE.LineBasicMaterial({
        color: 0xdc2626,
        transparent: true,
        opacity: 0.2,
      });
      const geodesic = new THREE.LineSegments(icoWireframe, icoMaterial);
      geodesic.position.set(0, 0, -4);
      scene.add(geodesic);

      const ringGeometry = new THREE.TorusGeometry(6.8, 0.014, 8, 120);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xfca5a5,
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
    }

    return startFallback2D(container, prefersReducedMotion);
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
};

function startFallback2D(container: HTMLDivElement, prefersReducedMotion: boolean) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  container.appendChild(canvas);

  let width = window.innerWidth;
  let height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const icoGeo = new THREE.IcosahedronGeometry(4.4, 1);
  const wireGeo = new THREE.WireframeGeometry(icoGeo);
  const posAttr = wireGeo.getAttribute('position');
  const edges: Array<[number, number, number, number, number, number]> = [];
  for (let i = 0; i < posAttr.count; i += 2) {
    edges.push([
      posAttr.getX(i),
      posAttr.getY(i),
      posAttr.getZ(i),
      posAttr.getX(i + 1),
      posAttr.getY(i + 1),
      posAttr.getZ(i + 1),
    ]);
  }
  icoGeo.dispose();
  wireGeo.dispose();

  const stars = Array.from({ length: 240 }, (_, i) => ({
    x: (Math.random() - 0.5) * 32,
    y: (Math.random() - 0.5) * 24,
    z: (Math.random() - 0.5) * 20,
    size: 0.7 + Math.random() * 1.4,
    alpha: 0.22 + Math.random() * 0.55,
    crimson: i % 4 === 0,
  }));

  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let scrollFactor = 0;

  const onMouseMove = (e: MouseEvent) => {
    targetMouseX = (e.clientX / width - 0.5) * 2;
    targetMouseY = (e.clientY / height - 0.5) * 2;
  };
  const onScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollFactor = window.scrollY / maxScroll;
  };

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);

  const rotatePt = (x: number, y: number, z: number, rx: number, ry: number) => {
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return [x1, y2, z2] as const;
  };

  let animId = 0;
  const start = performance.now();

  const render = (now: number) => {
    animId = requestAnimationFrame(render);
    const t = prefersReducedMotion ? 0 : (now - start) * 0.001;

    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    // Rich deep dark-red-to-black ambient background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#0c0204');
    bgGrad.addColorStop(0.5, '#050102');
    bgGrad.addColorStop(1, '#020102');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Velvety dark crimson core nebula behind center
    const grad = ctx.createRadialGradient(
      width * 0.5 - mouseX * 45,
      height * 0.46 - mouseY * 35,
      20,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.58
    );
    grad.addColorStop(0, 'rgba(153, 27, 27, 0.22)');
    grad.addColorStop(0.45, 'rgba(69, 10, 10, 0.12)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const fov = Math.min(width, height) * 0.9;
    const camZ = 14 - scrollFactor * 3.5;

    for (const s of stars) {
      const [rx, ry, rz] = rotatePt(s.x, s.y, s.z, t * 0.02, t * 0.04 + scrollFactor * 0.8);
      const depth = camZ - rz;
      if (depth <= 1) continue;
      const sx = width * 0.5 + ((rx - mouseX * 0.8) * fov) / depth;
      const sy = height * 0.5 + ((ry - mouseY * 0.6) * fov) / depth;
      ctx.fillStyle = s.crimson
        ? `rgba(248, 113, 113, ${s.alpha})`
        : `rgba(255, 245, 245, ${s.alpha})`;
      ctx.fillRect(sx, sy, s.size, s.size);
    }

    // Wireframe geodesic sphere in subtle ruby-crimson
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.16)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    const gRx = t * 0.07 + mouseY * 0.25;
    const gRy = t * 0.12 + scrollFactor * 1.6 + mouseX * 0.35;
    for (const [x1, y1, z1, x2, y2, z2] of edges) {
      const [ax, ay, az] = rotatePt(x1, y1, z1, gRx, gRy);
      const [bx, by, bz] = rotatePt(x2, y2, z2, gRx, gRy);
      const da = camZ - az + 4;
      const db = camZ - bz + 4;
      if (da <= 1 || db <= 1) continue;
      ctx.moveTo(width * 0.5 + (ax * fov) / da, height * 0.5 + (ay * fov) / da);
      ctx.lineTo(width * 0.5 + (bx * fov) / db, height * 0.5 + (by * fov) / db);
    }
    ctx.stroke();

    // Outer orbital ring in warm rose-crimson
    ctx.strokeStyle = 'rgba(252, 165, 165, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const segments = 96;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const rx0 = Math.cos(a) * 6.8;
      const ry0 = Math.sin(a) * 6.8;
      const [px, py, pz] = rotatePt(
        rx0,
        ry0,
        0,
        Math.PI * 0.36 + mouseY * 0.2,
        t * 0.1 + scrollFactor * 1.2 + mouseX * 0.2
      );
      const d = camZ - pz + 4;
      const sx = width * 0.5 + (px * fov) / d;
      const sy = height * 0.5 + (py * fov) / d;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  };

  animId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(animId);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resize);
    if (canvas.parentNode === container) {
      container.removeChild(canvas);
    }
  };
}
