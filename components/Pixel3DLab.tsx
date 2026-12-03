import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import Section from './Section';
import PixelatedContainer from './PixelatedContainer';
import { loadNormalizedModel } from '../utils/loadModel';

type SystemKey = 'skillverse' | 'powerguard' | 'arnav' | 'kidcode' | 'har';

interface ArchNodeMeta {
  id: string;
  label: string;
  role: string;
  tech: string;
  details: string;
  color: number;
  hex: string;
}

interface SystemConfig {
  title: string;
  tabLabel: string;
  tagline: string;
  actionLabel: string;
  codeUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  nodes: ArchNodeMeta[];
}

const SYSTEMS: Record<SystemKey, SystemConfig> = {
  skillverse: {
    title: 'SkillVerse Network',
    tabLabel: 'SkillVerse',
    tagline: 'Microservices + ACID Escrow Ledger + WebRTC Signaling',
    actionLabel: 'Simulate Escrow Tx',
    codeUrl: 'https://github.com/Sansi-28/SkillVerse-Network',
    liveUrl: 'https://skillverse.santosh-singh.me/',
    liveLabel: 'Live Demo',
    nodes: [
      {
        id: 'client',
        label: 'React + Redux UI',
        role: 'Frontend Client',
        tech: 'React, Redux, Tailwind CSS',
        details: 'Responsive marketplace UI with real-time chat panels, video rooms, and token wallet state.',
        color: 0x2d99ff,
        hex: '#2d99ff',
      },
      {
        id: 'gateway',
        label: 'Spring Security',
        role: 'Stateless Auth & API Gateway',
        tech: 'Spring Boot, JWT, RBAC',
        details: 'Enforces stateless JWT authentication and fine-grained role access across REST & STOMP endpoints.',
        color: 0xff4b91,
        hex: '#ff4b91',
      },
      {
        id: 'escrow',
        label: 'Escrow Engine',
        role: 'Double-Entry Token Ledger',
        tech: 'Hibernate/JPA, ACID SQL',
        details: 'Paired debit/credit transactions guaranteeing atomic escrow locks and releases on session completion.',
        color: 0xffc800,
        hex: '#ffc800',
      },
      {
        id: 'postgres',
        label: 'PostgreSQL DB',
        role: 'Relational Persistence',
        tech: 'PostgreSQL, Indexed Ledgers',
        details: 'Stores users, skill listings, schedules, and ACID-compliant double-entry transaction records.',
        color: 0x23d18b,
        hex: '#23d18b',
      },
      {
        id: 'webrtc',
        label: 'WebRTC + STOMP',
        role: 'Realtime Signaling Bus',
        tech: 'WebSockets, STOMP, WebRTC',
        details: 'Handles low-latency peer-to-peer video room signaling and live bi-directional messaging.',
        color: 0xa855f7,
        hex: '#a855f7',
      },
    ],
  },
  powerguard: {
    title: 'PowerGuard (MSPDCL)',
    tabLabel: 'PowerGuard',
    tagline: 'Geospatial Grid Telemetry + Python LLM/RAG Anomaly Engine',
    actionLabel: 'Trigger Anomaly',
    codeUrl: 'https://github.com/Sansi-28/bizzli',
    nodes: [
      {
        id: 'grid',
        label: 'MSPDCL Grid Map',
        role: 'Geospatial Telemetry Layer',
        tech: 'React-Leaflet, TypeScript',
        details: 'Interactive substation map tracking live consumer load, outage zones, and risk distribution.',
        color: 0x23d18b,
        hex: '#23d18b',
      },
      {
        id: 'backend',
        label: 'Spring Boot API',
        role: 'Telemetry Ingestion Core',
        tech: 'Spring Boot, REST Pipelines',
        details: 'Scalable backend ingesting high-volume consumer telemetry and routing anomaly flags.',
        color: 0x2d99ff,
        hex: '#2d99ff',
      },
      {
        id: 'db',
        label: 'PostgreSQL',
        role: 'Consumer & Log Store',
        tech: 'PostgreSQL',
        details: 'Persists structured consumer records, historical load telemetry, and audit logs.',
        color: 0x38bdf8,
        hex: '#38bdf8',
      },
      {
        id: 'rag',
        label: 'LLM + RAG Service',
        role: 'Python AI Microservice',
        tech: 'Python, LLMs, LangChain',
        details: 'Synthesizes automated natural-language root-cause insights from complex anomaly logs.',
        color: 0xff4b91,
        hex: '#ff4b91',
      },
      {
        id: 'vector',
        label: 'Vector DB',
        role: 'Semantic Retrieval Index',
        tech: 'Embeddings, Vector Search',
        details: 'Retrieves historical fault patterns and grid manuals to ground LLM anomaly explanations.',
        color: 0xffc800,
        hex: '#ffc800',
      },
    ],
  },
  arnav: {
    title: 'AR Indoor Navigation',
    tabLabel: 'AR Nav 3D',
    tagline: "Live Dijkstra's Algorithm on a 3D Weighted Indoor Graph",
    actionLabel: 'Compute New Route',
    codeUrl: 'https://github.com/Sansi-28/ARNav',
    liveUrl:
      'https://www.linkedin.com/posts/santosh-singh-954a80260_hackathon-ar-ai-activity-7301204637313863680-7sn1',
    liveLabel: 'Hackathon Report',
    nodes: [
      {
        id: 'lobby',
        label: 'W0: Lobby',
        role: 'CV Marker Entry Waypoint',
        tech: 'OpenCV Marker Detection',
        details: 'Camera scans physical QR/ArUco marker to anchor user pose in GPS-blind indoor space.',
        color: 0x23d18b,
        hex: '#23d18b',
      },
      {
        id: 'atrium',
        label: 'W1: Atrium',
        role: 'Central Graph Junction',
        tech: 'Weighted Graph Node',
        details: 'High-degree corridor hub connecting labs, stairs, and seminar halls with edge weights.',
        color: 0x2d99ff,
        hex: '#2d99ff',
      },
      {
        id: 'ai_lab',
        label: 'W2: AI Lab',
        role: 'Destination Waypoint',
        tech: 'Three.js 3D Overlay',
        details: 'Renders floating directional arrows anchored to real-world corridor vectors.',
        color: 0xffc800,
        hex: '#ffc800',
      },
      {
        id: 'stairs',
        label: 'W3: North Wing',
        role: 'Corridor Waypoint',
        tech: 'Flask REST Graph API',
        details: 'Serves real-time shortest path coordinates computed via Dijkstra’s Algorithm.',
        color: 0xff4b91,
        hex: '#ff4b91',
      },
      {
        id: 'auditorium',
        label: 'W4: Auditorium',
        role: 'Target Hall',
        tech: 'WebAR + A-Frame',
        details: 'Click any waypoint in 3D or hit "Compute New Route" to watch Dijkstra recalculate live.',
        color: 0xa855f7,
        hex: '#a855f7',
      },
    ],
  },
  kidcode: {
    title: 'KidCode Interpreter',
    tabLabel: 'KidCode',
    tagline: 'Maven Multi-Module Event-Driven Interpreter (Web + Swing Desktop)',
    actionLabel: 'Run Cody Script',
    codeUrl: 'https://github.com/Sansi-28/KidCode',
    liveUrl: 'https://kidcode-interpreter.onrender.com/',
    liveLabel: 'Web IDE',
    nodes: [
      {
        id: 'monaco',
        label: 'Monaco Web IDE',
        role: 'kidcode-web Frontend',
        tech: 'Monaco Editor, HTML5 Canvas',
        details: 'Provides live syntax highlighting, real-time error squiggles via /api/validate, and Cody canvas rendering.',
        color: 0x2d99ff,
        hex: '#2d99ff',
      },
      {
        id: 'api',
        label: 'Spring Boot API',
        role: 'Execution & Validation Bridge',
        tech: 'POST /api/execute & /validate',
        details: 'Exposes REST endpoints that run KidCode scripts and return serialized ExecutionEvent JSON streams.',
        color: 0x23d18b,
        hex: '#23d18b',
      },
      {
        id: 'core',
        label: 'kidcode-core',
        role: 'Lexer → Parser → AST → Eval',
        tech: 'Pure Java 17+, Timeout Guard',
        details: 'Headless interpreter supporting variables, loops, functions, and infinite-loop timeout protection.',
        color: 0xff4b91,
        hex: '#ff4b91',
      },
      {
        id: 'events',
        label: 'ExecutionEvent API',
        role: 'Sealed Event Stream',
        tech: 'Move, Say, Clear, Error',
        details: 'UI-agnostic sealed event bus decoupling core evaluation from desktop, CLI, and web renderers.',
        color: 0xffc800,
        hex: '#ffc800',
      },
      {
        id: 'desktop',
        label: 'Swing & Cody UI',
        role: 'kidcode-desktop + Canvas',
        tech: 'Java Swing, CLI Runner',
        details: 'Consumes ExecutionEvents to animate Cody the turtle in real time across web and desktop.',
        color: 0xa855f7,
        hex: '#a855f7',
      },
    ],
  },
  har: {
    title: 'Human Activity Detection',
    tabLabel: 'HAD (ML)',
    tagline: 'Real-Time IMU Sensor Stream → Feature Pipeline → scikit-learn Inference',
    actionLabel: 'Simulate Motion',
    codeUrl: 'https://github.com/Sansi-28/HAR',
    liveUrl: 'https://har-mv2w.onrender.com/',
    liveLabel: 'Live App',
    nodes: [
      {
        id: 'imu',
        label: 'IMU Sensors',
        role: '3-Axis Accel & Gyro Stream',
        tech: 'Web Sensor API, Live Capture',
        details: 'Streams X/Y/Z acceleration and angular velocity vectors from mobile/browser motion sensors.',
        color: 0x23d18b,
        hex: '#23d18b',
      },
      {
        id: 'frontend',
        label: 'TS Recording UI',
        role: 'Capture & Export Frontend',
        tech: 'TypeScript, HTML5',
        details: 'Records labeled motion sessions, exports datasets, and visualizes live classification telemetry.',
        color: 0x2d99ff,
        hex: '#2d99ff',
      },
      {
        id: 'preprocess',
        label: 'NumPy / pandas',
        role: 'Windowing & Feature Prep',
        tech: 'Python, NumPy, pandas',
        details: 'Segments raw time-series streams into sliding windows and extracts statistical/frequency features.',
        color: 0xffc800,
        hex: '#ffc800',
      },
      {
        id: 'model',
        label: 'scikit-learn ML',
        role: 'Activity Classifier',
        tech: 'Python, scikit-learn',
        details: 'Evaluates extracted feature vectors in real time to classify user physical activity with low latency.',
        color: 0xff4b91,
        hex: '#ff4b91',
      },
      {
        id: 'output',
        label: 'Activity State',
        role: 'Live Inference Output',
        tech: 'Walk / Run / Sit / Climb',
        details: 'Displays predicted activity label and confidence feedback in the browser dashboard.',
        color: 0xa855f7,
        hex: '#a855f7',
      },
    ],
  },
};

const NODE_MODEL_MAP: Record<string, { file: string; size: number }> = {
  client: { file: '/models/computer.glb', size: 1.5 },
  monaco: { file: '/models/computer.glb', size: 1.5 },
  frontend: { file: '/models/computer.glb', size: 1.4 },
  gateway: { file: '/models/key.glb', size: 1.5 },
  escrow: { file: '/models/coin.glb', size: 1.3 },
  postgres: { file: '/models/database.glb', size: 1.4 },
  db: { file: '/models/database.glb', size: 1.35 },
  backend: { file: '/models/server.glb', size: 1.6 },
  api: { file: '/models/server.glb', size: 1.5 },
  core: { file: '/models/server.glb', size: 1.5 },
  webrtc: { file: '/models/satellite.glb', size: 1.5 },
  events: { file: '/models/satellite.glb', size: 1.4 },
  grid: { file: '/models/powerplant.glb', size: 2.2 },
  rag: { file: '/models/brain.glb', size: 1.4 },
  vector: { file: '/models/database.glb', size: 1.25 },
  imu: { file: '/models/phone.glb', size: 1.3 },
  model: { file: '/models/robot.glb', size: 1.6 },
  desktop: { file: '/models/turtle.glb', size: 1.3 },
};

const AR_POSITIONS: Record<string, THREE.Vector3> = {
  lobby: new THREE.Vector3(-2.6, 0.25, 1.8),
  atrium: new THREE.Vector3(-0.3, 0.25, 0.8),
  ai_lab: new THREE.Vector3(2.4, 0.25, 1.5),
  stairs: new THREE.Vector3(-1.4, 0.25, -1.7),
  auditorium: new THREE.Vector3(2.2, 0.25, -1.6),
};

const AR_EDGES: [string, string, number][] = [
  ['lobby', 'atrium', 2.5],
  ['lobby', 'stairs', 3.7],
  ['atrium', 'ai_lab', 2.8],
  ['atrium', 'stairs', 2.7],
  ['atrium', 'auditorium', 3.5],
  ['stairs', 'auditorium', 3.6],
  ['ai_lab', 'auditorium', 3.1],
];

const AR_ROUTES: [string, string][] = [
  ['lobby', 'auditorium'],
  ['lobby', 'ai_lab'],
  ['stairs', 'ai_lab'],
  ['ai_lab', 'stairs'],
];

const HAR_ACTIVITIES = [
  { name: 'WALKING', amp: 0.45, freq: 4.5, conf: '96.2%' },
  { name: 'RUNNING', amp: 0.9, freq: 9.5, conf: '98.4%' },
  { name: 'SITTING', amp: 0.12, freq: 1.8, conf: '99.1%' },
  { name: 'CLIMBING STAIRS', amp: 0.68, freq: 6.2, conf: '94.7%' },
];

function computeDijkstra(start: string, end: string): { path: string[]; cost: number } {
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const unvisited = new Set(Object.keys(AR_POSITIONS));

  unvisited.forEach((n) => {
    dist[n] = Infinity;
    prev[n] = null;
  });
  dist[start] = 0;

  while (unvisited.size > 0) {
    let curr: string | null = null;
    unvisited.forEach((n) => {
      if (curr === null || dist[n] < dist[curr]) curr = n;
    });
    if (!curr || dist[curr] === Infinity) break;
    unvisited.delete(curr);
    if (curr === end) break;

    AR_EDGES.forEach(([u, v, w]) => {
      const neighbor = u === curr ? v : v === curr ? u : null;
      if (neighbor && unvisited.has(neighbor)) {
        const alt = dist[curr!] + w;
        if (alt < dist[neighbor]) {
          dist[neighbor] = alt;
          prev[neighbor] = curr;
        }
      }
    });
  }

  const path: string[] = [];
  let step: string | null = end;
  while (step) {
    path.unshift(step);
    step = prev[step];
  }
  return { path, cost: Math.round(dist[end] * 10) / 10 };
}

function createOutlinedBox(
  w: number,
  h: number,
  d: number,
  color: number,
  opacity = 0.85
): THREE.Group {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.18,
    roughness: 0.3,
    metalness: 0.45,
    transparent: opacity < 1,
    opacity,
  });
  const mesh = new THREE.Mesh(geo, mat);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 })
  );
  g.add(mesh, edges);
  return g;
}

function createCylinderNode(r: number, h: number, color: number): THREE.Group {
  const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(r, r, h, 16);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.22,
    roughness: 0.25,
    metalness: 0.5,
  });
  const mesh = new THREE.Mesh(geo, mat);
  const ringGeo = new THREE.TorusGeometry(r * 1.03, 0.025, 6, 24);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const r1 = new THREE.Mesh(ringGeo, ringMat);
  r1.rotation.x = Math.PI / 2;
  r1.position.y = h * 0.25;
  const r2 = r1.clone();
  r2.position.y = -h * 0.25;
  g.add(mesh, r1, r2);
  return g;
}

const Pixel3DLab: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activeSystem, setActiveSystem] = useState<SystemKey>('skillverse');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('escrow');
  const [autoRotate, setAutoRotate] = useState(true);
  const [simMessage, setSimMessage] = useState<string>(
    'Click any 3D module to inspect its architecture.'
  );

  const autoRotateRef = useRef(autoRotate);
  const simTriggerRef = useRef<number>(0);
  const routeIndexRef = useRef<number>(0);
  const harStateRef = useRef<number>(0);
  const targetRotRef = useRef({ x: 0.42, y: -0.45 });
  const zoomRef = useRef(8.2);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const first = SYSTEMS[activeSystem].nodes[0];
    setSelectedNodeId(first.id);
    if (activeSystem === 'arnav') {
      const { path, cost } = computeDijkstra(AR_ROUTES[0][0], AR_ROUTES[0][1]);
      setSimMessage(`Dijkstra Path: ${path.join(' → ')} (${cost}m)`);
    } else if (activeSystem === 'har') {
      const act = HAR_ACTIVITIES[harStateRef.current % HAR_ACTIVITIES.length];
      setSimMessage(`Live Prediction: ${act.name} (confidence ${act.conf})`);
    } else if (activeSystem === 'kidcode') {
      setSimMessage('Ready: repeat 4 [ move forward 50; turn right 90 ]');
    } else {
      setSimMessage('Click any 3D module to inspect or run a live simulation.');
    }
  }, [activeSystem]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0d13);
    scene.fog = new THREE.FogExp2(0x0b0d13, 0.048);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 3.6, zoomRef.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Three-point + cyber rim lighting
    scene.add(new THREE.HemisphereLight(0x88ccff, 0x161622, 0.85));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(6, 10, 7);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x2d99ff, 2.2, 18);
    blueRim.position.set(-5, 3, -4);
    scene.add(blueRim);

    const pinkRim = new THREE.PointLight(0xff4b91, 1.8, 18);
    pinkRim.position.set(5, 2.5, 4);
    scene.add(pinkRim);

    const stage = new THREE.Group();
    scene.add(stage);

    const grid = new THREE.GridHelper(16, 24, 0x2d99ff, 0x1e293b);
    grid.position.y = -0.6;
    stage.add(grid);

    const starCount = 120;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 16;
      starPos[i * 3 + 1] = Math.random() * 6 + 0.2;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    stage.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0x2d99ff, size: 0.06, transparent: true, opacity: 0.65 })
      )
    );

    const nodeAnchors: Record<string, THREE.Object3D> = {};
    const clickableMeshes: THREE.Object3D[] = [];
    let isDisposed = false;
    const registerNode = (id: string, fallbackObj: THREE.Object3D, labelYOffset = 1.05) => {
      const anchor = new THREE.Object3D();
      anchor.position.set(0, labelYOffset, 0);
      fallbackObj.add(anchor);
      nodeAnchors[id] = anchor;

      const tagClickable = (root: THREE.Object3D) => {
        root.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.userData.nodeId = id;
            clickableMeshes.push(child);
          }
        });
      };

      tagClickable(fallbackObj);

      const spec = NODE_MODEL_MAP[id];
      if (spec) {
        loadNormalizedModel(spec.file, spec.size)
          .then((glbModel) => {
            if (isDisposed) return;
            fallbackObj.children.forEach((child) => {
              if (child !== anchor) child.visible = false;
            });
            fallbackObj.add(glbModel);
            tagClickable(glbModel);
          })
          .catch(() => {
            // File not downloaded yet — keep procedural neon mesh
          });
      }
    };

    const packets: {
      mesh: THREE.Mesh;
      from: THREE.Vector3;
      to: THREE.Vector3;
      speed: number;
      phase: number;
    }[] = [];

    const connectNodes = (
      from: THREE.Vector3,
      to: THREE.Vector3,
      color: number,
      packetColor: number,
      speed = 0.55
    ) => {
      const mid = from.clone().lerp(to, 0.5);
      mid.y += 0.35;
      const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(20)),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.65 })
      );
      stage.add(line);

      const pMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.14),
        new THREE.MeshBasicMaterial({ color: packetColor })
      );
      stage.add(pMesh);
      packets.push({ mesh: pMesh, from, to, speed, phase: Math.random() });
    };

    let anomalyTowerMat: THREE.MeshStandardMaterial | null = null;
    let arPathLine: THREE.Line | null = null;
    let arArrow: THREE.Mesh | null = null;
    let currentArPath: THREE.Vector3[] = [];
    let codyTurtle: THREE.Mesh | null = null;
    let harBars: THREE.Mesh[] = [];
    let lastSimSeen = simTriggerRef.current;
    let burstUntil = 0;

    if (activeSystem === 'skillverse') {
      const pos = {
        client: new THREE.Vector3(-2.8, 0.2, 1.1),
        gateway: new THREE.Vector3(-0.4, 0.45, 0.2),
        escrow: new THREE.Vector3(1.9, 0.3, -1.2),
        postgres: new THREE.Vector3(2.8, 0.1, 1.3),
        webrtc: new THREE.Vector3(-1.3, 0.2, -1.8),
      };

      const client = createOutlinedBox(1.3, 0.85, 0.9, 0x2d99ff);
      client.position.copy(pos.client);
      stage.add(client);
      registerNode('client', client, 0.85);

      const gw = createOutlinedBox(1.1, 1.5, 1.1, 0xff4b91);
      gw.position.copy(pos.gateway);
      stage.add(gw);
      registerNode('gateway', gw, 1.15);

      const escrow = new THREE.Group();
      const b1 = createOutlinedBox(1.15, 0.35, 1.15, 0xffc800);
      const b2 = createOutlinedBox(1.15, 0.35, 1.15, 0xffc800);
      b2.position.y = 0.48;
      escrow.add(b1, b2);
      escrow.position.copy(pos.escrow);
      stage.add(escrow);
      registerNode('escrow', escrow, 1.05);

      const pg = createCylinderNode(0.6, 1.2, 0x23d18b);
      pg.position.copy(pos.postgres);
      stage.add(pg);
      registerNode('postgres', pg, 1.0);

      const rtc = new THREE.Group();
      rtc.add(
        new THREE.Mesh(
          new THREE.OctahedronGeometry(0.55, 0),
          new THREE.MeshStandardMaterial({
            color: 0xa855f7,
            emissive: 0xa855f7,
            emissiveIntensity: 0.35,
            flatShading: true,
          })
        )
      );
      const rtcRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.85, 0.04, 6, 24),
        new THREE.MeshBasicMaterial({ color: 0x2d99ff })
      );
      rtcRing.rotation.x = Math.PI / 2;
      rtc.add(rtcRing);
      rtc.position.copy(pos.webrtc);
      stage.add(rtc);
      registerNode('webrtc', rtc, 0.95);

      connectNodes(pos.client, pos.gateway, 0x2d99ff, 0x23d18b, 0.65);
      connectNodes(pos.gateway, pos.escrow, 0xffc800, 0xffc800, 0.55);
      connectNodes(pos.escrow, pos.postgres, 0x23d18b, 0xffc800, 0.7);
      connectNodes(pos.gateway, pos.postgres, 0x2d99ff, 0x2d99ff, 0.45);
      connectNodes(pos.client, pos.webrtc, 0xa855f7, 0xff4b91, 0.8);
      connectNodes(pos.webrtc, pos.gateway, 0xa855f7, 0x2d99ff, 0.5);
    } else if (activeSystem === 'powerguard') {
      const pos = {
        grid: new THREE.Vector3(-2.6, 0.1, 1.2),
        backend: new THREE.Vector3(-0.2, 0.35, 0.4),
        db: new THREE.Vector3(-0.3, 0.05, -1.9),
        rag: new THREE.Vector3(2.3, 0.4, -0.2),
        vector: new THREE.Vector3(2.5, 0.1, 1.8),
      };

      const gridGroup = new THREE.Group();
      gridGroup.add(createOutlinedBox(2.0, 0.18, 1.8, 0x23d18b, 0.7));
      anomalyTowerMat = new THREE.MeshStandardMaterial({
        color: 0x23d18b,
        emissive: 0x23d18b,
        emissiveIntensity: 0.4,
      });
      [
        [-0.5, 0.45, -0.4],
        [0.45, 0.6, 0.1],
        [-0.1, 0.38, 0.5],
      ].forEach(([tx, ty, tz], idx) => {
        const tower = new THREE.Mesh(
          new THREE.ConeGeometry(0.18, ty * 2, 4),
          idx === 1 ? anomalyTowerMat! : new THREE.MeshStandardMaterial({ color: 0x38bdf8 })
        );
        tower.position.set(tx, ty + 0.08, tz);
        gridGroup.add(tower);
      });
      gridGroup.position.copy(pos.grid);
      stage.add(gridGroup);
      registerNode('grid', gridGroup, 1.35);

      const backend = createOutlinedBox(1.1, 1.35, 1.1, 0x2d99ff);
      backend.position.copy(pos.backend);
      stage.add(backend);
      registerNode('backend', backend, 1.1);

      const db = createCylinderNode(0.55, 1.1, 0x38bdf8);
      db.position.copy(pos.db);
      stage.add(db);
      registerNode('db', db, 0.95);

      const rag = new THREE.Group();
      rag.add(
        new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.58, 0),
          new THREE.MeshStandardMaterial({
            color: 0xff4b91,
            emissive: 0xff4b91,
            emissiveIntensity: 0.45,
            flatShading: true,
          })
        ),
        new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.85, 0),
          new THREE.MeshBasicMaterial({ color: 0xffc800, wireframe: true })
        )
      );
      rag.position.copy(pos.rag);
      stage.add(rag);
      registerNode('rag', rag, 1.15);

      const vec = createOutlinedBox(0.95, 1.0, 0.95, 0xffc800);
      vec.rotation.y = Math.PI / 4;
      vec.position.copy(pos.vector);
      stage.add(vec);
      registerNode('vector', vec, 0.95);

      connectNodes(pos.grid, pos.backend, 0x23d18b, 0x23d18b, 0.7);
      connectNodes(pos.backend, pos.db, 0x38bdf8, 0x38bdf8, 0.5);
      connectNodes(pos.backend, pos.rag, 0xff4b91, 0xff4b91, 0.75);
      connectNodes(pos.rag, pos.vector, 0xffc800, 0xffc800, 0.8);
    } else if (activeSystem === 'arnav') {
      const floorPlate = createOutlinedBox(6.6, 0.12, 4.8, 0x1e293b, 0.65);
      floorPlate.position.y = -0.15;
      stage.add(floorPlate);

      [
        [0, -0.35, 1.8, 0.9, 0.1],
        [-1.3, 0.4, 0.1, 0.9, 1.5],
        [1.1, 0.5, 0.1, 0.9, 1.6],
      ].forEach(([x, z, w, h, d]) => {
        const wall = createOutlinedBox(w, h, d, 0x2d99ff, 0.22);
        wall.position.set(x, h / 2 - 0.08, z);
        stage.add(wall);
      });

      AR_EDGES.forEach(([u, v]) => {
        stage.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([AR_POSITIONS[u], AR_POSITIONS[v]]),
            new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.6 })
          )
        );
      });

      SYSTEMS.arnav.nodes.forEach((n) => {
        const beacon = new THREE.Group();
        beacon.add(
          new THREE.Mesh(
            new THREE.OctahedronGeometry(0.32, 0),
            new THREE.MeshStandardMaterial({
              color: n.color,
              emissive: n.color,
              emissiveIntensity: 0.45,
              flatShading: true,
            })
          )
        );
        const baseRing = new THREE.Mesh(
          new THREE.RingGeometry(0.38, 0.48, 16),
          new THREE.MeshBasicMaterial({ color: n.color, side: THREE.DoubleSide })
        );
        baseRing.rotation.x = -Math.PI / 2;
        baseRing.position.y = -0.25;
        beacon.add(baseRing);
        beacon.position.copy(AR_POSITIONS[n.id]);
        stage.add(beacon);
        registerNode(n.id, beacon, 0.72);
      });

      const arrowGeo = new THREE.ConeGeometry(0.2, 0.55, 4);
      arrowGeo.rotateX(Math.PI / 2);
      arArrow = new THREE.Mesh(
        arrowGeo,
        new THREE.MeshStandardMaterial({
          color: 0xffc800,
          emissive: 0xffc800,
          emissiveIntensity: 0.7,
        })
      );
      stage.add(arArrow);

      const drawActiveRoute = (idx: number) => {
        const [start, end] = AR_ROUTES[idx % AR_ROUTES.length];
        const { path, cost } = computeDijkstra(start, end);
        currentArPath = path.map((id) => AR_POSITIONS[id].clone().add(new THREE.Vector3(0, 0.12, 0)));

        if (arPathLine) {
          stage.remove(arPathLine);
          arPathLine.geometry.dispose();
        }
        arPathLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(currentArPath),
          new THREE.LineBasicMaterial({ color: 0xffc800 })
        );
        stage.add(arPathLine);
        setSimMessage(`Dijkstra Route: ${path.join(' → ')} (${cost}m)`);
      };

      drawActiveRoute(routeIndexRef.current);
      (stage as any).__drawArRoute = drawActiveRoute;
    } else if (activeSystem === 'kidcode') {
      const pos = {
        monaco: new THREE.Vector3(-2.9, 0.25, 1.2),
        api: new THREE.Vector3(-1.0, 0.35, -1.1),
        core: new THREE.Vector3(0.7, 0.45, 0.5),
        events: new THREE.Vector3(2.4, 0.3, -1.1),
        desktop: new THREE.Vector3(2.6, 0.15, 1.5),
      };

      const monaco = createOutlinedBox(1.3, 0.9, 0.9, 0x2d99ff);
      monaco.position.copy(pos.monaco);
      stage.add(monaco);
      registerNode('monaco', monaco, 0.9);

      const api = createOutlinedBox(1.0, 1.2, 1.0, 0x23d18b);
      api.position.copy(pos.api);
      stage.add(api);
      registerNode('api', api, 1.0);

      // Lexer -> Parser -> AST -> Evaluator 3-stage stack
      const core = new THREE.Group();
      [0, 0.42, 0.84].forEach((y, i) => {
        const layer = createOutlinedBox(1.2 - i * 0.15, 0.28, 1.2 - i * 0.15, 0xff4b91);
        layer.position.y = y - 0.35;
        core.add(layer);
      });
      core.position.copy(pos.core);
      stage.add(core);
      registerNode('core', core, 1.15);

      const events = new THREE.Group();
      const busRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.65, 0.12, 8, 24),
        new THREE.MeshStandardMaterial({
          color: 0xffc800,
          emissive: 0xffc800,
          emissiveIntensity: 0.35,
          flatShading: true,
        })
      );
      busRing.rotation.x = Math.PI / 2;
      events.add(busRing);
      events.position.copy(pos.events);
      stage.add(events);
      registerNode('events', events, 0.85);

      // Cody 3D Canvas Stage with glowing square path + moving turtle
      const desktop = new THREE.Group();
      const canvasPlate = createOutlinedBox(1.5, 0.16, 1.5, 0xa855f7, 0.75);
      desktop.add(canvasPlate);
      const sqPts = [
        new THREE.Vector3(-0.45, 0.14, -0.45),
        new THREE.Vector3(0.45, 0.14, -0.45),
        new THREE.Vector3(0.45, 0.14, 0.45),
        new THREE.Vector3(-0.45, 0.14, 0.45),
        new THREE.Vector3(-0.45, 0.14, -0.45),
      ];
      desktop.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(sqPts),
          new THREE.LineBasicMaterial({ color: 0x23d18b })
        )
      );
      codyTurtle = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.32, 4),
        new THREE.MeshStandardMaterial({ color: 0x23d18b, emissive: 0x23d18b, emissiveIntensity: 0.6 })
      );
      codyTurtle.rotation.x = Math.PI / 2;
      codyTurtle.position.set(-0.45, 0.22, -0.45);
      desktop.add(codyTurtle);
      desktop.position.copy(pos.desktop);
      stage.add(desktop);
      registerNode('desktop', desktop, 1.0);

      connectNodes(pos.monaco, pos.api, 0x2d99ff, 0x2d99ff, 0.7);
      connectNodes(pos.api, pos.core, 0x23d18b, 0xff4b91, 0.65);
      connectNodes(pos.core, pos.events, 0xff4b91, 0xffc800, 0.75);
      connectNodes(pos.events, pos.desktop, 0xffc800, 0x23d18b, 0.8);
      connectNodes(pos.events, pos.monaco, 0xa855f7, 0xffc800, 0.5);
    } else if (activeSystem === 'har') {
      const pos = {
        imu: new THREE.Vector3(-2.9, 0.15, 0.8),
        frontend: new THREE.Vector3(-1.3, 0.3, -1.3),
        preprocess: new THREE.Vector3(0.5, 0.35, 0.7),
        model: new THREE.Vector3(2.2, 0.45, -1.0),
        output: new THREE.Vector3(2.7, 0.25, 1.4),
      };

      // Live 3D IMU waveform oscilloscope bars
      const imuGroup = new THREE.Group();
      imuGroup.add(createOutlinedBox(1.7, 0.16, 1.1, 0x23d18b, 0.65));
      harBars = [];
      const barColors = [0x23d18b, 0x2d99ff, 0xff4b91];
      for (let i = 0; i < 6; i++) {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 1, 0.16),
          new THREE.MeshStandardMaterial({
            color: barColors[i % 3],
            emissive: barColors[i % 3],
            emissiveIntensity: 0.45,
          })
        );
        bar.position.set(-0.62 + i * 0.25, 0.4, 0);
        imuGroup.add(bar);
        harBars.push(bar);
      }
      imuGroup.position.copy(pos.imu);
      stage.add(imuGroup);
      registerNode('imu', imuGroup, 1.2);

      const fe = createOutlinedBox(1.15, 0.9, 0.9, 0x2d99ff);
      fe.position.copy(pos.frontend);
      stage.add(fe);
      registerNode('frontend', fe, 0.9);

      const prep = createOutlinedBox(1.1, 1.1, 1.1, 0xffc800);
      prep.rotation.y = Math.PI / 6;
      prep.position.copy(pos.preprocess);
      stage.add(prep);
      registerNode('preprocess', prep, 1.0);

      const model = new THREE.Group();
      model.add(
        new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.62, 0),
          new THREE.MeshStandardMaterial({
            color: 0xff4b91,
            emissive: 0xff4b91,
            emissiveIntensity: 0.4,
            flatShading: true,
          })
        ),
        new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.86, 0),
          new THREE.MeshBasicMaterial({ color: 0x2d99ff, wireframe: true })
        )
      );
      model.position.copy(pos.model);
      stage.add(model);
      registerNode('model', model, 1.15);

      const out = createCylinderNode(0.55, 1.0, 0xa855f7);
      out.position.copy(pos.output);
      stage.add(out);
      registerNode('output', out, 0.95);

      connectNodes(pos.imu, pos.frontend, 0x23d18b, 0x23d18b, 0.85);
      connectNodes(pos.frontend, pos.preprocess, 0x2d99ff, 0xffc800, 0.7);
      connectNodes(pos.preprocess, pos.model, 0xffc800, 0xff4b91, 0.75);
      connectNodes(pos.model, pos.output, 0xff4b91, 0xa855f7, 0.85);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;

    const getHitNodeId = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      return hits.length > 0 ? (hits[0].object.userData.nodeId as string) : null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.hypot(dx, dy);
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotRef.current.y += dx * 0.008;
        targetRotRef.current.x = Math.max(0.12, Math.min(1.1, targetRotRef.current.x + dy * 0.006));
      } else {
        renderer.domElement.style.cursor = getHitNodeId(e.clientX, e.clientY) ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      if (dragDistance < 6) {
        const clicked = getHitNodeId(e.clientX, e.clientY);
        if (clicked) setSelectedNodeId(clicked);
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
    const projVec = new THREE.Vector3();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (simTriggerRef.current !== lastSimSeen) {
        lastSimSeen = simTriggerRef.current;
        burstUntil = t + 3.2;
        if (activeSystem === 'arnav' && (stage as any).__drawArRoute) {
          routeIndexRef.current += 1;
          (stage as any).__drawArRoute(routeIndexRef.current);
        }
      }

      if (autoRotateRef.current && !isDragging) {
        targetRotRef.current.y += 0.0035;
      }

      stage.rotation.y += (targetRotRef.current.y - stage.rotation.y) * 0.08;
      camera.position.y += (2.2 + targetRotRef.current.x * 3.8 - camera.position.y) * 0.08;
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;
      camera.lookAt(0, 0.2, 0);

      const speedBoost = t < burstUntil ? 2.4 : 1.0;
      packets.forEach((p) => {
        const u = (t * p.speed * speedBoost + p.phase) % 1;
        const mid = p.from.clone().lerp(p.to, 0.5);
        mid.y += 0.35;
        const a = p.from.clone().lerp(mid, u);
        const b = mid.clone().lerp(p.to, u);
        p.mesh.position.copy(a.lerp(b, u));
        p.mesh.rotation.y = t * 3;
      });

      if (anomalyTowerMat) {
        if (t < burstUntil) {
          const flash = Math.sin(t * 16) > 0;
          anomalyTowerMat.color.setHex(flash ? 0xff4b91 : 0xffc800);
          anomalyTowerMat.emissive.setHex(flash ? 0xff4b91 : 0xffc800);
        } else {
          anomalyTowerMat.color.setHex(0x23d18b);
          anomalyTowerMat.emissive.setHex(0x23d18b);
        }
      }

      if (arArrow && currentArPath.length >= 2) {
        const segCount = currentArPath.length - 1;
        const progress = (t * 0.35) % 1;
        const scaled = progress * segCount;
        const idx = Math.min(Math.floor(scaled), segCount - 1);
        const localT = scaled - idx;
        arArrow.position.lerpVectors(currentArPath[idx], currentArPath[idx + 1], localT);
        arArrow.position.y += 0.25 + Math.sin(t * 5) * 0.05;
        arArrow.lookAt(currentArPath[idx + 1].x, arArrow.position.y, currentArPath[idx + 1].z);
      }

      if (codyTurtle) {
        const sq = [
          new THREE.Vector3(-0.45, 0.22, -0.45),
          new THREE.Vector3(0.45, 0.22, -0.45),
          new THREE.Vector3(0.45, 0.22, 0.45),
          new THREE.Vector3(-0.45, 0.22, 0.45),
        ];
        const prog = ((t * (t < burstUntil ? 1.1 : 0.45)) % 4);
        const i0 = Math.floor(prog);
        const i1 = (i0 + 1) % 4;
        codyTurtle.position.lerpVectors(sq[i0], sq[i1], prog - i0);
      }

      if (harBars.length > 0) {
        const act = HAR_ACTIVITIES[harStateRef.current % HAR_ACTIVITIES.length];
        harBars.forEach((bar, i) => {
          const h = 0.2 + Math.abs(Math.sin(t * act.freq + i * 0.8)) * act.amp;
          bar.scale.y = h;
          bar.position.y = h * 0.5 + 0.08;
        });
      }

      renderer.render(scene, camera);

      const w = container.clientWidth;
      const h = container.clientHeight;
      Object.entries(nodeAnchors).forEach(([id, anchor]) => {
        const el = labelRefs.current[id];
        if (!el) return;
        anchor.getWorldPosition(projVec);
        projVec.project(camera);
        if (projVec.z > 1) {
          el.style.opacity = '0';
          return;
        }
        el.style.opacity = '1';
        el.style.transform = `translate(-50%, -50%) translate(${(projVec.x * 0.5 + 0.5) * w}px, ${(-projVec.y * 0.5 + 0.5) * h}px)`;
      });
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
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
  }, [activeSystem]);

  const currentSystem = SYSTEMS[activeSystem];
  const selectedNode =
    currentSystem.nodes.find((n) => n.id === selectedNodeId) || currentSystem.nodes[0];

  const handleTriggerSim = () => {
    simTriggerRef.current += 1;
    if (activeSystem === 'skillverse') {
      setSelectedNodeId('escrow');
      setSimMessage('ACID Escrow Tx: -50 tokens (Buyer) / +50 tokens (Escrow) committed.');
    } else if (activeSystem === 'powerguard') {
      setSelectedNodeId('rag');
      setSimMessage('Anomaly @ Substation B → RAG Insight: 18% peak overload spike.');
    } else if (activeSystem === 'kidcode') {
      setSelectedNodeId('desktop');
      setSimMessage('Emitted 8 ExecutionEvents (Move/Turn) → Cody drew square on Canvas.');
    } else if (activeSystem === 'har') {
      harStateRef.current += 1;
      const act = HAR_ACTIVITIES[harStateRef.current % HAR_ACTIVITIES.length];
      setSelectedNodeId('output');
      setSimMessage(`Live Prediction: ${act.name} (confidence ${act.conf})`);
    }
  };

  return (
    <Section id="3d-lab" title="<Interactive Architecture />">
      <div className="max-w-6xl mx-auto">
        <PixelatedContainer>
          <div className="p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-pixel-blue pb-3">
              <div className="flex flex-wrap gap-2">
                {(Object.keys(SYSTEMS) as SystemKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveSystem(key)}
                    className={`text-[10px] sm:text-xs px-2.5 py-2 border-2 border-pixel-border transition-colors ${
                      activeSystem === key
                        ? 'bg-pixel-yellow text-pixel-bg'
                        : 'bg-pixel-bg text-white hover:border-pixel-pink'
                    }`}
                  >
                    {SYSTEMS[key].tabLabel}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-[10px] sm:text-xs">
                <button
                  onClick={handleTriggerSim}
                  className="px-3 py-2 border-2 border-pixel-border bg-pixel-pink text-white hover:bg-pixel-yellow hover:text-pixel-bg transition-colors"
                >
                  {currentSystem.actionLabel}
                </button>
                <button
                  onClick={() => setAutoRotate((v) => !v)}
                  className="px-2.5 py-2 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-green"
                >
                  {autoRotate ? 'Pause' : 'Orbit'}
                </button>
                <button
                  onClick={() => (zoomRef.current = Math.max(5.5, zoomRef.current - 1))}
                  className="px-2.5 py-2 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-blue"
                  aria-label="Zoom in"
                >
                  +
                </button>
                <button
                  onClick={() => (zoomRef.current = Math.min(11.5, zoomRef.current + 1))}
                  className="px-2.5 py-2 border-2 border-pixel-border bg-pixel-bg hover:border-pixel-blue"
                  aria-label="Zoom out"
                >
                  -
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 relative h-[360px] sm:h-[440px] border-2 border-pixel-bg overflow-hidden">
                <div
                  ref={mountRef}
                  className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
                />
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {currentSystem.nodes.map((node) => {
                    const isSelected = node.id === selectedNode.id;
                    return (
                      <button
                        key={node.id}
                        ref={(el) => {
                          labelRefs.current[node.id] = el;
                        }}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`pointer-events-auto absolute top-0 left-0 px-2 py-1 text-[9px] border transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-pixel-yellow text-pixel-bg border-white z-20'
                            : 'bg-black/80 text-white border-pixel-blue/70 hover:border-pixel-pink z-10'
                        }`}
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-black/40 border-2 border-pixel-blue/60 p-4 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] text-pixel-green uppercase tracking-wider">
                      {currentSystem.title}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                      {currentSystem.tagline}
                    </p>
                  </div>

                  <div className="border-t-2 border-pixel-blue/40 pt-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 inline-block border border-white"
                        style={{ backgroundColor: selectedNode.hex }}
                      />
                      <h3 className="text-xs text-pixel-yellow">{selectedNode.label}</h3>
                    </div>
                    <p className="text-[10px] text-pixel-pink">{selectedNode.role}</p>
                    <p className="text-[10px] text-gray-300 leading-relaxed">
                      {selectedNode.details}
                    </p>
                    <div className="pt-1">
                      <span className="inline-block text-[9px] bg-pixel-bg text-pixel-green px-2 py-1 border border-pixel-green/50">
                        {selectedNode.tech}
                      </span>
                    </div>
                  </div>

                  <div className="bg-pixel-bg border border-pixel-yellow/50 p-2.5 text-[10px] text-pixel-yellow leading-relaxed">
                    &gt; {simMessage}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t-2 border-pixel-blue/40">
                  <a
                    href={currentSystem.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center text-[10px] py-2 px-3 border-2 border-pixel-border bg-pixel-bg hover:bg-pixel-blue hover:text-pixel-bg transition-colors"
                  >
                    View Code
                  </a>
                  {currentSystem.liveUrl && (
                    <a
                      href={currentSystem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center text-[10px] py-2 px-3 border-2 border-pixel-border bg-pixel-green text-pixel-bg hover:bg-pixel-yellow transition-colors"
                    >
                      {currentSystem.liveLabel || 'Live'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </PixelatedContainer>
      </div>
    </Section>
  );
};

export default Pixel3DLab;
