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

  // 3. Accessible Consortia dropdown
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

  // ========================================================================
  // 5. Precision Nested Phylogenetic Cladogram (Positions & Education)
  // Topology:
  //   - Main trunk runs flush from Texas A&M clade root (yTamu) to UCD BatLab (y4)
  //   - Texas A&M clade (rows 0-3) nests a Faculty subclade (rows 0-1) alongside
  //     Research Staff (row 2) and Postdoctoral Associate (row 3)
  //   - All 5 terminal nodes align on tipX; hover never breaks the tree
  // ========================================================================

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
    if (!branchStage || !cladoSvg || branchItems.length < 5) return;
    var stageRect = branchStage.getBoundingClientRect();
    if (stageRect.height < 10) return;

    var compact = window.innerWidth <= 680;
    var treeW = compact ? 64 : 90;
    var trunkX = compact ? 7 : 10;
    var tamuX = compact ? 20 : 30;
    var facX = compact ? 33 : 50;
    var tipX = compact ? 52 : 76;

    var ys = branchItems.map(function (item) {
      var card = item.querySelector('.branch-card') || item;
      var r = card.getBoundingClientRect();
      return Math.round(r.top - stageRect.top + r.height * 0.5);
    });

    var y0 = ys[0], y1 = ys[1], y2 = ys[2], y3 = ys[3], y4 = ys[4];
    var yFac = Math.round((y0 + y1) * 0.5);
    var yTamu = Math.round((yFac + y3) * 0.5);

    var svgH = Math.ceil(stageRect.height);
    cladoSvg.setAttribute('width', String(treeW));
    cladoSvg.setAttribute('height', String(svgH));
    cladoSvg.setAttribute('viewBox', '0 0 ' + treeW + ' ' + svgH);
    cladoSvg.innerHTML = '';

    var paths = {
      trunk:      'M ' + trunkX + ' ' + yTamu + ' V ' + y4,
      tamuStem:   'M ' + trunkX + ' ' + yTamu + ' H ' + tamuX,
      tamuUp:     'M ' + tamuX + ' ' + yTamu + ' V ' + yFac,
      tamuDown:   'M ' + tamuX + ' ' + yTamu + ' V ' + y3,
      facStem:    'M ' + tamuX + ' ' + yFac + ' H ' + facX,
      facTop:     'M ' + facX + ' ' + yFac + ' V ' + y0 + ' H ' + tipX,
      facBot:     'M ' + facX + ' ' + yFac + ' V ' + y1 + ' H ' + tipX,
      scientist:  'M ' + tamuX + ' ' + y2 + ' H ' + tipX,
      postdoc:    'M ' + tamuX + ' ' + y3 + ' H ' + tipX,
      ucd:        'M ' + trunkX + ' ' + y4 + ' H ' + tipX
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

    // Internal clade bifurcation nodes (TAMU & TAMU Faculty)
    cladoSvg.appendChild(svgEl('circle', {
      'class': 'clado-clade-node', cx: tamuX, cy: yTamu, r: 2.6, fill: '#0F766E'
    }));
    cladoSvg.appendChild(svgEl('circle', {
      'class': 'clado-clade-node', cx: facX, cy: yFac, r: 2.6, fill: '#0F766E'
    }));

    // Subtle living pulse ring on current Assistant Professor node
    cladoSvg.appendChild(svgEl('circle', {
      'class': 'clado-pulse', cx: tipX, cy: y0, r: 4.5,
      fill: 'none', stroke: '#0F766E', 'stroke-width': 1.5
    }));

    var nodes = ys.map(function (y, idx) {
      var isCurrent = idx === 0;
      var circle = svgEl('circle', {
        'class': 'clado-node', cx: tipX, cy: y, r: isCurrent ? 4.5 : 4,
        fill: isCurrent ? '#0F766E' : '#F5F7F6',
        stroke: '#0F766E', 'stroke-width': isCurrent ? 0 : 2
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
    var raw = (vh * 0.74 - rect.top) / Math.max(1, rect.height * 0.88);
    var p = Math.min(1, Math.max(0.16, raw));

    setPathProgress(cladoRefs.lit.tamuStem,  (p - 0.02) / 0.16);
    setPathProgress(cladoRefs.lit.tamuUp,    (p - 0.08) / 0.18);
    setPathProgress(cladoRefs.lit.facStem,   (p - 0.12) / 0.18);
    setPathProgress(cladoRefs.lit.facTop,    (p - 0.14) / 0.20);
    setPathProgress(cladoRefs.lit.facBot,    (p - 0.24) / 0.22);
    setPathProgress(cladoRefs.lit.tamuDown,  (p - 0.30) / 0.34);
    setPathProgress(cladoRefs.lit.scientist, (p - 0.42) / 0.22);
    setPathProgress(cladoRefs.lit.postdoc,   (p - 0.56) / 0.22);
    setPathProgress(cladoRefs.lit.trunk,     (p - 0.45) / 0.44);
    setPathProgress(cladoRefs.lit.ucd,       (p - 0.76) / 0.22);

    var thresholds = [0, 0.40, 0.58, 0.72, 0.94];
    cladoRefs.nodes.forEach(function (node, idx) {
      if (idx === 0) return;
      var lit = p >= thresholds[idx];
      if (hoveredIdx !== idx) node.setAttribute('fill', lit ? '#DDF0EC' : '#F5F7F6');
    });
  }

  function applyCladoHover() {
    if (!cladoRefs) return;
    var map = {
      0: ['tamuStem', 'tamuUp', 'facStem', 'facTop'],
      1: ['tamuStem', 'tamuUp', 'facStem', 'facBot'],
      2: ['tamuStem', 'tamuDown', 'scientist'],
      3: ['tamuStem', 'tamuDown', 'postdoc'],
      4: ['trunk', 'ucd']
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

  // 8. Publications smooth compact / full citations toggle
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
  // 9. Recombination Landscape -> Phylogeny Canvas (Daylight #0F766E)
  // Upper chromosomal scaffold track with local recombination-rate contour
  // and locus windows whose ribbons descend and taper into a bifurcating
  // phylogenetic tree below, evoking the bridge between population
  // recombination analysis and phylogenomic inference.
  // ========================================================================

  var stage = document.querySelector('[data-recomb-stage]');
  var canvas = document.getElementById('recomb-canvas');
  var ctx = canvas && canvas.getContext('2d');
  if (!ctx || !stage) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var W = 0, H = 0, inView = true, rafId = 0, lastTs = 0, elapsed = 4;
  var scrollShift = 0, smoothScroll = 0;
  var pointer = { x: -1, y: -1, active: false };

  // 8 chromosomal windows descending into 8 phylogenetic leaf tips:
  //   Left arm clade:   ((0, 1), 2)
  //   Central desert:   (3, 4)        [warm mineral ochre — conserved species-tree core]
  //   Right arm clade:  (5, (6, 7))
  var WINDOWS = [
    { a: 0.05, w: 0.036, lx: 0.09, tone: 'teal',   phase: 0.3 },
    { a: 0.15, w: 0.032, lx: 0.18, tone: 'deep',   phase: 1.1 },
    { a: 0.25, w: 0.042, lx: 0.29, tone: 'teal',   phase: 1.9 },
    // Conserved central recombination desert (speciation supergene)
    { a: 0.41, w: 0.054, lx: 0.44, tone: 'desert', phase: 2.7, desert: true },
    { a: 0.50, w: 0.048, lx: 0.53, tone: 'desert', phase: 3.3, desert: true },
    // Right high-recombination arm
    { a: 0.64, w: 0.040, lx: 0.67, tone: 'teal',   phase: 4.1 },
    { a: 0.75, w: 0.034, lx: 0.79, tone: 'deep',   phase: 4.9 },
    { a: 0.85, w: 0.042, lx: 0.90, tone: 'teal',   phase: 5.7 }
  ];

  // Binary phylogenetic joins referencing leaf indices 0..7 and internal nodes 8..14
  // Positioned cleanly in the lower open canopy below the hero copy
  var JOINS = [
    { id: 8,  left: 0,  right: 1,  yFrac: 0.77, tone: 'teal'   }, // Left pair
    { id: 9,  left: 8,  right: 2,  yFrac: 0.83, tone: 'teal'   }, // Left clade
    { id: 10, left: 3,  right: 4,  yFrac: 0.78, tone: 'desert' }, // Central desert clade
    { id: 11, left: 6,  right: 7,  yFrac: 0.77, tone: 'teal'   }, // Right pair
    { id: 12, left: 5,  right: 11, yFrac: 0.83, tone: 'teal'   }, // Right clade
    { id: 13, left: 9,  right: 10, yFrac: 0.89, tone: 'deep'   }, // Left + Desert
    { id: 14, left: 13, right: 12, yFrac: 0.94, tone: 'deep'   }  // Basal root
  ];

  // Map each leaf (0..7) to the set of tree nodes along its ancestral path to the root
  var ANCESTORS = [
    [0, 8, 9, 13, 14],
    [1, 8, 9, 13, 14],
    [2, 9, 13, 14],
    [3, 10, 13, 14],
    [4, 10, 13, 14],
    [5, 12, 14],
    [6, 11, 12, 14],
    [7, 11, 12, 14]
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
    scrollShift = ratio * 0.045;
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
    if (tone === 'desert') return 'rgba(148, 118, 66, ' + (alpha * 1.12) + ')';
    if (tone === 'deep')   return 'rgba(12, 97, 91, ' + alpha + ')';
    return 'rgba(15, 118, 110, ' + (alpha * 1.1) + ')';
  }

  // Smooth local recombination-rate contour: elevated in flanking arms, flat valley across central desert
  function recombRate(u, t) {
    var desertDrop = Math.exp(-Math.pow((u - 0.48) / 0.125, 2));
    var wave = 0.54
      + 0.24 * Math.sin(u * 18.0 + t * 0.22)
      + 0.16 * Math.cos(u * 31.0 - t * 0.16)
      + 0.10 * Math.sin(u * 47.0 + 0.8);
    return Math.max(0.04, wave * (1 - 0.92 * desertDrop));
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var topY = Math.round(H * 0.13);
    var tipY = Math.round(H * 0.70);
    var cp1Y = topY + (tipY - topY) * 0.44;
    var cp2Y = topY + (tipY - topY) * 0.80;

    // 1. Upper recombination-rate landscape contour rising above the chromosome track
    var curveAmp = Math.min(34, Math.max(18, topY * 0.54));
    var steps = 96;
    ctx.beginPath();
    ctx.moveTo(0, topY);
    for (var s = 0; s <= steps; s++) {
      var u = s / steps;
      ctx.lineTo(u * W, topY - recombRate(u, t) * curveAmp);
    }
    ctx.lineTo(W, topY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(15, 118, 110, 0.055)';
    ctx.fill();

    ctx.beginPath();
    for (var s2 = 0; s2 <= steps; s2++) {
      var u2 = s2 / steps;
      var rx2 = u2 * W;
      var ry2 = topY - recombRate(u2, t) * curveAmp;
      if (s2 === 0) ctx.moveTo(rx2, ry2);
      else ctx.lineTo(rx2, ry2);
    }
    ctx.strokeStyle = 'rgba(15, 118, 110, 0.24)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Upper chromosomal scaffold baseline + fine genomic coordinate ticks
    ctx.strokeStyle = 'rgba(15, 118, 110, 0.26)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, topY);
    ctx.lineTo(W, topY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(15, 118, 110, 0.19)';
    var tickSpacing = Math.max(28, Math.round(W / 44));
    ctx.beginPath();
    for (var tx = tickSpacing * 0.5; tx < W; tx += tickSpacing) {
      var major = Math.round(tx / tickSpacing) % 5 === 0;
      var len = major ? 7 : 3.5;
      ctx.moveTo(tx, topY - len);
      ctx.lineTo(tx, topY);
    }
    ctx.stroke();

    // Compute live coordinates for each window's top span and tapered phylogenetic leaf tip
    var nodePos = {};
    var focusByLeaf = [];
    var nearestLeaf = -1;
    var bestFocus = 0;

    for (var i = 0; i < WINDOWS.length; i++) {
      var win = WINDOWS[i];
      var swayScale = win.desert ? 0.0025 : 0.009;
      var scrollScale = win.desert ? 0.25 : 1.0;
      var breathe = Math.sin(t * 0.30 + win.phase) * swayScale;

      var x1 = (win.a + breathe + smoothScroll * scrollScale) * W;
      var bw = win.w * W;
      var lx = (win.lx + breathe * 0.45) * W;

      var focus = 0;
      if (pointer.active && W >= 700) {
        var center = (x1 + bw * 0.5 + lx) * 0.5;
        var dist = Math.abs(pointer.x - center);
        if (dist < 145) {
          focus = 1 - dist / 145;
          focus *= focus;
        }
      }
      focusByLeaf.push(focus);
      if (focus > bestFocus) {
        bestFocus = focus;
        nearestLeaf = i;
      }

      nodePos[i] = { x: lx, y: tipY, x1: x1, bw: bw, tone: win.tone, desert: !!win.desert };
    }

    // 3. Descending ribbons tapering smoothly from chromosome windows into phylogenetic tips
    for (var r = 0; r < WINDOWS.length; r++) {
      var np = nodePos[r];
      var f = focusByLeaf[r];
      var fillTop = (np.desert ? 0.11 : 0.085) + f * 0.12;
      var fillBot = (np.desert ? 0.24 : 0.18) + f * 0.22;
      var strokeAlpha = (np.desert ? 0.28 : 0.22) + f * 0.36;
      var tickAlpha = (np.desert ? 0.56 : 0.46) + f * 0.42;

      var grad = ctx.createLinearGradient(0, topY, 0, tipY);
      grad.addColorStop(0, getTone(np.tone, fillTop));
      grad.addColorStop(1, getTone(np.tone, fillBot));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(np.x1, topY);
      ctx.bezierCurveTo(np.x1, cp1Y, np.x - 1.2, cp2Y, np.x - 0.85, tipY);
      ctx.lineTo(np.x + 0.85, tipY);
      ctx.bezierCurveTo(np.x + 1.2, cp2Y, np.x1 + np.bw, cp1Y, np.x1 + np.bw, topY);
      ctx.closePath();
      ctx.fill();

      // Fine tapered edge hairlines
      ctx.strokeStyle = getTone(np.tone, strokeAlpha);
      ctx.lineWidth = f > 0.25 ? 1.3 : 0.95;
      ctx.beginPath();
      ctx.moveTo(np.x1, topY);
      ctx.bezierCurveTo(np.x1, cp1Y, np.x - 1.2, cp2Y, np.x, tipY);
      ctx.moveTo(np.x1 + np.bw, topY);
      ctx.bezierCurveTo(np.x1 + np.bw, cp1Y, np.x + 1.2, cp2Y, np.x, tipY);
      ctx.stroke();

      // Crisp locus block on the top chromosome track
      ctx.fillStyle = getTone(np.tone, tickAlpha);
      ctx.fillRect(np.x1, topY - 3, np.bw, 6);
    }

    // Soft daylight readability veil over the mid-hero ribbon zone (keeps bio text crisp while
    // leaving the upper recombination track and lower phylogenetic tree fully clear)
    var veil = ctx.createRadialGradient(W * 0.34, H * 0.46, W * 0.05, W * 0.34, H * 0.46, W * 0.48);
    veil.addColorStop(0, 'rgba(245, 247, 246, 0.82)');
    veil.addColorStop(0.62, 'rgba(245, 247, 246, 0.34)');
    veil.addColorStop(1, 'rgba(245, 247, 246, 0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, topY + 6, W, tipY - topY - 8);

    // 4. Bifurcating Phylogenetic Tree below the tapered tips (tipY -> basal root)
    var litSet = {};
    if (nearestLeaf >= 0 && bestFocus > 0.08) {
      ANCESTORS[nearestLeaf].forEach(function (nid) { litSet[nid] = bestFocus; });
    }

    // Compute internal node positions cleanly from children
    for (var j = 0; j < JOINS.length; j++) {
      var jn = JOINS[j];
      var cL = nodePos[jn.left];
      var cR = nodePos[jn.right];
      var jy = Math.round(H * jn.yFrac);
      var jx = (cL.x + cR.x) * 0.5;
      nodePos[jn.id] = { x: jx, y: jy, tone: jn.tone };
    }

    // Draw orthogonal phylogenetic branches (flush square/miter elbows)
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';

    for (var k = 0; k < JOINS.length; k++) {
      var join = JOINS[k];
      var parent = nodePos[join.id];
      var leftChild = nodePos[join.left];
      var rightChild = nodePos[join.right];

      // Draw left and right sub-branches individually so ancestral hover tracing lights exact paths
      [
        { child: leftChild,  cid: join.left  },
        { child: rightChild, cid: join.right }
      ].forEach(function (seg) {
        var isLit = !!(litSet[seg.cid] && litSet[join.id]);
        var boost = isLit ? litSet[join.id] : 0;
        var tone = seg.child.tone === 'desert' && join.tone === 'desert' ? 'desert' : join.tone;
        var alpha = (tone === 'desert' ? 0.36 : 0.28) + boost * 0.48;

        ctx.strokeStyle = getTone(tone, alpha);
        ctx.lineWidth = isLit ? 1.9 : 1.35;
        ctx.beginPath();
        ctx.moveTo(seg.child.x, seg.child.y);
        ctx.lineTo(seg.child.x, parent.y);
        ctx.lineTo(parent.x, parent.y);
        ctx.stroke();
      });

      // Small internal coalescent node marker
      var nodeBoost = litSet[join.id] || 0;
      ctx.fillStyle = getTone(join.tone, 0.42 + nodeBoost * 0.45);
      ctx.beginPath();
      ctx.arc(parent.x, parent.y, nodeBoost > 0.2 ? 2.8 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Basal root stem descending cleanly to bottom edge of masthead
    var root = nodePos[14];
    var rootBoost = litSet[14] || 0;
    ctx.strokeStyle = getTone('deep', 0.30 + rootBoost * 0.46);
    ctx.lineWidth = rootBoost > 0.15 ? 1.9 : 1.35;
    ctx.beginPath();
    ctx.moveTo(root.x, root.y);
    ctx.lineTo(root.x, H);
    ctx.stroke();

    // Terminal leaf tip dots where tapered ribbons meet the phylogeny
    for (var m = 0; m < WINDOWS.length; m++) {
      var leaf = nodePos[m];
      var lf = focusByLeaf[m];
      ctx.fillStyle = '#F5F7F6';
      ctx.strokeStyle = getTone(leaf.tone, 0.56 + lf * 0.42);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(leaf.x, leaf.y, lf > 0.25 ? 3.2 : 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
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
