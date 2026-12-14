/**
 * 3D-Szene: Welfenschloss (Hauptgebäude der Leibniz Universität Hannover),
 * eigenes Modell nach Referenzfotos – siehe welfenschloss-model.ts.
 *
 * Wird per dynamic import() erst nach dem Seitenaufbau geladen.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { buildWelfenschloss, type Part } from "./welfenschloss-model";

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
  /** Nur zur Prüfung (?debug=1): feste Kamera, z. B. wie auf einem Referenzfoto. */
  debugView?(pos: [number, number, number], target: [number, number, number], vfov: number): void;
  dispose(): void;
}

type GeoList = THREE.BufferGeometry[];

/* Farben: Deister-Sandstein, Schiefer, dunkle Fenster – an die Fotos angelehnt */
const BG = new THREE.Color("#f4f0e8");
const MATERIALS: Record<Part, THREE.MeshStandardMaterialParameters> = {
  stone: { color: "#cdb487", roughness: 0.9 },
  stoneDark: { color: "#b39b72", roughness: 0.92 },
  trim: { color: "#d8c59c", roughness: 0.82 },
  slate: { color: "#5e656e", roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide },
  glass: { color: "#1f2427", roughness: 0.35, metalness: 0.2, envMapIntensity: 0.45 },
  metal: { color: "#c9b07c", roughness: 0.3, metalness: 1, envMapIntensity: 1.4 },
  lawn: { color: "#b3c094", roughness: 1 },
  paving: { color: "#e2dbcd", roughness: 1 },
  foliage: { color: "#9fb27c", roughness: 0.95 },
  trunk: { color: "#7d705d", roughness: 1 },
};
const NO_SHADOW_CAST: Part[] = ["lawn", "paving", "glass"];

/*
 * Kamerafahrt: ruhige Frontalansicht → leicht seitlich (wie die Schrägansicht
 * der Referenzfotos). Abstände gelten für Querformat und werden je nach
 * Bildformat skaliert, damit die Fassade vollständig lesbar bleibt.
 */
const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 9, 212),
    new THREE.Vector3(-30, 8.5, 198),
    new THREE.Vector3(-62, 9, 176),
    new THREE.Vector3(-88, 11, 150),
  ],
  false,
  "centripetal",
);
const TARGET_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 16, -8),
    new THREE.Vector3(1, 16, -8),
    new THREE.Vector3(4, 15.5, -8),
    new THREE.Vector3(8, 15, -10),
  ],
  false,
  "centripetal",
);
const REF_DIST = CAMERA_PATH.points[0].distanceTo(TARGET_PATH.points[0]);
/** Ruhige Standardansicht für "Bewegung reduzieren": frontale Gesamtansicht. */
const STATIC_PROGRESS = 0;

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
  scene.fog = new THREE.Fog(BG, 260, 620);

  // Weiches Umgebungslicht für hochwertige Reflexe auf Glas und Metall
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.35;

  // Licht: warme, tief stehende Sonne + kühler Himmel
  const hemi = new THREE.HemisphereLight("#dde6f3", "#d9ccb2", 0.9);
  scene.add(hemi);
  // Sonne von vorn links: streift die Fassade, Fensterrahmen werfen weiche Schatten
  const sun = new THREE.DirectionalLight("#fff0d8", 3.1);
  sun.position.set(-130, 120, 170);
  sun.castShadow = true;
  const shadowSize = small ? 2048 : 4096;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  const sc = sun.shadow.camera;
  sc.left = -120;
  sc.right = 120;
  sc.top = 90;
  sc.bottom = -90;
  sc.near = 50;
  sc.far = 480;
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 3;
  scene.add(sun);

  const disposables: { dispose(): void }[] = [envTex, pmrem];

  const mat = (params: THREE.MeshStandardMaterialParameters) => {
    const m = new THREE.MeshStandardMaterial(params);
    disposables.push(m);
    return m;
  };
  const addMerged = (geos: GeoList, material: THREE.Material, cast = true, receive = true) => {
    if (!geos.length) return;
    // Ohne Texturen genügen Position + Normale – vereinheitlicht die Attribute
    const prepared = geos.map((g) => {
      const n = g.index ? g.toNonIndexed() : g;
      for (const name of Object.keys(n.attributes)) {
        if (name !== "position" && name !== "normal") n.deleteAttribute(name);
      }
      if (!n.getAttribute("normal")) n.computeVertexNormals();
      return n;
    });
    const merged = mergeGeometries(prepared, false);
    geos.forEach((g) => g.dispose());
    if (!merged) return;
    disposables.push(merged);
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    scene.add(mesh);
  };

  // Boden
  const groundGeo = new THREE.PlaneGeometry(1600, 1600);
  groundGeo.rotateX(-Math.PI / 2);
  disposables.push(groundGeo);
  const ground = new THREE.Mesh(groundGeo, mat({ color: "#e8e2d5", roughness: 1 }));
  ground.receiveShadow = true;
  scene.add(ground);

  // Gebäude und Vorplatz: je Material eine zusammengefasste Geometrie
  const lists = buildWelfenschloss();
  (Object.keys(lists) as Part[]).forEach((part) => {
    addMerged(lists[part], mat(MATERIALS[part]), !NO_SHADOW_CAST.includes(part), true);
  });

  /* Kamera ---------------------------------------------------------- */
  const camera = new THREE.PerspectiveCamera(35, 1, 1, 1400);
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
    startShift = aspect > 1.2 ? 0.85 : Math.min(0.85, Math.max(0.62, (textEnd + 1) / 2 + 0.03));
  }

  function shiftFor(p: number) {
    const start = startShift;
    const t = Math.min(1, Math.max(0, p / 0.55));
    return start + (0.52 - start) * ease(t);
  }

  let debugCam: { pos: THREE.Vector3; target: THREE.Vector3; vfov: number } | null = null;

  function applyProjection(p: number) {
    const shift = shiftFor(p);
    const fullH = Math.round(height * 2 * shift);
    camera.setViewOffset(width, fullH, 0, 0, width, height);
    // Horizontaler Bildwinkel bleibt annähernd konstant (Hochformat: begrenzt)
    const aspectFull = width / fullH;
    const hfov = THREE.MathUtils.degToRad(width < 700 ? 72 : 56);
    const vfov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hfov / 2) / aspectFull));
    camera.fov = Math.min(width < height ? 100 : 84, Math.max(30, vfov));
    camera.aspect = aspectFull;
    camera.updateProjectionMatrix();
  }

  /** Abstand so wählen, dass die gewünschte Breite der Anlage ins Bild passt. */
  function distanceScale() {
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const aspect = width / Math.max(1, height);
    // Querformat: ganze Anlage (~170 m); Hochformat: Mittelbau mit Türmen und Teil der Flügel
    const visible = aspect >= 1.2 ? 196 : aspect >= 0.9 ? 160 : 112;
    const needed = visible / 2 / Math.tan(hfov / 2) + 8;
    return needed / REF_DIST;
  }

  function placeCamera(p: number) {
    if (debugCam) {
      camera.clearViewOffset();
      camera.fov = debugCam.vfov;
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      camera.position.copy(debugCam.pos);
      camera.lookAt(debugCam.target);
      return;
    }
    const t = ease(Math.min(1, Math.max(0, p)));
    CAMERA_PATH.getPoint(t, camPos);
    TARGET_PATH.getPoint(t, camTarget);
    applyProjection(p);
    const k = distanceScale();
    camPos.sub(camTarget).multiplyScalar(k).add(camTarget);
    camera.position.copy(camPos);
    camera.lookAt(camTarget);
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
    debugView(pos, tgt, vfov) {
      debugCam = { pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...tgt), vfov };
      requestRender();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
