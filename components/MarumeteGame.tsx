import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Sparkles,
  RotateCcw,
  Play,
  ArrowLeft,
  FastForward,
  Volume2,
  VolumeX,
  Trophy,
  Download,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import { MINERALS, MINERAL_MAP } from '../lib/constants';
import type { Mineral, StoneStats } from '../lib/types';
import { useApp } from './AppContext';

type ToolMode = 'coarse' | 'fine' | 'polish';
type Phase = 'workbench' | 'rolling' | 'result';

interface MarumeteGameProps {
  onScoreSubmitted?: () => void;
  onViewLeaderboard?: () => void;
}

// Lightweight deterministic 3D value noise
function hash3(x: number, y: number, z: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.19) * 43758.5453123;
  return n - Math.floor(n);
}

function fbm3(x: number, y: number, z: number, seed: number): number {
  let value = 0;
  let amp = 0.55;
  let freq = 1.65;
  for (let i = 0; i < 4; i++) {
    const sx = Math.sin(x * freq + seed * 1.7 + i * 2.1);
    const cy = Math.cos(y * freq - seed * 1.1 + i * 1.3);
    const sz = Math.sin(z * freq + seed * 0.9 - i * 1.9);
    const n = (sx * cy + cy * sz + sz * sx) / 3;
    value += n * amp;
    freq *= 2.02;
    amp *= 0.48;
  }
  return value;
}

function hexToRgb(hex: string): THREE.Color {
  return new THREE.Color(hex);
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#c59d70';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * 512;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(130,88,48,0.16)' : 'rgba(245,220,185,0.14)';
    ctx.lineWidth = 2 + (i % 5);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + Math.sin(i) * 14, 340, y - Math.cos(i) * 14, 512, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createFloorLaneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#d9ccb8';
  ctx.fillRect(0, 0, 256, 1024);

  // Subtle plank lines
  ctx.strokeStyle = 'rgba(100,82,60,0.16)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }
  // Center dashed guide
  ctx.strokeStyle = 'rgba(217,107,67,0.45)';
  ctx.lineWidth = 4;
  ctx.setLineDash([28, 28]);
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 1024);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  return tex;
}

function createMarkerSprite(label: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 80;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(31, 35, 40, 0.85)';
  ctx.beginPath();
  ctx.roundRect(10, 12, 140, 56, 18);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 80, 41);
  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.6, 0.8, 1);
  return sprite;
}

function computeDistanceTarget(stats: StoneStats): number {
  const rNorm = Math.max(0, Math.min(1, stats.roundness / 100));
  const sNorm = Math.max(0, Math.min(1, stats.smoothness / 100));
  const dNorm = Math.max(0.35, Math.min(1.15, stats.diameter / 15));
  // Weighted physics approximation: roundness matters most, smoothness reduces rolling drag, diameter gives inertia
  const score = (Math.pow(rNorm, 1.55) * 0.56 + Math.pow(sNorm, 1.2) * 0.28 + dNorm * 0.16);
  return Math.round((2.6 + score * 20.5) * 10) / 10;
}

export function MarumeteGame({ onScoreSubmitted, onViewLeaderboard }: MarumeteGameProps) {
  const { user, requestRewardedAd, recordRollResult, showToast } = useApp();

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [tool, setTool] = useState<ToolMode>('coarse');
  const [phase, setPhase] = useState<Phase>('workbench');
  const [showBumps, setShowBumps] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fastForward, setFastForward] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [rollingDistance, setRollingDistance] = useState(0);
  const [finalDistance, setFinalDistance] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedImg, setCopiedImg] = useState(false);

  const [stats, setStats] = useState<StoneStats>({
    roundness: 58,
    diameter: 15.8,
    smoothness: 18,
    mineralReveal: 0,
    mineralId: MINERALS[0].id,
    usedGuide: false,
  });

  // Mutable refs shared with the Three.js loop
  const toolRef = useRef<ToolMode>('coarse');
  const phaseRef = useRef<Phase>('workbench');
  const showBumpsRef = useRef(false);
  const mutedRef = useRef(false);
  const fastForwardRef = useRef(false);
  const statsRef = useRef<StoneStats>(stats);

  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    showBumpsRef.current = showBumps;
  }, [showBumps]);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);
  useEffect(() => {
    fastForwardRef.current = fastForward;
  }, [fastForward]);

  const actionsRef = useRef<{
    generateNewStone: () => void;
    startRoll: () => void;
    returnToWorkbench: () => void;
    refreshColors: () => void;
  } | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastSoundRef = useRef(0);

  const playGrindSound = useCallback((mode: ToolMode) => {
    if (mutedRef.current) return;
    const now = performance.now();
    if (now - lastSoundRef.current < 85) return;
    lastSoundRef.current = now;

    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const bufferSize = Math.floor(ctx.sampleRate * 0.08);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = mode === 'coarse' ? 520 : mode === 'fine' ? 1450 : 3200;
      filter.Q.value = mode === 'polish' ? 3.2 : 1.4;

      const gain = ctx.createGain();
      gain.gain.value = mode === 'coarse' ? 0.09 : mode === 'fine' ? 0.06 : 0.04;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {
      // ignore audio failures
    }
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#e8dfd1');
    scene.fog = new THREE.Fog('#e8dfd1', 14, 48);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 4.6);
    camera.lookAt(0, 0.15, 0);

    // Warm Japanese Studio Lighting
    const hemiLight = new THREE.HemisphereLight('#fffaf0', '#8f7d65', 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff2dc', 2.0);
    sunLight.position.set(5, 8, 6);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 35;
    sunLight.shadow.camera.left = -8;
    sunLight.shadow.camera.right = 8;
    sunLight.shadow.camera.top = 8;
    sunLight.shadow.camera.bottom = -8;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#c4e0ff', 0.65);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // ─── Workbench Group ───────────────────────────────────────────
    const workbenchGroup = new THREE.Group();
    const woodTex = createWoodTexture();
    const pedestalGeo = new THREE.CylinderGeometry(2.6, 2.8, 0.4, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.72,
      metalness: 0.04,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.35;
    pedestal.receiveShadow = true;
    workbenchGroup.add(pedestal);

    const matGeo = new THREE.CylinderGeometry(1.55, 1.58, 0.06, 48);
    const matMat = new THREE.MeshStandardMaterial({ color: '#45413b', roughness: 0.92 });
    const craftMat = new THREE.Mesh(matGeo, matMat);
    craftMat.position.y = -1.12;
    craftMat.receiveShadow = true;
    workbenchGroup.add(craftMat);
    scene.add(workbenchGroup);

    // ─── Corridor Ramp Group ───────────────────────────────────────
    const corridorGroup = new THREE.Group();
    corridorGroup.visible = false;
    const floorTex = createFloorLaneTexture();
    const laneGeo = new THREE.BoxGeometry(4.2, 0.3, 42);
    const laneMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.62 });
    const lane = new THREE.Mesh(laneGeo, laneMat);
    lane.position.set(0, -0.15, -18);
    lane.receiveShadow = true;
    corridorGroup.add(lane);

    // Starting slope ramp
    const rampGeo = new THREE.BoxGeometry(4.0, 0.3, 4.8);
    const rampMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.55 });
    const ramp = new THREE.Mesh(rampGeo, rampMat);
    ramp.position.set(0, 0.52, 2.1);
    ramp.rotation.x = 0.25;
    ramp.receiveShadow = true;
    corridorGroup.add(ramp);

    // Side rails
    const railMat = new THREE.MeshStandardMaterial({ color: '#b59d82', roughness: 0.75 });
    for (const side of [-2.25, 2.25]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.65, 44), railMat);
      rail.position.set(side, 0.28, -17);
      rail.receiveShadow = true;
      corridorGroup.add(rail);
    }

    // Distance markers
    for (const dist of [5, 10, 15, 20, 25]) {
      const z = -dist * 1.45;
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(4.0, 0.02, 0.14),
        new THREE.MeshBasicMaterial({ color: dist >= 15 ? '#d96b43' : '#57606a' }),
      );
      line.position.set(0, 0.015, z);
      corridorGroup.add(line);

      const sprite = createMarkerSprite(`${dist}m`);
      sprite.position.set(2.35, 1.0, z);
      corridorGroup.add(sprite);
    }
    scene.add(corridorGroup);

    // ─── Stone Mesh (Welded Vertices via Sphere Directions) ────────
    const stoneGroup = new THREE.Group();
    scene.add(stoneGroup);

    // Use non-indexed geometry converted cleanly to track unique vertex buckets
    const baseGeo = new THREE.IcosahedronGeometry(1.0, 4);
    const posAttr = baseGeo.attributes.position as THREE.BufferAttribute;
    const vertCount = posAttr.count;

    // Group coincident vertices into unique logical vertex ids (zero cracks!)
    const bucketMap = new Map<string, number>();
    const uniqueDirs: THREE.Vector3[] = [];
    const vertToUnique = new Int32Array(vertCount);

    for (let i = 0; i < vertCount; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i).normalize();
      const key = `${Math.round(v.x * 1000)},${Math.round(v.y * 1000)},${Math.round(v.z * 1000)}`;
      let uid = bucketMap.get(key);
      if (uid === undefined) {
        uid = uniqueDirs.length;
        bucketMap.set(key, uid);
        uniqueDirs.push(v);
      }
      vertToUnique[i] = uid;
    }

    const uCount = uniqueDirs.length;
    const neighbors: number[][] = Array.from({ length: uCount }, () => []);
    const indexAttr = baseGeo.index;
    const triCount = indexAttr ? indexAttr.count / 3 : vertCount / 3;
    const addEdge = (a: number, b: number) => {
      if (a === b) return;
      if (!neighbors[a].includes(b)) neighbors[a].push(b);
      if (!neighbors[b].includes(a)) neighbors[b].push(a);
    };
    for (let t = 0; t < triCount; t++) {
      const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
      const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;
      const u0 = vertToUnique[i0];
      const u1 = vertToUnique[i1];
      const u2 = vertToUnique[i2];
      addEdge(u0, u1);
      addEdge(u1, u2);
      addEdge(u2, u0);
    }

    const colorsArray = new Float32Array(vertCount * 3);
    baseGeo.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

    const stoneMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      metalness: 0.1,
    });
    const stoneMesh = new THREE.Mesh(baseGeo, stoneMat);
    stoneMesh.castShadow = true;
    stoneMesh.receiveShadow = true;
    stoneGroup.add(stoneMesh);

    // Subtle dust particles
    const maxParticles = 140;
    const pPositions = new Float32Array(maxParticles * 3);
    const pColors = new Float32Array(maxParticles * 3);
    const pVel: THREE.Vector3[] = [];
    const pLife = new Float32Array(maxParticles);
    for (let i = 0; i < maxParticles; i++) {
      pPositions[i * 3 + 1] = -99;
      pVel.push(new THREE.Vector3());
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particleSystem = new THREE.Points(pGeo, pMat);
    scene.add(particleSystem);
    let pCursor = 0;

    // Stone mutable state
    const radii = new Float32Array(uCount);
    const polishLevel = new Float32Array(uCount);
    let seed = Math.random() * 100;
    let currentMineral: Mineral = MINERALS[Math.floor(Math.random() * MINERALS.length)];
    let crustColor = new THREE.Color('#7f776c');
    let mBase = hexToRgb(currentMineral.baseHex);
    let mVein = hexToRgb(currentMineral.veinHex);
    let mAccent = hexToRgb(currentMineral.accentHex);
    let mineralThreshold = 0.96;
    let meanRadius = 1.0;
    let usedGuideFlag = false;

    const tmpColor = new THREE.Color();
    const bumpRed = new THREE.Color('#ef4444');
    const highlightWhite = new THREE.Color('#ffffff');

    const syncGeometry = (updateStats = false) => {
      // Compute mean radius first
      let sum = 0;
      for (let u = 0; u < uCount; u++) sum += radii[u];
      meanRadius = sum / uCount;

      let varianceSum = 0;
      let polishSum = 0;
      let revealedCount = 0;
      for (let u = 0; u < uCount; u++) {
        const diff = radii[u] - meanRadius;
        varianceSum += diff * diff;
        polishSum += polishLevel[u];
        if (radii[u] <= mineralThreshold) revealedCount++;
      }

      const stdDev = Math.sqrt(varianceSum / uCount);
      const roundness = Math.max(0, Math.min(100, (1 - stdDev / (meanRadius * 0.24)) * 100));
      const smoothness = Math.max(0, Math.min(100, (polishSum / uCount) * 100));
      const diameter = Math.round(meanRadius * 14.6 * 10) / 10;
      const mineralReveal = Math.round((revealedCount / uCount) * 100);

      // Update material roughness dynamically based on smoothness
      const targetRough =
        currentMineral.roughnessBase + (1 - smoothness / 100) * (0.88 - currentMineral.roughnessBase);
      stoneMat.roughness = THREE.MathUtils.clamp(targetRough, 0.08, 0.9);
      stoneMat.metalness = currentMineral.metalness * (0.25 + (smoothness / 100) * 0.75);

      const pAttr = baseGeo.attributes.position as THREE.BufferAttribute;
      const cAttr = baseGeo.attributes.color as THREE.BufferAttribute;

      for (let i = 0; i < vertCount; i++) {
        const u = vertToUnique[i];
        const dir = uniqueDirs[u];
        const r = radii[u];
        pAttr.setXYZ(i, dir.x * r, dir.y * r, dir.z * r);

        // Determine color: crust -> mineral -> polish sheen -> optional red bump guide
        const revealBlend = THREE.MathUtils.clamp((mineralThreshold + 0.06 - r) / 0.14, 0, 1);
        const veinNoise = 0.5 + 0.5 * Math.sin((dir.x * 7 + dir.y * 5 + dir.z * 6 + seed) * 1.9);
        const sparkleNoise = hash3(dir.x * 12, dir.y * 12, dir.z * 12, seed);

        const mineralCol = tmpColor.copy(mBase).lerp(mVein, veinNoise * 0.65);
        if (sparkleNoise > 0.91) {
          mineralCol.lerp(mAccent, 0.65);
        }

        const crustVar = 0.85 + 0.25 * veinNoise;
        const cR = crustColor.r * crustVar * (1 - revealBlend) + mineralCol.r * revealBlend;
        const cG = crustColor.g * crustVar * (1 - revealBlend) + mineralCol.g * revealBlend;
        const cB = crustColor.b * crustVar * (1 - revealBlend) + mineralCol.b * revealBlend;

        tmpColor.setRGB(cR, cG, cB);

        // Slight glossy brightening where polished
        if (polishLevel[u] > 0.25) {
          tmpColor.lerp(highlightWhite, (polishLevel[u] - 0.25) * 0.14);
        }

        // Rewarded Ad Bump Highlight: mark vertices sticking out above mean radius in crimson red
        if (showBumpsRef.current) {
          const excess = r - meanRadius;
          if (excess > 0.022) {
            const bumpFactor = THREE.MathUtils.clamp((excess - 0.022) / 0.085, 0.25, 0.95);
            tmpColor.lerp(bumpRed, bumpFactor);
          }
        }

        cAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
      }

      pAttr.needsUpdate = true;
      cAttr.needsUpdate = true;
      baseGeo.computeVertexNormals();

      if (updateStats) {
        const nextStats: StoneStats = {
          roundness: Math.round(roundness * 10) / 10,
          diameter,
          smoothness: Math.round(smoothness * 10) / 10,
          mineralReveal,
          mineralId: currentMineral.id,
          usedGuide: usedGuideFlag,
        };
        statsRef.current = nextStats;
        setStats(nextStats);
      }
    };

    const generateNewStone = () => {
      seed = Math.random() * 1000;
      currentMineral = MINERALS[Math.floor(Math.random() * MINERALS.length)];
      mBase = hexToRgb(currentMineral.baseHex);
      mVein = hexToRgb(currentMineral.veinHex);
      mAccent = hexToRgb(currentMineral.accentHex);
      crustColor = new THREE.Color(Math.random() > 0.5 ? '#847b70' : '#6f6c66');
      mineralThreshold = 0.99;
      usedGuideFlag = false;

      // Randomize overall aspect slightly so it starts rugged & oblong
      const ax = 0.92 + Math.random() * 0.24;
      const ay = 0.88 + Math.random() * 0.24;
      const az = 0.92 + Math.random() * 0.24;

      for (let u = 0; u < uCount; u++) {
        const d = uniqueDirs[u];
        const ellip = Math.sqrt((d.x * ax) ** 2 + (d.y * ay) ** 2 + (d.z * az) ** 2);
        const lump = fbm3(d.x, d.y, d.z, seed) * 0.34;
        radii[u] = THREE.MathUtils.clamp(1.06 * ellip + lump, 0.88, 1.38);
        polishLevel[u] = 0.04 + Math.random() * 0.06;
      }

      stoneGroup.position.set(0, 0.05, 0);
      stoneGroup.rotation.set(0, 0, 0);
      workbenchGroup.visible = true;
      corridorGroup.visible = false;
      phaseRef.current = 'workbench';
      setPhase('workbench');
      setShowBumps(false);
      showBumpsRef.current = false;
      setSubmitted(false);
      setRollingDistance(0);
      setFinalDistance(0);
      syncGeometry(true);
    };

    const spawnParticles = (worldPos: THREE.Vector3, mode: ToolMode) => {
      const col =
        mode === 'polish'
          ? mAccent
          : mode === 'fine'
            ? mBase
            : crustColor;
      const count = mode === 'coarse' ? 6 : 3;
      for (let i = 0; i < count; i++) {
        const idx = pCursor % maxParticles;
        pCursor++;
        pPositions[idx * 3] = worldPos.x + (Math.random() - 0.5) * 0.14;
        pPositions[idx * 3 + 1] = worldPos.y + (Math.random() - 0.5) * 0.14;
        pPositions[idx * 3 + 2] = worldPos.z + (Math.random() - 0.5) * 0.14;
        pVel[idx].set(
          (Math.random() - 0.5) * 1.9,
          Math.random() * 1.8 + 0.4,
          (Math.random() - 0.5) * 1.9,
        );
        pColors[idx * 3] = col.r;
        pColors[idx * 3 + 1] = col.g;
        pColors[idx * 3 + 2] = col.b;
        pLife[idx] = 0.55 + Math.random() * 0.35;
      }
      pGeo.attributes.position.needsUpdate = true;
      pGeo.attributes.color.needsUpdate = true;
    };

    // Sculpt brush at hit direction in stone local space
    const applyBrush = (hitLocal: THREE.Vector3, hitWorld: THREE.Vector3) => {
      const dir = hitLocal.clone().normalize();
      const mode = toolRef.current;
      const brushRadius = mode === 'coarse' ? 0.52 : mode === 'fine' ? 0.46 : 0.56;
      const cosLimit = Math.cos(brushRadius);
      let changed = false;

      for (let u = 0; u < uCount; u++) {
        const dot = uniqueDirs[u].dot(dir);
        if (dot > cosLimit) {
          const w = (dot - cosLimit) / (1 - cosLimit);
          const falloff = w * w;
          if (mode === 'coarse') {
            // Aggressively carve down bumps and crust
            radii[u] = Math.max(0.58, radii[u] - 0.048 * falloff);
            polishLevel[u] = Math.max(0.05, polishLevel[u] - 0.06 * falloff);
            changed = true;
          } else if (mode === 'fine') {
            // Smooth toward local neighbors & shave protruding bumps
            let nSum = 0;
            const nList = neighbors[u];
            for (let k = 0; k < nList.length; k++) nSum += radii[nList[k]];
            const nAvg = nList.length > 0 ? nSum / nList.length : meanRadius;
            const target = Math.min(radii[u], nAvg * 0.65 + meanRadius * 0.35);
            radii[u] = Math.max(0.58, THREE.MathUtils.lerp(radii[u], target, 0.34 * falloff) - 0.008 * falloff);
            polishLevel[u] = Math.min(0.68, polishLevel[u] + 0.1 * falloff);
            changed = true;
          } else {
            // Polish: tiny micro-smoothing + rapid gloss boost
            radii[u] = Math.max(0.58, THREE.MathUtils.lerp(radii[u], meanRadius, 0.03 * falloff));
            polishLevel[u] = Math.min(1.0, polishLevel[u] + 0.28 * falloff);
            changed = true;
          }
        }
      }

      if (changed) {
        syncGeometry(true);
        spawnParticles(hitWorld, mode);
        playGrindSound(mode);
      }
    };

    // ─── Orbit & Sculpt Pointer Controls ───────────────────────────
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let isPointerDown = false;
    let pointerMode: 'sculpt' | 'orbit' | null = null;
    let prevX = 0;
    let prevY = 0;
    let orbitYaw = 0.25;
    let orbitPitch = 0.32;
    let orbitDist = 4.65;

    const getHit = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(stoneMesh, false);
      return hits[0] ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (phaseRef.current !== 'workbench') return;
      isPointerDown = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);

      const hit = getHit(e.clientX, e.clientY);
      if (hit) {
        pointerMode = 'sculpt';
        const localHit = stoneMesh.worldToLocal(hit.point.clone());
        applyBrush(localHit, hit.point);
      } else {
        pointerMode = 'orbit';
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown || phaseRef.current !== 'workbench') return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      if (pointerMode === 'sculpt') {
        const hit = getHit(e.clientX, e.clientY);
        if (hit) {
          const localHit = stoneMesh.worldToLocal(hit.point.clone());
          applyBrush(localHit, hit.point);
        }
      } else if (pointerMode === 'orbit') {
        orbitYaw -= dx * 0.0085;
        orbitPitch = THREE.MathUtils.clamp(orbitPitch + dy * 0.0075, -0.45, 1.15);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isPointerDown = false;
      pointerMode = null;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (phaseRef.current !== 'workbench') return;
      e.preventDefault();
      orbitDist = THREE.MathUtils.clamp(orbitDist + e.deltaY * 0.003, 3.0, 6.8);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    // ─── Roll Animation State ──────────────────────────────────────
    let rollZ = 3.2;
    let rollVel = 0;
    let rollTargetDist = 10;
    let rollReportedDist = 0;
    let rollElapsed = 0;

    const startRoll = () => {
      syncGeometry(true);
      const st = statsRef.current;
      rollTargetDist = computeDistanceTarget(st);
      rollZ = 3.3;
      rollVel = 1.6;
      rollReportedDist = 0;
      rollElapsed = 0;
      workbenchGroup.visible = false;
      corridorGroup.visible = true;
      stoneGroup.position.set(0, 1.55, rollZ);
      stoneGroup.rotation.set(0, 0, 0);
      phaseRef.current = 'rolling';
      setPhase('rolling');
      setFastForward(false);
      setSubmitted(false);
      setRollingDistance(0);
    };

    const returnToWorkbench = () => {
      workbenchGroup.visible = true;
      corridorGroup.visible = false;
      stoneGroup.position.set(0, 0.05, 0);
      stoneGroup.rotation.set(0, 0, 0);
      phaseRef.current = 'workbench';
      setPhase('workbench');
      syncGeometry(true);
    };

    actionsRef.current = {
      generateNewStone,
      startRoll,
      returnToWorkbench,
      refreshColors: () => {
        if (showBumpsRef.current) usedGuideFlag = true;
        syncGeometry(true);
      },
    };

    generateNewStone();

    // ─── Resize & Main Loop ────────────────────────────────────────
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const rawDt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Update dust particles
      let pDirty = false;
      for (let i = 0; i < maxParticles; i++) {
        if (pLife[i] > 0) {
          pLife[i] -= rawDt;
          pVel[i].y -= 4.8 * rawDt;
          pPositions[i * 3] += pVel[i].x * rawDt;
          pPositions[i * 3 + 1] += pVel[i].y * rawDt;
          pPositions[i * 3 + 2] += pVel[i].z * rawDt;
          if (pLife[i] <= 0) {
            pPositions[i * 3 + 1] = -99;
          }
          pDirty = true;
        }
      }
      if (pDirty) {
        pGeo.attributes.position.needsUpdate = true;
      }

      if (phaseRef.current === 'workbench') {
        const cx = orbitDist * Math.cos(orbitPitch) * Math.sin(orbitYaw);
        const cy = orbitDist * Math.sin(orbitPitch) + 0.12;
        const cz = orbitDist * Math.cos(orbitPitch) * Math.cos(orbitYaw);
        camera.position.lerp(new THREE.Vector3(cx, cy, cz), 0.14);
        camera.lookAt(0, 0.05, 0);
      } else if (phaseRef.current === 'rolling') {
        const dt = rawDt * (fastForwardRef.current ? 3.0 : 1.0);
        rollElapsed += dt;
        const totalWorldDist = rollTargetDist * 1.45;
        const currentWorldDist = Math.max(0, 3.3 - rollZ);
        const remaining = Math.max(0, totalWorldDist - currentWorldDist);

        // Accelerate down ramp, then smoothly decelerate based on smoothness/roundness
        if (rollZ > 0) {
          rollVel = Math.min(11.5, rollVel + dt * 9.5);
        } else {
          const decel = Math.max(1.3, (rollVel * rollVel) / (2 * Math.max(0.25, remaining)));
          rollVel = Math.max(0, rollVel - decel * dt);
        }

        const step = rollVel * dt;
        rollZ -= step;

        const rEff = Math.max(0.65, meanRadius);
        const wobbleAmp = Math.max(0, (100 - statsRef.current.roundness) / 100) * 0.24;
        const groundY = rollZ > 0 ? 0.52 + rollZ * 0.25 + rEff : rEff;
        const bounce = Math.abs(Math.sin(rollElapsed * 7.5)) * wobbleAmp * Math.min(1, rollVel / 4);

        stoneGroup.position.set(
          Math.sin(rollElapsed * 4.2) * wobbleAmp * 1.3 * Math.min(1, rollVel / 3),
          groundY + bounce,
          rollZ,
        );
        stoneGroup.rotation.x -= step / rEff;
        stoneGroup.rotation.z = Math.sin(rollElapsed * 4.5) * wobbleAmp * 0.9;

        rollReportedDist = Math.min(rollTargetDist, currentWorldDist / 1.45);
        setRollingDistance(Math.round(rollReportedDist * 10) / 10);

        const targetCam = new THREE.Vector3(3.6, groundY + 2.5, rollZ + 6.2);
        camera.position.lerp(targetCam, 0.12);
        camera.lookAt(0, groundY * 0.6, rollZ - 1.2);

        if (rollZ <= -totalWorldDist + 0.05 || (rollZ < -0.5 && rollVel <= 0.12)) {
          setRollingDistance(rollTargetDist);
          setFinalDistance(rollTargetDist);
          phaseRef.current = 'result';
          setPhase('result');
          recordRollResult({
            distance: rollTargetDist,
            roundness: statsRef.current.roundness,
            smoothness: statsRef.current.smoothness,
            mineralId: statsRef.current.mineralId,
          });
        }
      } else if (phaseRef.current === 'result') {
        stoneGroup.rotation.y += rawDt * 0.35;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.dispose();
    };
  }, [playGrindSound, recordRollResult]);

  const activeMineral = MINERAL_MAP[stats.mineralId] ?? MINERALS[0];

  const handleToggleBumps = () => {
    if (showBumps) {
      setShowBumps(false);
      showBumpsRef.current = false;
      actionsRef.current?.refreshColors();
      return;
    }

    if (stats.usedGuide) {
      setShowBumps(true);
      showBumpsRef.current = true;
      actionsRef.current?.refreshColors();
      return;
    }

    requestRewardedAd({
      placement: 'show-bumps-guide',
      gameSlug: 'marumete-korogashite',
      title: '要把凸起標紅嗎？',
      description: '觀看一段短廣告，在打磨這塊石頭期間，凸起的地方就能一直標紅顯示。',
      onReward: () => {
        setShowBumps(true);
        showBumpsRef.current = true;
        actionsRef.current?.refreshColors();
      },
    });
  };

  const handleSubmitLeaderboard = async () => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gameSlug: 'marumete-korogashite',
          userId: user?.id ?? `guest-${Date.now()}`,
          playerName: user?.name ?? '匿名石匠',
          playerPicture: user?.picture,
          distance: finalDistance,
          roundness: stats.roundness,
          diameter: stats.diameter,
          smoothness: stats.smoothness,
          mineralId: stats.mineralId,
          usedGuide: stats.usedGuide,
        }),
      });
      if (!res.ok) throw new Error('提交失敗');
      setSubmitted(true);
      showToast('成績已提交至排行榜！');
      onScoreSubmitted?.();
    } catch {
      showToast('提交失敗，請稍後再試');
    } finally {
      setSubmitting(false);
    }
  };

  const generateShareCanvas = (): HTMLCanvasElement => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 420;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 800, 420);
    grad.addColorStop(0, '#faf8f5');
    grad.addColorStop(1, '#ebe4d8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 420);

    // Decorative mineral orb
    ctx.save();
    const orbGrad = ctx.createRadialGradient(590, 175, 18, 610, 200, 105);
    orbGrad.addColorStop(0, activeMineral.accentHex);
    orbGrad.addColorStop(0.55, activeMineral.baseHex);
    orbGrad.addColorStop(1, activeMineral.veinHex);
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(610, 200, 100, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#d96b43';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('CAEN Games • 磨圓石頭滾出去', 52, 70);

    ctx.fillStyle = '#1f2328';
    ctx.font = '900 84px sans-serif';
    ctx.fillText(`${finalDistance.toFixed(1)}m`, 52, 180);

    ctx.font = 'bold 28px sans-serif';
    ctx.fillStyle = activeMineral.baseHex;
    ctx.fillText(`礦物：${activeMineral.name} (${activeMineral.nameEn})`, 52, 238);

    ctx.font = '600 22px sans-serif';
    ctx.fillStyle = '#57606a';
    ctx.fillText(`圓度 ${stats.roundness}%   直徑 ${stats.diameter}cm   光滑度 ${stats.smoothness}%`, 52, 294);

    ctx.font = '600 18px sans-serif';
    ctx.fillStyle = '#7f8790';
    ctx.fillText(`玩家：${user?.name ?? '匿名石匠'}`, 52, 355);
    return canvas;
  };

  const handleDownloadResultImage = () => {
    const canvas = generateShareCanvas();
    const link = document.createElement('a');
    link.download = `marumete-${finalDistance.toFixed(1)}m.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('已儲存結果圖片');
  };

  const handleCopyResultImage = async () => {
    try {
      const canvas = generateShareCanvas();
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopiedImg(true);
        setTimeout(() => setCopiedImg(false), 2000);
        showToast('結果圖片已複製到剪貼簿');
      });
    } catch {
      showToast('瀏覽器不支援直接複製圖片，請改用儲存圖片');
    }
  };

  if (webglError) {
    return (
      <div className="game-shell" style={{ padding: 48, textAlign: 'center', color: '#fff' }}>
        <h2 style={{ margin: '0 0 8px' }}>您的瀏覽器無法使用 3D 顯示（WebGL）。</h2>
        <p style={{ margin: 0, opacity: 0.8 }}>請改用最新版本的 Chrome、Safari、Edge 或 Firefox 開啟。</p>
      </div>
    );
  }

  return (
    <div className="game-shell">
      <div className={`game-canvas-wrap ${phase === 'workbench' ? 'tool-active' : ''}`}>
        <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

        {/* Top HUD (Workbench) */}
        {phase === 'workbench' && (
          <>
            <div className="hud-top">
              <div className="hud-chip-group">
                <div className="hud-pill">
                  <span>圓度</span>
                  <span style={{ color: 'var(--jade)' }}>{stats.roundness.toFixed(1)}%</span>
                </div>
                <div className="hud-pill">
                  <span>直徑</span>
                  <span>{stats.diameter.toFixed(1)}cm</span>
                </div>
                <div className="hud-pill">
                  <span>光滑度</span>
                  <span style={{ color: '#2b59c3' }}>{stats.smoothness.toFixed(1)}%</span>
                </div>
                <div className="hud-pill">
                  <span
                    className="hud-mineral-dot"
                    style={{
                      background: stats.mineralReveal > 12 ? activeMineral.baseHex : '#888',
                    }}
                  />
                  <span>
                    {stats.mineralReveal > 12 ? `${activeMineral.name} (${stats.mineralReveal}%)` : '未知原石'}
                  </span>
                </div>
              </div>

              <div className="hud-chip-group">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setMuted((m) => !m)}
                  title={muted ? '開啟音效' : '靜音'}
                >
                  {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <button
                  className={`btn btn-sm ${showBumps ? 'btn-danger' : 'btn-secondary'}`}
                  onClick={handleToggleBumps}
                >
                  <Sparkles size={14} />
                  <span>{showBumps ? '隱藏凸起' : '顯示凸起'}</span>
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setConfirmResetOpen(true)}
                >
                  <RefreshCw size={14} />
                  <span>換一塊新原石</span>
                </button>
              </div>
            </div>

            <div className="hud-hint">
              在石頭上滑動來打磨 • 拖曳背景來轉動石頭
            </div>

            <div className="hud-bottom">
              <div className="tool-dock" role="group" aria-label="打磨工具">
                <button
                  className={`tool-btn coarse ${tool === 'coarse' ? 'active' : ''}`}
                  onClick={() => setTool('coarse')}
                >
                  粗磨
                </button>
                <button
                  className={`tool-btn fine ${tool === 'fine' ? 'active' : ''}`}
                  onClick={() => setTool('fine')}
                >
                  細磨
                </button>
                <button
                  className={`tool-btn polish ${tool === 'polish' ? 'active' : ''}`}
                  onClick={() => setTool('polish')}
                >
                  拋光
                </button>
              </div>

              <div className="hud-right-actions">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => actionsRef.current?.startRoll()}
                >
                  <Play size={18} />
                  <span>滾出去</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* Rolling HUD */}
        {phase === 'rolling' && (
          <>
            <div className="roll-distance-overlay">
              <div className="roll-distance-value">{rollingDistance.toFixed(1)}m</div>
              <div className="roll-distance-sub">
                {stats.mineralReveal > 12 ? activeMineral.name : '原石'} • 圓度 {stats.roundness}%
              </div>
            </div>
            <div className="hud-bottom">
              <button
                className="btn btn-secondary"
                style={{ pointerEvents: 'auto' }}
                onClick={() => actionsRef.current?.returnToWorkbench()}
              >
                <ArrowLeft size={16} />
                <span>返回打磨</span>
              </button>
              <button
                className={`btn ${fastForward ? 'btn-primary' : 'btn-secondary'}`}
                style={{ pointerEvents: 'auto' }}
                onClick={() => setFastForward((v) => !v)}
              >
                <FastForward size={16} />
                <span>{fastForward ? '快轉中 3x' : '快轉'}</span>
              </button>
            </div>
          </>
        )}

        {/* Result Overlay */}
        {phase === 'result' && (
          <div className="result-overlay">
            <div className="result-card">
              <span className="tag tag-gold" style={{ marginBottom: 8 }}>
                滾動結果
              </span>
              <div
                style={{
                  fontSize: '3.2rem',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.05,
                  color: 'var(--ink)',
                }}
              >
                {finalDistance.toFixed(1)}m
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 8,
                  fontWeight: 800,
                  color: activeMineral.baseHex,
                }}
              >
                <span
                  className="hud-mineral-dot"
                  style={{ width: 14, height: 14, background: activeMineral.baseHex }}
                />
                <span>
                  {activeMineral.name}（{activeMineral.rarity}）
                </span>
              </div>

              <div className="result-metrics">
                <div className="result-metric-box">
                  <div className="result-metric-label">圓度</div>
                  <div className="result-metric-val">{stats.roundness}%</div>
                </div>
                <div className="result-metric-box">
                  <div className="result-metric-label">直徑</div>
                  <div className="result-metric-val">{stats.diameter}cm</div>
                </div>
                <div className="result-metric-box">
                  <div className="result-metric-label">光滑度</div>
                  <div className="result-metric-val">{stats.smoothness}%</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 12 }}>
                <button
                  className="btn btn-jade"
                  onClick={handleSubmitLeaderboard}
                  disabled={submitting || submitted}
                >
                  <Trophy size={16} />
                  <span>{submitted ? '已提交排行榜' : submitting ? '提交中...' : '提交排行榜'}</span>
                </button>
                <button className="btn btn-secondary" onClick={handleDownloadResultImage}>
                  <Download size={15} />
                  <span>儲存圖片</span>
                </button>
                <button className="btn btn-secondary" onClick={handleCopyResultImage}>
                  {copiedImg ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedImg ? '已複製' : '複製圖片'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => actionsRef.current?.returnToWorkbench()}
                >
                  <RotateCcw size={16} />
                  <span>繼續打磨</span>
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => actionsRef.current?.generateNewStone()}
                >
                  <span>換一塊新原石</span>
                </button>
                {onViewLeaderboard && (
                  <button className="btn btn-ghost" onClick={onViewLeaderboard}>
                    查看排行榜
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Reset Confirmation Modal */}
        {confirmResetOpen && (
          <div className="result-overlay" style={{ zIndex: 30 }}>
            <div className="result-card" style={{ maxWidth: 380 }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.2rem', fontWeight: 900 }}>
                要換一塊新原石嗎？
              </h3>
              <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                現在打磨的石頭將無法復原。
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    setConfirmResetOpen(false);
                    actionsRef.current?.generateNewStone();
                  }}
                >
                  換一塊新原石
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setConfirmResetOpen(false)}
                >
                  繼續磨這塊
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
