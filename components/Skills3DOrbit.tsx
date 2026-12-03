import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import PixelatedContainer from './PixelatedContainer';
import { PROJECTS } from '../constants';
import type { Skill, Project } from '../types';

type DomainFilter = 'All' | 'Backend' | 'Frontend' | 'AI / ML' | 'Core & DevOps';

interface SkillMeta {
  domain: Exclude<DomainFilter, 'All'>;
  glyph: string;
  summary: string;
}

const DOMAIN_META: Record<string, SkillMeta> = {
  Java: { domain: 'Backend', glyph: 'JV', summary: 'Primary language for microservices, DSA, and KidCode core.' },
  'Spring Boot': { domain: 'Backend', glyph: 'SB', summary: 'Production REST APIs, Security, WebSocket/STOMP & JPA backends.' },
  'React.js': { domain: 'Frontend', glyph: 'RE', summary: 'Component-driven SPAs, dashboards, and real-time client UIs.' },
  'RESTful APIs': { domain: 'Backend', glyph: 'API', summary: 'Stateless API architecture with JWT auth and clean schemas.' },
  'DSA & System Design': { domain: 'Core & DevOps', glyph: 'DSA', summary: '800+ problems solved, ICPC 2026 Regionalist, scalable design.' },
  'Git & Linux': { domain: 'Core & DevOps', glyph: 'GIT', summary: 'Structured PR workflows, open-source maintenance, and CLI tooling.' },
  TypeScript: { domain: 'Frontend', glyph: 'TS', summary: 'Type-safe frontends for PowerGuard, HAR, and this portfolio.' },
  JavaScript: { domain: 'Frontend', glyph: 'JS', summary: 'Interactive browser apps, WebRTC, and WebAR experiences.' },
  Python: { domain: 'AI / ML', glyph: 'PY', summary: 'LLM/RAG microservices, Flask backends, and ML pipelines.' },
  'C / C++': { domain: 'Core & DevOps', glyph: 'C++', summary: 'Low-level fundamentals and competitive programming.' },
  'Next.js': { domain: 'Frontend', glyph: 'NX', summary: 'High-performance React framework used in PowerGuard.' },
  'Redux & Tailwind': { domain: 'Frontend', glyph: 'TW', summary: 'Predictable global state management and utility-first styling.' },
  Microservices: { domain: 'Backend', glyph: 'MS', summary: 'Decoupled Spring Boot & Python services communicating over REST.' },
  'Hibernate / JPA': { domain: 'Backend', glyph: 'JPA', summary: 'ACID-compliant ORM & double-entry escrow ledger modeling.' },
  'PostgreSQL & MySQL': { domain: 'Backend', glyph: 'SQL', summary: 'Relational schema design, indexing, and transactional integrity.' },
  MongoDB: { domain: 'Backend', glyph: 'MDB', summary: 'Document-oriented storage for flexible application data.' },
  'WebSockets & WebRTC': { domain: 'Backend', glyph: 'RTC', summary: 'Real-time chat signaling (STOMP) and P2P video rooms.' },
  'Docker & CI/CD': { domain: 'Core & DevOps', glyph: 'DOC', summary: 'Containerized builds and automated GitHub Actions pipelines.' },
  'LLMs & RAG': { domain: 'AI / ML', glyph: 'RAG', summary: 'Automated natural-language anomaly insights from grid logs.' },
  'LangChain & Vector DBs': { domain: 'AI / ML', glyph: 'VEC', summary: 'Semantic retrieval pipelines grounding LLM responses.' },
  'Three.js': { domain: 'Frontend', glyph: '3D', summary: 'Interactive WebGL scenes, AR overlays, and 3D visualizations.' },
  'AR.js & OpenCV': { domain: 'AI / ML', glyph: 'AR', summary: 'Marker-based WebAR indoor navigation in GPS-blind buildings.' },
  'NumPy & pandas': { domain: 'AI / ML', glyph: 'NP', summary: 'Time-series windowing and numerical feature engineering.' },
  'scikit-learn': { domain: 'AI / ML', glyph: 'ML', summary: 'Real-time human activity classification from IMU sensors.' },
};

const LEVEL_PERCENT: Record<Skill['level'], number> = {
  Expert: 95,
  Intermediate: 72,
  Beginner: 45,
};

function getSkillMeta(name: string): SkillMeta {
  return (
    DOMAIN_META[name] || {
      domain: 'Core & DevOps',
      glyph: name.slice(0, 2).toUpperCase(),
      summary: 'Applied across full-stack engineering and experimental builds.',
    }
  );
}

function getMatchingProjects(skillName: string): Project[] {
  const tokens = skillName
    .toLowerCase()
    .split(/[\s&/,]+/)
    .filter((t) => t.length >= 2 && t !== 'js');

  return PROJECTS.filter((project) => {
    const haystack = `${project.title} ${project.description} ${project.tags.join(' ')}`.toLowerCase();
    return tokens.some((token) => haystack.includes(token));
  });
}

function createChipFaceTexture(skill: Skill, meta: SkillMeta): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Silicon dark PCB background
    ctx.fillStyle = '#0e131f';
    ctx.fillRect(0, 0, 384, 240);

    // Subtle PCB circuit traces
    ctx.strokeStyle = 'rgba(45, 153, 255, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, 40);
    ctx.lineTo(120, 40);
    ctx.lineTo(145, 65);
    ctx.moveTo(360, 195);
    ctx.lineTo(250, 195);
    ctx.lineTo(225, 170);
    ctx.stroke();

    // Glowing chip border
    ctx.strokeStyle = skill.color;
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, 364, 220);

    // Top-left glyph badge
    ctx.fillStyle = skill.color;
    ctx.fillRect(24, 24, 72, 46);
    ctx.fillStyle = '#0b0d13';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(meta.glyph, 60, 55);

    // Top-right tier tag
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(meta.domain.toUpperCase(), 356, 44);
    ctx.fillStyle = skill.color;
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`● ${skill.level.toUpperCase()}`, 356, 66);

    // Skill title (centered, auto-wrapped)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 25px monospace';
    const words = skill.name.split(' ');
    let line = '';
    let y = 128;
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 330) {
        ctx.fillText(line, 26, y);
        line = word;
        y += 32;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 26, y);

    // Bottom proficiency meter bar
    const pct = LEVEL_PERCENT[skill.level];
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(26, 196, 332, 14);
    ctx.fillStyle = skill.color;
    ctx.fillRect(26, 196, (332 * pct) / 100, 14);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface Skills3DOrbitProps {
  skills: Skill[];
}

const Skills3DOrbit: React.FC<Skills3DOrbitProps> = ({ skills }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const [domainFilter, setDomainFilter] = useState<DomainFilter>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill>(skills[0]);
  const [autoSpin, setAutoSpin] = useState(true);

  const filterRef = useRef<DomainFilter>(domainFilter);
  const selectedRef = useRef<string>(skills[0].name);
  const autoSpinRef = useRef(autoSpin);
  const targetRotRef = useRef({ x: 0.2, y: 0 });
  const zoomRef = useRef(9.4);

  useEffect(() => {
    filterRef.current = domainFilter;
  }, [domainFilter]);

  useEffect(() => {
    selectedRef.current = selectedSkill.name;
  }, [selectedSkill]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || skills.length === 0) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0d13);
    scene.fog = new THREE.FogExp2(0x0b0d13, 0.042);

    const camera = new THREE.PerspectiveCamera(
      44,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.5, zoomRef.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0x88ccff, 0x161622, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Subtle grounded cyber grid
    const grid = new THREE.GridHelper(20, 30, 0x2d99ff, 0x1e293b);
    grid.position.y = -4.2;
    scene.add(grid);

    // Inner wireframe tech core
    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 1),
      new THREE.MeshBasicMaterial({ color: 0x2d99ff, wireframe: true, transparent: true, opacity: 0.16 })
    );
    globeGroup.add(coreWire);

    const texturesToDispose: THREE.Texture[] = [];
    const clickableMeshes: THREE.Object3D[] = [];

    interface ChipNode {
      skill: Skill;
      meta: SkillMeta;
      group: THREE.Group;
      pos: THREE.Vector3;
      faceMat: THREE.MeshBasicMaterial;
      edgeMat: THREE.LineBasicMaterial;
    }

    const chipNodes: ChipNode[] = [];
    const sphereRadius = 4.1;

    // Distribute 3D skill chips evenly on a Fibonacci sphere
    skills.forEach((skill, i) => {
      const meta = getSkillMeta(skill.name);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / skills.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const pos = new THREE.Vector3(
        sphereRadius * Math.sin(phi) * Math.cos(theta),
        sphereRadius * Math.cos(phi) * 0.82,
        sphereRadius * Math.sin(phi) * Math.sin(theta)
      );

      const chipGroup = new THREE.Group();
      chipGroup.position.copy(pos);
      chipGroup.lookAt(pos.clone().multiplyScalar(2));

      // Metallic chip casing
      const bodyGeo = new THREE.BoxGeometry(1.55, 0.96, 0.12);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x141a26,
        metalness: 0.65,
        roughness: 0.3,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.userData.skillName = skill.name;
      chipGroup.add(body);
      clickableMeshes.push(body);

      // Gold IC pins along top & bottom edges
      const pinMat = new THREE.MeshStandardMaterial({ color: 0xffc800, metalness: 0.8, roughness: 0.25 });
      for (let p = -2; p <= 2; p++) {
        const pinTop = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), pinMat);
        pinTop.position.set(p * 0.28, 0.52, 0);
        const pinBot = pinTop.clone();
        pinBot.position.y = -0.52;
        chipGroup.add(pinTop, pinBot);
      }

      // Glowing neon outline
      const edgeMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(skill.color),
        transparent: true,
        opacity: 0.9,
      });
      chipGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeo), edgeMat));

      // Textured front & back faces
      const faceTex = createChipFaceTexture(skill, meta);
      texturesToDispose.push(faceTex);
      const faceMat = new THREE.MeshBasicMaterial({
        map: faceTex,
        transparent: true,
        opacity: 1,
      });

      const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 0.88), faceMat);
      frontFace.position.z = 0.066;
      frontFace.userData.skillName = skill.name;
      chipGroup.add(frontFace);
      clickableMeshes.push(frontFace);

      const backFace = frontFace.clone();
      backFace.position.z = -0.066;
      backFace.rotation.y = Math.PI;
      backFace.userData.skillName = skill.name;
      chipGroup.add(backFace);
      clickableMeshes.push(backFace);

      globeGroup.add(chipGroup);
      chipNodes.push({ skill, meta, group: chipGroup, pos, faceMat, edgeMat });
    });

    // Pointer drag + raycast click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;

    const getHitSkill = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      return hits.length > 0 ? (hits[0].object.userData.skillName as string) : null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDist += Math.hypot(dx, dy);
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotRef.current.y += dx * 0.008;
        targetRotRef.current.x = Math.max(-0.85, Math.min(0.85, targetRotRef.current.x + dy * 0.006));
      } else {
        renderer.domElement.style.cursor = getHitSkill(e.clientX, e.clientY) ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      if (dragDist < 6) {
        const hitName = getHitSkill(e.clientX, e.clientY);
        if (hitName) {
          const found = skills.find((s) => s.name === hitName);
          if (found) {
            setSelectedSkill(found);
            setAutoSpin(false);
          }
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

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (autoSpinRef.current && !isDragging) {
        targetRotRef.current.y += 0.003;
      }

      globeGroup.rotation.y += (targetRotRef.current.y - globeGroup.rotation.y) * 0.08;
      globeGroup.rotation.x += (targetRotRef.current.x - globeGroup.rotation.x) * 0.08;
      coreWire.rotation.y = -t * 0.25;

      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;
      camera.lookAt(0, 0, 0);

      // Update chip highlights & domain filtering
      const activeDomain = filterRef.current;
      chipNodes.forEach((node) => {
        const isSelected = node.skill.name === selectedRef.current;
        const matchesDomain = activeDomain === 'All' || node.meta.domain === activeDomain;
        const targetScale = isSelected ? 1.28 : matchesDomain ? 1.0 : 0.72;
        node.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        node.faceMat.opacity = matchesDomain || isSelected ? 1.0 : 0.18;
        node.edgeMat.opacity = isSelected ? 1.0 : matchesDomain ? 0.85 : 0.15;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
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
  }, [skills]);

  const activeMeta = getSkillMeta(selectedSkill.name);
  const relatedProjects = getMatchingProjects(selectedSkill.name);

  return (
    <PixelatedContainer>
      <div className="p-4 space-y-4">
        {/* Domain Filter + Controls */}
        <div className="flex flex-wrap justify-between items-center gap-3 border-b-2 border-pixel-blue pb-3 text-[10px] sm:text-xs">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Backend', 'Frontend', 'AI / ML', 'Core & DevOps'] as DomainFilter[]).map(
              (domain) => (
                <button
                  key={domain}
                  onClick={() => setDomainFilter(domain)}
                  className={`px-2.5 py-1.5 border-2 border-pixel-border transition-colors ${
                    domainFilter === domain
                      ? 'bg-pixel-yellow text-pixel-bg'
                      : 'bg-pixel-bg text-white hover:border-pixel-pink'
                  }`}
                >
                  {domain}
                </button>
              )
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setAutoSpin((v) => !v)}
              className="px-2.5 py-1.5 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-green"
            >
              {autoSpin ? 'Pause' : 'Orbit'}
            </button>
            <button
              onClick={() => (zoomRef.current = Math.max(6.2, zoomRef.current - 1))}
              className="px-2.5 py-1.5 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-blue"
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              onClick={() => (zoomRef.current = Math.min(13.5, zoomRef.current + 1))}
              className="px-2.5 py-1.5 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-blue"
              aria-label="Zoom out"
            >
              -
            </button>
          </div>
        </div>

        {/* 3D Canvas */}
        <div
          ref={mountRef}
          className="w-full h-[380px] sm:h-[460px] cursor-grab active:cursor-grabbing touch-none border-2 border-pixel-bg"
        />

        {/* Selected Chip Inspector */}
        <div className="bg-black/50 border-2 border-pixel-blue/60 p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2 py-0.5 text-[10px] font-bold text-pixel-bg"
                style={{ backgroundColor: selectedSkill.color }}
              >
                {selectedSkill.level}
              </span>
              <span className="text-[10px] text-pixel-blue uppercase">{activeMeta.domain}</span>
              <h3 className="text-sm text-pixel-yellow">{selectedSkill.name}</h3>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">{activeMeta.summary}</p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {relatedProjects.length > 0 ? (
              relatedProjects.map((proj) => (
                <a
                  key={proj.title}
                  href="#projects"
                  className="text-[10px] px-3 py-2 border-2 border-pixel-green text-pixel-green hover:bg-pixel-green hover:text-pixel-bg transition-colors"
                >
                  Used in: {proj.title}
                </a>
              ))
            ) : (
              <span className="text-[10px] text-gray-400 border border-gray-600 px-3 py-2">
                Click any 3D chip to trace domain links
              </span>
            )}
          </div>
        </div>
      </div>
    </PixelatedContainer>
  );
};

export default Skills3DOrbit;
