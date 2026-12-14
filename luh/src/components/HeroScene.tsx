"use client";

import { useEffect, useRef } from "react";

type Nav = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/** Prüft, ob das Gerät die 3D-Szene sinnvoll darstellen kann. */
function canRun3D(): boolean {
  const nav = navigator as Nav;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) return false;
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    // Software-Rendering (z. B. ohne GPU) → statisches Motiv.
    if (/swiftshader|llvmpipe|softpipe|software/i.test(renderer)) return false;
    return true;
  } catch {
    return false;
  }
}

/**
 * Lädt die 3D-Szene verzögert (nach dem Seitenaufbau, im Leerlauf) und steuert
 * die Kamera über den Scrollfortschritt. URL-Parameter zum Testen:
 *   ?3d=0  statisches Motiv erzwingen
 *   ?3d=1  3D erzwingen (auch bei Software-Rendering)
 */
export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest<HTMLElement>(".hero");
    if (!canvas || !hero) return;

    const root = document.documentElement;
    const param = new URLSearchParams(window.location.search).get("3d");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const forced = param === "1";

    const fallBack = (reason: string) => {
      hero.dataset.mode = "static";
      hero.dataset.reason = reason;
      root.classList.remove("hero-motion");
      hero.style.removeProperty("--p");
    };

    if (param === "0") return fallBack("param");
    if (!forced && !canRun3D()) return fallBack("capability");

    hero.dataset.mode = "loading";
    let disposed = false;
    let handle: import("@/scene/welfenschloss").SceneHandle | null = null;
    let raf = 0;

    const motion = () => !reduceQuery.matches && root.classList.contains("hero-motion");

    const progress = () => {
      const rect = hero.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      if (range <= 0) return 0;
      return Math.min(1, Math.max(0, -rect.top / range));
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!motion()) return;
        const p = progress();
        hero.style.setProperty("--p", p.toFixed(4));
        handle?.setProgress(p);
      });
    };

    const onReduceChange = () => {
      if (reduceQuery.matches) {
        root.classList.remove("hero-motion");
        hero.style.removeProperty("--p");
        handle?.setReducedMotion(true);
      } else {
        handle?.setReducedMotion(false);
      }
    };

    const start = async () => {
      const { createScene } = await import("@/scene/welfenschloss");
      if (disposed) return;
      try {
        handle = createScene(canvas, {
          reducedMotion: reduceQuery.matches,
          initialProgress: motion() ? progress() : 0,
          skipPerformanceCheck: forced,
          onReady: () => {
            if (!disposed) hero.dataset.mode = "ready";
          },
          onSlow: () => {
            handle?.dispose();
            handle = null;
            fallBack("performance");
          },
        });
        // Prüfmodus (?debug=1): Szene für Vergleichsansichten zugänglich machen
        if (new URLSearchParams(window.location.search).get("debug") === "1") {
          (window as unknown as { __luhScene?: unknown }).__luhScene = handle;
        }
      } catch {
        fallBack("error");
      }
    };

    // Nicht den Seitenaufbau blockieren: erst nach "load" und im Leerlauf starten.
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 1500 });
      else setTimeout(cb, 250);
    };
    const kick = () => idle(() => void start());
    if (document.readyState === "complete") kick();
    else window.addEventListener("load", kick, { once: true });

    window.addEventListener("scroll", onScroll, { passive: true });
    reduceQuery.addEventListener("change", onReduceChange);
    onScroll();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", kick);
      window.removeEventListener("scroll", onScroll);
      reduceQuery.removeEventListener("change", onReduceChange);
      handle?.dispose();
      handle = null;
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" tabIndex={-1} />;
}
