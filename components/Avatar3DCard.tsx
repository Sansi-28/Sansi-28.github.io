import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type AvatarMode = 'card' | 'voxel';

function createBackStatsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0e131f';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle grid
    ctx.strokeStyle = 'rgba(45, 153, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 512; i += 24) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    // Outer frame
    ctx.strokeStyle = '#ffc800';
    ctx.lineWidth = 10;
    ctx.strokeRect(16, 16, 480, 480);

    // Header badge
    ctx.fillStyle = '#ff4b91';
    ctx.fillRect(36, 36, 440, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PLAYER CARD // SANSI-28', 256, 65);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#23d18b';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('SANTOSH SINGH', 42, 126);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '15px monospace';
    ctx.fillText('B.Tech CSE · NIT Manipur (8.03)', 42, 154);

    // Stat rows
    const stats = [
      { label: 'FULL-STACK', val: 95, color: '#23d18b' },
      { label: 'DSA / ICPC', val: 92, color: '#2d99ff' },
      { label: 'AI / LLMs', val: 84, color: '#ff4b91' },
      { label: '3D / WebAR', val: 78, color: '#ffc800' },
    ];

    stats.forEach((s, idx) => {
      const y = 198 + idx * 46;
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(s.label, 42, y);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(168, y - 14, 296, 16);
      ctx.fillStyle = s.color;
      ctx.fillRect(168, y - 14, (296 * s.val) / 100, 16);
    });

    // Badges footer
    ctx.fillStyle = '#ffc800';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('★ ICPC 2026 Regionalist', 42, 404);
    ctx.fillText('★ Fenomenon 2026 Winner (1st)', 42, 430);
    ctx.fillStyle = '#2d99ff';
    ctx.fillText('★ SIH 2025 Top 6 | LC 1970 | CF 1442', 42, 456);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const Avatar3DCard: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<AvatarMode>('card');
  const [flipped, setFlipped] = useState(false);

  const flippedRef = useRef(flipped);
  useEffect(() => {
    flippedRef.current = flipped;
  }, [flipped]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.95));
    const key = new THREE.DirectionalLight(0x2d99ff, 1.3);
    key.position.set(3, 4, 5);
    scene.add(key);

    const rim = new THREE.PointLight(0xff4b91, 1.6, 12);
    rim.position.set(-3, -2, 3);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const texturesToDispose: THREE.Texture[] = [];
    let voxelMesh: THREE.InstancedMesh | null = null;
    let voxelBaseData: { x: number; y: number; depth: number; phase: number }[] = [];
    let isDisposed = false;

    // Orbiting pixel sparks
    const sparkCount = 24;
    const sparks: { mesh: THREE.Mesh; radius: number; speed: number; angle: number; y: number }[] = [];
    const sparkColors = [0x2d99ff, 0xff4b91, 0x23d18b, 0xffc800];
    for (let i = 0; i < sparkCount; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.08, 0.08),
        new THREE.MeshBasicMaterial({ color: sparkColors[i % sparkColors.length] })
      );
      const radius = 1.9 + Math.random() * 0.65;
      const angle = (i / sparkCount) * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.4;
      sparks.push({ mesh: m, radius, speed: 0.35 + Math.random() * 0.4, angle, y });
      scene.add(m);
    }

    if (mode === 'card') {
      // Thick beveled metallic card body
      const cardBody = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 2.5, 0.14),
        new THREE.MeshStandardMaterial({
          color: 0x161b26,
          metalness: 0.7,
          roughness: 0.25,
        })
      );
      root.add(cardBody);

      // Glowing blue primary rim
      const blueRim = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(2.56, 2.56, 0.18)),
        new THREE.LineBasicMaterial({ color: 0x2d99ff })
      );
      root.add(blueRim);

      // True 3D parallax offset frames (yellow front-left & pink back-right)
      const yellowFrame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(2.52, 2.52, 0.02)),
        new THREE.LineBasicMaterial({ color: 0xffc800 })
      );
      yellowFrame.position.set(-0.18, 0.18, -0.22);
      root.add(yellowFrame);

      const pinkFrame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(2.52, 2.52, 0.02)),
        new THREE.LineBasicMaterial({ color: 0xff4b91 })
      );
      pinkFrame.position.set(0.18, -0.18, -0.38);
      root.add(pinkFrame);

      // Front face: /me.png
      const frontTex = new THREE.TextureLoader().load('/me.png');
      frontTex.colorSpace = THREE.SRGBColorSpace;
      texturesToDispose.push(frontTex);

      const frontFace = new THREE.Mesh(
        new THREE.PlaneGeometry(2.36, 2.36),
        new THREE.MeshBasicMaterial({ map: frontTex })
      );
      frontFace.position.z = 0.078;
      root.add(frontFace);

      // Back face: RPG Player Stats card
      const backTex = createBackStatsTexture();
      texturesToDispose.push(backTex);

      const backFace = new THREE.Mesh(
        new THREE.PlaneGeometry(2.36, 2.36),
        new THREE.MeshBasicMaterial({ map: backTex })
      );
      backFace.position.z = -0.078;
      backFace.rotation.y = Math.PI;
      root.add(backFace);
    } else {
      // Voxel Mode: sample /me.png into 36x36 depth-extruded 3D cubes
      const gridSize = 36;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = '/me.png';
      img.onload = () => {
        if (isDisposed) return;
        const off = document.createElement('canvas');
        off.width = gridSize;
        off.height = gridSize;
        const ctx = off.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, gridSize, gridSize);
        const { data } = ctx.getImageData(0, 0, gridSize, gridSize);

        const count = gridSize * gridSize;
        const step = 2.55 / gridSize;
        const boxGeo = new THREE.BoxGeometry(step * 0.92, step * 0.92, step * 2.2);
        const boxMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.25 });

        voxelMesh = new THREE.InstancedMesh(boxGeo, boxMat, count);
        const dummy = new THREE.Object3D();
        const color = new THREE.Color();
        voxelBaseData = [];

        let idx = 0;
        for (let row = 0; row < gridSize; row++) {
          for (let col = 0; col < gridSize; col++) {
            const p = (row * gridSize + col) * 4;
            const r = data[p] / 255;
            const g = data[p + 1] / 255;
            const b = data[p + 2] / 255;
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;

            const x = (col - gridSize / 2 + 0.5) * step;
            const y = -(row - gridSize / 2 + 0.5) * step;
            const depth = (lum - 0.5) * 0.65;

            dummy.position.set(x, y, depth);
            dummy.scale.set(1, 1, 0.5 + lum * 1.4);
            dummy.updateMatrix();

            voxelMesh.setMatrixAt(idx, dummy.matrix);
            color.setRGB(r, g, b);
            voxelMesh.setColorAt(idx, color);

            voxelBaseData.push({ x, y, depth, phase: (row + col) * 0.18 });
            idx++;
          }
        }
        voxelMesh.instanceMatrix.needsUpdate = true;
        if (voxelMesh.instanceColor) voxelMesh.instanceColor.needsUpdate = true;
        root.add(voxelMesh);
      };
    }

    // Hover parallax + drag rotation + click-to-flip
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;
    const hoverTilt = { x: 0, y: 0 };
    const manualRot = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDist += Math.hypot(dx, dy);
        prevX = e.clientX;
        prevY = e.clientY;
        manualRot.y += dx * 0.012;
        manualRot.x = Math.max(-0.9, Math.min(0.9, manualRot.x + dy * 0.01));
      } else {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        hoverTilt.y = nx * 0.32;
        hoverTilt.x = ny * 0.25;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      if (dragDist < 6 && mode === 'card') {
        setFlipped((f) => !f);
      }
    };

    const onPointerLeave = () => {
      hoverTilt.x = 0;
      hoverTilt.y = 0;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const dummy = new THREE.Object3D();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const flipTarget = mode === 'card' && flippedRef.current ? Math.PI : 0;
      const targetY = flipTarget + manualRot.y + hoverTilt.y + Math.sin(t * 0.9) * 0.08;
      const targetX = manualRot.x + hoverTilt.x + Math.cos(t * 0.7) * 0.05;

      root.rotation.y += (targetY - root.rotation.y) * 0.09;
      root.rotation.x += (targetX - root.rotation.x) * 0.09;
      root.position.y = Math.sin(t * 1.8) * 0.08;

      // Subtle living depth wave in Voxel mode
      if (voxelMesh && voxelBaseData.length > 0) {
        for (let i = 0; i < voxelBaseData.length; i++) {
          const v = voxelBaseData[i];
          const wave = Math.sin(t * 2.4 + v.phase) * 0.05;
          dummy.position.set(v.x, v.y, v.depth + wave);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          voxelMesh.setMatrixAt(i, dummy.matrix);
        }
        voxelMesh.instanceMatrix.needsUpdate = true;
      }

      // Orbiting pixel sparks
      sparks.forEach((s) => {
        const a = s.angle + t * s.speed;
        s.mesh.position.set(Math.cos(a) * s.radius, s.y + Math.sin(t * 2 + s.angle) * 0.15, Math.sin(a) * s.radius);
        s.mesh.rotation.x = t * 1.5;
        s.mesh.rotation.y = t * 1.8;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      texturesToDispose.forEach((tex) => tex.dispose());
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
  }, [mode]);

  return (
    <div className="flex flex-col items-center space-y-3 w-full">
      <div
        ref={mountRef}
        className="w-72 h-72 sm:w-80 sm:h-80 cursor-grab active:cursor-grabbing touch-none"
      />
      <div className="flex items-center gap-2 text-[10px]">
        <button
          onClick={() => {
            setMode('card');
            setFlipped((f) => (mode === 'card' ? !f : false));
          }}
          className={`px-3 py-1.5 border-2 border-pixel-border transition-colors ${
            mode === 'card'
              ? 'bg-pixel-yellow text-pixel-bg'
              : 'bg-pixel-bg text-white hover:border-pixel-pink'
          }`}
        >
          {mode === 'card' ? (flipped ? 'Show Photo' : 'Flip Stats') : 'Holo Card'}
        </button>
        <button
          onClick={() => setMode('voxel')}
          className={`px-3 py-1.5 border-2 border-pixel-border transition-colors ${
            mode === 'voxel'
              ? 'bg-pixel-yellow text-pixel-bg'
              : 'bg-pixel-bg text-white hover:border-pixel-green'
          }`}
        >
          3D Voxels
        </button>
      </div>
      <p className="text-[9px] text-gray-400">
        {mode === 'card' ? 'Drag to rotate · Click card to flip' : 'Drag to rotate 3D voxel portrait'}
      </p>
    </div>
  );
};

export default Avatar3DCard;
