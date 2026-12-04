/* =========================================================
   Nordlicht – Winter- & Weihnachts-Edition
   Schneefall · Lichterkette · Christbaumkugeln · Countdown
   Keine externen Dienste, keine Abhängigkeiten.
   ========================================================= */
(() => {
  'use strict';

  /* ---- Einstellungen ------------------------------------ */
  // HAUPTSCHALTER: true = Weihnachts-Edition an, false = Seite ganz normal.
  // (Bei true gilt zusätzlich der Zeitraum SEASON_START … SEASON_END.)
  const WINTER_ENABLED = false;
  const SEASON_START = new Date(2026, 10, 15);           // 15.11.2026
  const SEASON_END = new Date(2027, 0, 7);               // bis einschl. 06.01.2027
  const PROMO_END = new Date(2026, 11, 31, 23, 59, 59);  // Aktionsende
  const STORE_SNOW = 'nl-snow';
  const STORE_BAR = 'nl-xbar-closed';

  const root = document.documentElement;
  const q = new URLSearchParams(location.search).get('winter'); // ?winter=1 / 0 zum Testen
  const now = new Date();
  const inSeason = q === '1' || (WINTER_ENABLED && q !== '0' && now >= SEASON_START && now < SEASON_END);
  if (!inSeason) return;
  root.classList.add('is-winter');

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const svgNS = 'http://www.w3.org/2000/svg';
  const store = {
    get: (k, s = localStorage) => { try { return s.getItem(k); } catch { return null; } },
    set: (k, v, s = localStorage) => { try { s.setItem(k, v); } catch { /* privat */ } },
  };
  const isHome = !!$('#winter-aktion');
  const promoHref = isHome ? '#winter-aktion' : 'index.html#winter-aktion';
  const promoActive = () => Date.now() < PROMO_END.getTime();

  const FLAKE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2M3.6 10.2l3.2-.9-.7-3.3M20.4 13.8l-3.2.9.7 3.3M3.6 13.8l3.2.9-.7 3.3M20.4 10.2l-3.2-.9.7-3.3"/></g></svg>';

  /* =======================================================
     1) Aktions-Leiste
     ======================================================= */
  if (promoActive() && !store.get(STORE_BAR, sessionStorage)) {
    const bar = document.createElement('div');
    bar.className = 'xbar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Winter-Aktion');
    bar.innerHTML = `
      <span class="xbar__flake">${FLAKE_SVG}</span>
      <span><strong>Winter-Aktion:</strong> Wallbox geschenkt<span class="xbar__hide-s"> zu jeder Solaranlage</span> · noch <span class="xbar__time" data-xbar-time></span></span>
      <a href="${promoHref}">Mehr&nbsp;›</a>
      <button class="xbar__close" type="button" aria-label="Hinweis schließen"><svg viewBox="0 0 12 12"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>`;
    document.body.insertBefore(bar, $('.gnav') || document.body.firstChild);
    $('.xbar__close', bar).addEventListener('click', () => {
      store.set(STORE_BAR, '1', sessionStorage);
      if (reduceMotion) return bar.remove();
      bar.classList.add('is-closing');
      bar.addEventListener('animationend', () => bar.remove(), { once: true });
    });
  }

  /* =======================================================
     2) Mütze aufs Logo
     ======================================================= */
  $$('.brand').forEach((b) => {
    b.insertAdjacentHTML('afterbegin', `
      <svg class="brand__hat" viewBox="0 0 44 36" aria-hidden="true">
        <defs><linearGradient id="hat-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b81"/><stop offset="1" stop-color="#c8102e"/></linearGradient></defs>
        <path d="M6 28 C8 14 18 4 30 4 C36 4 40 8 41 14 C36 10 31 11 29 16 L34 28 Z" fill="url(#hat-g)"/>
        <rect x="2" y="25" width="34" height="9" rx="4.5" fill="#fff"/>
        <circle cx="40" cy="15" r="4" fill="#fff"/>
      </svg>`);
  });

  /* =======================================================
     3) Lichterkette (hängt an der Sticky-Navigation)
     ======================================================= */
  const host = $('.lnav') || $('.gnav');
  if (host) {
    const wrap = document.createElement('div');
    wrap.className = 'lights';
    wrap.setAttribute('aria-hidden', 'true');
    host.appendChild(wrap);
    const COLORS = ['#ffd27a', '#3cf2b0', '#33c7ff', '#ff4d6d', '#8f7bff', '#fff4d6'];

    const build = () => {
      const w = wrap.clientWidth || innerWidth;
      const span = w < 700 ? 150 : 220;              // Abstand der Aufhängepunkte
      const segs = Math.max(2, Math.round(w / span));
      const sw = w / segs, sag = 12;
      let d = 'M0 0', bulbs = '';
      let i = 0;
      for (let s = 0; s < segs; s++) {
        const x0 = s * sw, x1 = x0 + sw;
        d += ` Q${x0 + sw / 2} ${sag * 2} ${x1} 0`;
        const n = sw > 180 ? 5 : 4;
        for (let k = 1; k <= n; k++) {
          const t = k / (n + 1);
          const x = x0 + sw * t;
          const y = 2 * (1 - t) * t * sag * 2;      // Punkt auf der quadratischen Kurve
          const c = COLORS[i++ % COLORS.length];
          bulbs += `<g class="lights__bulb" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
            <rect class="lights__cap" x="-2.2" y="0" width="4.4" height="4" rx="1"/>
            <path class="lights__glass" style="--c:${c}" fill="${c}" d="M0 3.4 C3.6 3.4 4.6 8 4.2 11 C3.8 14 1.8 16 0 16 C-1.8 16 -3.8 14 -4.2 11 C-4.6 8 -3.6 3.4 0 3.4Z"/>
          </g>`;
        }
      }
      wrap.innerHTML = `<svg viewBox="0 0 ${w} 34" preserveAspectRatio="none"><path class="lights__wire" d="${d}"/>${bulbs}</svg>`;
    };
    build();
    let rw;
    addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(build, 200); });
  }

  /* =======================================================
     4) Schneefall (Canvas über der ganzen Seite)
     ======================================================= */
  const canvas = document.createElement('canvas');
  canvas.className = 'snow';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Vorgerenderte Sprites: weiche Flocke (Bokeh) + Kristall
  const sprite = (size, draw) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    return c;
  };
  const SOFT = sprite(64, (g, s) => {
    const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(.35, 'rgba(240,250,255,.85)');
    r.addColorStop(1, 'rgba(220,240,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, s, s);
  });
  const CRYSTAL = sprite(64, (g, s) => {
    g.translate(s / 2, s / 2);
    g.strokeStyle = 'rgba(255,255,255,.95)';
    g.lineCap = 'round';
    g.shadowColor = 'rgba(180,230,255,.9)'; g.shadowBlur = 6;
    for (let a = 0; a < 6; a++) {
      g.save(); g.rotate((a * Math.PI) / 3);
      g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -24); g.stroke();
      g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(0, -10); g.lineTo(-6, -16); g.moveTo(0, -10); g.lineTo(6, -16);
      g.moveTo(0, -17); g.lineTo(-4, -21); g.moveTo(0, -17); g.lineTo(4, -21); g.stroke();
      g.restore();
    }
  });

  let heroSnow = null, heroCtx = null;
  let W = 0, H = 0, dpr = 1, flakes = [], sparks = [], raf = 0, last = 0;
  let wind = 0, windTarget = 0, mouseX = -1, lastScroll = scrollY, scrollV = 0;
  const rand = (a, b) => a + Math.random() * (b - a);

  const makeFlake = (initial) => {
    const z = Math.random() ** 1.6;                   // Tiefe 0 (fern) … 1 (nah)
    const crystal = z > .82 && Math.random() < .35;
    return {
      x: rand(0, W), y: initial ? rand(-H, H) : rand(-60, -10),
      z, crystal,
      r: crystal ? 4 + z * 7 : 1 + z * 4.6,
      vy: 18 + z * 70,                               // px/s
      sw: rand(.4, 1.4), ph: rand(0, Math.PI * 2),   // Schwingen
      a: .35 + z * .6,
      rot: rand(0, 6.28), vr: rand(-.8, .8),
    };
  };

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(220, (W * H) / (W < 700 ? 9000 : 7500)));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  };

  const frame = (t) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;

    // Wind: sanftes Grundrauschen + Maus + Scrollen
    const base = Math.sin(t / 5200) * 14 + Math.sin(t / 1900) * 6;
    windTarget = base + (mouseX >= 0 ? ((mouseX / W) - .5) * 70 : 0);
    wind += (windTarget - wind) * Math.min(1, dt * 1.5);
    scrollV *= Math.pow(.02, dt);

    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.ph += dt * f.sw;
      f.x += (Math.sin(f.ph) * 14 * f.sw + wind * (.4 + f.z)) * dt;
      f.y += (f.vy - scrollV * (.15 + f.z * .5)) * dt;
      f.rot += f.vr * dt;
      if (f.y > H + 20 || f.y < -80) Object.assign(f, makeFlake(false), f.y < -80 ? { y: H + 10 } : {});
      if (f.x > W + 20) f.x = -20; else if (f.x < -20) f.x = W + 20;

      const s = f.r * 2;
      ctx.globalAlpha = f.a;
      if (f.crystal) {
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
        ctx.drawImage(CRYSTAL, -s, -s, s * 2, s * 2);
        ctx.restore();
      } else {
        ctx.drawImage(SOFT, f.x - s, f.y - s, s * 2, s * 2);
      }
    }

    // Glitzer-Funken (Klick)
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.life -= dt;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      p.vy += 160 * dt; p.vx *= .985;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const k = p.life / p.max;
      ctx.globalAlpha = k;
      const s = p.r * (0.6 + k * .8);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot += dt * 3);
      ctx.drawImage(p.crystal ? CRYSTAL : SOFT, -s, -s, s * 2, s * 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // Hero-Ebene: Schnee hinter den Hero-Text kopieren
    if (heroSnow) {
      const r = heroSnow.getBoundingClientRect();
      if (r.bottom > 0 && r.top < H) {
        const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
        if (heroSnow.width !== w || heroSnow.height !== h) { heroSnow.width = w; heroSnow.height = h; }
        heroCtx.clearRect(0, 0, w, h);
        heroCtx.drawImage(canvas, Math.round(-r.left * dpr), Math.round(-r.top * dpr));
      }
    }
  };

  let snowOn = false;
  const start = () => { if (!raf && snowOn && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const setSnow = (on, persist) => {
    snowOn = on;
    canvas.classList.toggle('is-on', on);
    heroSnow?.classList.toggle('is-on', on);
    toggle.setAttribute('aria-pressed', String(on));
    toggle.setAttribute('aria-label', on ? 'Schneefall ausschalten' : 'Schneefall einschalten');
    if (persist) store.set(STORE_SNOW, on ? '1' : '0');
    if (on) start(); else setTimeout(() => { if (!snowOn) { stop(); ctx.clearRect(0, 0, W, H); heroCtx?.clearRect(0, 0, heroSnow.width, heroSnow.height); } }, 1300);
  };

  const toggle = document.createElement('button');
  toggle.className = 'snow-toggle';
  toggle.type = 'button';
  toggle.innerHTML = FLAKE_SVG;
  document.body.appendChild(toggle);
  toggle.addEventListener('click', () => setSnow(!snowOn, true));

  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouseX = e.clientX; }, { passive: true });
  document.addEventListener('pointerleave', () => { mouseX = -1; });
  addEventListener('scroll', () => {
    const y = scrollY; scrollV = Math.max(-600, Math.min(600, scrollV + (y - lastScroll) * 2)); lastScroll = y;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  // Klick → kleiner Schnee-Glitzer (nicht auf Formularfeldern)
  addEventListener('pointerdown', (e) => {
    if (!snowOn || e.target.closest('input, textarea, select, label')) return;
    for (let i = 0; i < 14; i++) {
      const a = rand(0, Math.PI * 2), v = rand(60, 220);
      sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, r: rand(2, 6), rot: rand(0, 6), crystal: Math.random() < .4, life: rand(.6, 1.1), max: 1.1 });
    }
    if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
  }, { passive: true });

  const saved = store.get(STORE_SNOW);
  setSnow(saved ? saved === '1' : !reduceMotion, false);

  /* =======================================================
     5) Hero: Sterne, Gruß, Schneeverwehung
     ======================================================= */
  const heroSticky = $('.hero__sticky');
  if (heroSticky) {
    heroSticky.insertAdjacentHTML('afterbegin', '<div class="hero__stars" aria-hidden="true"></div>');
    heroSnow = document.createElement('canvas');
    heroSnow.className = 'hero__snow snow';
    heroSnow.setAttribute('aria-hidden', 'true');
    heroSnow.classList.toggle('is-on', snowOn);
    ($('.hero__vignette', heroSticky) || heroSticky.firstChild).after(heroSnow);
    heroCtx = heroSnow.getContext('2d');
    const content = $('.hero__content', heroSticky);
    content?.insertAdjacentHTML('afterbegin', `<p class="hero__xmas" data-winter><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 7.9H23l-6.8 4.9 2.6 7.9L12 17.3l-6.8 4.9 2.6-7.9L1 9.4h8.4z"/></svg><span class="x-grad">Frohe Weihnachten &amp; ein strahlendes 2027</span></p>`);
    heroSticky.insertAdjacentHTML('beforeend', `<div class="hero__drift" aria-hidden="true"><svg viewBox="0 0 1200 90" preserveAspectRatio="none">
      <path d="M0 60 C120 30 230 40 330 55 C430 70 520 22 640 30 C760 38 840 66 950 52 C1050 40 1130 26 1200 38 L1200 90 L0 90Z" fill="rgba(220,240,255,.18)"/>
      <path d="M0 72 C140 52 260 64 380 70 C500 76 600 48 720 54 C840 60 940 80 1060 68 C1130 62 1170 60 1200 62 L1200 90 L0 90Z" fill="rgba(240,248,255,.35)"/>
    </svg></div>`);
  }

  /* =======================================================
     6) Winter-Aktion: Kugeln, Countdown, CTA
     ======================================================= */
  const section = $('#winter-aktion');
  if (section) {
    if (!promoActive()) { section.remove(); $('#fn-5')?.remove(); return; }

    // --- Christbaumkugeln mit Feder-Physik ---
    const holder = $('.winter__ornaments', section);
    const ORN = [
      { left: '4%', len: 70, s: 58, c1: '#ff8fa3', c2: '#c8102e', type: 'ball' },
      { left: '15%', len: 130, s: 44, c1: '#ffe3a3', c2: '#d99a1e', type: 'star' },
      { left: '86%', len: 95, s: 62, c1: '#9ff8d6', c2: '#0f9e74', type: 'ball' },
      { left: '95%', len: 50, s: 40, c1: '#b8ecff', c2: '#2a7fd1', type: 'drop' },
      { left: '75%', len: 150, s: 36, c1: '#d3c9ff', c2: '#5b45d6', type: 'ball' },
    ];
    const shape = (o, i) => {
      const id = `og${i}`;
      const defs = `<defs>
        <radialGradient id="${id}" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".18" stop-color="${o.c1}"/><stop offset="1" stop-color="${o.c2}"/></radialGradient>
        <linearGradient id="${id}c" x1="0" x2="1"><stop offset="0" stop-color="#8a6a2a"/><stop offset=".5" stop-color="#ffe3a3"/><stop offset="1" stop-color="#8a6a2a"/></linearGradient></defs>`;
      const cap = '<rect x="42" y="0" width="16" height="12" rx="2.5" fill="url(#' + id + 'c)"/><path d="M47 0a3 3 0 0 1 6 0" fill="none" stroke="#c9a85a" stroke-width="1.6"/>';
      if (o.type === 'star') return `<svg viewBox="0 0 100 100">${defs}<path d="M50 4l13 30 32 3-24 21 7 32-28-17-28 17 7-32L5 37l32-3z" fill="url(#${id})"/><path d="M50 4l13 30 32 3-24 21" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/></svg>`;
      if (o.type === 'drop') return `<svg viewBox="0 0 100 150">${defs}${cap}<path d="M50 10 C78 40 90 75 90 98 A40 40 0 0 1 10 98 C10 75 22 40 50 10Z" fill="url(#${id})"/><ellipse cx="34" cy="80" rx="7" ry="16" fill="rgba(255,255,255,.35)" transform="rotate(20 34 80)"/></svg>`;
      return `<svg viewBox="0 0 100 112">${defs}${cap}<circle cx="50" cy="62" r="46" fill="url(#${id})"/>
        <path d="M8 56 Q50 74 92 56" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/>
        <path d="M10 70 Q50 88 90 70" fill="none" stroke="rgba(255,236,180,.6)" stroke-width="1.4"/>
        <ellipse cx="33" cy="42" rx="10" ry="6" fill="rgba(255,255,255,.55)" transform="rotate(-35 33 42)"/></svg>`;
    };
    const orns = ORN.map((o, i) => {
      const el = document.createElement('div');
      el.className = 'orn';
      el.style.cssText = `left:${o.left};--len:${o.len}px;--s:${o.s}px;margin-left:${-o.s / 2}px`;
      el.innerHTML = `<span class="orn__thread"></span>${shape(o, i)}`;
      holder.appendChild(el);
      return { el, a: rand(-.15, .15), v: 0, len: o.len + o.s, ph: rand(0, 6) };
    });

    if (!reduceMotion) {
      let mx = -9999, my = -9999, pmx = 0, oraf = 0, olast = 0, onScreen = false;
      addEventListener('pointermove', (e) => {
        const dx = e.clientX - pmx; pmx = e.clientX; mx = e.clientX; my = e.clientY;
        orns.forEach((o) => {
          const r = o.el.getBoundingClientRect();
          const cx = r.left + r.width / 2, cy = r.bottom - r.width / 2;
          if (Math.hypot(mx - cx, my - cy) < r.width * .9) o.v += dx * .004; // anstupsen
        });
      }, { passive: true });
      const tick = (t) => {
        oraf = requestAnimationFrame(tick);
        const dt = Math.min(.05, (t - (olast || t)) / 1000); olast = t;
        orns.forEach((o) => {
          const g = 9.8 * 140 / o.len;
          const breeze = Math.sin(t / 1400 + o.ph) * .25 + wind * .004;
          o.v += (-g * Math.sin(o.a) + breeze) * dt;
          o.v *= Math.pow(.55, dt);
          o.a += o.v * dt;
          o.el.style.transform = `rotate(${(o.a * 57.3).toFixed(2)}deg)`;
        });
      };
      new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen && !oraf) { olast = 0; oraf = requestAnimationFrame(tick); }
        else if (!onScreen) { cancelAnimationFrame(oraf); oraf = 0; }
      }).observe(section);
    }

    // --- Tannenbaum-Lichter zufällig takten ---
    $$('.tree__dot', section).forEach((d) => {
      d.style.setProperty('--tw', `${(1.4 + Math.random() * 2).toFixed(2)}s`);
      d.style.setProperty('--td', `${(-Math.random() * 3).toFixed(2)}s`);
    });

    // --- CTA füllt das Kontaktformular vor ---
    $$('[data-winter-cta]', section).forEach((a) => a.addEventListener('click', () => {
      const msg = $('#f-msg');
      if (msg && !msg.value.trim()) {
        msg.value = 'Hallo Nordlicht-Team, ich interessiere mich für die Winter-Aktion (Wallbox geschenkt). Bitte melden Sie sich für eine Beratung.';
        msg.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }));
  }

  /* =======================================================
     7) Countdown (Aktionsleiste + Abschnitt)
     ======================================================= */
  const cells = section ? { d: $('[data-cd="d"]', section), h: $('[data-cd="h"]', section), m: $('[data-cd="m"]', section), s: $('[data-cd="s"]', section) } : null;
  const barTime = $('[data-xbar-time]');
  const pad = (n) => String(n).padStart(2, '0');
  const set = (el, v) => {
    if (!el || el.textContent === v) return;
    el.textContent = v;
    if (!reduceMotion) { el.classList.remove('is-tick'); void el.offsetWidth; el.classList.add('is-tick'); }
  };
  const update = () => {
    const ms = Math.max(0, PROMO_END - Date.now());
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    if (cells) { set(cells.d, String(d)); set(cells.h, pad(h)); set(cells.m, pad(m)); set(cells.s, pad(s)); }
    if (barTime) barTime.textContent = d > 0 ? `${d} ${d === 1 ? 'Tag' : 'Tage'}` : `${pad(h)}:${pad(m)}:${pad(s)}`;
  };
  update();
  setInterval(update, 1000);
})();
