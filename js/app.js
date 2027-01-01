(() => {
  'use strict';

  // Sichere Storage- & Sicherheits-Wrapper
  const safeGet = (k, fb) => { try { const v = localStorage.getItem(k); return v !== null ? v : fb; } catch { return fb; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
  const safeRemove = (k) => { try { localStorage.removeItem(k); } catch {} };
  const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stripHtmlSafe = (s) => {
    if (!s) return '';
    try {
      const doc = new DOMParser().parseFromString(String(s), 'text/html');
      return (doc.body?.textContent || '').replace(/\s+/g, ' ').trim();
    } catch {
      return String(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    }
  };
  const safeHttpsUrl = (raw, allowedHosts = null) => {
    if (!raw) return '';
    try {
      const u = new URL(String(raw).trim());
      if (u.protocol !== 'https:') return '';
      if (allowedHosts && !allowedHosts.some(h => u.hostname === h || u.hostname.endsWith('.' + h))) return '';
      return u.href;
    } catch { return ''; }
  };
  const truncateWord = (str, maxLen) => {
    const s = String(str || '').trim();
    if (s.length <= maxLen) return s;
    const cut = s.slice(0, maxLen - 1);
    const sp = cut.lastIndexOf(' ');
    return (sp > maxLen * 0.55 ? cut.slice(0, sp) : cut).replace(/[\s,.;:–-]+$/, '') + '…';
  };
  const copyTextSafe = async (txt) => {
    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(txt);
        return true;
      } catch (err) {
        console.warn('Clipboard-API fehlgeschlagen, versuche Fallback:', err);
      }
    }
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;font-size:16px;';
    document.body.appendChild(ta);
    let ok = false;
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, txt.length);
      ok = Boolean(document.execCommand && document.execCommand('copy'));
    } catch (err) {
      console.warn('execCommand-Fallback fehlgeschlagen:', err);
      ok = false;
    } finally {
      document.body.removeChild(ta);
    }
    return ok;
  };

  function initApp() {
    // =====================================================================
    // 1. NAVIGATION & BREADCRUMB
    // =====================================================================
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const openMenuBtn = document.getElementById('openMenuBtn');

    // Altlasten aus früheren Versionen im Browser-Speicher aufräumen
    safeRemove('agp_glass');
    safeRemove('agp_bg');

    function openMenu() {
      sidebar.classList.add('open');
      overlay.classList.add('open');
      if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'false');
    }

    let currentViewId = 'start';

    function switchView(id, opts = {}) {
      const target = document.getElementById('view-' + id);
      if (!target) return;
      currentViewId = id;
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      target.classList.add('active');
      document.querySelectorAll('.nav-btn').forEach(b => {
        const isAct = b.dataset.nav === id;
        b.classList.toggle('active', isAct);
        if (isAct) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
      if (typeof window._agpSyncNav === 'function') window._agpSyncNav(id);
      closeMenu();
      if (opts.updateHash !== false) {
        const desired = '#' + id;
        if (window.location.hash !== desired) {
          try { history.pushState({ view: id }, '', desired); }
          catch { window.location.hash = desired; }
        }
      }
      if (opts.scroll !== false) {
        window.scrollTo({ top: 0, behavior: opts.instant ? 'auto' : 'smooth' });
      }
    }

    try {
      const AGP_NAV_CATS = [
        { id: 'start', icon: '🏠', label: 'Start & Setup', items: [
          { id: 'start', label: 'Start & Setup-Finder' }
        ]},
        { id: 'methoden', icon: '🎣', label: 'Angelmethoden', items: [
          { id: 'stippen', label: 'Stippen & Pose' },
          { id: 'grund', label: 'Grund & Ansitz' },
          { id: 'spinn', label: 'Spinnfischen & Köder' },
          { id: 'rigs', label: 'Standard- & Moderne Rigs' },
          { id: 'meer', label: 'Meeresangeln' }
        ]},
        { id: 'knoten', icon: '🪢', label: 'Knotenkunde', items: [
          { id: 'knoten', label: 'Knotenkunde' }
        ]},
        { id: 'spots', icon: '🗺️', label: 'Spots & Gewässerkunde', items: [
          { id: 'spots', label: 'Spots & Gewässerkunde' }
        ]},
        { id: 'boot', icon: '🛶', label: 'Boot & Kajak', items: [
          { id: 'boot-typen', label: 'Bootstypen' },
          { id: 'boot-methoden', label: 'Methoden vom Boot' },
          { id: 'boot-regeln', label: 'Regeln & Gewässer' },
          { id: 'boot-sicherheit', label: 'Sicherheit & Checkliste' }
        ]},
        { id: 'nachschlagewerk', icon: '📚', label: 'Nachschlagewerk', items: [
          { id: 'fische', label: 'Zielfisch- & Länder-Atlas' },
          { id: 'schonzeiten', label: 'Schonzeiten & Maße' },
          { id: 'quellen', label: 'Quellen & Lizenzen' }
        ]}
      ];

      const agpLastByCat = {};
      let agpOpenCat = '';

      function agpFindCat(viewId) {
        return AGP_NAV_CATS.find(c => c.items.some(it => it.id === viewId)) || AGP_NAV_CATS[0];
      }

      function agpRenderAccordion(activeCatId) {
        document.querySelectorAll('[data-cat-box]').forEach(box => {
          const cid = box.dataset.catBox;
          const isAct = cid === activeCatId;
          const isOpen = cid === agpOpenCat;
          box.classList.toggle('has-active', isAct);
          box.classList.toggle('open', isOpen);
          const headBtn = box.querySelector('[data-cat-btn]');
          if (headBtn) headBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      }

      window._agpSyncNav = (viewId) => {
        const cat = agpFindCat(viewId);
        if (!cat) return;
        const item = cat.items.find(it => it.id === viewId) || cat.items[0];
        agpLastByCat[cat.id] = item.id;
        agpOpenCat = cat.items.length > 1 ? cat.id : '';
        agpRenderAccordion(cat.id);

        const bCat = document.getElementById('agpBreadCat');
        const bSep = document.getElementById('agpBreadSep');
        const bPage = document.getElementById('agpBreadPage');
        if (bCat && bPage) {
          if (cat.items.length > 1) {
            bCat.textContent = cat.icon + ' ' + cat.label;
            if (bSep) bSep.style.display = 'inline';
            bPage.textContent = item.label;
          } else {
            bCat.textContent = cat.icon;
            if (bSep) bSep.style.display = 'none';
            bPage.textContent = item.label;
          }
        }
      };

      document.addEventListener('click', (e) => {
        const t = e.target;
        const chev = t.closest('[data-cat-chev]');
        if (chev) {
          e.stopPropagation();
          const cid = chev.dataset.catChev;
          const curCat = agpFindCat(currentViewId);
          agpOpenCat = (agpOpenCat === cid) ? '' : cid;
          agpRenderAccordion(curCat ? curCat.id : 'start');
          return;
        }

        const catBtn = t.closest('[data-cat-btn]');
        if (catBtn) {
          const cid = catBtn.dataset.catBtn;
          const cat = AGP_NAV_CATS.find(c => c.id === cid);
          if (!cat) return;
          const curCat = agpFindCat(currentViewId);
          const isMobileDrawer = window.matchMedia('(max-width: 1024px)').matches;
          if (isMobileDrawer || (curCat && curCat.id === cid)) {
            agpOpenCat = (agpOpenCat === cid) ? '' : cid;
            agpRenderAccordion(curCat ? curCat.id : 'start');
          } else {
            agpOpenCat = cid;
            switchView(agpLastByCat[cid] || cat.items[0].id);
          }
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });

      const syncFromHash = (scroll = false) => {
        const raw = (window.location.hash || '').replace(/^#/, '');
        const nextId = (raw && document.getElementById('view-' + raw)) ? raw : 'start';
        if (nextId === currentViewId) return;
        switchView(nextId, { updateHash: false, scroll, instant: true });
      };
      window.addEventListener('popstate', () => syncFromHash(true));
      window.addEventListener('hashchange', () => syncFromHash(true));

      window._agpSyncNav(currentViewId);
      if (window.location.hash) syncFromHash(false);
    } catch (err) { console.error('UI-Init:', err); }

    // =====================================================================
    // 2. ANIMIERTER CANVAS-TEICHHINTERGRUND (DÄMMERUNG + 2 RUTEN + ANGLER)
    // =====================================================================
    try {
      const canvas = document.getElementById('pondBg');
      const ctx = canvas.getContext('2d');
      const reduceMotionMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      let prefersReducedMotion = Boolean(reduceMotionMQ && reduceMotionMQ.matches);
      let rafId = null;
      let W = 0, H = 0;

      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth; H = window.innerHeight;
        canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function renderPondFrame(t) {
        const sec = t * 0.001;
        const hor = H * 0.48;
        // Himmel-Dämmerung
        const sky = ctx.createLinearGradient(0, 0, 0, hor);
        sky.addColorStop(0, '#07131d');
        sky.addColorStop(0.55, '#132a3a');
        sky.addColorStop(0.85, '#3b3c46');
        sky.addColorStop(1, '#b86b35');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hor);

        // Abendrot-Schein
        const sunX = W * 0.56, sunY = hor * 0.92;
        const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, W * 0.38);
        glow.addColorStop(0, 'rgba(251,180,104,0.45)');
        glow.addColorStop(0.45, 'rgba(224,130,62,0.16)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow; ctx.fillRect(0, 0, W, hor);

        // Gestaffelte Bergketten
        const drawMtn = (pts, col) => {
          ctx.beginPath(); ctx.moveTo(0, hor);
          pts.forEach(p => ctx.lineTo(W * p[0], hor - H * p[1]));
          ctx.lineTo(W, hor); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
        };
        drawMtn([[0,0.1],[0.15,0.22],[0.32,0.14],[0.52,0.25],[0.72,0.16],[0.88,0.23],[1,0.12]], '#142634');
        drawMtn([[0,0.06],[0.18,0.13],[0.38,0.07],[0.6,0.15],[0.82,0.08],[1,0.14]], '#0d1b26');

        // Teichwasser
        const wat = ctx.createLinearGradient(0, hor, 0, H);
        wat.addColorStop(0, '#1d3240');
        wat.addColorStop(0.3, '#0f222d');
        wat.addColorStop(1, '#050c11');
        ctx.fillStyle = wat; ctx.fillRect(0, hor, W, H - hor);

        // Lichtspiegelung auf dem Wasser
        for (let i = 0; i < 18; i++) {
          const ry = hor + 8 + i * ((H - hor) * 0.032);
          const rw = Math.max(14, W * 0.22 - i * 8) + Math.sin(sec * 1.4 + i) * 10;
          ctx.fillStyle = `rgba(244,175,102,${Math.max(0.02, 0.22 - i * 0.011)})`;
          ctx.fillRect(sunX - rw / 2, ry, rw, 2);
        }

        // Uferzunge rechts + Bäume + Spinnangler-Silhouette
        ctx.fillStyle = '#071118';
        ctx.beginPath();
        ctx.moveTo(W * 0.62, hor + 8);
        ctx.quadraticCurveTo(W * 0.78, hor - 6, W, hor + 12);
        ctx.lineTo(W, hor + 38); ctx.quadraticCurveTo(W * 0.78, hor + 26, W * 0.62, hor + 8);
        ctx.fill();

        const drawTree = (tx, ty, s) => {
          ctx.fillStyle = '#071016';
          ctx.beginPath(); ctx.moveTo(tx, ty - 42 * s); ctx.lineTo(tx - 14 * s, ty); ctx.lineTo(tx + 14 * s, ty); ctx.closePath(); ctx.fill();
        };
        [0.05,0.1,0.16,0.84,0.9,0.95].forEach((x, i) => drawTree(W * x, hor + 6, 0.8 + (i % 3) * 0.35));

        const ax = W * 0.76, ay = hor + 10;
        ctx.fillStyle = '#050b10';
        ctx.beginPath(); ctx.arc(ax, ay - 26, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(ax - 4, ay - 21, 8, 16);
        ctx.fillRect(ax - 4, ay - 5, 3, 12); ctx.fillRect(ax + 1, ay - 5, 3, 12);
        ctx.strokeStyle = '#050b10'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ax - 3, ay - 16); ctx.lineTo(ax - 38, ay - 36); ctx.stroke();
        ctx.strokeStyle = 'rgba(203,213,225,0.28)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(ax - 38, ay - 36); ctx.quadraticCurveTo(ax - 85, ay - 22, ax - 118, hor + 42); ctx.stroke();

        // Schwimmende Pose (links) + sanfte Wasserringe
        const px = W * 0.34, py = hor + (H - hor) * 0.34 + Math.sin(sec * 2.2) * 2.2;
        const r1 = ((sec * 18) % 34) + 6;
        ctx.strokeStyle = `rgba(86,207,225,${Math.max(0, 0.42 - r1 / 90)})`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(px, py + 4, r1, r1 * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(px, py - 9); ctx.lineTo(px, py + 4); ctx.stroke();
        ctx.fillStyle = 'rgba(251,113,133,0.45)';
        ctx.beginPath(); ctx.arc(px, py - 8, 6, 0, Math.PI * 2); ctx.fill();

        // Vordergrund: 2 abgelegte Ruten (Ich-Perspektive unten)
        const lrTipX = W * 0.25, lrTipY = H * 0.72;
        ctx.strokeStyle = '#040a0e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(W * 0.08, H + 10); ctx.lineTo(lrTipX, lrTipY); ctx.stroke();
        ctx.strokeStyle = 'rgba(86,207,225,0.38)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(lrTipX, lrTipY); ctx.quadraticCurveTo(W * 0.3, H * 0.68, px, py); ctx.stroke();

        const rrTipX = W * 0.74, rrTipY = H * 0.68;
        ctx.strokeStyle = '#040a0e'; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.moveTo(W * 0.92, H + 10); ctx.lineTo(rrTipX, rrTipY); ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(W * 0.83, H); ctx.lineTo(W * 0.83, H * 0.84); ctx.stroke();
        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.arc(W * 0.81, H * 0.85, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(224,159,62,0.35)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(rrTipX, rrTipY); ctx.lineTo(W * 0.63, hor + (H - hor) * 0.28); ctx.stroke();
      }

      function stopPondLoop() {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      function loopPond(t) {
        if (document.hidden || prefersReducedMotion) {
          rafId = null;
          return;
        }
        renderPondFrame(t);
        rafId = requestAnimationFrame(loopPond);
      }

      function syncPondCanvas() {
        if (document.hidden) {
          stopPondLoop();
          return;
        }
        resizeCanvas();
        if (prefersReducedMotion) {
          stopPondLoop();
          renderPondFrame(0);
          return;
        }
        if (rafId === null) {
          rafId = requestAnimationFrame(loopPond);
        }
      }

      window.addEventListener('resize', () => {
        resizeCanvas();
        if (!document.hidden && prefersReducedMotion) renderPondFrame(0);
      });
      document.addEventListener('visibilitychange', syncPondCanvas);
      if (reduceMotionMQ) {
        const onMotionChange = (ev) => {
          prefersReducedMotion = Boolean(ev.matches);
          syncPondCanvas();
        };
        if (typeof reduceMotionMQ.addEventListener === 'function') reduceMotionMQ.addEventListener('change', onMotionChange);
        else if (typeof reduceMotionMQ.addListener === 'function') reduceMotionMQ.addListener(onMotionChange);
      }

      syncPondCanvas();
    } catch (err) { console.error('Canvas:', err); }

    // =====================================================================
    // 3. START-SETUP-FINDER
    // =====================================================================
    try {
      const sfFish = document.getElementById('sfFish');
      const sfWater = document.getElementById('sfWater');
      const sfBudget = document.getElementById('sfBudget');
      const sfOut = document.getElementById('sfOut');

      const sfMatrix = {
        fried: {
          teich: {
            rod: '3,30–3,60 m Match- oder Light-Feeder-Rute (5–40 g WG)',
            reel: '2500er Stationärrolle',
            line: '0,16–0,20 mm Monofil + 0,12–0,16 mm Vorfach',
            bait: 'Pose (1–3 g), leichter Futterkorb, Maden, Mais, Mistwurm'
          },
          fluss: {
            rod: '3,60–3,90 m Medium- bis Heavy-Feeder (60–150 g WG)',
            reel: '3500–4000er Stationärrolle',
            line: '0,22–0,25 mm Mono oder 0,10–0,12 mm Geflecht + 0,18 mm Vorfach',
            bait: 'Draht-Futterkorb (40–120 g je nach Strom), Maden, Mais, Caster, Wurm'
          },
          kueste: {
            invalid: true,
            msg: 'Typische Süßwasser-Friedfische (Rotauge, Brasse, Schleie) kommen an offenen Salzwasserküsten nicht vor. Nur in stark ausgesüßten Bodden oder Haffen findest du sie – nutze dort das Teich-/See-Setup und spüle die Rolle danach mit Süßwasser.',
            fixWater: 'teich',
            fixWaterLabel: 'Auf Teich / See wechseln',
            fixFish: 'forelle',
            fixFishLabel: 'Auf Meerforelle wechseln'
          },
          fjord: {
            invalid: true,
            msg: 'Im norwegischen Salzwasser-Fjord vom Boot gibt es keine Rotaugen, Brassen oder Schleien. Wähle entweder ein Süßwasser-Gewässer oder passende Meeresfische.',
            fixWater: 'teich',
            fixWaterLabel: 'Auf Teich / See wechseln',
            fixFish: 'meer',
            fixFishLabel: 'Auf Dorsch / Köhler / Pollack wechseln'
          }
        },
        barsch: {
          teich: {
            rod: '2,10–2,25 m feine Spinnrute (3–15 g WG)',
            reel: '2000er Rolle',
            line: '0,08 mm Geflecht + 0,20–0,22 mm FC (bei Hechtgefahr mind. 40 cm feines Titan/Stahl!)',
            bait: '5–7 cm Gummifisch (3–7 g Jig), Ned Rig, Dropshot, kleine Spinner'
          },
          fluss: {
            rod: '2,25–2,40 m straffe Spinnrute (7–25 g WG)',
            reel: '2500er Rolle',
            line: '0,10 mm Geflecht + 0,24–0,26 mm FC (bei Hechtgefahr 40–50 cm Stahl/Titan)',
            bait: '7–10 cm Gummifisch (7–14 g Jig), Dropshot, Jigspinner, Crankbaits'
          },
          kueste: {
            rod: '2,40 m Spinnrute (7–28 g WG)',
            reel: 'Salzwasserfeste 2500–3000er Rolle',
            line: '0,10–0,12 mm Geflecht + 0,25–0,28 mm FC (bei Hechtgefahr 40–50 cm feines Titan/Stahl)',
            bait: '8–10 cm Gummifisch, Jigspinner, Carolina Rig, Twitchbaits',
            note: 'Gilt für ausgesüßte Bodden, Haffe und Ostsee-Schären – an offenen Brandungsküsten kommen Flussbarsche nicht vor.'
          },
          fjord: {
            invalid: true,
            msg: 'Flussbarsche leben nicht im salzigen Norwegen-Fjord (nur in norwegischen Binnenseen). Für das Fjordboot wähle die Meeres-Zielfische.',
            fixWater: 'teich',
            fixWaterLabel: 'Auf Teich / See wechseln',
            fixFish: 'meer',
            fixFishLabel: 'Auf Dorsch / Köhler / Pollack wechseln'
          }
        },
        zander: {
          teich: {
            rod: '2,40 m schnelle Spinnrute (10–35 g WG) oder Ansitzrute',
            reel: '2500–3000er Rolle',
            line: '0,10–0,12 mm Geflecht + 0,28–0,30 mm FC (bei Hechtgefahr 40–50 cm Stahl/Titan)',
            bait: '9–12 cm Gummifisch (5–12 g Jig), schlanke Wobbler nachts, toter Köfi'
          },
          fluss: {
            rod: '2,50–2,70 m straffe Spinnrute (20–60 g WG)',
            reel: '3000–4000er Rolle',
            line: '0,12–0,14 mm Geflecht + 0,32–0,35 mm abriebfestes FC (Steinpackung!)',
            bait: '10–13 cm Gummifisch (14–28 g Jig), flachlaufende Wobbler nachts am Ufer'
          },
          kueste: {
            rod: '2,50–2,70 m schnelle Spinnrute (15–50 g WG)',
            reel: 'Salzwasserfeste 3000er Rolle',
            line: '0,12–0,14 mm Geflecht + 0,30–0,35 mm FC (bei Hechtgefahr 40–50 cm Stahl/Titan)',
            bait: '10–14 cm Gummifisch (10–21 g Jig), schlanke Wobbler an Kanten & Hafenmauern',
            note: 'Gilt für Brackwasser-Reviere wie Bodden, Peenestrom, Haff und Küstenhäfen – nicht für offene Brandungsstrände.'
          },
          fjord: {
            invalid: true,
            msg: 'Zander sind Süß- und Brackwasserfische und kommen in norwegischen Salzwasser-Fjorden nicht vor.',
            fixWater: 'fluss',
            fixWaterLabel: 'Auf Fluss / Kanal wechseln',
            fixFish: 'meer',
            fixFishLabel: 'Auf Dorsch / Köhler / Pollack wechseln'
          }
        },
        hecht: {
          teich: {
            rod: '2,40 m Spinnrute (30–80 g WG) oder 3,30–3,60 m Deadbait-Rute',
            reel: '3000–4000er Rolle',
            line: '0,16–0,18 mm Geflecht + 40–50 cm Stahl/Titan (Pflicht!)',
            bait: '12–16 cm Gummifisch am Shallow Rig, Chatterbait, Jerkbait, toter Köfi'
          },
          fluss: {
            rod: '2,50–2,70 m kräftige Spinnrute (40–100 g WG)',
            reel: '4000er Rolle',
            line: '0,18–0,20 mm Geflecht + 40–50 cm Stahl/Titan (Pflicht!)',
            bait: '14–20 cm Gummifisch (10–20 g Jig), tieflaufende Wobbler, Spinnerbait'
          },
          kueste: {
            rod: '2,50–2,70 m schwere Spinnrute (50–120 g WG)',
            reel: 'Salzwasserfeste 4000er Rolle',
            line: '0,20–0,22 mm Geflecht + 50–60 cm Titan/Stahl (Pflicht!)',
            bait: '16–23 cm Gummifisch am Shallow Rig, Jerkbaits, Blinker über Krautfeldern',
            note: 'Gilt für Boddengewässer und Ostsee-Schären (Brackwasser), nicht für offene Salzwasserküsten.'
          },
          fjord: {
            invalid: true,
            msg: 'Im salzigen Norwegen-Fjord vom Boot stehen keine Hechte. Im Brackwasser der Ostsee-Schären oder im Binnensee sieht das anders aus.',
            fixWater: 'teich',
            fixWaterLabel: 'Auf Teich / See wechseln',
            fixFish: 'meer',
            fixFishLabel: 'Auf Dorsch / Köhler / Pollack wechseln'
          }
        },
        forelle: {
          teich: {
            rod: '1,90–2,10 m UL-Rute (0,5–5 g WG) oder 3,30 m Sbirolino-Rute (5–20 g)',
            reel: '1000–2000er Rolle',
            line: '0,04–0,06 mm Geflecht oder 0,16 mm Mono + 0,16–0,18 mm FC',
            bait: 'Spoons (1,5–3,5 g), Mini-Gummis, Forellenteig, Bienenmade'
          },
          fluss: {
            rod: '1,80–2,10 m kurze Bach-Spinnrute (2–12 g WG)',
            reel: '1000–2000er Rolle',
            line: '0,06–0,08 mm Geflecht oder 0,18 mm Mono + 0,18–0,22 mm FC',
            bait: 'Spinner Gr. 1–2, 4–6 cm Twitchbaits (möglichst Einzelhaken ohne Widerhaken)'
          },
          kueste: {
            rod: '2,85–3,15 m Meerforellen-Spinnrute (10–30 g WG, weiche Aktion)',
            reel: 'Salzwasserfeste 3000–4000er Rolle',
            line: '0,10–0,12 mm Geflecht + ca. 1 m 0,25–0,28 mm FC-Vorfach',
            bait: 'Küstenblinker / Durchlaufblinker (14–24 g), Küstenwobbler, Springerfliege'
          },
          fjord: {
            rod: '2,40–2,70 m Spinnrute (10–35 g WG)',
            reel: 'Salzwasserfeste 3000er Rolle',
            line: '0,12 mm Geflecht + 0,28 mm FC-Vorfach',
            bait: 'Schlanke Blinker & Küstenwobbler (14–25 g), kleine Sandaal-Gummis',
            note: 'Im Fjord steht die Meerforelle ufernah in Buchten, an Tangfeldern und vor Bacheinläufen (Schutzzonen beachten!), nicht im tiefen Freiwasser.'
          }
        },
        meer: {
          teich: {
            invalid: true,
            msg: 'Dorsch, Köhler und Pollack sind reine Meeresfische und kommen im Teich oder Baggersee nicht vor.',
            fixWater: 'fjord',
            fixWaterLabel: 'Auf Norwegen / Fjordboot wechseln',
            fixFish: 'hecht',
            fixFishLabel: 'Auf Hecht wechseln'
          },
          fluss: {
            invalid: true,
            msg: 'Dorsch, Köhler und Pollack leben nicht im Süßwasser-Fluss oder Kanal.',
            fixWater: 'fjord',
            fixWaterLabel: 'Auf Norwegen / Fjordboot wechseln',
            fixFish: 'zander',
            fixFishLabel: 'Auf Zander wechseln'
          },
          kueste: {
            rod: '2,70–3,00 m kräftige Küstenspinnrute (20–60 g WG)',
            reel: 'Salzwasserfeste 4000er Stationärrolle',
            line: '0,14–0,16 mm Geflecht + 0,35–0,45 mm abriebfestes FC/Mono',
            bait: 'Schlanke Gummifische (20–50 g), Küstenpilker & Blinker (25–50 g)',
            note: 'Wichtig: An der Ostsee gilt für Dorsch das EU-Fangverbot! Dieses Ufer-/Molen-Setup passt vor allem für tiefe Felsküsten in Norwegen oder Nord-Dänemark (Pollack, Köhler, Küstendorsch).'
          },
          fjord: {
            rod: '2,10–2,40 m Bootsrute (80–250 g / 15–30 lbs); leichter Pollack: 30–80 g Spinnrute',
            reel: 'Salzwasserfeste 4000–5000er Stationär- oder robuste Multirolle',
            line: '0,18–0,22 mm Geflecht + 0,60–0,80 mm Mono-Vorfach',
            bait: 'Gummifische (40–180 g), Speedpilker (60–150 g), Naturköder an Kanten & Plateaus'
          }
        }
      };

      const budgetTip = {
        einstieg: {
          sweet: 'Solide Einsteiger-Kombo (robuste Glasfaser-/Composite-Rute, einfache Alu-Spule) – voll praxistauglich.',
          salt: 'Im Salzwasser unbedingt auf rostfreie Ringe achten und Rute + Rolle nach jedem Einsatz mit Süßwasser spülen!'
        },
        mittel: {
          sweet: 'Beste Preis-Leistung: Leichte Kohlefaser-Rute, feine Bremse, abriebfeste 8-fach Geflochtene.',
          salt: 'Beste Wahl fürs Meer: Abgedichtete Bremse, korrosionsgeschützte Lager und salzwasserfeste Snaps/Sprengringe.'
        },
        pro: {
          sweet: 'Hochmodul-Carbon-Blank, extrem feine Bisserkennung und seidenweicher Lauf.',
          salt: 'Voll versiegelte Salzwasserrolle (z. B. MagSealed/IPX), Titan-/SiC-Ringe und hochwertiges Geflecht für Dauerbelastung.'
        }
      };

      function renderSf() {
        const fish = sfFish.value;
        const water = sfWater.value;
        const d = sfMatrix[fish] && sfMatrix[fish][water];
        if (!d) return;

        if (d.invalid) {
          sfOut.innerHTML = `<div class="warn" style="margin-bottom:10px;">
            <strong>⚠️ Kombination passt nicht zusammen:</strong> ${d.msg}
          </div>
          <div class="pills">
            <button type="button" class="btn btn-pri btn-sm" data-sf-water="${d.fixWater}">🔄 ${d.fixWaterLabel}</button>
            <button type="button" class="btn btn-cyan btn-sm" data-sf-fish="${d.fixFish}">🐟 ${d.fixFishLabel}</button>
          </div>`;
          return;
        }

        const isSalt = (water === 'kueste' || water === 'fjord');
        const bTip = budgetTip[sfBudget.value][isSalt ? 'salt' : 'sweet'];
        sfOut.innerHTML = `${d.note ? `<div class="warn" style="margin-bottom:10px;"><strong>💡 Revier-Hinweis:</strong> ${d.note}</div>` : ''}
          <div class="g2" style="gap:10px; font-size:0.82rem;">
            <div class="sub"><strong style="color:var(--copper);">🎣 Rute:</strong><br/>${d.rod}</div>
            <div class="sub"><strong style="color:var(--cyan);">⚙️ Rolle:</strong><br/>${d.reel}</div>
            <div class="sub"><strong style="color:var(--copper);">🧵 Schnur &amp; Vorfach:</strong><br/>${d.line}</div>
            <div class="sub"><strong style="color:var(--cyan);">🪝 Top-Köder:</strong><br/>${d.bait}</div>
          </div>
          <div style="margin-top:9px; font-size:0.79rem; color:var(--soft);"><strong style="color:var(--green);">💡 Budget-Tipp:</strong> ${bTip}</div>`;
      }

      sfOut.addEventListener('click', (e) => {
        const wBtn = e.target.closest('[data-sf-water]');
        if (wBtn) { sfWater.value = wBtn.dataset.sfWater; renderSf(); return; }
        const fBtn = e.target.closest('[data-sf-fish]');
        if (fBtn) { sfFish.value = fBtn.dataset.sfFish; renderSf(); }
      });

      [sfFish, sfWater, sfBudget].forEach(el => el.addEventListener('change', renderSf));
      renderSf();
    } catch (err) { console.error('SetupFinder:', err); }

    // =====================================================================
    // 4. GRUND- & ANSITZANGELN (4 TABS + BERATER)
    // =====================================================================
    let activeGrund = 0;
    const grundData = window.AGP_DATA.grundData;

    function renderGrund() {
      const m = grundData[activeGrund];
      document.getElementById('grundTabs').innerHTML = grundData.map((x, i) => `<button class="pill ${i === activeGrund ? 'active' : ''}" data-subtab="grund" data-idx="${i}" aria-pressed="${i === activeGrund ? 'true' : 'false'}">${x.tab}</button>`).join('');
      document.getElementById('grundDetail').innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <h2 style="margin:0;">${m.title}</h2><span class="badge b-cyan">Zielfisch: ${m.fish}</span>
        </div>
        <div class="g2" style="margin-bottom:12px; font-size:0.8rem;">
          <div class="sub"><strong style="color:var(--copper);">🎯 Wann &amp; Warum?</strong><br/>${m.when}</div>
          <div class="sub"><strong style="color:var(--green);">👀 Bisserkennung &amp; Anhieb</strong><br/>${m.bite}</div>
        </div>
        ${m.warn ? `<div class="warn" style="margin-bottom:10px;">${m.warn}</div>` : ''}
        <div class="bp" style="margin-bottom:12px;"><svg viewBox="0 0 680 264" role="img" aria-label="Montage-Skizze: ${escHtml(m.title)}"><rect width="680" height="264" fill="#08121a"/><rect width="680" height="264" fill="url(#bpGrid)"/>${m.svg}</svg></div>
        ${m.extra || ''}
        <div class="sub" style="margin-bottom:10px; font-size:0.8rem;"><strong style="color:var(--cyan);">🧰 Stückliste:</strong> ${m.parts}</div>
        <div class="sub" style="margin-bottom:10px;"><strong style="color:var(--copper);">Schritt-für-Schritt Bindeanleitung:</strong>
          <ol style="margin:6px 0 0; padding-left:18px; font-size:0.81rem; color:var(--soft);">${m.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
        <div class="pills" style="align-items:center;">
          <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">Passende Knoten:</span>
          ${m.knots.map(k => `<button class="btn btn-cyan btn-sm" data-jump-knot="${k.id}">🪢 ${k.l} →</button>`).join('')}
        </div>`;
    }

    try {
      renderGrund();
      const gbW = document.getElementById('gbWater'), gbM = document.getElementById('gbMethod'), gbO = document.getElementById('gbOut');
      const gbMat = {
        teich: {
          feeder: ['20–40 g Korb', '3,30 m Light Feeder (30–60 g)', 'Quivertip 1 oz, flach ablegen'],
          laufblei: ['15–35 g Birnenblei / Tiroler Hölzl', '3,30 m Grundrute (30–80 g)', 'Swinger / offener Bügel, flach ablegen'],
          koefi: ['15–30 g Durchlaufblei', '3,60 m Deadbait (2,75–3 lbs)', 'Freilauf / offener Bügel, 50–70 cm Stahl/Titan'],
          koefi_pose: ['Zander 6–10 g / Hecht 15–25 g Pose', '3,60 m Posen-/Deadbait-Rute', 'Hecht Mittelwasser, Zander 20–50 cm über Grund']
        },
        see: {
          feeder: ['40–60 g Speedkorb', '3,60 m Medium Feeder (60–100 g)', 'Rutenspitze tief ins Wasser gegen Wind'],
          laufblei: ['40–60 g Birnen-/Sargblei', '3,60 m Grundrute (40–100 g)', 'Schnur absenken, elektr. Bissanzeiger'],
          koefi: ['30–50 g Durchlaufblei', '3,60 m Deadbait (3 lbs)', 'Auflandiges Ufer anwerfen, Freilauf'],
          koefi_pose: ['15–30 g Segelpose (Hecht) / 10–15 g (Zander)', '3,60 m kräftige Posenrute', 'Wind für langsame Drift nutzen, Schnurbogen vermeiden']
        },
        fluss: {
          feeder: ['50–90 g Drahtkorb', '3,60 m Heavy Feeder (100–150 g)', 'Rute im 45–60° Winkel aufstellen'],
          laufblei: ['50–80 g flaches Sargblei', '3,60 m Grundrute (60–120 g)', 'Knicklicht an Spitze, leicht erhöht stellen'],
          koefi: ['40–70 g Sargblei', '3,60 m Raubfischrute (80–150 g)', 'Strömungskante / Kehrwasser anwerfen'],
          koefi_pose: ['12–20 g Pose mit kräftigem Kiel', '3,60 m Posen-/Grundrute', 'Kontrolliert an Kehrströmung/Spundwand treiben lassen']
        },
        strom: {
          feeder: ['120–180 g Krallenkorb', '3,90–4,20 m Extra-Heavy Feeder (150–220 g)', 'Sehr steil (70–80°) aufstellen!'],
          laufblei: ['100–180 g Krallen-/Noppenblei', '3,90 m Flussrute (120–200 g)', 'Steil aufstellen, Sog von Schiffen beachten'],
          koefi: ['90–150 g Krallenblei', '3,60 m schwere Grundrute (100–200 g)', 'Besser ruhigen Buhnenkessel suchen!'],
          koefi_pose: ['⚠️ Im Hauptstrom NICHT sinnvoll!', 'Nur im ruhigen Buhnenkessel/Hafen (12–25 g)', 'Ehrlicher Tipp: Im Hauptstrom weiche auf Grundmontage aus!']
        }
      };
      function renderGb() {
        const r = gbMat[gbW.value][gbM.value];
        gbO.innerHTML = `<div class="g3" style="font-size:0.81rem;">
          <div class="sub"><strong style="color:var(--copper);">⚖️ Gewicht / Pose:</strong><br/>${r[0]}</div>
          <div class="sub"><strong style="color:var(--cyan);">🎣 Rute:</strong><br/>${r[1]}</div>
          <div class="sub"><strong style="color:var(--green);">📐 Praxis &amp; Aufstellung:</strong><br/>${r[2]}</div>
        </div>`;
      }
      gbW.addEventListener('change', renderGb); gbM.addEventListener('change', renderGb); renderGb();
    } catch (err) { console.error('Grund:', err); }

    // =====================================================================
    // 5. SPINNFISCHEN & 13 KÖDER (8 SÜSSWASSER/ALLROUND + 5 MEERESKÖDER)
    // =====================================================================
    let jumpToLure = () => {};
    try {
      const lures = window.AGP_DATA.lures;
      let lureRealm = 'all';
      let lureF = 'all';
      let lureFocusTimer = null;

      function syncLureFilterCounts() {
        document.querySelectorAll('#lureRealmFilter [data-lure-r]').forEach(btn => {
          const rk = btn.dataset.lureR;
          const cnt = rk === 'all' ? lures.length : lures.filter(l => l.realm === rk).length;
          const lbl = rk === 'all' ? 'Alle Köder' : (rk === 'suess' ? '🏞️ Süßwasser / Allround' : '🌊 Meeresköder');
          btn.textContent = `${lbl} (${cnt})`;
          const isAct = rk === lureRealm;
          btn.classList.toggle('active-c', isAct);
          btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        const realmList = lures.filter(l => lureRealm === 'all' || l.realm === lureRealm);
        document.querySelectorAll('#lureFilter [data-lure-f]').forEach(btn => {
          const key = btn.dataset.lureF;
          const cnt = key === 'all' ? realmList.length : realmList.filter(l => l.depths.includes(key)).length;
          const base = key === 'all' ? 'Alle Tiefen' : key;
          btn.textContent = `${base} (${cnt})`;
          const isAct = key === lureF;
          btn.classList.toggle('active', isAct);
          btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
      }
      function renderLures() {
        syncLureFilterCounts();
        const realmList = lures.filter(l => lureRealm === 'all' || l.realm === lureRealm);
        const list = realmList.filter(l => lureF === 'all' || l.depths.includes(lureF));
        const hint = document.getElementById('lureFilterHint');
        if (hint) {
          const rText = lureRealm === 'all' ? 'Süßwasser &amp; Meer' : (lureRealm === 'suess' ? 'Süßwasser / Allround' : 'Meeresköder');
          hint.innerHTML = lureF === 'all'
            ? `Zeige <strong>${list.length} Köder</strong> (${rText}) · Viele Typen decken je nach Gewicht, Schaufel oder Tempo mehrere Wasserschichten ab.`
            : `<strong>${list.length} von ${realmList.length}</strong> Ködern (${rText}) für Tiefe „${lureF}“ geeignet.`;
        }
        if (!list.length) {
          document.getElementById('lureGrid').innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center;">
            <p class="lead" style="margin:0 auto 10px;">Für diese Kombination aus Revier und Lauftiefe gibt es keinen typischen Köder.</p>
            <button type="button" class="btn btn-pri btn-sm" data-lure-reset="1">↺ Köder-Filter zurücksetzen</button>
          </div>`;
          return;
        }
        const buildLureCard = (l, idPrefix) => {

          const depthSummary = l.depths.join(' · ');
          const realmBadge = l.realm === 'meer'
            ? '<span class="badge b-cyan">🌊 Meer</span>'
            : '<span class="badge b-grn">🏞️ Süßwasser</span>';
          const depthBadges = l.depths.map(d => `<span class="badge ${d === lureF ? 'b-cyan' : 'b-cop'}">${d}</span>`).join('');
          const thumbMedia = l.img
            ? `<img src="${l.img}" alt="${escHtml(l.imgAlt || l.name)}" loading="lazy" style="object-fit:${escHtml(l.imgFit || 'cover')}; object-position:${escHtml(l.imgPos || 'center center')};"/>${l.imgBadge ? `<span class="mtag-ai">${escHtml(l.imgBadge)}</span>` : ''}`
            : `<svg viewBox="0 0 360 240" role="img" aria-label="Blueprint-Skizze: ${escHtml(l.name)}"><rect width="360" height="240" fill="#08121a"/><rect width="360" height="240" fill="url(#bpGrid)"/>${l.svg}</svg><span class="mtag-ai">SVG-Blueprint</span>`;
          const rigLinks = (l.rigs || []).map(r => `<button type="button" class="btn-rig" data-jump-rig="${r.idx}">⚙️ ${r.l} →</button>`).join('');
          const knotLinks = (l.knots || []).map(k => `<button type="button" class="btn-lure" data-jump-knot="${k.id}">🪢 ${k.l} →</button>`).join('');
          const seaBtn = l.realm === 'meer'
            ? `<button type="button" class="btn-lure" data-jump-sea="${l.seaIdx ?? 0}">🌊 Zur Meeresmethode →</button>`
            : '';
          const backBtn = l.realm === 'meer'
            ? `<button type="button" class="btn btn-sm" data-nav="meer">↑ Zum Meeresangeln</button>`
            : `<button type="button" class="btn btn-sm" data-jump-anchor="spinnKompass">↑ Zum Praxis-Kompass</button>`;
          return `
          <article id="${idPrefix}-${l.id}" class="mcard">
            <div>
              <div class="mthumb">${thumbMedia}<span class="mtag">${depthSummary}</span></div>
              <div style="padding:14px;">
                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:6px; margin-bottom:8px;">
                  <h3 style="margin:0;">${l.name}</h3>
                  <div style="display:flex; flex-wrap:wrap; gap:4px;">${realmBadge}${depthBadges}</div>
                </div>
                <div style="font-size:0.79rem; color:var(--soft); margin-bottom:6px;"><strong style="color:var(--cyan);">Was ist das?</strong> ${l.what}</div>
                <div style="font-size:0.78rem; color:var(--soft); margin-bottom:6px;"><strong style="color:var(--copper);">Wann einsetzen?</strong> ${l.when}</div>
                <div style="font-size:0.78rem; color:var(--soft); margin-bottom:5px;"><strong>Zielfisch:</strong> ${l.fish}</div>
                <div style="font-size:0.78rem; color:var(--soft);"><strong>Führung:</strong> ${l.run}</div>
              </div>
            </div>
            <div style="padding:9px 14px 12px; border-top:1px solid rgba(255,255,255,0.07); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px;">
              <div>${rigLinks}${seaBtn}${knotLinks}</div>
              ${backBtn}
            </div>
          </article>`;
        };
        document.getElementById('lureGrid').innerHTML = list.map(l => buildLureCard(l, 'lure-card')).join('');
        const seaGrid = document.getElementById('seaLureGrid');
        if (seaGrid) {
          seaGrid.innerHTML = lures.filter(l => l.realm === 'meer').map(l => buildLureCard(l, 'sea-lure-card')).join('');
        }
      }

      jumpToLure = (lureId) => {
        const found = lures.find(l => l.id === lureId);
        if (!found) return;
        if (currentViewId !== 'spinn') switchView('spinn', { scroll: false });
        let needRender = false;
        if (lureRealm !== 'all' && found.realm !== lureRealm) {
          lureRealm = 'all';
          needRender = true;
        }
        if (lureF !== 'all' && !found.depths.includes(lureF)) {
          lureF = 'all';
          needRender = true;
        }
        if (needRender) renderLures();
        const card = document.getElementById('lure-card-' + lureId);
        if (!card) return;
        document.querySelectorAll('#lureGrid .mcard.lure-focus').forEach(c => c.classList.remove('lure-focus'));
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        void card.offsetWidth;
        card.classList.add('lure-focus');
        clearTimeout(lureFocusTimer);
        lureFocusTimer = setTimeout(() => card.classList.remove('lure-focus'), 2600);
      };

      document.getElementById('lureRealmFilter').addEventListener('click', (e) => {
        const b = e.target.closest('[data-lure-r]'); if (!b) return;
        lureRealm = b.dataset.lureR;
        renderLures();
      });
      document.getElementById('lureFilter').addEventListener('click', (e) => {
        const b = e.target.closest('[data-lure-f]'); if (!b) return;
        lureF = b.dataset.lureF;
        renderLures();
      });
      document.getElementById('lureGrid').addEventListener('click', (e) => {
        if (e.target.closest('[data-lure-reset]')) {
          lureRealm = 'all'; lureF = 'all'; renderLures();
        }
      });
      renderLures();
    } catch (err) { console.error('Spinn:', err); }

    // =====================================================================
    // 6. MODERNE RIGS (6 RIGS + KNOTEN-LINKS)
    // =====================================================================
    let activeRig = 0;
    const rigsData = window.AGP_DATA.rigsData;

    function renderRig() {
      const r = rigsData[activeRig];
      document.getElementById('rigTabs').innerHTML = rigsData.map((x, i) => `<button class="pill ${i === activeRig ? 'active' : ''}" data-subtab="rig" data-idx="${i}" aria-pressed="${i === activeRig ? 'true' : 'false'}">${x.name}</button>`).join('');
      const badgeCls = r.cat === 'Standard-Rig' ? 'b-cop' : 'b-cyan';
      document.getElementById('rigDetail').innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
          <h2 style="margin:0;">${r.name}</h2>
          <span class="badge ${badgeCls}">${r.cat}</span>
        </div>
        <p class="lead" style="margin-bottom:12px;">${r.use}</p>
        <div class="g2" style="margin-bottom:12px; font-size:0.8rem;">
          <div class="sub"><strong style="color:var(--copper);">🎯 Wann &amp; Warum?</strong><br/>${r.when}</div>
          <div class="sub"><strong style="color:var(--green);">🎣 Köderführung &amp; Biss</strong><br/>${r.guide}</div>
        </div>
        <div class="bp" style="margin-bottom:12px;"><svg viewBox="0 0 680 240" role="img" aria-label="Montage-Skizze: ${escHtml(r.name)}"><rect width="680" height="240" fill="#08121a"/><rect width="680" height="240" fill="url(#bpGrid)"/>${r.svg}</svg></div>
        <div class="sub" style="margin-bottom:10px;"><strong style="color:var(--copper);">Exakte Binde-Reihenfolge:</strong>
          <ol style="margin:6px 0 0; padding-left:18px; font-size:0.81rem; color:var(--soft);">${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        </div>
        ${r.tip ? `<div class="sub" style="margin-bottom:10px; border-color:rgba(86,207,225,0.38); font-size:0.8rem; color:var(--soft);"><strong style="color:var(--cyan);">💡 Praxis-Kniff:</strong> ${r.tip}</div>` : ''}
        <div class="pills" style="align-items:center;">
          <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">Benötigte Knoten:</span>
          ${r.knots.map(k => `<button class="btn btn-cyan btn-sm" data-jump-knot="${k.id}">🪢 ${k.l} →</button>`).join('')}
        </div>`;
    }
    try { renderRig(); } catch (err) { console.error('Rigs:', err); }

    // =====================================================================
    // 7. KNOTENKUNDE (10 KNOTEN · 4-SCHRITT-STEPPER + ALLE SCHRITTE)
    // =====================================================================
    let activeKnot = 'palomar', knotStep = 0, knotAll = false;

    let knotCat = 'all';
    const knotsData = window.AGP_DATA.knotsData;

    function renderKnot() {
      const allEntries = Object.entries(knotsData);
      const filteredEntries = allEntries.filter(([, o]) => knotCat === 'all' || o.cat === knotCat);
      if (!filteredEntries.some(([id]) => id === activeKnot) && filteredEntries.length) {
        activeKnot = filteredEntries[0][0];
        knotStep = 0;
      }
      document.querySelectorAll('#knotCatFilter [data-kcat]').forEach(btn => {
        const isAct = btn.dataset.kcat === knotCat;
        btn.classList.toggle('active-c', isAct);
        btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
      const k = knotsData[activeKnot];
      document.getElementById('knotTabs').innerHTML = filteredEntries.map(([id, o]) => `<button type="button" class="pill ${id === activeKnot ? 'active' : ''}" data-subtab="knot" data-kid="${id}" aria-pressed="${id === activeKnot ? 'true' : 'false'}">${o.name}</button>`).join('');
      const s = k.steps[knotStep];
      const stageHtml = knotAll
        ? `<div class="g2">${k.steps.map(st => `<div class="sub"><div class="bp" style="margin-bottom:8px;"><svg viewBox="0 0 380 185" role="img" aria-label="${escHtml(k.name)} – ${escHtml(st.t)}"><rect width="380" height="185" fill="#08121a"/><rect width="380" height="185" fill="url(#bpGrid)"/>${st.svg}</svg></div><strong>${st.t}</strong><p style="margin:4px 0 0; font-size:0.78rem; color:var(--soft);">${st.d}</p></div>`).join('')}</div>`
        : `<div class="bp" style="margin-bottom:12px;"><svg viewBox="0 0 380 185" style="max-height:260px;" role="img" aria-label="${escHtml(k.name)} – ${escHtml(s.t)}"><rect width="380" height="185" fill="#08121a"/><rect width="380" height="185" fill="url(#bpGrid)"/>${s.svg}</svg></div>
           <div class="sub" style="margin-bottom:12px;"><h3 style="color:var(--copper);">${s.t}</h3><p class="lead" style="font-size:0.83rem;">${s.d}</p></div>
           <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
             <button type="button" class="btn btn-sm" data-kstep="-1" ${knotStep === 0 ? 'disabled' : ''}>← Zurück</button>
             <span class="badge b-cyan">Schritt ${knotStep + 1} / 4</span>
             <button type="button" class="btn btn-pri btn-sm" data-kstep="1" ${knotStep === 3 ? 'disabled' : ''}>Weiter →</button>
           </div>`;
      const usedBtns = (k.usedIn || []).map(u => {
        if (u.t === 'lure') return `<button type="button" class="btn-lure" data-jump-lure="${u.v}">${u.l} →</button>`;
        if (u.t === 'rig') return `<button type="button" class="btn-rig" data-jump-rig="${u.v}">${u.l} →</button>`;
        if (u.t === 'grund') return `<button type="button" class="btn btn-cyan btn-sm" data-jump-grund="${u.v}">${u.l} →</button>`;
        if (u.t === 'sea') return `<button type="button" class="btn btn-cyan btn-sm" data-jump-sea="${u.v}">${u.l} →</button>`;
        return `<button type="button" class="btn btn-sm" data-nav="${u.v}">${u.l} →</button>`;
      }).join('');
      document.getElementById('knotStage').innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
          <div>
            <div class="pills" style="margin-bottom:6px;">
              <span class="badge b-cyan">${k.catLabel}</span>
              <span class="badge b-grn">${k.strength}</span>
              <span class="badge b-sl">${k.lines}</span>
            </div>
            <h2 style="margin:0 0 4px;">${k.name}</h2>
            <p class="lead" style="font-size:0.81rem;">${k.use}</p>
          </div>
          <button type="button" class="btn btn-cyan btn-sm" data-action="knot-all">${knotAll ? 'Einzelschritt-Ansicht' : 'Alle 4 Schritte zeigen'}</button>
        </div>
        ${stageHtml}
        <div class="warn" style="margin-top:12px; font-size:0.79rem;"><strong>⚠️ Typischer Fehler:</strong> ${k.err}</div>
        ${usedBtns ? `<div class="pills" style="align-items:center; margin-top:10px;"><span style="font-size:0.75rem; color:var(--muted); font-weight:700;">Hier brauchst du diesen Knoten:</span>${usedBtns}</div>` : ''}`;
    }
    try { renderKnot(); } catch (err) { console.error('Knoten:', err); }

    // =====================================================================
    // 8. BOOT, KAJAK & BELLYBOOT (TYPEN, REGELN, SICHERHEIT, METHODEN)
    // =====================================================================
    try {
      const boatCards = window.AGP_DATA.boatCards;
      document.getElementById('boatTypesGrid').innerHTML = boatCards.map(b => `
        <article class="mcard"><div>
          <div class="mthumb"><svg viewBox="0 0 340 148" role="img" aria-label="Skizze: ${escHtml(b.t)}"><rect width="340" height="148" fill="#08121a"/><rect width="340" height="148" fill="url(#bpGrid)"/>${b.svg}</svg><span class="mtag">${b.tag}</span></div>
          <div style="padding:14px; font-size:0.79rem;">
            <h3 style="margin-bottom:7px;">${b.t}</h3>
            <div style="margin-bottom:5px; color:var(--soft);"><strong style="color:var(--cyan);">🎯 Ideal für:</strong> ${b.ideal}</div>
            <div style="margin-bottom:6px; color:var(--muted); font-size:0.75rem;"><strong>⏱️ Praxis:</strong> ${b.setup}</div>
            <div style="margin-bottom:4px;"><strong style="color:var(--green);">✓ Stärken:</strong> ${b.pro}</div>
            <div><strong style="color:var(--red);">✗ Kritik:</strong> ${b.con}</div>
          </div>
        </div></article>`).join('');

      // Boots-Regel-Check (strukturiert nach Erlaubnis, Motor & Fallen)
      const bRules = window.AGP_DATA.bRules;
      let brIdx = 0;
      function renderBR() {
        const r = bRules[brIdx];
        document.getElementById('boatRuleTabs').innerHTML = bRules.map((x, i) => `<button class="pill ${i === brIdx ? 'active' : ''}" data-subtab="brule" data-idx="${i}" aria-pressed="${i === brIdx ? 'true' : 'false'}">${x.k}</button>`).join('');
        document.getElementById('boatRuleOut').innerHTML = `
          <div style="font-size:0.86rem; font-weight:800; color:var(--copper); margin-bottom:8px;">📍 ${r.k}</div>
          <div class="g3" style="font-size:0.8rem;">
            <div class="sub"><strong style="color:var(--cyan);">📄 Schein &amp; Erlaubnis:</strong><br/>${r.permit}</div>
            <div class="sub"><strong style="color:var(--green);">⚙️ Motor &amp; Führerschein:</strong><br/>${r.motor}</div>
            <div class="sub"><strong style="color:var(--red);">⚠️ Typische Fallen:</strong><br/>${r.trap}</div>
          </div>`;
      }
      renderBR();

      // Boots-Methoden (4 Tabs mit Kontext, Praxis-Tipps, Köder-/Rig-Links & bestehenden SVGs)
      const bmData = window.AGP_DATA.bmData;
      let bmIdx = 0;
      function renderBM() {
        const m = bmData[bmIdx];
        document.getElementById('bmTabs').innerHTML = bmData.map((x, i) => `<button class="pill ${i === bmIdx ? 'active-c' : ''}" data-subtab="bm" data-idx="${i}" aria-pressed="${i === bmIdx ? 'true' : 'false'}">${x.tab}</button>`).join('');
        const linkBtns = (m.links || []).map(it => it.type === 'lure'
          ? `<button type="button" class="btn-lure" data-jump-lure="${it.id}">🐟 ${it.l} →</button>`
          : `<button type="button" class="btn-rig" data-jump-rig="${it.idx}">⚙️ ${it.l} →</button>`
        ).join('');
        const knotBtns = (m.knots || []).map(k => `<button type="button" class="btn btn-cyan btn-sm" data-jump-knot="${k.id}">🪢 ${k.l} →</button>`).join('');
        document.getElementById('bmDetail').innerHTML = `
          <h2 style="margin-bottom:10px;">${m.t}</h2>
          <div class="g2" style="margin-bottom:12px; font-size:0.8rem;">
            <div class="sub"><strong style="color:var(--copper);">🎯 Wann &amp; Warum?</strong><br/>${m.when}</div>
            <div class="sub"><strong style="color:var(--cyan);">🧭 Grundprinzip</strong><br/>${m.txt}</div>
          </div>
          <div class="bp" style="margin-bottom:12px;"><svg viewBox="0 0 680 218" role="img" aria-label="Skizze: ${escHtml(m.t)}"><rect width="680" height="218" fill="#08121a"/><rect width="680" height="218" fill="url(#bpGrid)"/>${m.svg}</svg></div>
          <div class="sub" style="margin-bottom:10px;"><strong style="color:var(--green);">✅ Praxis-Kniffe auf dem Wasser:</strong>
            <ul style="margin:6px 0 0; padding-left:18px; font-size:0.81rem; color:var(--soft);">${m.tips.map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="pills" style="align-items:center; margin-bottom:8px;">
            <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">Passende Köder &amp; Rigs:</span>
            ${linkBtns}
          </div>
          ${knotBtns ? `<div class="pills" style="align-items:center; margin-bottom:10px;"><span style="font-size:0.76rem; color:var(--muted); font-weight:700;">Passende Knoten:</span>${knotBtns}</div>` : ''}
          <div class="danger"><strong>⚠️ Sicherheit &amp; Fehler:</strong> ${m.warn}</div>`;
      }
      renderBM();

      // Checklisten-Helfer (Boot & Meer) – baut DOM nur 1× auf, damit Fokus & Scrollposition erhalten bleiben
      function setupChecklist(key, items, listId, statId, barId) {
        let state = items.map(() => false);
        try {
          const s = JSON.parse(safeGet(key, '[]'));
          if (Array.isArray(s) && s.length === items.length) state = s.map(Boolean);
        } catch {}
        const listEl = document.getElementById(listId);
        const statEl = document.getElementById(statId);
        const barEl = document.getElementById(barId);

        listEl.innerHTML = items.map((t, i) =>
          `<label class="chk ${state[i] ? 'done' : ''}"><input type="checkbox" data-chk="${key}" data-idx="${i}" ${state[i] ? 'checked' : ''} /><span>${escHtml(t)}</span></label>`
        ).join('');

        const sync = (persist = true) => {
          const done = state.filter(Boolean).length;
          if (statEl) statEl.textContent = `${done}/${items.length} erledigt`;
          if (barEl) barEl.style.width = `${Math.round((done / items.length) * 100)}%`;
          if (persist) safeSet(key, JSON.stringify(state));
          listEl.querySelectorAll('label.chk').forEach((lbl, i) => {
            lbl.classList.toggle('done', Boolean(state[i]));
            const inp = lbl.querySelector('input[type="checkbox"]');
            if (inp && inp.checked !== Boolean(state[i])) inp.checked = Boolean(state[i]);
          });
        };
        sync(false);
        return {
          set: (i, val) => { if (i >= 0 && i < state.length) { state[i] = Boolean(val); sync(true); } },
          toggle: (i) => { if (i >= 0 && i < state.length) { state[i] = !state[i]; sync(true); } },
          reset: () => { state = items.map(() => false); sync(true); }
        };
      }
      window._chkBoat = setupChecklist('agp_chk_boat', [
        'Passende Schwimmweste angelegt (50N Kajak / 150–275N Boot / über Wathose)',
        'Wetter-, Wind- & Gewittercheck (kein starker ablandiger Wind)',
        'Kälteschutz geprüft (< 10–12 °C Wasser → Trockenanzug!)',
        'Kappmesser & Signalpfeife griffbereit am Körper',
        'Handy wasserdicht verpackt & Notfallkontakt informiert',
        'Paddel, Ruten & gummierter Kescher per Leash gesichert',
        '360°-Rundumlicht für Dämmerung/Nebel dabei',
        'Pumpe, Flickzeug & Anker mit Schnelllöse-Boje an Bord'
      ], 'boatChkList', 'boatChkStat', 'boatChkBar');

      window._setBR = (i) => { brIdx = i; renderBR(); };
      window._setBM = (i) => { bmIdx = i; renderBM(); };
    } catch (err) { console.error('Boote:', err); }

    // =====================================================================
          // 8B. MEERESANGELN (6 METHODEN-TABS MIT BLUEPRINTS & KÖDER-LINKS)
    // =====================================================================
    try {
      const seaMethods = window.AGP_DATA.seaMethods;
      let seaIdx = 0;
      function renderSea() {
        const m = seaMethods[seaIdx];
        document.getElementById('seaTabs').innerHTML = seaMethods.map((x, i) => `<button type="button" class="pill ${i === seaIdx ? 'active-c' : ''}" data-subtab="sea" data-idx="${i}" aria-pressed="${i === seaIdx ? 'true' : 'false'}">${x.tab}</button>`).join('');
        const lureBtns = (m.lures || []).map(it => `<button type="button" class="btn-lure" data-jump-lure="${it.id}">🐟 ${it.l} →</button>`).join('');
        const knotBtns = (m.knots || []).map(k => `<button type="button" class="btn btn-cyan btn-sm" data-jump-knot="${k.id}">🪢 ${k.l} →</button>`).join('');
        document.getElementById('seaDetail').innerHTML = `
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <h2 style="margin:0;">${m.title}</h2><span class="badge b-cyan">Zielfisch: ${m.fish}</span>
          </div>
          <div class="g2" style="margin-bottom:12px; font-size:0.8rem;">
            <div class="sub"><strong style="color:var(--copper);">🎯 Wann &amp; Wo?</strong><br/>${m.when}</div>
            <div class="sub"><strong style="color:var(--cyan);">🎣 Setup, Schnur &amp; Gewicht</strong><br/>${m.setup}</div>
          </div>
          <div class="bp" style="margin-bottom:12px;"><svg viewBox="0 0 680 240" role="img" aria-label="Skizze: ${escHtml(m.title)}"><rect width="680" height="240" fill="#08121a"/><rect width="680" height="240" fill="url(#bpGrid)"/>${m.svg}</svg></div>
          <div class="sub" style="margin-bottom:10px;"><strong style="color:var(--green);">✅ Führung &amp; Praxis-Kniffe:</strong>
            <ul style="margin:6px 0 0; padding-left:18px; font-size:0.81rem; color:var(--soft);">${m.tips.map(s => `<li>${s}</li>`).join('')}</ul>
          </div>
          <div class="pills" style="align-items:center; margin-bottom:8px;">
            <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">Passende Köder:</span>
            ${lureBtns}
          </div>
          <div class="pills" style="align-items:center; margin-bottom:10px;">
            <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">Passende Knoten:</span>
            ${knotBtns}
          </div>
          <div class="warn"><strong>⚠️ Sicherheit &amp; Praxis-Hinweis:</strong> ${m.warn}</div>`;
      }
      renderSea();
      window._setSea = (i) => { seaIdx = i; renderSea(); };
    } catch (err) { console.error('Meer:', err); }

    // =====================================================================
    // 9. SPOTS & GEWÄSSERKUNDE (7 INTERAKTIVE KARTEN + 4 JAHRESZEITEN)
    // =====================================================================
    let spotW = 0, spotH = 0, activeSeason = 0;
    const spotsData = window.AGP_DATA.spotsData;

    function renderSpot() {
      const w = spotsData[spotW], h = w.hs[spotH];
      document.getElementById('spotTabs').innerHTML = spotsData.map((x, i) => `<button type="button" class="pill ${i === spotW ? 'active' : ''}" data-subtab="spotw" data-idx="${i}" aria-pressed="${i === spotW ? 'true' : 'false'}">${x.s}</button>`).join('');
      document.getElementById('spotTitle').textContent = w.t;
      const vb = document.getElementById('spotViewBadge');
      if (vb) vb.textContent = `${w.view} · ${w.hs.length} Hotspots`;
      document.getElementById('spotSub').textContent = w.sub;
      document.getElementById('spotSvg').innerHTML = `<svg viewBox="0 0 760 330" role="img" aria-label="Gewässerkarte: ${escHtml(w.t)}"><rect width="760" height="330" fill="#08121a"/><rect width="760" height="330" fill="url(#bpGrid)"/>${w.bg}${w.hs.map((p, i) => `<g class="hs-pin ${i === spotH ? 'active' : ''}" data-hotspot="${i}"><circle class="hs-ring" cx="${p.x}" cy="${p.y}" r="17" fill="none" stroke="#e09f3e" stroke-width="3"/><circle cx="${p.x}" cy="${p.y}" r="13" fill="#e09f3e" stroke="#fff" stroke-width="2"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="#091318" font-size="11.5" font-weight="800" pointer-events="none">${i + 1}</text></g>`).join('')}</svg>`;
      document.getElementById('spotList').innerHTML = w.hs.map((p, i) => `<button type="button" class="btn ${i === spotH ? 'btn-pri' : ''} btn-sm" data-hotspot="${i}" style="justify-content:space-between; text-align:left;"><span>${i + 1}. ${p.n}</span><span style="font-size:0.71rem; opacity:0.82; font-weight:600;">${p.f.split(',').slice(0, 2).join(',')}</span></button>`).join('');
      const linkBtns = (h.links || []).map(lk => {
        if (lk.t === 'lure') return `<button type="button" class="btn-lure" data-jump-lure="${lk.v}">${lk.l} →</button>`;
        if (lk.t === 'rig') return `<button type="button" class="btn-rig" data-jump-rig="${lk.v}">${lk.l} →</button>`;
        if (lk.t === 'grund') return `<button type="button" class="btn btn-cyan btn-sm" data-jump-grund="${lk.v}">${lk.l} →</button>`;
        if (lk.t === 'sea') return `<button type="button" class="btn btn-cyan btn-sm" data-jump-sea="${lk.v}">${lk.l} →</button>`;
        return `<button type="button" class="btn btn-sm" data-nav="${lk.v}">${lk.l} →</button>`;
      }).join('');
      document.getElementById('spotDetail').innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
          <h3 style="color:var(--copper); margin:0;">${spotH + 1}. ${h.n}</h3>
          <span class="badge b-grn">🐟 ${h.f}</span>
        </div>
        <div style="font-size:0.8rem; display:flex; flex-direction:column; gap:7px; color:var(--soft);">
          <div><strong style="color:var(--cyan);">🎯 Warum genau hier?</strong><br/>${h.why}</div>
          <div><strong style="color:var(--copper);">⏰ Beste Zeit &amp; Saison:</strong><br/>${h.time}</div>
          <div><strong style="color:var(--green);">🎣 Praxis &amp; Führung:</strong><br/>${h.m}</div>
          <div class="warn" style="padding:8px 10px; font-size:0.77rem;"><strong>⚠️ Typischer Fehler:</strong> ${h.err}</div>
          ${linkBtns ? `<div class="pills" style="align-items:center; margin-top:2px;"><span style="font-size:0.74rem; color:var(--muted); font-weight:700;">Direkt weiter:</span>${linkBtns}</div>` : ''}
        </div>`;
    }

    const seasonsData = window.AGP_DATA.seasonsData;

    function renderSeason() {
      const s = seasonsData[activeSeason];
      document.getElementById('seasonTabs').innerHTML = seasonsData.map((x, i) => `<button type="button" class="pill ${i === activeSeason ? 'active-c' : ''}" data-subtab="season" data-idx="${i}" aria-pressed="${i === activeSeason ? 'true' : 'false'}">${x.tab}</button>`).join('');
      document.getElementById('seasonOut').innerHTML = `
        <h3 style="color:var(--cyan); margin-bottom:8px;">${s.title}</h3>
        <div class="bp" style="margin-bottom:10px;"><svg viewBox="0 0 680 220" role="img" aria-label="Schichtung & Standplätze: ${escHtml(s.title)}"><rect width="680" height="220" fill="#08121a"/><rect width="680" height="220" fill="url(#bpGrid)"/>${s.svg}</svg></div>
        <div class="g2" style="font-size:0.8rem; margin-bottom:8px;">
          <div class="sub"><strong style="color:var(--copper);">📍 Wo stehen die Fische?</strong><br/>${s.where}</div>
          <div class="sub"><strong style="color:var(--green);">🎣 Taktik &amp; Tempo:</strong><br/>${s.tactic}</div>
        </div>
        <div class="warn" style="font-size:0.79rem;"><strong>💡 Praxis-Hinweis:</strong> ${s.tip}</div>`;
    }

    try { renderSpot(); renderSeason(); } catch (err) { console.error('Spots:', err); }

    // =====================================================================
    // 10. ZIELFISCH- & LÄNDER-ATLAS (40 ARTEN + OPTIONAL WIKIMEDIA TULLU)
    // =====================================================================
    const fishList = window.AGP_DATA.fishList;
    const offlineFishMedia = window.AGP_DATA.offlineFishMedia;

    // Startet IMMER 100 % offline (kein automatischer Abruf über localStorage!)
    safeRemove('agp_pmode');
    let photoMode = 'offline', fishC = 'all', fishG = 'all', fishS = 'all';
    let mediaStatus = 'idle', mediaLoading = false, mediaFailedCount = 0;
    let wikiAbortCtrl = null;
    const mediaStore = {};

    // Strenger Lizenzfilter: schließt NC (nicht-kommerziell), ND (keine Bearbeitung) & unfreie Rechte aus
    const isFreeLicense = (lic, lurl) => {
      const l = String(lic || '').trim();
      const u = String(lurl || '').trim();
      if (!l) return false;
      if (/\b(nc|nd)\b|non-?commercial|no-?deriv|fair[\s-]?use|all rights reserved|copyrighted/i.test(l)) return false;
      if (/(^|[\/\-_])(nc|nd)([\/\-_]|$)|by-nc|by-nd/i.test(u)) return false;
      return /(^|\b)(cc0|cc[\s-]?zero|public[\s-]?domain|pd(-|\b|$)|cc[\s-]?by([\s-]?sa)?(\s*\d+(\.\d+)?)?|gfdl)(\b|$)/i.test(l);
    };
    const getShareAlikeNote = (lic, lurl) => {
      const l = String(lic || ''), u = String(lurl || '');
      if (/\bsa\b|share-?alike/i.test(l) || /by-sa/i.test(u)) return 'ShareAlike (Weitergabe unter gleichen Bedingungen)';
      if (/\bgfdl\b/i.test(l)) return 'GFDL (Copyleft – gleiche Lizenzbedingungen)';
      return '';
    };
    const resolveLicenseUrl = (lic, rawUrl) => {
      const upgraded = String(rawUrl || '').trim().replace(/^http:\/\/(creativecommons\.org|www\.gnu\.org)\//i, 'https://$1/');
      const checked = safeHttpsUrl(upgraded);
      if (checked) return checked;
      const l = String(lic || '').toLowerCase();
      if (/cc0|cc[\s-]?zero/.test(l)) return 'https://creativecommons.org/publicdomain/zero/1.0/';
      if (/public[\s-]?domain|^pd\b|pd-/.test(l)) return 'https://commons.wikimedia.org/wiki/Commons:Licensing#Material_in_the_public_domain';
      if (/gfdl/.test(l)) return 'https://www.gnu.org/licenses/fdl-1.3.html';
      const mVer = l.match(/cc[\s-]?by([\s-]?sa)?\s*(\d+(?:\.\d+)?)/);
      if (mVer) return `https://creativecommons.org/licenses/${mVer[1] ? 'by-sa' : 'by'}/${mVer[2]}/`;
      return 'https://creativecommons.org/licenses/';
    };
    const cleanFileTitle = (objName, pageimage) => {
      const raw = stripHtmlSafe(objName) || String(pageimage || '').replace(/^File:/i, '').replace(/\.[^.]+$/, '');
      return raw.replace(/_/g, ' ').replace(/\s+/g, ' ').trim() || 'Wikimedia-Datei';
    };

    function renderWikiStatus() {
      const bar = document.getElementById('wikiStatusBar');
      const credRetry = document.getElementById('credRetryBtn');
      const showRetry = photoMode === 'wikimedia' && !mediaLoading && (mediaStatus === 'error' || mediaStatus === 'partial');
      if (credRetry) credRetry.style.display = showRetry ? 'inline-flex' : 'none';
      if (!bar) return;

      if (photoMode !== 'wikimedia') {
        bar.style.display = 'none';
        bar.innerHTML = '';
        return;
      }
      const okCount = fishList.filter(f => mediaStore[f.wiki]?.ok).length;
      const skippedCount = fishList.filter(f => mediaStore[f.wiki] && !mediaStore[f.wiki].ok).length;

      bar.style.display = 'block';
      if (mediaLoading) {
        bar.innerHTML = `<div class="sub" style="font-size:0.78rem; color:var(--cyan);">⏳ Lade &amp; prüfe freie Wikimedia-Fotos (${okCount}/${fishList.length}) …</div>`;
      } else if (mediaStatus === 'error') {
        bar.innerHTML = `<div class="danger" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
          <span><strong>⚠️ Abruf fehlgeschlagen:</strong> Keine Verbindung zu Wikipedia/Wikimedia Commons (offline oder blockiert). Es bleiben die eigenen Vektor-Grafiken aktiv.</span>
          <button type="button" class="btn btn-pri btn-sm" data-action="wiki-retry">🔄 Erneut versuchen</button>
        </div>`;
      } else if (mediaStatus === 'partial') {
        bar.innerHTML = `<div class="warn" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
          <span><strong>⚠️ Teilweise geladen:</strong> ${okCount} Fotos geladen, ${mediaFailedCount} Abrufe fehlgeschlagen${skippedCount ? `, ${skippedCount} ohne passende freie Lizenz übersprungen` : ''}.</span>
          <button type="button" class="btn btn-pri btn-sm" data-action="wiki-retry">🔄 Fehlende erneut laden</button>
        </div>`;
      } else if (mediaStatus === 'done') {
        bar.innerHTML = `<div class="sub" style="font-size:0.76rem; color:var(--soft); border-color:rgba(52,211,153,0.38);">
          <strong style="color:var(--green);">✓ ${okCount} von ${fishList.length} freien Wikimedia-Fotos geladen</strong>${skippedCount ? ` (${skippedCount} ohne freie Lizenz oder Foto bleiben als Vektor-Grafik)` : ''}. Hinweis: Alle Fotos sind in den Kacheln per CSS (<code>object-fit: cover</code>) zugeschnitten.
        </div>`;
      } else {
        bar.style.display = 'none';
      }
    }

    function cancelWikiMedia() {
      if (wikiAbortCtrl) {
        wikiAbortCtrl.abort();
        wikiAbortCtrl = null;
      }
      mediaLoading = false;
    }

    async function loadWikiMedia(forceRetry = false) {
      if (mediaLoading || photoMode !== 'wikimedia') return;
      const pendingSlugs = fishList
        .map(f => f.wiki)
        .filter(sl => forceRetry ? !(mediaStore[sl]?.ok) : !(sl in mediaStore));

      if (!pendingSlugs.length) {
        mediaStatus = mediaFailedCount > 0 ? 'partial' : 'done';
        renderWikiStatus(); renderFish(); renderCredits();
        return;
      }

      cancelWikiMedia();
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      wikiAbortCtrl = ctrl;
      const fetchOpts = ctrl ? { signal: ctrl.signal } : {};

      mediaLoading = true;
      mediaStatus = 'loading';
      mediaFailedCount = 0;
      renderWikiStatus(); renderCredits();

      let aborted = false;
      for (let i = 0; i < pendingSlugs.length; i += 16) {
        if (photoMode !== 'wikimedia' || (ctrl && ctrl.signal.aborted)) { aborted = true; break; }
        const ch = pendingSlugs.slice(i, i + 16);
        try {
          const r1 = await fetch(`https://de.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(ch.join('|'))}&prop=pageimages&piprop=thumbnail|name&pithumbsize=500&redirects=1&format=json&origin=*`, fetchOpts);
          if (!r1.ok) throw new Error('HTTP ' + r1.status);
          const d1 = await r1.json();
          if (photoMode !== 'wikimedia' || (ctrl && ctrl.signal.aborted)) { aborted = true; break; }

          const nm = {}, rd = {}, pgMap = {};
          (d1.query?.normalized || []).forEach(x => nm[x.from] = x.to);
          (d1.query?.redirects || []).forEach(x => rd[x.from] = x.to);
          Object.values(d1.query?.pages || {}).forEach(p => pgMap[p.title] = p);

          const f2s = {}, fts = [];
          ch.forEach(sl => {
            let t = sl.replace(/_/g, ' ');
            if (nm[t]) t = nm[t];
            if (rd[t]) t = rd[t];
            const p = pgMap[t];
            const thumbUrl = safeHttpsUrl(p?.thumbnail?.source, ['upload.wikimedia.org', 'wikimedia.org']);
            if (thumbUrl && p?.pageimage) {
              const ft = 'File:' + p.pageimage;
              if (!f2s[ft]) { f2s[ft] = []; fts.push(ft); }
              f2s[ft].push({ sl, url: thumbUrl, pageimage: p.pageimage });
            } else {
              mediaStore[sl] = { ok: false, reason: 'missing' };
            }
          });

          if (fts.length) {
            const r2 = await fetch(`https://de.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(fts.join('|'))}&prop=imageinfo&iiprop=url|extmetadata&format=json&origin=*`, fetchOpts);
            if (!r2.ok) throw new Error('HTTP ' + r2.status);
            const d2 = await r2.json();
            if (photoMode !== 'wikimedia' || (ctrl && ctrl.signal.aborted)) { aborted = true; break; }

            const inm = {}, ipg = {};
            (d2.query?.normalized || []).forEach(x => inm[x.from] = x.to);
            Object.values(d2.query?.pages || {}).forEach(p => ipg[p.title] = p);

            fts.forEach(ft => {
              const ii = (ipg[inm[ft] || ft] || ipg[ft])?.imageinfo?.[0];
              const m = ii?.extmetadata || {};
              const lic = stripHtmlSafe(m.LicenseShortName?.value);
              const rawLurl = stripHtmlSafe(m.LicenseUrl?.value);
              const lurl = resolveLicenseUrl(lic, rawLurl);
              const art = stripHtmlSafe(m.Artist?.value || m.Credit?.value) || 'Urheber siehe Wikimedia Commons';
              const durl = safeHttpsUrl(ii?.descriptionurl, ['wikimedia.org', 'wikipedia.org']);
              const free = isFreeLicense(lic, rawLurl || lurl);
              const saNote = getShareAlikeNote(lic, rawLurl || lurl);
              const ok = free && Boolean(durl) && Boolean(lurl);
              (f2s[ft] || []).forEach(it => {
                const title = cleanFileTitle(m.ObjectName?.value, it.pageimage);
                mediaStore[it.sl] = ok
                  ? { ok: true, url: it.url, title, art, lic, lurl, durl, saNote, mod: 'Ausschnitt (CSS object-fit: cover)' }
                  : { ok: false, reason: free ? 'missing' : 'license' };
              });
            });
          }
        } catch (err) {
          if (err && err.name === 'AbortError') { aborted = true; break; }
          console.warn('Wikimedia-Abruf fehlgeschlagen:', err);
          mediaFailedCount += ch.length;
          // Fehlgeschlagene Slugs NICHT dauerhaft sperren, damit Retry sie nachladen kann
          ch.forEach(sl => { if (mediaStore[sl] && !mediaStore[sl].ok) delete mediaStore[sl]; });
        }
        renderWikiStatus();
      }

      if (wikiAbortCtrl === ctrl) wikiAbortCtrl = null;
      mediaLoading = false;
      if (aborted || photoMode !== 'wikimedia') {
        mediaStatus = 'idle';
        renderWikiStatus(); renderFish(); renderCredits();
        return;
      }
      const okCount = fishList.filter(f => mediaStore[f.wiki]?.ok).length;
      if (mediaFailedCount > 0 && okCount === 0) mediaStatus = 'error';
      else if (mediaFailedCount > 0) mediaStatus = 'partial';
      else mediaStatus = 'done';

      renderWikiStatus(); renderFish(); renderCredits();
    }

    function resetFishFilters() {
      fishC = 'all'; fishG = 'all'; fishS = 'all';
      document.querySelectorAll('#fishCFilter .pill').forEach(x => { const isAll = x.dataset.fc === 'all'; x.classList.toggle('active', isAll); x.setAttribute('aria-pressed', isAll ? 'true' : 'false'); });
      document.querySelectorAll('#fishGFilter .pill').forEach(x => { const isAll = x.dataset.fg === 'all'; x.classList.toggle('active-c', isAll); x.setAttribute('aria-pressed', isAll ? 'true' : 'false'); });
      document.querySelectorAll('#fishSFilter .pill').forEach(x => { const isAll = x.dataset.fs === 'all'; x.classList.toggle('active', isAll); x.setAttribute('aria-pressed', isAll ? 'true' : 'false'); });
      const si = document.getElementById('fishSearch');
      if (si) si.value = '';
      renderFish();
    }

    function renderFish() {
      const rawQ = (document.getElementById('fishSearch').value || '').trim();
      const q = rawQ.toLowerCase();
      const res = fishList.filter(f => {
        const off = (typeof offlineFishMedia !== 'undefined') ? offlineFishMedia[f.wiki] : null;
        const hay = [f.name, f.spots, f.m, f.bestTime, f.setup, f.diff, f.tip, off?.traits || ''].join(' ').toLowerCase();
        return (fishC === 'all' || f.c.includes(fishC)) &&
               (fishG === 'all' || f.g === fishG) &&
               (fishS === 'all' || (f.seasons || []).includes(fishS)) &&
               (!q || hay.includes(q));
      });
      const hasFilter = fishC !== 'all' || fishG !== 'all' || fishS !== 'all' || Boolean(rawQ);
      document.getElementById('fishCount').textContent = `${res.length} von ${fishList.length} Fischarten`;
      const topReset = document.getElementById('fishResetTopBtn');
      if (topReset) topReset.style.display = hasFilter ? 'inline-flex' : 'none';

      if (!res.length) {
        const activeParts = [];
        if (fishC !== 'all') activeParts.push(`Land: ${fishC}`);
        if (fishG !== 'all') activeParts.push(`Gruppe: ${fishG}`);
        if (fishS !== 'all') activeParts.push(`Saison: ${fishS}`);
        if (rawQ) activeParts.push(`Suche: „${rawQ}“`);
        const filterInfo = activeParts.length ? `Aktive Filter: <strong>${escHtml(activeParts.join(' · '))}</strong>` : '';
        document.getElementById('fishGrid').innerHTML = `
          <div class="card" style="grid-column: 1 / -1; text-align:center; padding:26px 18px;">
            <div style="font-size:1.5rem; margin-bottom:6px;">🐟</div>
            <h3 style="margin-bottom:6px;">Keine passenden Fischarten gefunden</h3>
            <p class="lead" style="margin:0 auto 12px; font-size:0.82rem;">${filterInfo || 'Für deine aktuelle Auswahl gibt es keine Treffer.'}</p>
            <button type="button" class="btn btn-pri btn-sm" data-action="fish-reset">↺ Alle Filter zurücksetzen</button>
          </div>`;
        return;
      }

      const sIcon = { 'Frühjahr': '🌸', 'Sommer': '☀️', 'Herbst': '🍂', 'Winter': '❄️' };
      document.getElementById('fishGrid').innerHTML = res.map(f => {
        const url = `https://de.wikipedia.org/wiki/${encodeURIComponent(f.wiki)}`;
        const col = f.g === 'Raubfisch' ? '#e09f3e' : f.g === 'Salmonide' ? '#34d399' : f.g === 'Meer' ? '#56cfe1' : '#cbd5e1';
        const m = photoMode === 'wikimedia' ? mediaStore[f.wiki] : null;
        /* AGP_OFFLINE_FISH_RENDER */
        const off = (typeof offlineFishMedia !== 'undefined') ? offlineFishMedia[f.wiki] : null;
        let tullu = '<strong>Grafik:</strong> Eigene Vektor-Grafik · 100 % lizenzfrei';
        if (m?.ok) {
          const shortTitle = escHtml(truncateWord(m.title, 34));
          const fullTitle = escHtml(m.title);
          const shortArt = escHtml(truncateWord(m.art, 30));
          const fullArt = escHtml(m.art);
          const safeLic = escHtml(m.lic);
          const safeLurl = escHtml(m.lurl);
          const safeDurl = escHtml(m.durl);
          const saPart = m.saNote ? ` · <span title="${escHtml(m.saNote)}">SA</span>` : '';
          tullu = `<strong>Foto:</strong> <span title="${fullTitle}">„${shortTitle}“</span> · <span title="${fullArt}">${shortArt}</span> · <a href="${safeLurl}" target="_blank" rel="noopener noreferrer">${safeLic}</a>${saPart} · <a href="${safeDurl}" target="_blank" rel="noopener noreferrer">Commons</a> · <span title="In dieser Kachel per CSS (object-fit: cover) zugeschnitten">Ausschnitt</span>`;
        } else if (off?.type === 'img' && off.img) {
          tullu = '<strong>Bild:</strong> KI-generiertes Beispielbild (offline eingebettet)';
        } else if (off?.type === 'svg' && off.svg) {
          tullu = '<strong>Grafik:</strong> Detail-Illustration nach Wiki-Merkmalen · 100 % lizenzfrei';
        }
        const baseSvg = (off?.type === 'svg' && off.svg)
          ? `<svg viewBox="0 0 240 140" role="img" aria-label="${escHtml(f.name)}">${off.svg}</svg>`
          : `<svg viewBox="0 0 240 140" aria-hidden="true"><path d="M50 70 C88 38, 166 38, 208 70 C166 102, 88 102, 50 70 Z M50 70 L22 46 L32 70 L22 94 Z" fill="${col}" fill-opacity="0.16" stroke="${col}" stroke-width="2"/><circle cx="182" cy="64" r="3.4" fill="${col}"/></svg>`;
        const imgHtml = m?.ok
          ? `<img src="${escHtml(m.url)}" alt="${escHtml(f.name)}" loading="lazy" data-wiki-img data-wiki-slug="${escHtml(f.wiki)}"/>`
          : (off?.type === 'img' && off.img)
            ? `<img src="${off.img}" alt="${escHtml(off.alt || f.name)}" loading="lazy" style="object-fit:${escHtml(off.fit || 'cover')}; object-position:${escHtml(off.pos || 'center center')};"/>${off.aiBadge ? '<span class="mtag-ai">KI-generiert</span>' : ''}`
            : '';
        const linkBtns = (f.links || []).map(lk => {
          if (lk.t === 'lure') return `<button type="button" class="btn-lure" data-jump-lure="${lk.v}">${lk.l} →</button>`;
          if (lk.t === 'rig') return `<button type="button" class="btn-rig" data-jump-rig="${lk.v}">${lk.l} →</button>`;
          if (lk.t === 'grund') return `<button type="button" class="btn btn-cyan btn-sm" data-jump-grund="${lk.v}">${lk.l} →</button>`;
          if (lk.t === 'sea') return `<button type="button" class="btn btn-cyan btn-sm" data-jump-sea="${lk.v}">${lk.l} →</button>`;
          if (lk.t === 'spot') return `<button type="button" class="btn btn-sm" data-jump-spot="${lk.v}">${lk.l} →</button>`;
          if (lk.t === 'reg') return `<button type="button" class="btn btn-pri btn-sm" data-jump-reg="${escHtml(lk.v)}">${lk.l} →</button>`;
          return `<button type="button" class="btn btn-sm" data-nav="${lk.v}">${lk.l} →</button>`;
        }).join('');
        const seasonTags = (f.seasons || []).map(s => `<span class="badge b-sl" style="font-size:0.7rem; padding:2px 7px;">${sIcon[s] || ''} ${s}</span>`).join('');
        return `<article class="mcard"><div>
          <a href="${url}" target="_blank" rel="noopener noreferrer" class="mthumb" title="${escHtml(f.name)} auf Wikipedia">
            ${baseSvg}
            ${imgHtml}
            <span class="mtag">Wikipedia ↗</span>
          </a>
          <div class="tullu">${tullu}</div>
          <div style="padding:14px;">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:6px; margin-bottom:6px;">
              <h3 style="margin:0; font-size:0.98rem;"><a href="${url}" target="_blank" rel="noopener noreferrer" style="color:#fff;">${escHtml(f.name)}</a></h3>
              <span class="badge b-cyan">${escHtml(f.g)}</span>
            </div>
            <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:8px;">
              ${f.c.map(x => `<span class="badge b-cop" style="font-size:0.7rem; padding:2px 7px;">${escHtml(x)}</span>`).join('')}
              ${seasonTags}
            </div>
            <div style="font-size:0.78rem; color:var(--soft); display:flex; flex-direction:column; gap:5px;">
              <div><strong style="color:var(--cyan);">📍 Spots:</strong> ${escHtml(f.spots)}</div>
              <div><strong style="color:var(--copper);">🎣 Methode:</strong> ${escHtml(f.m)}</div>
              <div><strong style="color:var(--green);">⏰ Beste Zeit:</strong> ${escHtml(f.bestTime)}</div>
              <div><strong>🧰 Kurz-Setup:</strong> ${escHtml(f.setup)}</div>
              ${off?.traits ? `<div style="padding-top:4px; border-top:1px solid rgba(255,255,255,0.08); color:var(--muted);"><strong>🔍 Merkmale:</strong> ${escHtml(off.traits)}</div>` : ''}
              <div style="color:var(--muted);"><strong>↔️ Unterscheidung:</strong> ${escHtml(f.diff)}</div>
              <div class="warn" style="padding:7px 9px; font-size:0.75rem; margin-top:2px;"><strong>💡 Praxis &amp; Handling:</strong> ${escHtml(f.tip)}</div>
            </div>
          </div>
        </div>
        ${linkBtns ? `<div style="padding:0 14px 14px;"><div class="pills" style="align-items:center;">${linkBtns}</div></div>` : ''}
        </article>`;
      }).join('');
    }

    function renderCredits() {
      const tbl = document.getElementById('credTbl'), sum = document.getElementById('credSummary');
      if (photoMode === 'offline') {
        sum.textContent = 'Offline-Modus aktiv: 0 externe Bilder geladen (eigene Vektor-Grafiken + 13 Köder- & 40 Fisch-KI-Beispielbilder offline eingebettet).';
        tbl.innerHTML = '<thead><tr><th>Status</th></tr></thead><tbody><tr><td>100 % offline: Eigene Vektor-Illustrationen + gekennzeichnete KI-Beispielbilder (13 Kunstköder, 40 Zielfische). Keine externen Abrufe aktiv.</td></tr></tbody>';
        return;
      }
      const okList = fishList.filter(f => mediaStore[f.wiki]?.ok);
      if (mediaLoading) {
        sum.textContent = `Lade geprüfte freie Wikimedia-Fotos (${okList.length}/${fishList.length}) …`;
      } else if (mediaStatus === 'error') {
        sum.textContent = 'Abruf fehlgeschlagen (offline oder blockiert). Klicke auf „Erneut versuchen“.';
      } else if (mediaStatus === 'partial') {
        sum.textContent = `${okList.length} geprüfte Fotos geladen, ${mediaFailedCount} Abrufe fehlgeschlagen (alle Kachel-Fotos per CSS object-fit: cover zugeschnitten).`;
      } else {
        sum.textContent = `${okList.length} geprüfte freie Wikimedia-Fotos geladen (ohne NC/ND; Kachel-Darstellung per CSS object-fit: cover zugeschnitten).`;
      }
      tbl.innerHTML = `<thead><tr><th>Fischart &amp; Dateititel (T)</th><th>Urheber (U)</th><th>Lizenz &amp; Hinweise (L)</th><th>Ursprung (U)</th></tr></thead><tbody>` +
        (okList.length ? okList.map(f => {
          const m = mediaStore[f.wiki];
          const hints = [m.mod, m.saNote].filter(Boolean).map(h => escHtml(h)).join(' · ');
          return `<tr><td><strong>${escHtml(f.name)}</strong><div style="font-size:0.75rem; color:var(--muted);">„${escHtml(m.title)}“</div></td><td>${escHtml(m.art)}</td><td><a href="${escHtml(m.lurl)}" target="_blank" rel="noopener noreferrer">${escHtml(m.lic)}</a><div style="font-size:0.74rem; color:var(--muted);">${hints}</div></td><td><a href="${escHtml(m.durl)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons ↗</a></td></tr>`;
        }).join('') : `<tr><td colspan="4">${mediaLoading ? 'Lade Wikimedia-Nachweise …' : 'Keine externen Fotos geladen.'}</td></tr>`) + '</tbody>';
    }

    function syncPhotoBtns() {
      document.querySelectorAll('[data-photo-mode]').forEach(b => {
        const isAct = b.dataset.photoMode === photoMode;
        b.classList.toggle('active-c', isAct);
        b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
    }
    try {
      syncPhotoBtns(); renderWikiStatus(); renderFish(); renderCredits();
      document.getElementById('fishSearch').addEventListener('input', renderFish);
      // Fehlerhafte Bild-Thumbnails ausblenden UND TULLU-Leiste + Nachweis-Verzeichnis sauber zurücksetzen
      document.getElementById('fishGrid').addEventListener('error', (e) => {
        const img = e.target;
        if (!img || !img.matches('img[data-wiki-img]')) return;
        img.style.display = 'none';
        const sl = img.dataset.wikiSlug;
        if (sl && mediaStore[sl]?.ok) {
          mediaStore[sl] = { ok: false, reason: 'img-error' };
          mediaFailedCount += 1;
          const card = img.closest('.mcard');
          const tulluEl = card && card.querySelector('.tullu');
          if (tulluEl) tulluEl.innerHTML = '<strong>Grafik:</strong> Eigene Vektor-Grafik · 100 % lizenzfrei (Foto nicht ladbar)';
          if (!mediaLoading && photoMode === 'wikimedia') {
            const okCount = fishList.filter(f => mediaStore[f.wiki]?.ok).length;
            mediaStatus = okCount === 0 ? 'error' : 'partial';
            renderWikiStatus();
            renderCredits();
          }
        }
      }, true);
    } catch (err) { console.error('Fish:', err); }

    // =====================================================================
    // 11. SCHONZEITEN & MINDESTMASSE (16 BL + VERGLEICH + DK/SE/NO)
    // =====================================================================
    try {
      const blRows = (h, z, bf, aal, ae, k, s, extra = {}) => [
        { f: 'Hecht', m: h[0], s: h[1], b: h[2] || '' },
        { f: 'Zander', m: z[0], s: z[1], b: z[2] || '' },
        { f: 'Flussbarsch', m: extra.bm || 'keines (teils Verein)', s: extra.bs || 'keine', b: extra.bb || '' },
        { f: 'Bachforelle', m: bf[0], s: bf[1], b: bf[2] || '' },
        { f: 'Aal', m: aal[0], s: aal[1], b: aal[2] || '' },
        { f: 'Äsche', m: ae[0], s: ae[1], b: ae[2] || '' },
        { f: 'Karpfen', m: k[0], s: k[1] },
        { f: 'Schleie', m: s[0], s: s[1] },
        { f: 'Wels', m: extra.wm || 'keines (teils lokal)', s: extra.ws || 'keine', b: extra.wb || '' }
      ];
      const regs = {
        BW: { n: 'Baden-Württemberg', r: blRows(['50 cm','15.02.–15.05.'],['45 cm','01.04.–15.05.'],['25 cm','01.10.–28.02.'],['50 cm','01.11.–01.03.'],['30 cm','01.02.–30.04.'],['35 cm','keine'],['25 cm','15.05.–30.06.']) },
        BY: { n: 'Bayern', note: 'Bezirksfischereiverordnungen beachten: Einzelne Regierungsbezirke (z. B. Oberbayern, Franken) weichen teils vom Landesrecht ab.', r: blRows(['50 cm','15.02.–30.04.'],['50 cm','15.02.–30.04.'],['26 cm','01.10.–15.03.'],['50 cm','keine (teils lokal)'],['35 cm','01.01.–30.04.'],['35 cm','keine'],['26 cm','keine']) },
        BE: { n: 'Berlin', r: blRows(['45 cm','01.01.–30.04.'],['45 cm','01.01.–30.04.'],['30 cm','01.10.–31.03.'],['45 cm','keine'],['ganzjährig','ganzjährig','c'],['35 cm','keine'],['25 cm','keine']) },
        BB: { n: 'Brandenburg', note: 'Landesfischereiordnung (BbgFischO) – auf LAVB-Gewässern teils strengere Regeln (z. B. Kunstköderverbot während der Raubfischschonzeit).', r: blRows(['45 cm','01.02.–31.03.'],['45 cm','01.04.–31.05.'],['25 cm','15.10.–15.04.'],['50 cm','keine'],['30 cm','15.10.–15.05.'],['35 cm','keine'],['25 cm','keine']) },
        HB: { n: 'Bremen', note: 'Für Küsten- und Meeresgewässer (Nordsee) gilt das ganzjährige EU-Freizeitfangverbot für Aal.', r: blRows(['50 cm','01.02.–15.05.'],['45 cm','01.02.–15.05.'],['30 cm','15.10.–15.03.'],['45 cm','Binnen: keine · Meer: EU-Verbot'],['ganzjährig','ganzjährig','c'],['35 cm','keine'],['25 cm','keine']) },
        HH: { n: 'Hamburg', note: 'Gesetzliche <strong>Entnahmefenster</strong> für Hecht &amp; Zander (45–75 cm) und einheitliche Raubfischschonzeit 01.02.–31.05.', r: blRows(['45–75 cm','01.02.–31.05.','w'],['45–75 cm','01.02.–31.05.','w'],['30 cm','15.10.–15.02.'],['45 cm','keine'],['ganzjährig','ganzjährig','c'],['35 cm','keine'],['25 cm','keine']) },
        HE: { n: 'Hessen', note: 'Gesetzliche <strong>Entnahmefenster</strong> u. a. für Hecht (50–90 cm) und Aal (50–70 cm).', r: blRows(['50–90 cm','01.02.–15.04.','w'],['45 cm','15.03.–31.05.'],['25–60 cm','15.10.–31.03.','w'],['50–70 cm','01.10.–01.03.','w'],['30 cm','01.03.–15.05.'],['35 cm','keine'],['25 cm','01.05.–30.06.']) },
        MV: { n: 'Mecklenburg-Vorpommern', note: '<strong>Binnen (BiFVO) vs. Küste (KüFVO) strikt trennen!</strong> Küste: eigene Küstenangelkarte MV nötig; Ostsee-Dorsch &amp; Freizeit-Aal im Meer unterliegen ganzjährigem <strong>EU-Fangverbot</strong>; Hecht/Zander haben regionale Bodden- &amp; Laichschonbezirke.', r: blRows(['45 cm (Küste 50 cm)','Binnen: 01.03.–30.04. · Küste: 01.03.–30.04./31.05.'],['45 cm','Binnen: 01.04.–31.05. · Küste: 23.04.–22.05.'],['30 cm','01.10.–31.03.'],['50 cm (Binnen)','Binnen: keine · Küste/Meer: EU-Fangverbot!','c'],['30 cm','ganzjährig','c'],['35 cm','keine'],['25 cm','keine'], { bm: 'keines (Küste 20 cm)' }) },
        NI: { n: 'Niedersachsen', note: 'Landesrecht nennt teils niedrige Mindestmaße (Hecht 40 cm, Zander 35 cm) – Vereine und Verbände schreiben fast immer <strong>50 cm (Hecht)</strong> bzw. <strong>45–50 cm (Zander)</strong> vor. Nordsee/Küste: EU-Aalverbot!', r: blRows(['40 cm (Vereine meist 50)','01.02.–15.04.'],['35 cm (Küste 40 / Vereine 45–50)','15.03.–30.04.'],['25 cm','15.10.–15.02.'],['45 cm (Binnen)','Binnen: keine · Meer: EU-Fangverbot'],['30 cm','01.03.–15.05.'],['35 cm','keine'],['20 cm','keine']) },
        NW: { n: 'Nordrhein-Westfalen', r: blRows(['45 cm','15.02.–30.04.'],['40 cm','01.04.–31.05.'],['25 cm','20.10.–15.03.'],['50 cm','keine'],['30 cm','01.03.–30.04.'],['35 cm','keine'],['20 cm','keine']) },
        RP: { n: 'Rheinland-Pfalz', r: blRows(['50 cm','01.02.–15.04.'],['45 cm','01.04.–31.05.'],['25 cm','15.10.–15.03.'],['50 cm','01.10.–01.03.'],['30 cm','01.02.–30.04.'],['35 cm','keine'],['25 cm','keine']) },
        SL: { n: 'Saarland', r: blRows(['50 cm','15.02.–15.05.'],['45 cm','15.02.–15.05.'],['25 cm','15.10.–15.03.'],['50 cm','01.10.–01.03.'],['30 cm','01.02.–30.04.'],['35 cm','keine'],['25 cm','keine']) },
        SN: { n: 'Sachsen', r: blRows(['50 cm','01.02.–30.04.'],['50 cm','01.02.–31.05.'],['28 cm','01.10.–30.04.'],['50 cm','keine'],['35 cm','01.01.–15.05.'],['35 cm','keine'],['25 cm','keine']) },
        ST: { n: 'Sachsen-Anhalt', note: 'Landesrecht (FischO LSA): Hecht &amp; Zander 50 cm, Zander bis 31.05. geschont. In LAV- &amp; Vereinsgewässern zusätzlich Kunstköderverbote während der Schonzeit und eventuelle Entnahmefenster prüfen.', r: blRows(['50 cm','15.02.–30.04.'],['50 cm','15.02.–31.05.'],['25 cm','15.09.–31.03.'],['50 cm','keine'],['30 cm','01.01.–15.05.'],['35 cm','keine'],['25 cm','keine']) },
        SH: { n: 'Schleswig-Holstein', note: '<strong>Binnen vs. Küste:</strong> An freien Ostseeküsten reicht Fischereischein + Fischereiabgabe (Sonderkarten u. a. Schlei/Trave). Küste: gefärbte Meerforelle 01.10.–31.12. (40 cm); <strong>Ostsee-Dorsch &amp; Freizeit-Aal im Meer: EU-Fangverbot!</strong>', r: blRows(['45 cm','15.02.–30.04.'],['45 cm','15.03.–15.05.'],['30 cm','01.10.–31.12.'],['45 cm (Binnen)','Binnen: keine · Küste/Meer: EU-Fangverbot!','c'],['30 cm','01.01.–15.05.'],['35 cm','keine'],['25 cm','keine']) },
        TH: { n: 'Thüringen', r: blRows(['50 cm','01.02.–30.04.'],['50 cm','01.02.–31.05.'],['25 cm','01.10.–31.03.'],['50 cm','keine'],['30 cm','01.02.–15.05.'],['35 cm','keine'],['25 cm','keine']) }
      };
      const flagIcons = {
        DE: '<svg class="flag-svg" viewBox="0 0 16 11" aria-hidden="true"><rect width="16" height="3.67" fill="#111827"/><rect y="3.67" width="16" height="3.67" fill="#dc2626"/><rect y="7.33" width="16" height="3.67" fill="#facc15"/></svg>',
        DK: '<svg class="flag-svg" viewBox="0 0 16 11" aria-hidden="true"><rect width="16" height="11" fill="#c8102e"/><rect x="4.8" width="2.1" height="11" fill="#ffffff"/><rect y="4.45" width="16" height="2.1" fill="#ffffff"/></svg>',
        SE: '<svg class="flag-svg" viewBox="0 0 16 11" aria-hidden="true"><rect width="16" height="11" fill="#006aa7"/><rect x="4.8" width="2.2" height="11" fill="#fecc00"/><rect y="4.4" width="16" height="2.2" fill="#fecc00"/></svg>',
        NO: '<svg class="flag-svg" viewBox="0 0 16 11" aria-hidden="true"><rect width="16" height="11" fill="#ba0c2f"/><rect x="4.3" width="3.2" height="11" fill="#ffffff"/><rect y="3.9" width="16" height="3.2" fill="#ffffff"/><rect x="5.1" width="1.6" height="11" fill="#00205b"/><rect y="4.7" width="16" height="1.6" fill="#00205b"/></svg>'
      };
      const intRegs = {
        NO: { c: 'NO', n: 'Norwegen (Meer)', note: '<strong>Ausfuhrquote (Fiskeridirektoratet):</strong> Fischausfuhr nur aus registrierten Touristenfischereibetrieben mit Ausfuhrdokument (ab 2027: 10 kg pro Ausfuhr, max. 2×/Jahr; bisher 15 kg – vor Abreise aktuellen Stand bei <em>fiskeridir.no</em> prüfen!). Ohne registrierten Betrieb ist keine Ausfuhr erlaubt.', r: [
          { f: 'Heilbutt', m: '84–200 cm', s: '20.12.–31.03. (regional bis 20.04. prüfen)', b: 'w' },
          { f: 'Dorsch', m: '40 cm (< 62°N) / 44 cm (> 62°N)', s: 'Oslofjord: Fangverbot!' },
          { f: 'Pollack (Lyr)', m: '45 cm (neu ab 01.01.2027!)', s: 'keine', b: 'w' },
          { f: 'Köhler', m: '32–40 cm (regional)', s: 'keine' },
          { f: 'Rotbarsch', m: '32 cm', s: 'Nördl. 62°N: nur 01.06.–31.08. frei' },
          { f: 'Aal', m: 'Fangverbot', s: 'ganzjährig', b: 'c' }
        ] },
        SE: { c: 'SE', n: 'Schweden', note: 'Küste &amp; 5 größte Seen (Vänern, Vättern, Mälaren, Hjälmaren, Storsjön): freies Handangeln (Sonderregeln u. a. für Trolling &amp; Schutzgebiete lokal prüfen!). Für alle anderen Binnengewässer ist eine <em>Fiskekort</em> nötig.', r: [
          { f: 'Ostsee-Dorsch', m: 'Fangverbot', s: 'ganzjährig (EU)', b: 'c' },
          { f: 'Hecht (Ostsee)', m: '40–75 cm', s: 'regional / Schutzgebiete', b: 'w' },
          { f: 'Zander', m: '45–60 cm (Ostsee)', s: 'lokal', b: 'w' },
          { f: 'Meerforelle', m: '45–50 cm (regional)', s: 'Westküste 01.10.–31.03.' },
          { f: 'Aal', m: 'Fangverbot', s: 'ganzjährig', b: 'c' }
        ] },
        DK: { c: 'DK', n: 'Dänemark', note: '<strong>Fisketegn Pflicht (18–65 J.)</strong> an Küste &amp; Meer – für Binnengewässer/Auen ist ZUSÄTZLICH eine lokale Tageskarte (<em>Dagkort</em>) nötig! 500 m Schutzzonen vor Fluss- und Bachmündungen beachten. Ostsee-Dorsch &amp; Freizeit-Aal im Meer: <strong>EU-Fangverbot</strong>.', r: [
          { f: 'Meerforelle', m: '40 cm', s: '16.11.–15.01. (gefärbt)' },
          { f: 'Dorsch', m: 'Nordsee 35 cm', s: 'Ostsee: EU-Fangverbot!', b: 'c' },
          { f: 'Aal (Meer/Küste)', m: 'Fangverbot', s: 'ganzjährig (EU)', b: 'c' },
          { f: 'Hecht', m: '60 cm', s: '01.04.–30.04.' },
          { f: 'Zander', m: '50 cm', s: '01.05.–31.05.' },
          { f: 'Scholle / Flunder', m: '25–27 / 23 cm', s: 'regional' }
        ] }
      };

      const deSel = document.getElementById('regDeSel'), cmpSel = document.getElementById('regCmpSel'), regS = document.getElementById('regSearch');
      Object.entries(regs).forEach(([k, v]) => { const o = document.createElement('option'); o.value = k; o.textContent = v.n; if (k === 'ST') o.selected = true; deSel.appendChild(o); });
      ['Hecht','Zander','Flussbarsch','Bachforelle','Aal','Äsche','Karpfen','Schleie'].forEach(sp => { const o = document.createElement('option'); o.value = sp; o.textContent = sp; cmpSel.appendChild(o); });

      let rMode = 'de', rInt = 'NO';
      const bTag = (b) => b === 'w' ? ' <span class="badge b-cop">Entnahmefenster</span>' : b === 'c' ? ' <span class="badge b-red">Geschont/Verbot</span>' : '';

      function renderRegs() {
        const noteEl = document.getElementById('regNote'), tbl = document.getElementById('regTbl'), tit = document.getElementById('regTblTitle');
        if (rMode === 'de' || rMode === 'int') {
          const d = rMode === 'de' ? regs[deSel.value] : intRegs[rInt];
          const rawQ = rMode === 'de' ? (regS.value || '').trim() : '';
          const q = rawQ.toLowerCase();
          if (d.note) { noteEl.style.display = 'block'; noteEl.innerHTML = d.note; } else noteEl.style.display = 'none';
          const rows = d.r.filter(x => !q || x.f.toLowerCase().includes(q));
          const fCode = rMode === 'de' ? 'DE' : d.c;
          tit.innerHTML = `<span style="display:inline-flex; align-items:center; gap:8px;">${flagIcons[fCode] || ''}<span>${escHtml(d.n)}</span></span>`;
          const bodyHtml = rows.length
            ? rows.map(x => `<tr><td><strong>${x.f}</strong>${bTag(x.b)}</td><td>${x.m}</td><td>${x.s}</td></tr>`).join('')
            : `<tr><td colspan="3" style="text-align:center; padding:16px; color:var(--muted);">Keine Fischart für „<strong>${escHtml(rawQ)}</strong>“ gefunden. <button type="button" class="btn btn-sm" data-reg-reset style="margin-left:8px;">Suche zurücksetzen</button></td></tr>`;
          tbl.innerHTML = `<thead><tr><th>Fischart</th><th>Mindestmaß / Fenster</th><th>Schonzeit</th></tr></thead><tbody>${bodyHtml}</tbody>`;
        } else {
          noteEl.style.display = 'none';
          const sp = cmpSel.value;
          tit.textContent = `16-Bundesländer-Vergleich: ${sp}`;
          tbl.innerHTML = `<thead><tr><th>Bundesland</th><th>Mindestmaß / Fenster</th><th>Schonzeit</th></tr></thead><tbody>` +
            Object.values(regs).map(st => { const x = st.r.find(i => i.f === sp) || { m: '–', s: '–' }; return `<tr><td><strong>${st.n}</strong>${bTag(x.b)}</td><td>${x.m}</td><td>${x.s}</td></tr>`; }).join('') + '</tbody>';
        }
      }
      document.getElementById('regTbl').addEventListener('click', (e) => {
        if (e.target.closest('[data-reg-reset]')) { regS.value = ''; renderRegs(); regS.focus(); }
      });
      deSel.addEventListener('change', renderRegs); cmpSel.addEventListener('change', renderRegs); regS.addEventListener('input', renderRegs);
      renderRegs();
      window._setRegMode = (m) => {
        rMode = m;
        document.querySelectorAll('#regModeTabs .pill').forEach(b => {
          const isAct = b.dataset.rmode === m;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        document.getElementById('regDeCtrl').style.display = m === 'de' ? 'flex' : 'none';
        document.getElementById('regCmpCtrl').style.display = m === 'cmp' ? 'block' : 'none';
        document.getElementById('regIntCtrl').style.display = m === 'int' ? 'flex' : 'none';
        renderRegs();
      };
      window._setRegInt = (c) => {
        rInt = c;
        document.querySelectorAll('#regIntCtrl .pill').forEach(b => {
          const isAct = b.dataset.rint === c;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        renderRegs();
      };
      window._jumpToReg = (spec) => {
        const parts = String(spec || 'de').split(':');
        const region = (parts[0] || 'de').toLowerCase();
        const query = parts[1] || '';
        if (region === 'de') {
          regS.value = query;
          window._setRegMode('de');
        } else if (region === 'no' || region === 'se' || region === 'dk') {
          regS.value = '';
          window._setRegMode('int');
          window._setRegInt(region.toUpperCase());
        } else {
          regS.value = '';
          window._setRegMode('de');
        }
        switchView('schonzeiten');
      };
    } catch (err) { console.error('Regs:', err); }

    // =====================================================================
    // 12. ZENTRALE EVENT-DELEGATION (KEINE FRAGILEN INLINE-ONCLICKS!)
    // =====================================================================
    let copyStatusTimer = null;
    function showCopyStatus(ok, txt) {
      const badge = document.getElementById('copyOk');
      const fbBox = document.getElementById('copyFallback');
      const fbTa = document.getElementById('copyFallbackTa');
      clearTimeout(copyStatusTimer);
      if (ok) {
        if (fbBox) fbBox.style.display = 'none';
        if (badge) {
          badge.className = 'badge b-grn';
          badge.textContent = '✓ Kopiert!';
          badge.style.display = 'inline-flex';
          copyStatusTimer = setTimeout(() => { badge.style.display = 'none'; }, 2400);
        }
      } else {
        if (badge) {
          badge.className = 'badge b-red';
          badge.textContent = '✕ Kopieren fehlgeschlagen';
          badge.style.display = 'inline-flex';
          copyStatusTimer = setTimeout(() => { badge.style.display = 'none'; }, 5000);
        }
        if (fbBox && fbTa) {
          fbTa.value = txt;
          fbBox.style.display = 'block';
          fbTa.focus();
          fbTa.select();
        }
      }
    }

    document.addEventListener('click', (e) => {
      try {
        const t = e.target;

        const navBtn = t.closest('[data-nav]');
        if (navBtn) { switchView(navBtn.dataset.nav); return; }

        const jumpGrund = t.closest('[data-jump-grund]');
        if (jumpGrund) { activeGrund = Number(jumpGrund.dataset.jumpGrund); renderGrund(); switchView('grund'); return; }

        const jumpRig = t.closest('[data-jump-rig]');
        if (jumpRig) {
          activeRig = Number(jumpRig.dataset.jumpRig);
          renderRig();
          switchView('rigs', { scroll: false });
          const el = document.getElementById('rigSelectorCard');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const pickRig = t.closest('[data-rig-pick]');
        if (pickRig) {
          activeRig = Number(pickRig.dataset.rigPick);
          renderRig();
          const el = document.getElementById('rigSelectorCard');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const jumpLure = t.closest('[data-jump-lure]');
        if (jumpLure) { jumpToLure(jumpLure.dataset.jumpLure); return; }

        const jumpAnchor = t.closest('[data-jump-anchor]');
        if (jumpAnchor) {
          const el = document.getElementById(jumpAnchor.dataset.jumpAnchor);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const pickBm = t.closest('[data-bm-pick]');
        if (pickBm) {
          if (window._setBM) window._setBM(Number(pickBm.dataset.bmPick));
          const el = document.getElementById('bmSelectorCard');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const pickSea = t.closest('[data-sea-pick]');
        if (pickSea) {
          if (window._setSea) window._setSea(Number(pickSea.dataset.seaPick));
          const el = document.getElementById('seaSelectorCard');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const jumpSea = t.closest('[data-jump-sea]');
        if (jumpSea) {
          if (window._setSea) window._setSea(Number(jumpSea.dataset.jumpSea));
          switchView('meer', { scroll: false });
          const el = document.getElementById('seaSelectorCard');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const jumpSpot = t.closest('[data-jump-spot]');
        if (jumpSpot) {
          spotW = Number(jumpSpot.dataset.jumpSpot);
          spotH = 0;
          renderSpot();
          switchView('spots', { scroll: false });
          const el = document.getElementById('spotSelectorCard');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const jumpReg = t.closest('[data-jump-reg]');
        if (jumpReg && window._jumpToReg) {
          window._jumpToReg(jumpReg.dataset.jumpReg);
          return;
        }

        const jumpKnot = t.closest('[data-jump-knot]');
        if (jumpKnot) {
          const kid = jumpKnot.dataset.jumpKnot;
          if (knotsData[kid]) {
            activeKnot = kid;
            if (knotCat !== 'all' && knotsData[kid].cat !== knotCat) knotCat = 'all';
            knotStep = 0; knotAll = false; renderKnot();
            switchView('knoten', { scroll: false });
            const el = document.getElementById('knotSelectorCard');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }

        const pickKnot = t.closest('[data-knot-pick]');
        if (pickKnot) {
          const kid = pickKnot.dataset.knotPick;
          if (knotsData[kid]) {
            activeKnot = kid;
            if (knotCat !== 'all' && knotsData[kid].cat !== knotCat) knotCat = 'all';
            knotStep = 0; knotAll = false; renderKnot();
            const el = document.getElementById('knotSelectorCard');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          return;
        }

        const kcatBtn = t.closest('[data-kcat]');
        if (kcatBtn) {
          knotCat = kcatBtn.dataset.kcat;
          knotStep = 0;
          renderKnot();
          return;
        }

        const sub = t.closest('[data-subtab]');
        if (sub) {
          const type = sub.dataset.subtab;
          if (type === 'grund') { activeGrund = Number(sub.dataset.idx); renderGrund(); }
          else if (type === 'rig') { activeRig = Number(sub.dataset.idx); renderRig(); }
          else if (type === 'knot') { activeKnot = sub.dataset.kid; knotStep = 0; renderKnot(); }
          else if (type === 'brule' && window._setBR) { window._setBR(Number(sub.dataset.idx)); }
          else if (type === 'bm' && window._setBM) { window._setBM(Number(sub.dataset.idx)); }
          else if (type === 'sea' && window._setSea) { window._setSea(Number(sub.dataset.idx)); }
          else if (type === 'spotw') { spotW = Number(sub.dataset.idx); spotH = 0; renderSpot(); }
          else if (type === 'season') { activeSeason = Number(sub.dataset.idx); renderSeason(); }
          return;
        }

        const hs = t.closest('[data-hotspot]');
        if (hs) { spotH = Number(hs.dataset.hotspot); renderSpot(); return; }

        const ks = t.closest('[data-kstep]');
        if (ks) { knotStep = Math.max(0, Math.min(3, knotStep + Number(ks.dataset.kstep))); renderKnot(); return; }

        const fc = t.closest('[data-fc]');
        if (fc) { fishC = fc.dataset.fc; document.querySelectorAll('#fishCFilter .pill').forEach(x => { x.classList.toggle('active', x === fc); x.setAttribute('aria-pressed', x === fc ? 'true' : 'false'); }); renderFish(); return; }

        const fg = t.closest('[data-fg]');
        if (fg) { fishG = fg.dataset.fg; document.querySelectorAll('#fishGFilter .pill').forEach(x => { x.classList.toggle('active-c', x === fg); x.setAttribute('aria-pressed', x === fg ? 'true' : 'false'); }); renderFish(); return; }

        const fs = t.closest('[data-fs]');
        if (fs) { fishS = fs.dataset.fs; document.querySelectorAll('#fishSFilter .pill').forEach(x => { x.classList.toggle('active', x === fs); x.setAttribute('aria-pressed', x === fs ? 'true' : 'false'); }); renderFish(); return; }

        const pm = t.closest('[data-photo-mode]');
        if (pm) {
          photoMode = pm.dataset.photoMode;
          syncPhotoBtns();
          if (photoMode === 'wikimedia') {
            renderWikiStatus();
            loadWikiMedia(false);
          } else {
            cancelWikiMedia();
            renderWikiStatus();
            renderFish();
            renderCredits();
          }
          return;
        }

        const rm = t.closest('[data-rmode]');
        if (rm && window._setRegMode) { window._setRegMode(rm.dataset.rmode); return; }

        const ri = t.closest('[data-rint]');
        if (ri && window._setRegInt) { window._setRegInt(ri.dataset.rint); return; }

        const act = t.closest('[data-action]');
        if (act) {
          const a = act.dataset.action;
          if (a === 'menu-open') openMenu();
          else if (a === 'menu-close') closeMenu();
          else if (a === 'knot-all') { knotAll = !knotAll; renderKnot(); }
          else if (a === 'reset-boat-chk' && window._chkBoat) window._chkBoat.reset();
          else if (a === 'fish-reset') {
            resetFishFilters();
          }
          else if (a === 'wiki-retry') {
            if (photoMode === 'wikimedia') loadWikiMedia(true);
          }
          else if (a === 'copy-fallback-close') {
            const fbBox = document.getElementById('copyFallback');
            if (fbBox) fbBox.style.display = 'none';
          }
          else if (a === 'copy-credits') {
            const okList = photoMode === 'wikimedia' ? fishList.filter(f => mediaStore[f.wiki]?.ok) : [];
            const txt = okList.length
              ? okList.map(f => {
                  const m = mediaStore[f.wiki];
                  const extras = [m.mod, m.saNote].filter(Boolean).join('; ');
                  return `${f.name} – „${m.title}“ von ${m.art}, Lizenz: ${m.lic} (${m.lurl}), Quelle: ${m.durl}${extras ? ' [' + extras + ']' : ''}`;
                }).join('\n')
              : (photoMode === 'wikimedia'
                  ? 'Aktuell sind keine externen Wikimedia-Fotos geladen – es werden nur eigene, lizenzfreie Vektor-Grafiken angezeigt.'
                  : 'Alle Grafiken sind 100 % lizenzfreie Eigen-Illustrationen.');
            copyTextSafe(txt).then(ok => showCopyStatus(ok, txt));
          }
        }
      } catch (err) { console.error('Click:', err); }
    });

    document.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-chk]');
      if (!cb) return;
      if (cb.dataset.chk === 'agp_chk_boat' && window._chkBoat) window._chkBoat.set(Number(cb.dataset.idx), cb.checked);
      if (cb.dataset.chk === 'agp_chk_sea' && window._chkSea) window._chkSea.set(Number(cb.dataset.idx), cb.checked);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
