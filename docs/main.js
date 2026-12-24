(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var nav = document.querySelector('[data-nav]');
  var navIndicator = document.querySelector('[data-nav-indicator]');
  var dropdown = document.querySelector('[data-dropdown]');
  var dropdownTrigger = document.querySelector('[data-dropdown-trigger]');
  var dropdownMenu = document.querySelector('[data-dropdown-menu]');

  // 1. Subtle sticky header elevation on scroll
  function syncHeaderBorder() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  syncHeaderBorder();
  window.addEventListener('scroll', syncHeaderBorder, { passive: true });

  // 2. Mobile navigation drawer
  function setMenuOpen(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle('is-menu-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) setDropdownOpen(false);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      setMenuOpen(!header.classList.contains('is-menu-open'));
    });
  }

  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a[href^="#"]')) setMenuOpen(false);
    });
  }

  // 3. Accessible Packages dropdown
  function setDropdownOpen(open) {
    if (!dropdown || !dropdownTrigger) return;
    dropdown.classList.toggle('is-open', open);
    dropdownTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (dropdownTrigger && dropdown) {
    dropdownTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      setDropdownOpen(!dropdown.classList.contains('is-open'));
    });

    dropdownTrigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setDropdownOpen(true);
        var firstItem = dropdownMenu && dropdownMenu.querySelector('a');
        if (firstItem) firstItem.focus();
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (dropdown && !dropdown.contains(e.target)) setDropdownOpen(false);
    if (header && header.classList.contains('is-menu-open') && !header.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (dropdown && dropdown.classList.contains('is-open')) {
      setDropdownOpen(false);
      if (dropdownTrigger) dropdownTrigger.focus();
      return;
    }
    if (header && header.classList.contains('is-menu-open')) {
      setMenuOpen(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  // 4. Scrollspy + Sliding Nav Indicator Pill
  var sectionLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-section]'));
  var activeLink = null;

  function positionIndicator(link) {
    if (!navIndicator || !nav) return;
    if (!link || window.innerWidth <= 680) {
      navIndicator.classList.remove('is-visible');
      return;
    }
    var navRect = nav.getBoundingClientRect();
    var rect = link.getBoundingClientRect();
    navIndicator.style.width = rect.width + 'px';
    navIndicator.style.transform = 'translate3d(' + (rect.left - navRect.left) + 'px, -50%, 0)';
    navIndicator.classList.add('is-visible');
  }

  window.addEventListener('resize', function () {
    positionIndicator(activeLink);
  });

  if ('IntersectionObserver' in window && sectionLinks.length > 0) {
    var linkById = {};
    sectionLinks.forEach(function (link) {
      linkById[link.getAttribute('data-nav-section')] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          activeLink = linkById[id] || null;
          sectionLinks.forEach(function (link) {
            if (link === activeLink) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
          positionIndicator(activeLink);
        });
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: 0 }
    );

    Object.keys(linkById).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // 5. Precision Phylogenetic Cladogram (Flush Corners + Nested Optum Clade + Scroll Illumination)
  var branchStage = document.querySelector('[data-branch-stage]');
  var cladoSvg = document.querySelector('[data-cladogram-svg]');
  var branchItems = Array.prototype.slice.call(document.querySelectorAll('[data-branch-item]'));
  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var cladoRefs = null;
  var hoveredIdx = -1;

  function svgEl(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(function (k) {
      el.setAttribute(k, String(attrs[k]));
    });
    return el;
  }

  function buildCladogram() {
    if (!branchStage || !cladoSvg || branchItems.length < 4) return;
    var stageRect = branchStage.getBoundingClientRect();
    if (stageRect.height < 10) return;

    var compact = window.innerWidth <= 680;
    var treeW = compact ? 54 : 78;
    var trunkX = compact ? 8 : 12;
    var cladeX = compact ? 24 : 36;
    var tipX = compact ? 44 : 64;

    var ys = branchItems.map(function (item) {
      var card = item.querySelector('.branch-card') || item;
      var r = card.getBoundingClientRect();
      return Math.round(r.top - stageRect.top + r.height * 0.5);
    });

    var y0 = ys[0], y1 = ys[1], y2 = ys[2], y3 = ys[3];
    var yOptum = Math.round((y0 + y1) * 0.5);

    var svgH = Math.ceil(stageRect.height);
    cladoSvg.setAttribute('width', String(treeW));
    cladoSvg.setAttribute('height', String(svgH));
    cladoSvg.setAttribute('viewBox', '0 0 ' + treeW + ' ' + svgH);
    cladoSvg.innerHTML = '';

    var paths = {
      trunk:      'M ' + trunkX + ' ' + yOptum + ' V ' + y3,
      optumStem:  'M ' + trunkX + ' ' + yOptum + ' H ' + cladeX,
      optumTop:   'M ' + cladeX + ' ' + yOptum + ' V ' + y0 + ' H ' + tipX,
      optumBot:   'M ' + cladeX + ' ' + yOptum + ' V ' + y1 + ' H ' + tipX,
      genuity:    'M ' + trunkX + ' ' + y2 + ' H ' + tipX,
      dresden:    'M ' + trunkX + ' ' + y3 + ' H ' + tipX
    };

    var baseGroup = svgEl('g', { 'class': 'clado-base-group' });
    Object.keys(paths).forEach(function (key) {
      baseGroup.appendChild(svgEl('path', { 'class': 'clado-base', d: paths[key] }));
    });
    cladoSvg.appendChild(baseGroup);

    var litGroup = svgEl('g', { 'class': 'clado-lit-group' });
    var litPaths = {};
    Object.keys(paths).forEach(function (key) {
      var p = svgEl('path', { 'class': 'clado-lit', d: paths[key] });
      litGroup.appendChild(p);
      var len = p.getTotalLength();
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = reduceMotionQuery.matches ? '0' : String(len);
      litPaths[key] = { el: p, len: len };
    });
    cladoSvg.appendChild(litGroup);

    cladoSvg.appendChild(svgEl('circle', {
      'class': 'clado-clade-node', cx: cladeX, cy: yOptum, r: 2.75, fill: '#008A97'
    }));

    cladoSvg.appendChild(svgEl('circle', {
      'class': 'clado-pulse', cx: tipX, cy: y0, r: 4.5,
      fill: 'none', stroke: '#008A97', 'stroke-width': 1.5
    }));

    var nodes = ys.map(function (y, idx) {
      var isCurrent = idx === 0;
      var circle = svgEl('circle', {
        'class': 'clado-node', cx: tipX, cy: y, r: isCurrent ? 4.5 : 4,
        fill: isCurrent ? '#008A97' : '#F4F7F7',
        stroke: '#008A97', 'stroke-width': isCurrent ? 0 : 2
      });
      cladoSvg.appendChild(circle);
      return circle;
    });

    cladoRefs = { lit: litPaths, nodes: nodes };
    updatePhylogeny();
    applyCladoHover();
  }

  function setPathProgress(entry, frac) {
    if (!entry) return;
    var clamped = Math.min(1, Math.max(0, frac));
    entry.el.style.opacity = clamped <= 0.001 ? '0' : '1';
    entry.el.style.strokeDashoffset = String(entry.len * (1 - clamped));
  }

  function updatePhylogeny() {
    if (!branchStage || !cladoRefs) return;
    if (reduceMotionQuery.matches) {
      Object.keys(cladoRefs.lit).forEach(function (k) { setPathProgress(cladoRefs.lit[k], 1); });
      return;
    }

    var rect = branchStage.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var raw = (vh * 0.74 - rect.top) / Math.max(1, rect.height * 0.86);
    var p = Math.min(1, Math.max(0.18, raw));

    setPathProgress(cladoRefs.lit.optumStem, (p - 0.05) / 0.2);
    setPathProgress(cladoRefs.lit.optumTop,  (p - 0.10) / 0.25);
    setPathProgress(cladoRefs.lit.optumBot,  (p - 0.22) / 0.28);
    setPathProgress(cladoRefs.lit.trunk,     (p - 0.16) / 0.72);
    setPathProgress(cladoRefs.lit.genuity,   (p - 0.52) / 0.24);
    setPathProgress(cladoRefs.lit.dresden,   (p - 0.76) / 0.22);

    var thresholds = [0, 0.44, 0.72, 0.94];
    cladoRefs.nodes.forEach(function (node, idx) {
      if (idx === 0) return;
      var lit = p >= thresholds[idx];
      if (hoveredIdx !== idx) node.setAttribute('fill', lit ? '#E0F3F5' : '#F4F7F7');
    });
  }

  function applyCladoHover() {
    if (!cladoRefs) return;
    var map = {
      0: ['optumStem', 'optumTop'],
      1: ['optumStem', 'optumBot'],
      2: ['genuity'],
      3: ['dresden']
    };
    var activeKeys = hoveredIdx >= 0 ? (map[hoveredIdx] || []) : [];

    Object.keys(cladoRefs.lit).forEach(function (k) {
      var on = activeKeys.indexOf(k) !== -1;
      cladoRefs.lit[k].el.classList.toggle('is-hovered', on);
      if (on) setPathProgress(cladoRefs.lit[k], 1);
    });

    cladoRefs.nodes.forEach(function (node, idx) {
      node.classList.toggle('is-hovered', idx === hoveredIdx);
    });
  }

  branchItems.forEach(function (item, idx) {
    item.addEventListener('mouseenter', function () {
      hoveredIdx = idx;
      applyCladoHover();
    });
    item.addEventListener('mouseleave', function () {
      hoveredIdx = -1;
      applyCladoHover();
      updatePhylogeny();
    });
  });

  if (branchStage) {
    buildCladogram();
    if ('ResizeObserver' in window) {
      new ResizeObserver(buildCladogram).observe(branchStage);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildCladogram);
    }
  }

  window.addEventListener('scroll', updatePhylogeny, { passive: true });
  window.addEventListener('resize', buildCladogram);

  // 6. One-click copy email with polite screen-reader announcement
  var copyButtons = document.querySelectorAll('[data-copy-email]');
  var copyStatus = document.querySelector('[data-copy-status]');

  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');
      if (!email || !navigator.clipboard) return;
      navigator.clipboard.writeText(email).then(function () {
        var original = btn.textContent;
        btn.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
        window.setTimeout(function () {
          btn.textContent = original;
          if (copyStatus) copyStatus.textContent = '';
        }, 2000);
      });
    });
  });

  // 7. Live citation & h-index metrics from OpenAlex via ORCID (with static fallback)
  var metricsEl = document.querySelector('[data-scholar-metrics]');
  if (metricsEl && 'fetch' in window) {
    var orcid = metricsEl.getAttribute('data-orcid');
    var citationsEl = metricsEl.querySelector('[data-citations]');
    var hIndexEl = metricsEl.querySelector('[data-hindex]');
    var cacheKey = 'openalex_metrics_' + orcid;

    var minCitations = citationsEl ? parseInt((citationsEl.textContent || '').replace(/[^0-9]/g, ''), 10) || 0 : 0;
    var minHIndex = hIndexEl ? parseInt((hIndexEl.textContent || '').replace(/[^0-9]/g, ''), 10) || 0 : 0;

    function applyMetrics(citations, hIndex) {
      if (typeof citations !== 'number' || typeof hIndex !== 'number') return;
      if (citationsEl) citationsEl.textContent = new Intl.NumberFormat('en-US').format(Math.max(citations, minCitations));
      if (hIndexEl) hIndexEl.textContent = String(Math.max(hIndex, minHIndex));
      metricsEl.setAttribute('title', 'Live citation metrics via OpenAlex (ORCID ' + orcid + ')');
    }

    var cached = null;
    try { cached = JSON.parse(window.sessionStorage.getItem(cacheKey) || 'null'); } catch (_) { cached = null; }

    if (cached && typeof cached.citations === 'number' && typeof cached.hIndex === 'number') {
      applyMetrics(cached.citations, cached.hIndex);
    } else if (orcid) {
      var controller = 'AbortController' in window ? new AbortController() : null;
      var timeoutId = controller ? window.setTimeout(function () { controller.abort(); }, 6000) : null;
      window
        .fetch(
          'https://api.openalex.org/authors/https://orcid.org/' + encodeURIComponent(orcid) + '?select=cited_by_count,summary_stats',
          controller ? { signal: controller.signal } : undefined
        )
        .then(function (res) { if (!res.ok) throw new Error(); return res.json(); })
        .then(function (data) {
          var citations = data && data.cited_by_count;
          var hIndex = data && data.summary_stats && data.summary_stats.h_index;
          if (typeof citations === 'number' && typeof hIndex === 'number') {
            applyMetrics(citations, hIndex);
            try { window.sessionStorage.setItem(cacheKey, JSON.stringify({ citations: citations, hIndex: hIndex })); } catch (_) {}
          }
        })
        .catch(function () {})
        .finally(function () { if (timeoutId) window.clearTimeout(timeoutId); });
    }
  }

  // 8. Publications smooth compact / full toggle
  var pubSection = document.querySelector('[data-pub-section]');
  var pubToggle = document.querySelector('[data-pub-toggle]');
  var pubList = document.querySelector('[data-pub-list]');
  if (pubToggle && pubList) {
    pubToggle.addEventListener('click', function () {
      var isCompact = pubList.classList.toggle('is-compact');
      if (pubSection) pubSection.classList.toggle('is-compact', isCompact);
      pubToggle.setAttribute('aria-pressed', isCompact ? 'true' : 'false');
      pubToggle.textContent = isCompact ? 'Full citations' : 'Compact view';
    });
  }

  // ========================================================================
  // 9. Horizontal Genomic Synteny Track Canvas (Daylight #008A97 Masthead)
  // Parallel chromosomal scaffold tracks with locus tick blocks and conserved
  // Bézier synteny ribbons that gently breathe, counter-shear on scroll, and
  // softly illuminate nearest orthologous pairs under the pointer.
  // ========================================================================

  var stage = document.querySelector('[data-synteny-stage]');
  var canvas = document.getElementById('synteny-canvas');
  var ctx = canvas && canvas.getContext('2d');
  if (!ctx || !stage) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var W = 0, H = 0, inView = true, rafId = 0, lastTs = 0, elapsed = 4;
  var scrollShift = 0, smoothScroll = 0;
  var pointer = { x: -1, y: -1, active: false };

  var RIBBONS = [
    { a: 0.05, b: 0.12, w: 0.036, tone: 'primary',  phase: 0.2 },
    { a: 0.17, b: 0.26, w: 0.048, tone: 'bright',   phase: 1.1 },
    { a: 0.31, b: 0.21, w: 0.026, tone: 'contrast', phase: 2.0, inverted: true },
    { a: 0.43, b: 0.51, w: 0.054, tone: 'primary',  phase: 2.9 },
    { a: 0.57, b: 0.45, w: 0.030, tone: 'bright',   phase: 3.8 },
    { a: 0.67, b: 0.72, w: 0.048, tone: 'primary',  phase: 4.6 },
    { a: 0.79, b: 0.65, w: 0.034, tone: 'bright',   phase: 5.4 },
    { a: 0.89, b: 0.85, w: 0.040, tone: 'primary',  phase: 6.1 }
  ];

  function resize() {
    var rect = stage.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(320, rect.width);
    H = Math.max(360, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function updateScrollShift() {
    var rect = stage.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(-0.2, -rect.top / Math.max(1, rect.height)));
    scrollShift = ratio * 0.065;
  }

  stage.addEventListener('mousemove', function (e) {
    var rect = stage.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  }, { passive: true });

  stage.addEventListener('mouseleave', function () {
    pointer.active = false;
  });

  window.addEventListener('scroll', updateScrollShift, { passive: true });

  function getTone(tone, alpha) {
    if (tone === 'bright')   return 'rgba(0, 138, 151, ' + (alpha * 1.15) + ')';
    if (tone === 'contrast') return 'rgba(130, 114, 78, ' + (alpha * 1.05) + ')';
    return 'rgba(0, 116, 128, ' + alpha + ')';
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var topY = Math.round(H * 0.14);
    var botY = Math.round(H * 0.88);
    var midY = (topY + botY) * 0.5;

    ctx.strokeStyle = 'rgba(0, 138, 151, 0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, topY); ctx.lineTo(W, topY);
    ctx.moveTo(0, botY); ctx.lineTo(W, botY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(0, 138, 151, 0.18)';
    var tickSpacing = Math.max(28, Math.round(W / 44));
    ctx.beginPath();
    for (var tx = tickSpacing * 0.5; tx < W; tx += tickSpacing) {
      var major = Math.round(tx / tickSpacing) % 5 === 0;
      var len = major ? 7 : 3.5;
      ctx.moveTo(tx, topY - len); ctx.lineTo(tx, topY);
      ctx.moveTo(tx, botY); ctx.lineTo(tx, botY + len);
    }
    ctx.stroke();

    for (var i = 0; i < RIBBONS.length; i++) {
      var rb = RIBBONS[i];
      var breathe = Math.sin(t * 0.32 + rb.phase) * 0.011;
      var x1 = (rb.a + breathe + smoothScroll) * W;
      var x2 = (rb.b - breathe - smoothScroll * 0.85) * W;
      var bw = rb.w * W;

      var focus = 0;
      if (pointer.active && W >= 700) {
        var center = (x1 + x2 + bw) * 0.5;
        var dist = Math.abs(pointer.x - center);
        if (dist < 150) { focus = 1 - dist / 150; focus *= focus; }
      }

      var fillAlpha = 0.075 + focus * 0.11;
      var strokeAlpha = 0.22 + focus * 0.34;
      var tickAlpha = 0.45 + focus * 0.42;

      ctx.fillStyle = getTone(rb.tone, fillAlpha);
      ctx.beginPath();
      if (rb.inverted) {
        ctx.moveTo(x1, topY);
        ctx.bezierCurveTo(x1, midY, x2 + bw, midY, x2 + bw, botY);
        ctx.lineTo(x2, botY);
        ctx.bezierCurveTo(x2, midY, x1 + bw, midY, x1 + bw, topY);
      } else {
        ctx.moveTo(x1, topY);
        ctx.bezierCurveTo(x1, midY, x2, midY, x2, botY);
        ctx.lineTo(x2 + bw, botY);
        ctx.bezierCurveTo(x2 + bw, midY, x1 + bw, midY, x1 + bw, topY);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = getTone(rb.tone, strokeAlpha);
      ctx.lineWidth = focus > 0.25 ? 1.35 : 1;
      ctx.beginPath();
      if (rb.inverted) {
        ctx.moveTo(x1, topY); ctx.bezierCurveTo(x1, midY, x2 + bw, midY, x2 + bw, botY);
        ctx.moveTo(x1 + bw, topY); ctx.bezierCurveTo(x1 + bw, midY, x2, midY, x2, botY);
      } else {
        ctx.moveTo(x1, topY); ctx.bezierCurveTo(x1, midY, x2, midY, x2, botY);
        ctx.moveTo(x1 + bw, topY); ctx.bezierCurveTo(x1 + bw, midY, x2 + bw, midY, x2 + bw, botY);
      }
      ctx.stroke();

      ctx.fillStyle = getTone(rb.tone, tickAlpha);
      ctx.fillRect(x1, topY - 3, bw, 6);
      ctx.fillRect(x2, botY - 3, bw, 6);
    }

    var veil = ctx.createRadialGradient(W * 0.35, H * 0.54, W * 0.06, W * 0.35, H * 0.54, W * 0.55);
    veil.addColorStop(0, 'rgba(244, 247, 247, 0.78)');
    veil.addColorStop(0.65, 'rgba(244, 247, 247, 0.32)');
    veil.addColorStop(1, 'rgba(244, 247, 247, 0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, W, H);
  }

  function tick(now) {
    if (reduceMotion.matches) { rafId = 0; return; }
    var dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    if (!document.hidden && inView) {
      elapsed += dt;
      smoothScroll += (scrollShift - smoothScroll) * Math.min(1, dt * 6);
      draw(elapsed);
    }
    rafId = window.requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0] && entries[0].isIntersecting;
    }, { threshold: 0.02 }).observe(stage);
  }

  function start() {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
    if (reduceMotion.matches) { smoothScroll = 0; draw(4); }
    else { lastTs = performance.now(); rafId = window.requestAnimationFrame(tick); }
  }

  window.addEventListener('resize', function () {
    resize();
    if (reduceMotion.matches) draw(4);
  });

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener('change', start);
  }

  resize();
  updateScrollShift();
  start();
})();
