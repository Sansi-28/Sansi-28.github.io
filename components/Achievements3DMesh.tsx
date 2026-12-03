import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import PixelatedContainer from './PixelatedContainer';
import type { Accomplishment } from '../types';

const CATEGORY_HEX: Record<Accomplishment['category'], string> = {
  Hackathon: '#23d18b',
  'Open Source': '#ffc800',
  Certification: '#2d99ff',
  Course: '#ff4b91',
  Project: '#94a3b8',
  SIH: '#38bdf8',
  'Competitive Programming': '#ff4b91',
  Leadership: '#23d18b',
  Award: '#ffc800',
};

function buildFallbackCertificateTexture(item: Accomplishment): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  const accent = CATEGORY_HEX[item.category] || '#2d99ff';

  if (ctx) {
    // Dark card background + subtle grid
    ctx.fillStyle = '#0f1420';
    ctx.fillRect(0, 0, 512, 340);

    ctx.strokeStyle = 'rgba(45, 153, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 340);
      ctx.stroke();
    }
    for (let y = 0; y < 340; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Outer double border
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 488, 316);

    // Category pill
    ctx.fillStyle = accent;
    ctx.fillRect(32, 32, 230, 34);
    ctx.fillStyle = '#0b0d13';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(item.category.toUpperCase(), 44, 54);

    // Date badge
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(item.date, 476, 54);
    ctx.textAlign = 'left';

    // Pixel trophy/medal seal
    ctx.fillStyle = accent;
    ctx.fillRect(420, 238, 48, 48);
    ctx.fillStyle = '#0b0d13';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('★', 432, 272);

    // Wrapped title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px monospace';
    const words = item.title.split(' ');
    let line = '';
    let y = 128;
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 430) {
        ctx.fillText(line, 34, y);
        line = word;
        y += 34;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 34, y);

    // Footer stamp
    ctx.fillStyle = '#64748b';
    ctx.font = '13px monospace';
    ctx.fillText('VERIFIED ACHIEVEMENT // SANSI-28', 34, 294);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface Achievements3DMeshProps {
  items: Accomplishment[];
}

const Achievements3DMesh: React.FC<Achievements3DMeshProps> = ({ items }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);

  const autoSpinRef = useRef(autoSpin);
  const targetAngleRef = useRef(0);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  const focusItem = (idx: number) => {
    const normalized = ((idx % items.length) + items.length) % items.length;
    setActiveIndex(normalized);
    setAutoSpin(false);
    targetAngleRef.current = -(normalized / items.length) * Math.PI * 2;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container || items.length === 0) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0d13);
    scene.fog = new THREE.FogExp2(0x0b0d13, 0.055);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.35, 8.6);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const key = new THREE.DirectionalLight(0x2d99ff, 1.2);
    key.position.set(4, 6, 8);
    scene.add(key);

    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const grid = new THREE.GridHelper(18, 28, 0x2d99ff, 0x1e293b);
    grid.position.y = -1.75;
    scene.add(grid);

    const radius = Math.max(3.6, items.length * 0.48);
    const loader = new THREE.TextureLoader();
    const texturesToDispose: THREE.Texture[] = [];
    const clickableCards: THREE.Object3D[] = [];
    const cardPositions: THREE.Vector3[] = [];

    items.forEach((item, idx) => {
      const angle = (idx / items.length) * Math.PI * 2;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      const y = Math.sin(idx * 1.4) * 0.28;
      cardPositions.push(new THREE.Vector3(x, y, z));

      const cardGroup = new THREE.Group();
      cardGroup.position.set(x, y, z);
      cardGroup.rotation.y = angle;

      const accentColor = new THREE.Color(CATEGORY_HEX[item.category] || '#2d99ff');

      // Backing frame
      const frameGeo = new THREE.BoxGeometry(2.35, 1.6, 0.12);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x161b26,
        metalness: 0.5,
        roughness: 0.35,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.userData.itemIndex = idx;
      cardGroup.add(frame);
      clickableCards.push(frame);

      // Glowing wireframe outline
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(frameGeo),
        new THREE.LineBasicMaterial({ color: accentColor })
      );
      cardGroup.add(edges);

      // Front face (real photo/certificate if provided, else procedural pixel certificate)
      const fallbackTex = buildFallbackCertificateTexture(item);
      texturesToDispose.push(fallbackTex);

      const faceMat = new THREE.MeshBasicMaterial({ map: fallbackTex });
      if (item.imageUrl) {
        loader.load(
          item.imageUrl,
          (loadedTex) => {
            loadedTex.colorSpace = THREE.SRGBColorSpace;
            texturesToDispose.push(loadedTex);
            faceMat.map = loadedTex;
            faceMat.needsUpdate = true;
          },
          undefined,
          () => {
            // Keep procedural fallback if image isn't in /public yet
          }
        );
      }

      const face = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.46), faceMat);
      face.position.z = 0.07;
      face.userData.itemIndex = idx;
      cardGroup.add(face);
      clickableCards.push(face);

      ringGroup.add(cardGroup);
    });

    // Interconnecting glowing mesh filaments between cards
    const meshPoints: THREE.Vector3[] = [];
    for (let i = 0; i < cardPositions.length; i++) {
      const next = (i + 1) % cardPositions.length;
      const skip = (i + 2) % cardPositions.length;
      meshPoints.push(cardPositions[i], cardPositions[next]);
      meshPoints.push(cardPositions[i], cardPositions[skip]);
    }
    const meshLines = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(meshPoints),
      new THREE.LineBasicMaterial({ color: 0x2d99ff, transparent: true, opacity: 0.28 })
    );
    ringGroup.add(meshLines);

    // Drag + Raycast click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      dragDist += Math.abs(dx);
      prevX = e.clientX;
      targetAngleRef.current += dx * 0.008;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      if (dragDist < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableCards, false);
        if (hits.length > 0 && typeof hits[0].object.userData.itemIndex === 'number') {
          focusItem(hits[0].object.userData.itemIndex);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (autoSpinRef.current && !isDragging) {
        targetAngleRef.current -= 0.003;
      }
      ringGroup.rotation.y += (targetAngleRef.current - ringGroup.rotation.y) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      texturesToDispose.forEach((t) => t.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [items]);

  const activeItem = items[activeIndex] || items[0];

  return (
    <PixelatedContainer>
      <div className="p-4 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2 border-b-2 border-pixel-blue pb-3 text-[10px] sm:text-xs">
          <span className="text-pixel-green">
            CLICK ANY 3D PLAQUE OR DRAG TO EXPLORE ({activeIndex + 1}/{items.length})
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => focusItem(activeIndex - 1)}
              className="px-2.5 py-1.5 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-yellow"
            >
              &lt; Prev
            </button>
            <button
              onClick={() => setAutoSpin((v) => !v)}
              className="px-2.5 py-1.5 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-green"
            >
              {autoSpin ? 'Pause' : 'Orbit'}
            </button>
            <button
              onClick={() => focusItem(activeIndex + 1)}
              className="px-2.5 py-1.5 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-yellow"
            >
              Next &gt;
            </button>
          </div>
        </div>

        <div
          ref={mountRef}
          className="w-full h-[340px] sm:h-[420px] cursor-grab active:cursor-grabbing touch-none border-2 border-pixel-bg"
        />

        {activeItem && (
          <div className="bg-black/50 border-2 border-pixel-blue/60 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[10px]">
                <span
                  className="px-2 py-0.5 text-pixel-bg font-bold"
                  style={{ backgroundColor: CATEGORY_HEX[activeItem.category] }}
                >
                  {activeItem.category}
                </span>
                <span className="text-gray-400">{activeItem.date}</span>
              </div>
              <h3 className="text-sm text-pixel-yellow">{activeItem.title}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{activeItem.description}</p>
            </div>
            {activeItem.url && (
              <a
                href={activeItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs px-4 py-2 border-2 border-pixel-border bg-pixel-pink text-white hover:bg-pixel-yellow hover:text-pixel-bg transition-colors"
              >
                {activeItem.category === 'Certification' ? 'View Certificate' : 'View Proof'}
              </a>
            )}
          </div>
        )}
      </div>
    </PixelatedContainer>
  );
};

export default Achievements3DMesh;
