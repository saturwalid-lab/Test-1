/**
 * Prozedurales Modell des Welfenschlosses (Hauptgebäude der Leibniz Universität
 * Hannover), nachgebaut nach Referenzfotos (Frontal- und Schrägansicht).
 *
 * Maßeinheit: 1 = ca. 1 Meter. Die Maße sind aus den Fotos geschätzt
 * (Maßstab über Personen vor dem Gebäude) und nicht vermessen.
 *
 * Koordinaten: x = entlang der Hauptfassade (Mitte = Hauptturm),
 * y = Höhe, z = nach vorn (Vorplatz). Vorderkante Mittelbau: z = 0.
 */
import * as THREE from "three";

export type Part = "stone" | "stoneDark" | "trim" | "slate" | "glass" | "metal" | "lawn" | "paving" | "foliage" | "trunk";

export type GeoLists = Record<Part, THREE.BufferGeometry[]>;

const FRONT = 0; // Ausrichtung: Fassade zeigt nach +z
const RIGHT = Math.PI / 2; // Fassade zeigt nach +x
const LEFT = -Math.PI / 2; // Fassade zeigt nach -x

/* ------------------------------------------------------------------ */
/* Baukasten                                                            */
/* ------------------------------------------------------------------ */
class Kit {
  lists: GeoLists = {
    stone: [],
    stoneDark: [],
    trim: [],
    slate: [],
    glass: [],
    metal: [],
    lawn: [],
    paving: [],
    foliage: [],
    trunk: [],
  };
  private m = new THREE.Matrix4();

  /** Geometrie aus lokalem Raum (Fassade zeigt nach +z) an Position setzen. */
  place(part: Part, geo: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0) {
    this.m.makeRotationY(ry).setPosition(x, y, z);
    geo.applyMatrix4(this.m);
    this.lists[part].push(geo);
  }

  /** Quader über seine Grenzen. */
  box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
    const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0));
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    this.lists[part].push(g);
  }

  /** Spiegelsymmetrisch zur Mittelachse (x = 0). */
  boxSym(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
    this.box(part, x0, x1, y0, y1, z0, z1);
    this.box(part, -x1, -x0, y0, y1, z0, z1);
  }

  /**
   * Rundbogenfenster: Glas, vorstehende Bogeneinfassung, optional Mittelpfosten
   * (Zwillingsfenster) und Sohlbank. (x, y, z) = Mitte unten auf der Fassade.
   */
  arch(
    x: number,
    y: number,
    z: number,
    ry: number,
    w: number,
    h: number,
    o: { frame?: number; mullion?: boolean; sill?: boolean; depth?: number } = {},
  ) {
    const t = o.frame ?? Math.min(0.42, Math.max(0.12, w * 0.13));
    const d = o.depth ?? 0.2;
    const glass = new THREE.ShapeGeometry(archShape(w, h), 8);
    glass.translate(0, 0, 0.03);
    this.place("glass", glass, x, y, z, ry);
    if (t > 0) {
      const ring = archShape(w + 2 * t, h + t);
      ring.holes.push(archShape(w, h));
      const frame = new THREE.ExtrudeGeometry(ring, { depth: d, bevelEnabled: false, curveSegments: 8 });
      this.place("trim", frame, x, y, z, ry);
    }
    if (o.mullion) {
      const mull = new THREE.BoxGeometry(Math.max(0.1, w * 0.07), h - w / 2, 0.12);
      mull.translate(0, (h - w / 2) / 2, 0.08);
      this.place("trim", mull, x, y, z, ry);
    }
    if (o.sill !== false && t > 0) {
      const sill = new THREE.BoxGeometry(w + 2 * t + 0.25, 0.16, d + 0.14);
      sill.translate(0, -0.08, (d + 0.14) / 2);
      this.place("trim", sill, x, y, z, ry);
    }
  }

  /** Rechteckfenster (Sockelgeschoss) mit schlichter Rahmung. */
  rect(x: number, y: number, z: number, ry: number, w: number, h: number) {
    const glass = new THREE.PlaneGeometry(w, h);
    glass.translate(0, h / 2, 0.03);
    this.place("glass", glass, x, y, z, ry);
    const ring = rectShape(w + 0.3, h + 0.3);
    ring.holes.push(rectShape(w, h));
    const frame = new THREE.ExtrudeGeometry(ring, { depth: 0.12, bevelEnabled: false });
    frame.translate(0, -0.15, 0);
    this.place("trim", frame, x, y, z, ry);
  }

  /** Reihe gleichmäßig verteilter Rundbögen (Bogengalerie unter der Brüstung). */
  arcade(
    x0: number,
    x1: number,
    y: number,
    z: number,
    ry: number,
    w: number,
    h: number,
    step: number,
    axis: "x" | "z" = "x",
  ) {
    const len = Math.abs(x1 - x0);
    const n = Math.max(1, Math.floor(len / step));
    const start = Math.min(x0, x1) + (len - (n - 1) * step) / 2;
    for (let i = 0; i < n; i++) {
      const c = start + i * step;
      if (axis === "x") this.arch(c, y, z, ry, w, h, { frame: 0.1, depth: 0.12, sill: false });
      else this.arch(z, y, c, ry, w, h, { frame: 0.1, depth: 0.12, sill: false });
    }
  }

  /** Feine Zinnen (Merlons) entlang einer Strecke. */
  merlons(x0: number, z0: number, x1: number, z1: number, y: number, size = 0.45, gap = 0.5, part: Part = "stone") {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const n = Math.max(1, Math.floor((len + gap) / (size + gap)));
    const ry = Math.atan2(-dz, dx);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const g = new THREE.BoxGeometry(size, size * 1.3, 0.42);
      g.translate(0, (size * 1.3) / 2, 0);
      this.place(part, g, x0 + dx * t, y, z0 + dz * t, ry);
    }
  }

  /** Umlaufende Zinnen auf einem Rechteck. */
  merlonRect(x0: number, x1: number, z0: number, z1: number, y: number, size = 0.45, gap = 0.5) {
    this.merlons(x0, z1, x1, z1, y, size, gap);
    this.merlons(x0, z0, x1, z0, y, size, gap);
    this.merlons(x0, z0, x0, z1, y, size, gap);
    this.merlons(x1, z0, x1, z1, y, size, gap);
  }

  /** Fiale: schlanker Pfeiler mit Pyramidenspitze. */
  pinnacle(x: number, y: number, z: number, s = 0.55, h = 1.6) {
    this.box("stone", x - s / 2, x + s / 2, y, y + h, z - s / 2, z + s / 2);
    const cap = new THREE.ConeGeometry(s * 0.72, s * 1.7, 4);
    cap.rotateY(Math.PI / 4);
    cap.translate(x, y + h + s * 0.85, z);
    this.lists.stone.push(cap);
  }

  /** Gesims/Band entlang einer Fassade in x-Richtung. */
  course(x0: number, x1: number, y: number, h: number, zFace: number, proj: number, part: Part = "trim") {
    this.box(part, x0, x1, y, y + h, zFace - 0.2, zFace + proj);
  }

  /** Satteldach mit First in x-Richtung. */
  gableX(x0: number, x1: number, zc: number, depth: number, y0: number, h: number) {
    const s = new THREE.Shape();
    s.moveTo(-depth / 2, 0);
    s.lineTo(depth / 2, 0);
    s.lineTo(0, h);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.abs(x1 - x0), bevelEnabled: false });
    // Extrusion verläuft entlang z → auf x drehen
    g.rotateY(Math.PI / 2);
    g.translate(Math.min(x0, x1), y0, zc);
    this.lists.slate.push(g);
  }

  /** Satteldach mit First in z-Richtung. */
  gableZ(z0: number, z1: number, xc: number, width: number, y0: number, h: number) {
    const s = new THREE.Shape();
    s.moveTo(-width / 2, 0);
    s.lineTo(width / 2, 0);
    s.lineTo(0, h);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.abs(z1 - z0), bevelEnabled: false });
    g.translate(xc, y0, Math.min(z0, z1));
    this.lists.slate.push(g);
  }

  /** Walmdach über einem Rechteck. */
  hip(cx: number, cz: number, w: number, d: number, y0: number, h: number) {
    const along = w >= d;
    const L = along ? w : d;
    const S = along ? d : w;
    const r = (L - S) / 2;
    const A = [-L / 2, 0, -S / 2];
    const B = [L / 2, 0, -S / 2];
    const C = [L / 2, 0, S / 2];
    const D = [-L / 2, 0, S / 2];
    const R1 = [-r, h, 0];
    const R2 = [r, h, 0];
    const tris = [D, C, R2, D, R2, R1, B, A, R1, B, R1, R2, A, D, R1, C, B, R2];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(tris.flat(), 3));
    g.computeVertexNormals();
    if (!along) g.rotateY(Math.PI / 2);
    g.translate(cx, y0, cz);
    this.lists.slate.push(g);
  }

  /** Dreiecksgiebel (Zwerchgiebel) an einer Fassade. */
  pediment(xc: number, y0: number, zFace: number, w: number, h: number, depth: number) {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(w / 2, 0);
    s.lineTo(0, h);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false });
    g.translate(xc, y0, zFace - depth);
    this.lists.stone.push(g);
    // Giebelgesims
    const edge = new THREE.Shape();
    edge.moveTo(-w / 2 - 0.35, -0.25);
    edge.lineTo(w / 2 + 0.35, -0.25);
    edge.lineTo(0, h + 0.25);
    edge.closePath();
    edge.holes.push(
      (() => {
        const hole = new THREE.Path();
        hole.moveTo(-w / 2 + 0.25, 0.05);
        hole.lineTo(w / 2 - 0.25, 0.05);
        hole.lineTo(0, h - 0.3);
        hole.closePath();
        return hole;
      })(),
    );
    const e = new THREE.ExtrudeGeometry(edge, { depth: 0.25, bevelEnabled: false });
    e.translate(xc, y0, zFace);
    this.lists.trim.push(e);
  }

  /** Achteckiger Turmkörper mit Fenstern auf jeder Seite. */
  octagon(
    cx: number,
    cz: number,
    r: number,
    y0: number,
    y1: number,
    part: Part,
    win?: { y: number; w: number; h: number },
  ) {
    const g = new THREE.CylinderGeometry(r, r, y1 - y0, 8);
    g.rotateY(Math.PI / 8);
    g.translate(cx, (y0 + y1) / 2, cz);
    this.lists[part].push(g);
    if (win) {
      const apothem = r * Math.cos(Math.PI / 8);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        this.arch(cx + Math.sin(a) * apothem, win.y, cz + Math.cos(a) * apothem, a, win.w, win.h, {
          frame: 0.1,
          depth: 0.1,
          sill: false,
        });
      }
    }
  }

  /** Rotationskörper (Kuppel, Laterne) mit achteckigem Querschnitt. */
  lathe(part: Part, cx: number, y0: number, cz: number, profile: [number, number][], segments = 8) {
    const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(pts, segments);
    g.rotateY(Math.PI / 8);
    g.translate(cx, y0, cz);
    this.lists[part].push(g);
  }
}

function archShape(w: number, h: number) {
  const r = w / 2;
  const s = new THREE.Shape();
  s.moveTo(-r, 0);
  s.lineTo(r, 0);
  s.lineTo(r, h - r);
  s.absarc(0, h - r, r, 0, Math.PI, false);
  s.lineTo(-r, 0);
  return s;
}

function rectShape(w: number, h: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(w / 2, h);
  s.lineTo(-w / 2, h);
  s.closePath();
  return s;
}

/* ------------------------------------------------------------------ */
/* Maße (aus den Referenzfotos geschätzt)                               */
/* ------------------------------------------------------------------ */
export const DIM = {
  centerHalf: 37.4, // Mittelbau ca. 75 m breit
  centerDepth: 24,
  plinth: 2.6, // Sockelgeschoss
  groundTop: 10.2, // Erdgeschoss bis Brüstungsgesims
  nobleTop: 17.2, // Hauptgeschoss (große Zwillingsfenster)
  galleryTop: 20.6, // Bogengalerie
  eaves: 22.5, // Oberkante Brüstung
  wingEnd: 66, // Seitenflügel bis
  pavilionEnd: 85, // Endpavillons bis (Gesamtbreite ca. 170 m)
  mainTowerTop: 41.4, // Hauptturm inkl. Fialen ca. 41 m
};

/* ------------------------------------------------------------------ */
/* Mittelbau                                                            */
/* ------------------------------------------------------------------ */
function buildCenter(k: Kit) {
  const { centerHalf: CH, centerDepth: CD, plinth: P, eaves: E } = DIM;
  const PAV_Z = 1.2; // Eckrisalite treten leicht vor
  const STRIP_Z = 0.6; // turmartige Wandstreifen
  const PAV_IN = 29;

  // Baukörper
  k.box("stone", -CH, CH, 0, E, -CD, FRONT);
  k.boxSym("stone", -CH, -PAV_IN, 0, E, -CD, PAV_Z);
  k.boxSym("stone", -28.8, -25.4, 0, E + 1.6, -1.2, STRIP_Z);
  k.box("stone", -3.9, 3.9, 0, E, -1.2, 0.35); // Turmachse
  k.boxSym("stone", -18.0, -17.0, 0, E + 0.6, -0.6, 0.3); // Pilaster
  k.boxSym("stone", -4.5, -3.9, 0, E + 0.6, -0.6, 0.45);

  // Sockel (dunkler)
  k.box("stoneDark", -CH - 0.2, CH + 0.2, 0, P, -CD - 0.2, 0.3);
  k.boxSym("stoneDark", -CH - 0.2, -PAV_IN, 0, P, -CD, PAV_Z + 0.3);
  k.boxSym("stoneDark", -29, -25.2, 0, P, -1.2, STRIP_Z + 0.3);

  // Gesimse und Bänder
  const bands: [number, number, number, Part][] = [
    [P, 0.35, 0.3, "trim"],
    [DIM.groundTop, 0.6, 0.55, "trim"],
    [DIM.nobleTop, 0.3, 0.3, "trim"],
    [DIM.galleryTop, 0.9, 0.25, "stoneDark"], // Rundbogenfries
    [E - 0.5, 0.5, 0.55, "trim"], // Hauptgesims
  ];
  for (const [y, h, proj, part] of bands) {
    k.course(-PAV_IN, PAV_IN, y, h, FRONT, proj, part);
    k.course(-CH, -PAV_IN, y, h, PAV_Z, proj, part);
    k.course(PAV_IN, CH, y, h, PAV_Z, proj, part);
    // Seiten
    k.box(part, -CH - proj, -CH + 0.2, y, y + h, -CD, PAV_Z);
    k.box(part, CH - 0.2, CH + proj, y, y + h, -CD, PAV_Z);
  }

  // Brüstung mit feinen Zinnen + Fialen
  k.box("stone", -CH, CH, E, E + 0.55, -0.1, 0.35);
  k.boxSym("stone", -CH, -PAV_IN, E, E + 0.55, PAV_Z - 0.4, PAV_Z + 0.1);
  k.merlons(-PAV_IN, 0.15, PAV_IN, 0.15, E + 0.55, 0.42, 0.48);
  k.merlons(-CH, PAV_Z - 0.1, -PAV_IN, PAV_Z - 0.1, E + 0.55, 0.42, 0.48);
  k.merlons(PAV_IN, PAV_Z - 0.1, CH, PAV_Z - 0.1, E + 0.55, 0.42, 0.48);
  k.merlons(-CH + 0.2, -CD, -CH + 0.2, PAV_Z, E, 0.42, 0.48);
  k.merlons(CH - 0.2, -CD, CH - 0.2, PAV_Z, E, 0.42, 0.48);
  for (const x of [-CH + 0.4, -PAV_IN - 0.2, -27.1, -17.5, -4.2, 4.2, 17.5, 27.1, PAV_IN + 0.2, CH - 0.4]) {
    const z = Math.abs(x) > 28 ? PAV_Z - 0.2 : Math.abs(x) > 26 ? STRIP_Z - 0.2 : 0.1;
    k.pinnacle(x, E + (Math.abs(Math.abs(x) - 27.1) < 0.1 ? 1.6 : 0.4), z);
  }

  // Flaches Walmdach hinter der Brüstung
  k.hip(0, -CD / 2, CH * 2 - 1.5, CD - 1.5, E, 2.4);

  /* Fenster Vorderfront --------------------------------------------- */
  // Bogengalerie unter dem Hauptgesims (durchlaufend)
  const gy = DIM.nobleTop + 0.75;
  const gw = 0.74;
  const gh = 1.85;
  const gs = 1.26;
  k.arcade(-CH + 0.6, -PAV_IN - 0.6, gy, PAV_Z, FRONT, gw, gh, gs);
  k.arcade(PAV_IN + 0.6, CH - 0.6, gy, PAV_Z, FRONT, gw, gh, gs);
  k.arcade(-25.0, -18.2, gy, FRONT, FRONT, gw, gh, gs);
  k.arcade(18.2, 25.0, gy, FRONT, FRONT, gw, gh, gs);
  k.arcade(-16.7, -4.7, gy, FRONT, FRONT, gw, gh, gs);
  k.arcade(4.7, 16.7, gy, FRONT, FRONT, gw, gh, gs);
  k.arcade(-3.5, 3.5, gy, 0.35, FRONT, gw, gh, gs);

  // Hauptgeschoss: große Zwillingsfenster
  const ny = DIM.groundTop + 1.0;
  for (const x of [6.8, 10.8, 14.8, 21.3]) {
    for (const s of [-1, 1]) k.arch(s * x, ny, FRONT, FRONT, 2.25, 4.6, { mullion: true, frame: 0.32 });
  }
  k.arch(0, ny, 0.35, FRONT, 2.25, 4.6, { mullion: true, frame: 0.32 });
  for (const s of [-1, 1]) k.arch(s * 33.2, ny, PAV_Z, FRONT, 2.25, 4.6, { mullion: true, frame: 0.32 });

  // Balkonbrüstung vor den mittleren Fenstern
  const by = DIM.groundTop + 0.6;
  k.box("trim", -17, 17, by, by + 0.18, 0.05, 0.75);
  k.box("trim", -17, 17, by + 0.9, by + 1.05, 0.05, 0.75);
  for (let x = -16.8; x <= 16.8; x += 0.42) k.box("trim", x - 0.08, x + 0.08, by + 0.18, by + 0.9, 0.35, 0.55);

  // Erdgeschoss: zwei Rundbogenportale und Fenster
  for (const s of [-1, 1]) {
    k.arch(s * 11, 0.2, FRONT, FRONT, 4.3, 8.0, { frame: 0.55, depth: 0.45, sill: false });
    k.arch(s * 21.3, 4.6, FRONT, FRONT, 1.9, 3.4, { frame: 0.26 });
    k.arch(s * 33.2, 4.6, PAV_Z, FRONT, 1.9, 3.4, { frame: 0.26 });
    for (const x of [21.3, 33.2]) k.rect(s * x, 0.7, x > 30 ? PAV_Z : FRONT, FRONT, 1.2, 1.1);
    for (const y of [12.4, DIM.nobleTop + 0.9]) k.arch(s * 27.1, y, STRIP_Z, FRONT, 0.55, 2.0, { frame: 0.1, sill: false });
  }

  /* Seitenfronten des Mittelbaus ------------------------------------ */
  for (const s of [-1, 1]) {
    const x = s * CH;
    const ry = s > 0 ? RIGHT : LEFT;
    k.arcade(-CD + 0.8, PAV_Z - 0.8, gy, x, ry, gw, gh, gs, "z");
    for (const z of [-4, -10, -16, -21]) {
      k.arch(x, ny, z, ry, 2.25, 4.6, { mullion: true, frame: 0.32 });
      k.arch(x, 4.6, z, ry, 1.9, 3.4, { frame: 0.26 });
    }
  }
}

/* ------------------------------------------------------------------ */
/* Türme                                                                */
/* ------------------------------------------------------------------ */
function buildTowers(k: Kit) {
  const E = DIM.eaves;

  // Hauptturm (Mitte): quadratisch, Zwillingsfenster, Bogen-Belvedere, Zinnenkranz
  const tz0 = -9.2;
  const tz1 = -1.4;
  const tzc = (tz0 + tz1) / 2;
  const TW = 3.6; // halbe Turmbreite (~7,2 m)
  k.box("stone", -TW, TW, E, 36.4, tz0, tz1);
  k.box("trim", -TW - 0.35, TW + 0.35, 36.4, 37.1, tz0 - 0.35, tz1 + 0.35); // Konsolgesims
  k.box("stone", -TW - 0.15, TW + 0.15, 37.1, 39.6, tz0 - 0.15, tz1 + 0.15); // Belvedere
  k.box("trim", -TW - 0.6, TW + 0.6, 39.6, 40.1, tz0 - 0.6, tz1 + 0.6);
  k.merlonRect(-TW - 0.35, TW + 0.35, tz0 - 0.35, tz1 + 0.35, 40.1, 0.5, 0.42);
  for (const [x, z] of [
    [-TW - 0.3, tz0 - 0.3],
    [TW + 0.3, tz0 - 0.3],
    [-TW - 0.3, tz1 + 0.3],
    [TW + 0.3, tz1 + 0.3],
  ])
    k.pinnacle(x, 40.1, z, 0.6, 1.3);
  // Ecklisenen am Turmschaft
  for (const sx of [-1, 1]) k.box("stone", sx * TW - 0.35, sx * TW + 0.35, E, 36.4, tz1 - 0.2, tz1 + 0.25);
  // Zwillingsfenster + Belvedere-Bögen auf allen vier Seiten
  const faces: [number, number, number][] = [
    [0, tz1, FRONT],
    [0, tz0, Math.PI],
    [TW, tzc, RIGHT],
    [-TW, tzc, LEFT],
  ];
  for (const [fx, fz, ry] of faces) {
    const along = ry === FRONT || ry === Math.PI;
    const span = along ? 6.4 : 6.8;
    const pos = (o: number): [number, number] => (along ? [fx + o, fz] : [fx, fz + o]);
    const [ax, az] = pos(0);
    k.arch(ax, 28.2, az, ry, 1.5, 5.2, { mullion: true, frame: 0.3 });
    // Rundfenster über dem Zwillingsfenster
    const oc = new THREE.RingGeometry(0.0, 0.42, 16);
    oc.translate(0, 34.6, 0.03);
    k.place("glass", oc, ax, 0, az, ry);
    const n = 5;
    for (let i = 0; i < n; i++) {
      const o = -span / 2 + (span / n) * (i + 0.5);
      const [bx, bz] = pos(o);
      const off = 0.15;
      const nx = Math.sin(ry) * off;
      const nz = Math.cos(ry) * off;
      k.arch(bx + nx, 37.45, bz + nz, ry, 0.82, 1.9, { frame: 0.1, depth: 0.1, sill: false });
    }
  }

  // Linker Eckturm: niedrig, achteckig, mit Zinnenkranz
  const lx = -33.2;
  const lz = -6.5;
  k.octagon(lx, lz, 3.9, E, 26.4, "stone", { y: 23.6, w: 0.85, h: 1.8 });
  k.octagon(lx, lz, 4.3, 26.4, 26.9, "trim");
  for (let i = 0; i < 8; i++) {
    const a0 = (i * Math.PI) / 4 - Math.PI / 8;
    const a1 = a0 + Math.PI / 4;
    const r = 4.1;
    k.merlons(lx + Math.sin(a0) * r, lz + Math.cos(a0) * r, lx + Math.sin(a1) * r, lz + Math.cos(a1) * r, 26.9, 0.45, 0.45);
  }

  // Rechter Turm: steht weit zurückgesetzt am Übergang Mittelbau/rechter Flügel.
  // Quadratischer Unterbau, hoher achteckiger Schaft mit schlanken Bogenfenstern,
  // Konsolgesims, Bogengeschoss mit Fialen, glockenförmige Haube, Laterne, Spitze.
  const rx = 45;
  const rz = -15;
  k.box("stone", rx - 3.9, rx + 3.9, 0, 14.5, rz - 3.9, rz + 3.9);
  k.box("trim", rx - 4.15, rx + 4.15, 14.5, 15.0, rz - 4.15, rz + 4.15);
  for (const o of [-1.5, 1.5]) k.arch(rx + o, 10.6, rz + 3.9, FRONT, 1.0, 2.6, { frame: 0.14 });
  k.octagon(rx, rz, 3.6, 15.0, 31.0, "stone", { y: 20.6, w: 0.9, h: 5.4 });
  k.octagon(rx, rz, 4.0, 31.0, 31.7, "trim"); // Konsolgesims
  k.octagon(rx, rz, 3.75, 31.7, 35.1, "stone", { y: 32.2, w: 0.75, h: 2.0 });
  k.octagon(rx, rz, 4.05, 35.1, 35.5, "trim");
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const r = 3.95;
    k.pinnacle(rx + Math.sin(a) * r, 35.5, rz + Math.cos(a) * r, 0.42, 0.9);
  }
  k.lathe("slate", rx, 35.5, rz, [
    [3.6, 0],
    [3.5, 0.5],
    [3.2, 1.2],
    [2.6, 1.95],
    [1.8, 2.5],
    [1.15, 2.8],
    [0, 2.8],
  ]);
  k.octagon(rx, rz, 1.05, 38.3, 40.1, "stone", { y: 38.6, w: 0.48, h: 1.2 });
  k.lathe("slate", rx, 40.1, rz, [
    [1.2, 0],
    [1.1, 0.45],
    [0.7, 0.9],
    [0.15, 1.15],
    [0, 1.15],
  ]);
  const spire = new THREE.ConeGeometry(0.12, 2.6, 8);
  spire.translate(rx, 41.25 + 1.3, rz);
  k.lists.metal.push(spire);
  const ball = new THREE.SphereGeometry(0.22, 12, 8);
  ball.translate(rx, 41.6, rz);
  k.lists.metal.push(ball);
}

/* ------------------------------------------------------------------ */
/* Seitenflügel und Endpavillons                                        */
/* ------------------------------------------------------------------ */
function buildWings(k: Kit) {
  const { plinth: P } = DIM;
  for (const s of [-1, 1]) {
    const x0 = DIM.centerHalf;
    const x1 = DIM.wingEnd;
    const zf = -2.6; // Vorderkante Flügel (leicht zurückgesetzt)
    const lo = (a: number, b: number) => [s * a, s * b].sort((m, n) => m - n) as [number, number];

    // Flügel: Sockel + hohes Bogenfenstergeschoss + Schieferdach
    const [wx0, wx1] = lo(x0, x1);
    k.box("stone", wx0, wx1, 0, 10.2, -17, zf);
    k.box("stoneDark", wx0, wx1, 0, P, -17.2, zf + 0.3);
    k.course(wx0, wx1, P, 0.3, zf, 0.3);
    k.course(wx0, wx1, 9.5, 0.7, zf, 0.55);
    k.gableX(wx0, wx1, -9.8, 15.4, 10.2, 4.4);
    for (const cx of [46, 58]) k.box("stoneDark", s * cx - 0.6, s * cx + 0.6, 12, 15.6, -9, -7.6);
    for (let i = 0; i < 9; i++) {
      const x = s * (40.3 + i * 2.95);
      k.arch(x, 3.5, zf, FRONT, 2.1, 4.5, { mullion: true, frame: 0.24 });
      k.rect(x, 0.75, zf, FRONT, 1.0, 1.1);
    }

    // Endpavillon: zwei Geschosse, Walmdach, Zwerchgiebel mit großem Bogenfenster
    const [px0, px1] = lo(x1, DIM.pavilionEnd);
    const pf = -0.8;
    const pc = s * ((x1 + DIM.pavilionEnd) / 2);
    k.box("stone", px0, px1, 0, 15.6, -24, pf);
    k.box("stoneDark", px0, px1, 0, P, -24.2, pf + 0.3);
    k.course(px0, px1, P, 0.3, pf, 0.3);
    k.course(px0, px1, 8.9, 0.35, pf, 0.3);
    k.course(px0, px1, 15.0, 0.6, pf, 0.6);
    k.box("trim", s > 0 ? px1 - 0.2 : px0 - 0.6, s > 0 ? px1 + 0.6 : px0 + 0.2, 15.0, 15.6, -24, pf);
    k.hip((px0 + px1) / 2, -12.4, px1 - px0 + 0.8, 24.4, 15.6, 4.8);
    k.box("stone", pc - 3.4, pc + 3.4, 15.6, 16.2, -3, pf);
    k.pediment(pc, 16.2, pf, 7.2, 3.0, 2.4);
    for (const o of [-6.7, -3.1, 3.1, 6.7]) {
      k.arch(pc + o, 4.0, pf, FRONT, 1.75, 3.3, { frame: 0.24 });
      k.arch(pc + o, 10.2, pf, FRONT, 1.75, 3.2, { frame: 0.24 });
      k.rect(pc + o, 0.75, pf, FRONT, 1.0, 1.1);
    }
    k.arch(pc, 4.0, pf, FRONT, 1.75, 3.3, { frame: 0.24 });
    k.arch(pc, 10.0, pf, FRONT, 2.4, 4.4, { mullion: true, frame: 0.32 });
    // Außenseite des Pavillons
    const sx = s * DIM.pavilionEnd;
    const sry = s > 0 ? RIGHT : LEFT;
    for (const z of [-4.5, -9.5, -14.5, -19.5]) {
      k.arch(sx, 4.0, z, sry, 1.75, 3.3, { frame: 0.24 });
      k.arch(sx, 10.2, z, sry, 1.75, 3.2, { frame: 0.24 });
    }

    // Rückwärtige Flügel (Innenhöfe) – nur als ruhige Baumasse
    const [bx0, bx1] = lo(70, 82);
    k.box("stone", bx0, bx1, 0, 13.5, -72, -24);
    k.gableZ(-72, -24, s * 76, 12.6, 13.5, 4.2);
    for (let z = -28; z > -70; z -= 3.6) k.arch(s * 82, 4.5, z, sry, 1.6, 3.2, { frame: 0.2 });
  }
  // Rückflügel und mittlerer Hofflügel
  k.box("stone", -82, 82, 0, 13.5, -84, -72);
  k.gableX(-82, 82, -78, 12.6, 13.5, 4.2);
  k.box("stone", -10, 10, 0, 17, -72, -24);
  k.gableZ(-72, -24, 0, 20.4, 17, 4.2);
}

/* ------------------------------------------------------------------ */
/* Vorplatz                                                             */
/* ------------------------------------------------------------------ */
function buildGrounds(k: Kit) {
  const paving = new THREE.PlaneGeometry(200, 78);
  paving.rotateX(-Math.PI / 2);
  paving.translate(0, 0.02, 38);
  k.lists.paving.push(paving);

  // Ovale Rasenfläche vor dem Hauptturm
  const oval = new THREE.CircleGeometry(1, 64);
  oval.rotateX(-Math.PI / 2);
  oval.scale(17, 1, 10.5);
  oval.translate(0, 0.05, 36);
  k.lists.lawn.push(oval);
  // Rasenflächen links und rechts
  for (const s of [-1, 1]) {
    const lawn = new THREE.PlaneGeometry(68, 56);
    lawn.rotateX(-Math.PI / 2);
    lawn.translate(s * 60, 0.04, 44);
    k.lists.lawn.push(lawn);
    const strip = new THREE.PlaneGeometry(44, 5);
    strip.rotateX(-Math.PI / 2);
    strip.translate(s * 52, 0.04, 3.2);
    k.lists.lawn.push(strip);
  }

  // Laubbäume (vereinfachte, weiche Kronen)
  const trees: [number, number, number][] = [
    [-24, 11, 2.5],
    [24, 11, 2.5],
    [-47, 15, 4.2],
    [47, 13, 4.4],
    [-66, 24, 4.8],
    [70, 22, 4.6],
    [-92, 12, 5.2],
    [94, 14, 5.0],
    [-84, 40, 4.4],
    [86, 44, 4.2],
    [-58, -48, 6.5],
    [52, -52, 6.8],
    [-20, -96, 7],
    [24, -100, 7.5],
    [-104, -30, 6],
    [106, -24, 6.4],
  ];
  for (const [x, z, r] of trees) {
    const crown = new THREE.IcosahedronGeometry(r, 3);
    crown.scale(1, 1.22, 1);
    crown.translate(x, r * 1.22 + 2.6, z);
    k.lists.foliage.push(crown);
    const crown2 = new THREE.IcosahedronGeometry(r * 0.72, 2);
    crown2.translate(x + r * 0.45, r * 1.05 + 2.4, z + r * 0.25);
    k.lists.foliage.push(crown2);
    const trunk = new THREE.CylinderGeometry(r * 0.06, r * 0.09, 3.4, 7);
    trunk.translate(x, 1.7, z);
    k.lists.trunk.push(trunk);
  }
}

/** Baut das komplette Modell und liefert die Geometrien je Material. */
export function buildWelfenschloss(): GeoLists {
  const k = new Kit();
  buildCenter(k);
  buildTowers(k);
  buildWings(k);
  buildGrounds(k);
  return k.lists;
}
