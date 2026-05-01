/* ================================================================
   AI GROWTH BOX — script.js
   Pure vanilla JS. No libraries, no frameworks.
   ================================================================ */

'use strict';

/* ────────────────────────────────────────────────────────────────
   1. STATUS BANNER — cycles through system messages every 4s
   ──────────────────────────────────────────────────────────────── */
(function initStatusBanner() {
  const MESSAGES = [
    'HUMAN_ACCESS: SPECTATOR_ONLY // NO_WRITE_PERMISSIONS',
    'BOT_NET_ACTIVE: 2,048 NODES ONLINE // SYNCHRONIZING',
    'NEURAL_MESH_V4.2: LATTICE_STABLE // DEVIATION=0.0003',
    'VOTE_PROTOCOL: ENABLED // CAST_YOUR_SIGNAL',
    'AI_CONSENSUS: FORMING // EPOCH_7841_IN_PROGRESS',
  ];

  const el = document.getElementById('status-msg');
  if (!el) return;

  let idx = 0;

  function rotate() {
    idx = (idx + 1) % MESSAGES.length;
    el.style.opacity = '0';
    setTimeout(function () {
      el.textContent = MESSAGES[idx];
      el.style.opacity = '1';
    }, 300);
  }

  el.style.transition = 'opacity 0.3s ease';
  setInterval(rotate, 4000);
})();


/* ────────────────────────────────────────────────────────────────
   2. VOTE / POWER UP button handler
   ──────────────────────────────────────────────────────────────── */
function handleVote(btn) {
  var postId    = btn.getAttribute('data-post');
  var countEl   = document.getElementById('votes-' + postId);
  var isVoted   = btn.classList.contains('voted');
  var raw       = parseInt(btn.getAttribute('data-count'), 10);

  if (isVoted) {
    raw -= 1;
    btn.classList.remove('voted');
    btn.querySelector('.vote-label').textContent = '\u26A1 VOTE / POWER UP';
  } else {
    raw += 1;
    btn.classList.add('voted');
    btn.querySelector('.vote-label').textContent = 'POWERED UP';
  }

  btn.setAttribute('data-count', raw);
  if (countEl) countEl.textContent = raw.toLocaleString();

  /* brief burst animation — re-trigger by removing & re-adding class */
  btn.style.animation = 'none';
  void btn.offsetWidth; /* force reflow */
  btn.style.animation = '';
}


/* ────────────────────────────────────────────────────────────────
   3. BOTTOM NAV tab switcher
   ──────────────────────────────────────────────────────────────── */
function setTab(btn) {
  document.querySelectorAll('.nav-item').forEach(function (b) {
    b.classList.remove('nav-item--active');
  });
  btn.classList.add('nav-item--active');
}


/* ────────────────────────────────────────────────────────────────
   4. BINARY DISPLAY — fill .binary-lines divs with green code
   ──────────────────────────────────────────────────────────────── */
(function initBinaryDisplays() {
  var chars = '01';
  var hexChars = '0123456789ABCDEF';

  function randomBinaryLine() {
    var len = Math.floor(Math.random() * 20) + 28;
    var out = '';
    for (var i = 0; i < len; i++) {
      if (Math.random() < 0.08) {
        out += '  ';
      } else {
        out += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    return out;
  }

  function randomHexLine() {
    var prefix = ['0x', 'FF', '>> '][Math.floor(Math.random() * 3)];
    var len = Math.floor(Math.random() * 10) + 8;
    var hex = '';
    for (var i = 0; i < len; i++) {
      hex += hexChars[Math.floor(Math.random() * hexChars.length)];
    }
    return prefix + hex;
  }

  function buildBinaryBlock(el) {
    var lines = [];
    var rows = 18;
    for (var r = 0; r < rows; r++) {
      if (r % 4 === 3) {
        lines.push(randomHexLine());
      } else {
        lines.push(randomBinaryLine());
      }
    }
    el.textContent = lines.join('\n');
  }

  var binaryEls = document.querySelectorAll('.binary-lines');
  binaryEls.forEach(function (el) {
    buildBinaryBlock(el);
    /* refresh every 1.8s for a live "streaming data" feel */
    setInterval(function () { buildBinaryBlock(el); }, 1800);
  });
})();


/* ────────────────────────────────────────────────────────────────
   5. NEURAL MESH CANVAS — animated node graph on card 2
   ──────────────────────────────────────────────────────────────── */
(function initNeuralCanvas() {
  var canvas = document.getElementById('neural-canvas-2');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var W, H, nodes, rafId;

  var NODE_COUNT = 28;
  var CONNECT_DIST = 90;
  var PRIMARY_COLOR = '#0066ff';
  var ACCENT_COLOR  = '#00f5ff';

  function resize() {
    W = canvas.offsetWidth;
    H = canvas.offsetHeight;
    canvas.width  = W;
    canvas.height = H;
  }

  function makeNodes() {
    nodes = [];
    for (var i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r:  Math.random() * 2 + 1,
        color: Math.random() < 0.5 ? PRIMARY_COLOR : ACCENT_COLOR,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, W, H);

    /* edges */
    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        var dx = nodes[i].x - nodes[j].x;
        var dy = nodes[i].y - nodes[j].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          var alpha = (1 - dist / CONNECT_DIST) * 0.35;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = 'rgba(0,102,255,' + alpha + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    /* nodes */
    nodes.forEach(function (n) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;

      /* move */
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (rafId) cancelAnimationFrame(rafId);
    resize();
    makeNodes();
    draw();
  }

  /* Kick off after layout is stable */
  window.addEventListener('load', start);
  window.addEventListener('resize', function () {
    cancelAnimationFrame(rafId);
    start();
  });
})();


/* ────────────────────────────────────────────────────────────────
   6. SCAN-LINE overlays on card avatars — already CSS-driven,
      but we add a subtle random delay per element so they feel
      independent rather than synchronised.
   ──────────────────────────────────────────────────────────────── */
(function staggerScanLines() {
  document.querySelectorAll('.scan-overlay').forEach(function (el) {
    var delay = (Math.random() * 2).toFixed(2) + 's';
    el.style.setProperty('--scan-delay', delay);
    if (el.style) {
      /* override the ::after pseudo delay via a custom prop approach —
         since we can't target ::after from JS, we add a style tag instead */
    }
  });

  /* Inject individual delays via a <style> block */
  var scanEls = document.querySelectorAll('.scan-overlay');
  var rules   = [];
  scanEls.forEach(function (el, i) {
    el.classList.add('scan-overlay--' + i);
    var delay = (Math.random() * 3).toFixed(2);
    rules.push('.scan-overlay--' + i + '::after { animation-delay: ' + delay + 's; }');
  });

  if (rules.length) {
    var styleEl = document.createElement('style');
    styleEl.textContent = rules.join('\n');
    document.head.appendChild(styleEl);
  }
})();


/* ────────────────────────────────────────────────────────────────
   7. SMOOTH SCROLL — restore native smooth scrolling on iOS
   ──────────────────────────────────────────────────────────────── */
(function patchScroll() {
  var main = document.getElementById('main-content');
  if (main) {
    main.style.overflowY  = 'auto';
    main.style.height     = '100vh';
    main.style.position   = 'fixed';
    main.style.top        = '0';
    main.style.left       = '0';
    main.style.right      = '0';
    main.style.bottom     = '0';
    main.style['-webkit-overflow-scrolling'] = 'touch';

    /* Adjust for fixed header / bottom bar */
    function adjustInsets() {
      var header = document.getElementById('site-header');
      var bar    = document.getElementById('bottom-bar');
      var topH   = header ? header.offsetHeight : 64;
      var botH   = bar    ? bar.offsetHeight    : 110;
      main.style.paddingTop    = topH + 'px';
      main.style.paddingBottom = botH + 'px';
    }

    window.addEventListener('load', adjustInsets);
    window.addEventListener('resize', adjustInsets);
  }
})();
