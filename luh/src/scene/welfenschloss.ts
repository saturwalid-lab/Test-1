/**
 * Prozedurales 3D-Modell eines Schlossbaus, frei inspiriert vom Welfenschloss
 * (Hauptgebäude der Leibniz Universität Hannover). Eigene, vereinfachte
 * Interpretation – keine Vermessungs- oder Fremddaten.
 *
 * Wird per dynamic import() erst nach dem Seitenaufbau geladen.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export interface SceneOptions {
  reducedMotion: boolean;
  initialProgress: number;
  skipPerformanceCheck?: boolean;
  onReady: () => void;
  onSlow: () => void;
}

export interface SceneHandle {
  setProgress(p: number): void;
  setReducedMotion(reduced: boolean): void;
  dispose(): void;
}

/* ------------------------------------------------------------------ */
/* Farben – abgestimmt auf die Seite (warmes Weiß, tiefes Blau, Metall) */
/* ------------------------------------------------------------------ */
const BG = new THREE.Color("#f4f0e8");
const STONE = "#e8dcc4";
const STONE_DARK = "#cfc0a3";
const TRIM = "#f3ebdb";
const GLASS = "#1a2e50";
const METAL = "#c9b07c";
const LAWN = "#bcc5a6";
const PATH = "#efe8da";
const FOLIAGE = "#97a585";

/* Kamerafahrt: Positionen und Blickziele entlang des Scrollfortschritts */
const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(-58, 9, 108),
    new THREE.Vector3(-24, 7, 78),
    new THREE.Vector3(18, 12, 64),
    new THREE.Vector3(40, 46, 52),
  ],
  false,
  "centripetal",
);
const TARGET_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(2, 10, 0),
    new THREE.Vector3(0, 10, 0),
    new THREE.Vector3(-2, 9, -4),
    new THREE.Vector3(0, 0, -16),
  ],
  false,
  "centripetal",
);
/** Ruhige Standardansicht für "Bewegung reduzieren". */
const STATIC_PROGRESS = 0.12;

/* ------------------------------------------------------------------ */
/* Geometrie-Helfer                                                     */
/* ------------------------------------------------------------------ */
type GeoList = THREE.BufferGeometry[];

function box(list: GeoList, w: number, h: number, d: number, x: number, y: number, z: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  list.push(g);
}

/** Zinnen entlang einer Kante (in x- oder z-Richtung). */
function crenels(
  list: GeoList,
  from: number,
  to: number,
  y: number,
  fixed: number,
  axis: "x" | "z",
  size = 0.8,
  gap = 0.7,
) {
  const n = Math.floor((to - from + gap) / (size + gap));
  const span = n * size + (n - 1) * gap;
  const start = from + (to - from - span) / 2 + size / 2;
  for (let i = 0; i < n; i++) {
    const c = start + i * (size + gap);
    if (axis === "x") box(list, size, size, 0.6, c, y + size / 2, fixed);
    else box(list, 0.6, size, size, fixed, y + size / 2, c);
  }
}

/** Rundbogenfenster als flache Form (Ursprung: unten Mitte). */
function archShape(w: number, h: number) {
  const r = w / 2;
  const s = new THREE.Shape();
  s.moveTo(-r, 0);
  s.lineTo(r, 0);
  s.lineTo(r, h - r);
  s.absarc(0, h - r, r, 0, Math.PI, false);
  s.lineTo(-r, 0);
  return new THREE.ShapeGeometry(s, 10);
}

interface WindowSpot {
  x: number;
  y: number;
  z: number;
  /** Drehung um die Y-Achse (0 = Fassade zeigt nach +z) */
  ry: number;
  scale?: number;
}

/* ------------------------------------------------------------------ */
/* Gebäude                                                              */
/* ------------------------------------------------------------------ */
function buildCastle() {
  const stone: GeoList = [];
  const stoneDark: GeoList = [];
  const trim: GeoList = [];
  const metal: GeoList = [];
  const windows: WindowSpot[] = [];
  const glassExtra: GeoList = [];

  const H = 13; // Traufhöhe Hauptflügel
  const FRONT = 4.5; // Vorderfront Hauptflügel (z)

  // Sockel
  box(stoneDark, 68, 1.2, 11, 0, 0.6, 0.6);

  // Hauptflügel vorne
  box(stone, 50, H, 9, 0, H / 2, 0);
  // Mittelrisalit
  box(stone, 14, 17.5, 12, 0, 17.5 / 2, 0.5);
  // Risalittürme
  for (const sx of [-1, 1]) {
    const x = sx * 5.6;
    box(stone, 3.2, 23, 3.2, x, 23 / 2, 5.4);
    crenels(trim, x - 1.6, x + 1.6, 23, 7.0, "x", 0.6, 0.5);
    crenels(trim, x - 1.6, x + 1.6, 23, 3.8, "x", 0.6, 0.5);
    const cap = new THREE.ConeGeometry(1.5, 3.6, 4, 1);
    cap.rotateY(Math.PI / 4);
    cap.translate(x, 23 + 1.8 + 0.6, 5.4);
    metal.push(cap);
    // Turmfenster
    windows.push({ x, y: 18.4, z: 7.02, ry: 0, scale: 0.8 });
    windows.push({ x, y: 14.2, z: 7.02, ry: 0, scale: 0.8 });
  }
  // Giebel/Aufsatz Risalit
  box(stone, 6.8, 3, 2, 0, 17.5 + 1.5, 5.4);
  crenels(trim, -3.4, 3.4, 20.5, 6.1, "x", 0.6, 0.5);

  // Eckpavillons + Seitenflügel nach hinten (U-Form mit Innenhof)
  for (const sx of [-1, 1]) {
    const px = sx * 29;
    box(stone, 9, 15.5, 12, px, 15.5 / 2, 0.5);
    box(stone, 8, H, 34, px, H / 2, -21);
    // Ecktürme (achteckig)
    const tx = sx * 33.2;
    const tower = new THREE.CylinderGeometry(1.5, 1.6, 19.5, 8);
    tower.translate(tx, 19.5 / 2, 6.2);
    stone.push(tower);
    const ring = new THREE.CylinderGeometry(1.85, 1.85, 0.5, 8);
    ring.translate(tx, 19.5, 6.2);
    trim.push(ring);
    const cap = new THREE.ConeGeometry(1.7, 4.2, 8);
    cap.translate(tx, 19.75 + 2.1, 6.2);
    metal.push(cap);
    // Zinnen Pavillon
    crenels(trim, px - 4.5, px + 4.5, 15.5, 6.3, "x");
  }
  // Rückflügel
  box(stone, 66, H, 8, 0, H / 2, -38);

  // Zinnen Hauptflügel vorne
  crenels(trim, -24.5, -7, H, FRONT - 0.2, "x");
  crenels(trim, 7, 24.5, H, FRONT - 0.2, "x");
  // Zinnen Risalit
  crenels(trim, -7, -4, 17.5, 6.3, "x");
  crenels(trim, 4, 7, 17.5, 6.3, "x");
  // Zinnen Seitenflügel außen
  for (const sx of [-1, 1]) crenels(trim, -37.5, -5.5, H, sx * 32.8, "z");

  // Gesimse (Stockwerksbänder)
  for (const y of [4.4, 8.6]) {
    box(trim, 50.4, 0.28, 0.4, 0, y, FRONT + 0.1);
    for (const sx of [-1, 1]) {
      box(trim, 9.4, 0.28, 0.4, sx * 29, y + 0.6, 6.6);
      box(trim, 0.4, 0.28, 34, sx * 33.1, y, -21);
    }
    box(trim, 14.4, 0.28, 0.4, 0, y + 1.2, 6.6);
  }
  box(trim, 50.4, 0.5, 0.6, 0, H - 0.25, FRONT + 0.1);

  // Portal
  const portalFrame = archShape(4.4, 6.6);
  portalFrame.translate(0, 1.2, 6.52);
  metal.push(portalFrame);
  const portalGlass = archShape(3.7, 6.1);
  portalGlass.translate(0, 1.2, 6.56);
  glassExtra.push(portalGlass);

  /* Fensterraster ------------------------------------------------- */
  const floors = [1.9, 5.5, 9.7];
  // Hauptflügel vorne (ohne Risalit-/Pavillonbereich)
  for (const y of floors) {
    for (let x = -23; x <= 23.01; x += 2.6) {
      if (Math.abs(x) < 7.8) continue;
      windows.push({ x, y, z: FRONT + 0.02, ry: 0 });
    }
  }
  // Risalit
  for (const y of [6.4, 10.8]) for (const x of [-2.2, 0, 2.2]) windows.push({ x, y, z: 6.52, ry: 0 });
  for (const x of [-2.6, 2.6]) windows.push({ x, y: 2.2, z: 6.52, ry: 0 });
  // Pavillons vorne
  for (const sx of [-1, 1])
    for (const y of [2.1, 6.1, 10.3])
      for (const dx of [-2.2, 0, 2.2]) windows.push({ x: sx * 29 + dx, y, z: 6.52, ry: 0 });
  // Seitenflügel außen
  for (const sx of [-1, 1])
    for (const y of floors)
      for (let z = -36; z <= -6; z += 2.7) windows.push({ x: sx * 33.02, y, z, ry: (sx * Math.PI) / 2 });
  // Pavillons außen
  for (const sx of [-1, 1])
    for (const y of [2.1, 6.1, 10.3])
      for (const z of [-3, 0]) windows.push({ x: sx * 33.52, y, z, ry: (sx * Math.PI) / 2 });

  return { stone, stoneDark, trim, metal, windows, glassExtra };
}

function buildGrounds() {
  const lawn: GeoList = [];
  const path: GeoList = [];
  const foliage: GeoList = [];
  const trunks: GeoList = [];

  // Rasenflächen vor dem Gebäude, getrennt durch einen Mittelweg
  for (const sx of [-1, 1]) {
    const g = new THREE.PlaneGeometry(40, 46);
    g.rotateX(-Math.PI / 2);
    g.translate(sx * 23.5, 0.02, 32);
    lawn.push(g);
  }
  const p = new THREE.PlaneGeometry(7, 52);
  p.rotateX(-Math.PI / 2);
  p.translate(0, 0.03, 32);
  path.push(p);
  const forecourt = new THREE.PlaneGeometry(70, 4);
  forecourt.rotateX(-Math.PI / 2);
  forecourt.translate(0, 0.03, 8.5);
  path.push(forecourt);

  // Bäume: zwei ruhige Reihen und einzelne Gruppen
  const spots: [number, number, number][] = [];
  for (const z of [20, 30, 40]) {
    spots.push([-14, z, 2.4]);
    spots.push([14, z, 2.4]);
  }
  spots.push([-48, 2, 4.2], [-54, 12, 3.6], [-46, 24, 3.2], [48, 4, 4.2], [55, 14, 3.4], [47, 26, 3.0]);
  spots.push([-44, -20, 4], [46, -16, 4.4], [-50, -40, 4.6], [52, -36, 4]);
  for (const [x, z, r] of spots) {
    const crown = new THREE.IcosahedronGeometry(r, 2);
    crown.scale(1, 1.12, 1);
    crown.translate(x, r * 1.15 + 1.6, z);
    foliage.push(crown);
    const trunk = new THREE.CylinderGeometry(0.18, 0.26, 2.2, 6);
    trunk.translate(x, 1.1, z);
    trunks.push(trunk);
  }
  return { lawn, path, foliage, trunks };
}

/* ------------------------------------------------------------------ */
/* Szene                                                                */
/* ------------------------------------------------------------------ */
export function createScene(canvas: HTMLCanvasElement, options: SceneOptions): SceneHandle {
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(BG, 120, 300);

  // Weiches Umgebungslicht für hochwertige Reflexe auf Glas und Metall
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.35;

  // Licht: warme, tief stehende Sonne + kühler Himmel
  const hemi = new THREE.HemisphereLight("#dfe7f4", "#e9dcc6", 0.75);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#ffe2b8", 3.4);
  sun.position.set(-70, 46, 58);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  const sc = sun.shadow.camera;
  sc.left = -75;
  sc.right = 75;
  sc.top = 60;
  sc.bottom = -60;
  sc.near = 10;
  sc.far = 220;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);

  const disposables: { dispose(): void }[] = [envTex, pmrem];

  const mat = (params: THREE.MeshStandardMaterialParameters) => {
    const m = new THREE.MeshStandardMaterial(params);
    disposables.push(m);
    return m;
  };
  const addMerged = (geos: GeoList, material: THREE.Material, cast = true, receive = true) => {
    if (!geos.length) return;
    const merged = mergeGeometries(geos.map((g) => (g.index ? g.toNonIndexed() : g)), false);
    geos.forEach((g) => g.dispose());
    if (!merged) return;
    disposables.push(merged);
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    scene.add(mesh);
  };

  // Boden
  const groundGeo = new THREE.PlaneGeometry(800, 800);
  groundGeo.rotateX(-Math.PI / 2);
  disposables.push(groundGeo);
  const ground = new THREE.Mesh(groundGeo, mat({ color: "#ece6da", roughness: 1 }));
  ground.receiveShadow = true;
  scene.add(ground);

  const castle = buildCastle();
  addMerged(castle.stone, mat({ color: STONE, roughness: 0.82 }));
  addMerged(castle.stoneDark, mat({ color: STONE_DARK, roughness: 0.9 }));
  addMerged(castle.trim, mat({ color: TRIM, roughness: 0.7 }));
  addMerged(castle.metal, mat({ color: METAL, metalness: 1, roughness: 0.32, envMapIntensity: 1.4 }), true, false);

  const grounds = buildGrounds();
  addMerged(grounds.lawn, mat({ color: LAWN, roughness: 1 }), false, true);
  addMerged(grounds.path, mat({ color: PATH, roughness: 1 }), false, true);
  addMerged(grounds.foliage, mat({ color: FOLIAGE, roughness: 0.95 }), true, true);
  addMerged(grounds.trunks, mat({ color: "#8a7c66", roughness: 1 }), true, false);

  // Fenster: Rahmen + Glas als InstancedMesh (zwei Draw-Calls für alle Fenster)
  const glassGeo = archShape(1.2, 2.5);
  const frameGeo = archShape(1.6, 2.9);
  frameGeo.translate(0, -0.2, -0.01);
  disposables.push(glassGeo, frameGeo);
  const glassMat = mat({ color: GLASS, metalness: 0.6, roughness: 0.18, envMapIntensity: 1.2 });
  addMerged(castle.glassExtra, glassMat, false, true);
  const glass = new THREE.InstancedMesh(glassGeo, glassMat, castle.windows.length);
  const frames = new THREE.InstancedMesh(frameGeo, mat({ color: TRIM, roughness: 0.75 }), castle.windows.length);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  castle.windows.forEach((w, i) => {
    const s = w.scale ?? 1;
    q.setFromAxisAngle(up, w.ry);
    m4.compose(new THREE.Vector3(w.x, w.y, w.z), q, new THREE.Vector3(s, s, s));
    glass.setMatrixAt(i, m4);
    // Rahmen minimal hinter dem Glas
    const back = new THREE.Vector3(0, 0, -0.005).applyQuaternion(q);
    m4.compose(new THREE.Vector3(w.x + back.x, w.y, w.z + back.z), q, new THREE.Vector3(s, s, s));
    frames.setMatrixAt(i, m4);
  });
  frames.receiveShadow = true;
  glass.receiveShadow = true;
  scene.add(frames, glass);

  /* Kamera ---------------------------------------------------------- */
  const camera = new THREE.PerspectiveCamera(35, 1, 1, 900);
  const camPos = new THREE.Vector3();
  const camTarget = new THREE.Vector3();

  let reduced = options.reducedMotion;
  let target = reduced ? STATIC_PROGRESS : options.initialProgress;
  let current = target;
  let width = 0;
  let height = 0;

  const ease = (t: number) => t * t * (3 - 2 * t);

  /**
   * Objektivverschiebung (wie bei Architekturfotos): Das Gebäude sitzt
   * unterhalb der Überschrift, ohne dass die Kamera nach oben kippt.
   * "shift" = Bildanteil von oben, an dem das Blickziel erscheint.
   */
  let startShift = 0.7;

  /** Startverschiebung aus der tatsächlichen Höhe des Textblocks ableiten. */
  function measureShift() {
    const visual = canvas.parentElement;
    const content = canvas.closest(".hero")?.querySelector<HTMLElement>(".hero__content");
    if (!visual || !content) return;
    const vr = visual.getBoundingClientRect();
    const cr = content.getBoundingClientRect();
    const textEnd = (cr.bottom - vr.top) / Math.max(1, vr.height);
    const aspect = vr.width / Math.max(1, vr.height);
    // Querformat: Gebäude darf den unteren Textbereich leicht hinterlegen.
    startShift = aspect > 1.2 ? 0.74 : Math.min(0.85, Math.max(0.62, (textEnd + 1) / 2 + 0.03));
  }

  function shiftFor(p: number) {
    const start = startShift;
    const t = Math.min(1, Math.max(0, p / 0.55));
    return start + (0.52 - start) * ease(t);
  }

  function applyProjection(p: number) {
    const shift = shiftFor(p);
    const fullH = Math.round(height * 2 * shift);
    camera.setViewOffset(width, fullH, 0, 0, width, height);
    // Horizontaler Bildwinkel bleibt annähernd konstant (Hochformat: begrenzt)
    const aspectFull = width / fullH;
    const hfov = THREE.MathUtils.degToRad(width < 700 ? 72 : 56);
    const vfov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hfov / 2) / aspectFull));
    camera.fov = Math.min(84, Math.max(30, vfov));
    camera.aspect = aspectFull;
    camera.updateProjectionMatrix();
  }

  function placeCamera(p: number) {
    const t = ease(Math.min(1, Math.max(0, p)));
    CAMERA_PATH.getPoint(t, camPos);
    TARGET_PATH.getPoint(t, camTarget);
    // Hochformat: Kamera etwas weiter zurück, damit mehr vom Gebäude sichtbar bleibt
    const aspect = width / Math.max(1, height);
    if (aspect < 1.2 && aspect >= 0.95) {
      const k = 1 + (1.2 - aspect) * 0.5;
      camPos.sub(camTarget).multiplyScalar(k).add(camTarget);
    }
    camera.position.copy(camPos);
    camera.lookAt(camTarget);
    applyProjection(p);
  }

  function resize() {
    const parent = canvas.parentElement;
    const w = parent?.clientWidth || window.innerWidth;
    const h = parent?.clientHeight || window.innerHeight;
    if (w === width && h === height) return;
    width = w;
    height = h;
    renderer.setSize(w, h, false);
    measureShift();
    requestRender();
  }

  /* Render-Schleife: läuft nur, solange sich etwas bewegt ------------ */
  let raf = 0;
  let last = 0;
  let readyCalled = false;
  let visible = true;
  const frameTimes: number[] = [];
  let checking = !options.skipPerformanceCheck;

  function frame(now: number) {
    raf = 0;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    if (checking && last) frameTimes.push(now - last);
    last = now;

    if (reduced) current = target;
    else current += (target - current) * (1 - Math.exp(-dt * 5));
    if (Math.abs(target - current) < 0.0004) current = target;

    placeCamera(current);
    renderer.render(scene, camera);

    if (!readyCalled) {
      readyCalled = true;
      options.onReady();
    }

    // Leistungsprüfung über die ersten Frames: zu langsam → statisches Motiv
    if (checking && frameTimes.length >= 24) {
      checking = false;
      const sorted = [...frameTimes].sort((a, b) => a - b);
      const median = sorted[Math.floor(sorted.length / 2)];
      if (median > 48) {
        options.onSlow();
        return;
      }
    }

    if (visible && (current !== target || checking)) raf = requestAnimationFrame(frame);
    else last = 0;
  }

  function requestRender() {
    if (!raf && visible) raf = requestAnimationFrame(frame);
  }

  const ro = new ResizeObserver(() => resize());
  if (canvas.parentElement) ro.observe(canvas.parentElement);

  // Außerhalb des Viewports nichts rendern
  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible) requestRender();
  });
  io.observe(canvas);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    options.onSlow();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  resize();
  requestRender();

  return {
    setProgress(p: number) {
      if (reduced) return;
      target = Math.min(1, Math.max(0, p));
      requestRender();
    },
    setReducedMotion(r: boolean) {
      reduced = r;
      if (r) target = STATIC_PROGRESS;
      requestRender();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      scene.traverse((o) => {
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
