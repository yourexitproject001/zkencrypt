import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true,
        failIfMajorPerformanceCaveat: false
      });
    } catch (error) {
      console.warn('WebGL not supported, skipping 3D background');
      setWebGLSupported(false);
      return;
    }

    const context = renderer.getContext();
    if (!context) {
      console.warn('Could not get WebGL context');
      setWebGLSupported(false);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    camera.position.z = 5;
    camera.position.y = 2;
    camera.lookAt(0, 0, 0);

    const gridHelper = new THREE.GridHelper(20, 20, 0x00ff88, 0x004433);
    gridHelper.rotation.x = 0;
    gridHelper.position.y = -1;
    scene.add(gridHelper);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 15;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0x00ff88,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    const lineGeometry = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    const lineCount = 50;
    
    for (let i = 0; i < lineCount; i++) {
      const startX = (Math.random() - 0.5) * 10;
      const startY = (Math.random() - 0.5) * 10;
      const startZ = (Math.random() - 0.5) * 10;
      
      const endX = (Math.random() - 0.5) * 10;
      const endY = (Math.random() - 0.5) * 10;
      const endZ = (Math.random() - 0.5) * 10;
      
      linePositions.push(startX, startY, startZ, endX, endY, endZ);
    }
    
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.15
    });
    
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    const hexGeometry = new THREE.TorusGeometry(0.5, 0.02, 6, 6);
    const hexMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    
    const hexRings: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const hex = new THREE.Mesh(hexGeometry, hexMaterial);
      hex.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );
      hex.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      hexRings.push(hex);
      scene.add(hex);
    }

    let animationId: number;
    let time = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.001;

      gridHelper.rotation.y = time * 0.2;

      particlesMesh.rotation.y = time * 0.1;
      particlesMesh.rotation.x = time * 0.05;

      lines.rotation.y = time * 0.05;
      lines.rotation.x = time * 0.03;

      hexRings.forEach((hex, index) => {
        hex.rotation.x += 0.001 * (index + 1);
        hex.rotation.y += 0.002 * (index + 1);
        hex.position.y = Math.sin(time * 2 + index) * 0.5;
      });

      const positions = particlesGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(time * 5 + i) * 0.001;
      }
      particlesGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || 
            object instanceof THREE.Points || 
            object instanceof THREE.LineSegments ||
            object instanceof THREE.GridHelper) {
          if (object.geometry) {
            object.geometry.dispose();
          }
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach(material => material.dispose());
            } else if (object.material instanceof THREE.Material) {
              object.material.dispose();
            }
          }
        }
      });
      
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      hexGeometry.dispose();
      hexMaterial.dispose();
      
      renderer.dispose();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webGLSupported) {
    return (
      <div
        className="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950"
        style={{ opacity: 0.4 }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ opacity: 0.4 }}
    />
  );
}
