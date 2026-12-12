/* حكمة — محرّك رسم بطاقة 1080×1920 على الكانفس */
(function (global) {
  'use strict';
  var W = 1080, H = 1920;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rgba(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  function fill(ctx, color) { ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); }

  function vgrad(ctx, stops) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }

  function glow(ctx, x, y, r, color, alpha) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(color, alpha));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function grain(ctx, rng, color, alpha, n) {
    ctx.save();
    for (var i = 0; i < n; i++) {
      ctx.fillStyle = rgba(color, rng() * alpha);
      var s = rng() < 0.85 ? 1.4 : 2.4;
      ctx.fillRect(rng() * W, rng() * H, s, s);
    }
    ctx.restore();
  }

  function star8(ctx, x, y, r, stroke, lw) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw || 1.5;
    ctx.beginPath();
    for (var k = 0; k < 2; k++) { ctx.rotate(Math.PI / 4); ctx.rect(-r / 2, -r / 2, r, r); }
    ctx.stroke();
    ctx.restore();
  }

  function lattice(ctx, color, alpha, tile, lw) {
    ctx.save();
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = lw || 1.2;
    var r = tile * 0.5;
    for (var y = tile / 2; y < H + tile; y += tile) {
      for (var x = tile / 2; x < W + tile; x += tile) {
        ctx.beginPath();
        for (var k = 0; k < 8; k++) {
          var a = (Math.PI / 4) * k - Math.PI / 2;
          var rr = k % 2 === 0 ? r : r * 0.46;
          var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function veil(ctx, color, aCenter, radius, cy) {
    var yy = cy === undefined ? H * 0.5 : cy;
    var g = ctx.createRadialGradient(W / 2, yy, 40, W / 2, yy, radius);
    g.addColorStop(0, rgba(color, aCenter));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function diamonds(ctx, color, alpha, step) {
    ctx.save();
    ctx.fillStyle = rgba(color, alpha);
    for (var y = step; y < H; y += step) {
      for (var x = step; x < W; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - 4); ctx.lineTo(x + 4, y); ctx.lineTo(x, y + 4); ctx.lineTo(x - 4, y);
        ctx.closePath(); ctx.fill();
      }
    }
    ctx.restore();
  }

  function duneLayer(ctx, yBase, amp, color) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, yBase);
    ctx.bezierCurveTo(W * 0.22, yBase - amp, W * 0.38, yBase + amp * 0.7, W * 0.58, yBase - amp * 0.25);
    ctx.bezierCurveTo(W * 0.76, yBase - amp * 0.95, W * 0.88, yBase + amp * 0.45, W, yBase - amp * 0.3);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function arcs(ctx, cx, cy, r0, count, gap, color, alpha, lw) {
    ctx.save();
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = lw || 2;
    for (var i = 0; i < count; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, r0 + i * gap, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }


  function brushed(ctx, rng, color, alpha, n) {
    ctx.save();
    for (var i = 0; i < n; i++) {
      var y = rng() * H, w = 0.4 + rng() * 1.3, a = alpha * (0.25 + rng() * 0.85);
      ctx.strokeStyle = rgba(color, a);
      ctx.lineWidth = w;
      var j = (rng() - 0.5) * 10;
      ctx.beginPath();
      ctx.moveTo(-40, y);
      ctx.bezierCurveTo(W * 0.33, y + j, W * 0.66, y - j, W + 40, y + (rng() - 0.5) * 6);
      ctx.stroke();
    }
    ctx.restore();
  }

  function sheen(ctx, angle, color, alpha, width) {
    var g = ctx.createLinearGradient(0, 0, W * Math.cos(angle), H * Math.sin(angle));
    g.addColorStop(0, rgba(color, 0));
    g.addColorStop(0.42, rgba(color, 0));
    g.addColorStop(0.5, rgba(color, alpha));
    g.addColorStop(0.58, rgba(color, 0));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function softVein(ctx, pts, color, alpha) {
    var widths = [16, 8, 3.4, 1.2];
    var alphas = [0.16, 0.32, 0.55, 0.85];
    for (var k = 0; k < widths.length; k++) {
      ctx.strokeStyle = rgba(color, alpha * alphas[k]);
      ctx.lineWidth = widths[k];
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
      ctx.stroke();
    }
  }

  function veins(ctx, rng, color, alpha, count) {
    ctx.save();
    for (var i = 0; i < count; i++) {
      var dir = rng() < 0.5 ? 1 : -1;
      var x0 = rng() * W, y0 = -80;
      var pts = [
        [x0, y0],
        [x0 + dir * (140 + rng() * 260), H * 0.3],
        [x0 - dir * (120 + rng() * 320), H * 0.68],
        [x0 + dir * (60 + rng() * 240), H + 80]
      ];
      softVein(ctx, pts, color, alpha * (0.55 + rng() * 0.7));
      for (var b = 0; b < 7; b++) {
        var t = 0.12 + rng() * 0.76;
        var bx = x0 + (rng() - 0.5) * 340, by = t * H;
        ctx.strokeStyle = rgba(color, alpha * (0.25 + rng() * 0.4));
        ctx.lineWidth = 0.7 + rng() * 1.6;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.bezierCurveTo(bx + (rng() - 0.5) * 120, by + 90, bx + (rng() - 0.5) * 200, by + 220, bx + (rng() - 0.5) * 160, by + 380);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function weave(ctx, rng, color, alpha, step, lw) {
    ctx.save();
    ctx.lineWidth = lw || 1;
    for (var x = 0; x < W; x += step) {
      ctx.strokeStyle = rgba(color, alpha * (0.35 + rng() * 0.9));
      ctx.beginPath(); ctx.moveTo(x + (rng() - 0.5) * 1.6, 0); ctx.lineTo(x + (rng() - 0.5) * 1.6, H); ctx.stroke();
    }
    for (var y = 0; y < H; y += step) {
      ctx.strokeStyle = rgba(color, alpha * (0.35 + rng() * 0.9));
      ctx.beginPath(); ctx.moveTo(0, y + (rng() - 0.5) * 1.6); ctx.lineTo(W, y + (rng() - 0.5) * 1.6); ctx.stroke();
    }
    for (var i = 0; i < 420; i++) {
      ctx.strokeStyle = rgba(color, alpha * (0.5 + rng() * 1.1));
      ctx.lineWidth = 1 + rng() * 1.6;
      var sx = rng() * W, sy = rng() * H, len = 5 + rng() * 22;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + len, sy + (rng() - 0.5) * 1.2); ctx.stroke();
    }
    ctx.restore();
  }

  function mottle(ctx, rng, color, alpha, n, rMin, rMax) {
    for (var i = 0; i < n; i++) {
      var x = rng() * W, y = rng() * H, r = rMin + rng() * (rMax - rMin);
      var g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(color, alpha * (0.5 + rng() * 0.8)));
      g.addColorStop(1, rgba(color, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ---------- الخلفيات ---------- */
  var BACKGROUNDS = [
    {
      id: 'layl', name: 'ليل', dark: true, text: '#f7f0e1', accent: '#dcb56a',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#070d18'], [0.42, '#0f1a2e'], [1, '#060a12']]));
        lattice(ctx, '#dcb56a', 0.13, 172, 1.2);
        veil(ctx, '#0a1220', 0.88, 780);
        glow(ctx, W * 0.5, H * 0.44, 820, '#dcb56a', 0.13);
        ctx.save();
        for (var i = 0; i < 130; i++) {
          var x = rng() * W, y = rng() * H, r = rng() * 1.9 + 0.5;
          ctx.fillStyle = 'rgba(255,246,222,' + (0.10 + rng() * 0.42).toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
        glow(ctx, W * 0.5, H * 0.5, 900, '#000000', 0.35);
      }
    },
    {
      id: 'kathf', name: 'كثبان', dark: false, text: '#3a2416', accent: '#8a5a2b',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#f9e7c9'], [0.5, '#efd0a6'], [1, '#d9ab77']]));
        glow(ctx, W * 0.62, H * 0.34, 620, '#fff6e4', 0.75);
        duneLayer(ctx, H * 0.68, 140, 'rgba(212,166,114,0.42)');
        duneLayer(ctx, H * 0.78, 110, 'rgba(199,150,98,0.42)');
        duneLayer(ctx, H * 0.88, 80, 'rgba(182,134,84,0.45)');
        glow(ctx, W * 0.5, H * 0.5, 820, '#ffffff', 0.18);
        grain(ctx, rng, '#8a5a2b', 0.05, 2600);
      }
    },
    {
      id: 'makhTut', name: 'مخطوط', dark: false, text: '#22302c', accent: '#2f6b5e',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#f8f2e4'], [0.55, '#f2e9d5'], [1, '#e6d9bd']]));
        lattice(ctx, '#2f6b5e', 0.17, 210, 1.2);
        veil(ctx, '#f5eedd', 0.86, 760);
        glow(ctx, W * 0.5, H * 0.5, 780, '#ffffff', 0.35);
        grain(ctx, rng, '#7a6238', 0.06, 2400);
      }
    },
    {
      id: 'qamar', name: 'قمر', dark: true, text: '#f5eefb', accent: '#c9a7e8',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#160e2a'], [0.45, '#2a1842'], [1, '#0e0819']]));
        glow(ctx, W * 0.74, H * 0.2, 620, '#bda0ff', 0.16);
        var g = ctx.createRadialGradient(W * 0.74 - 22, H * 0.2 - 22, 8, W * 0.74, H * 0.2, 96);
        g.addColorStop(0, 'rgba(255,255,255,0.96)');
        g.addColorStop(0.7, 'rgba(246,240,255,0.82)');
        g.addColorStop(1, 'rgba(246,240,255,0.06)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W * 0.74, H * 0.2, 96, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(246,240,255,0.18)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(W * 0.74, H * 0.2, 150, 0, Math.PI * 2); ctx.stroke();
        for (var i = 0; i < 160; i++) {
          ctx.fillStyle = 'rgba(255,255,255,' + (0.08 + rng() * 0.5).toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(rng() * W, rng() * H, rng() * 1.7 + 0.4, 0, Math.PI * 2); ctx.fill();
        }
        glow(ctx, W * 0.5, H * 0.55, 900, '#000000', 0.3);
      }
    },
    {
      id: 'zumurrud', name: 'زمرد', dark: true, text: '#eef7f1', accent: '#d3ab6a',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#052018'], [0.5, '#0a3628'], [1, '#03110c']]));
        arcs(ctx, W * 0.05, H * 0.92, 300, 9, 95, '#d3ab6a', 0.10, 2);
        arcs(ctx, W * 0.95, H * 0.08, 240, 8, 95, '#d3ab6a', 0.09, 2);
        glow(ctx, W * 0.5, H * 0.45, 820, '#7fd8b0', 0.10);
        grain(ctx, rng, '#ffffff', 0.05, 2000);
      }
    },
    {
      id: 'waraq', name: 'ورق', dark: false, text: '#2b2118', accent: '#7a5b34',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#eeddbd'], [0.45, '#e8d5b1'], [1, '#d8c097']]));
        for (var i = 0; i < 14; i++) {
          var x = rng() * W, y = rng() * H, r = 120 + rng() * 320;
          var g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(146,104,52,0.13)');
          g.addColorStop(1, 'rgba(150,110,60,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        }
        ctx.save();
        ctx.strokeStyle = 'rgba(120,90,50,0.10)';
        ctx.lineWidth = 1;
        for (var j = 0; j < 420; j++) {
          var x2 = rng() * W, y2 = rng() * H, len = 6 + rng() * 26, ang = rng() * Math.PI;
          ctx.beginPath(); ctx.moveTo(x2, y2);
          ctx.lineTo(x2 + Math.cos(ang) * len, y2 + Math.sin(ang) * len); ctx.stroke();
        }
        ctx.restore();
        glow(ctx, W * 0.5, H * 0.42, 760, '#fffaf0', 0.30);
      }
    },
    {
      id: 'hibr', name: 'حبر', dark: true, text: '#f2ece1', accent: '#c9a227',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#0a0a0c'], [0.5, '#141418'], [1, '#08080a']]));
        for (var i = 0; i < 7; i++) {
          var x = rng() * W, y = rng() * H, r = 200 + rng() * 340;
          var g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(255,255,255,0.035)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        }
        ctx.save();
        ctx.strokeStyle = rgba('#c9a227', 0.5);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(150, 240); ctx.lineTo(W - 150, 240); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, H - 240); ctx.lineTo(W - 150, H - 240); ctx.stroke();
        ctx.restore();
        grain(ctx, rng, '#ffffff', 0.04, 2200);
      }
    },
    {
      id: 'ghurub', name: 'غروب', dark: true, text: '#fdf1e4', accent: '#ffcf9f',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#200a05'], [0.42, '#5d1e0d'], [1, '#a84a1b']]));
        glow(ctx, W * 0.5, H * 0.95, 900, '#ffb066', 0.45);
        arcs(ctx, W * 0.5, H * 1.02, 380, 10, 90, '#ffd9b0', 0.13, 2);
        glow(ctx, W * 0.5, H * 0.42, 800, '#000000', 0.22);
        grain(ctx, rng, '#ffffff', 0.045, 2200);
      }
    },
    {
      id: 'nuhas', name: 'نحاس', dark: true, text: '#f9ead6', accent: '#e0a468',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#3a2415'], [0.42, '#55301a'], [1, '#20120a']]));
        sheen(ctx, Math.PI / 2, '#ffc48c', 0.16);
        brushed(ctx, rng, '#ffc48c', 0.12, 420);
        brushed(ctx, rng, '#160c05', 0.10, 180);
        mottle(ctx, rng, '#0e0703', 0.30, 8, 180, 460);
        glow(ctx, W * 0.5, H * 0.42, 760, '#ff9f4d', 0.10);
        glow(ctx, W * 0.5, H * 0.55, 900, '#000000', 0.34);
        grain(ctx, rng, '#ffffff', 0.05, 2600);
      }
    },
    {
      id: 'rukhham', name: 'رخام', dark: false, text: '#2b2520', accent: '#7d6a4f',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#f4ecdd'], [0.5, '#ebdfc9'], [1, '#dfd0b6']]));
        mottle(ctx, rng, '#ffffff', 0.55, 10, 220, 620);
        mottle(ctx, rng, '#a89070', 0.13, 8, 200, 560);
        mottle(ctx, rng, '#6f5a40', 0.08, 5, 180, 420);
        veins(ctx, rng, '#8a7358', 0.34, 5);
        veins(ctx, rng, '#c0a988', 0.20, 4);
        glow(ctx, W * 0.5, H * 0.44, 780, '#fffaf0', 0.22);
        grain(ctx, rng, '#6b5334', 0.05, 2400);
      }
    },
    {
      id: 'kattan', name: 'كتان', dark: false, text: '#33291c', accent: '#8a6f45',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#efe2c9'], [0.5, '#e8d8ba'], [1, '#dcc9a5']]));
        mottle(ctx, rng, '#ffffff', 0.34, 7, 200, 480);
        mottle(ctx, rng, '#a88a5c', 0.12, 6, 220, 520);
        weave(ctx, rng, '#8a6f45', 0.055, 5, 1);
        for (var i = 0; i < 4; i++) {
          var y = H * (0.15 + i * 0.22) + (rng() - 0.5) * 120;
          var g = ctx.createLinearGradient(0, y - 90, 0, y + 90);
          g.addColorStop(0, 'rgba(255,255,255,0)');
          g.addColorStop(0.5, 'rgba(255,252,244,' + (0.10 + rng() * 0.10).toFixed(2) + ')');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, y - 90, W, 180);
        }
        grain(ctx, rng, '#6b5334', 0.06, 2800);
      }
    },
    {
      id: 'anbar', name: 'عنبر', dark: true, text: '#fff6e8', accent: '#ffcb7a',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#1d0e02'], [0.42, '#472405'], [1, '#150902']]));
        glow(ctx, W * 0.5, H * 0.36, 720, '#ffb349', 0.34);
        glow(ctx, W * 0.3, H * 0.66, 460, '#ff8c1a', 0.14);
        mottle(ctx, rng, '#6b3207', 0.40, 14, 120, 360);
        mottle(ctx, rng, '#ffd79a', 0.12, 9, 90, 240);
        for (var i = 0; i < 5; i++) {
          ctx.strokeStyle = 'rgba(255,196,107,' + (0.05 + rng() * 0.05).toFixed(2) + ')';
          ctx.lineWidth = 2 + rng() * 3;
          ctx.beginPath();
          ctx.ellipse(W * (0.2 + rng() * 0.6), H * (0.2 + rng() * 0.6), 90 + rng() * 220, 60 + rng() * 160, rng() * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
        glow(ctx, W * 0.5, H * 0.55, 900, '#000000', 0.26);
        grain(ctx, rng, '#ffffff', 0.05, 2400);
      }
    },
    {
      id: 'tin', name: 'طين', dark: true, text: '#fff2e4', accent: '#ffd6ad',
      paint: function (ctx, rng) {
        fill(ctx, vgrad(ctx, [[0, '#7f3d23'], [0.42, '#ac5c36'], [1, '#6d3118']]));
        mottle(ctx, rng, '#ffd8bd', 0.16, 12, 140, 400);
        mottle(ctx, rng, '#4a1f0c', 0.22, 14, 120, 360);
        arcs(ctx, W * 0.5, H * 1.18, 500, 10, 84, '#ffd8bd', 0.09, 3);
        arcs(ctx, W * 0.12, H * 0.06, 320, 7, 96, '#3c1808', 0.08, 3);
        glow(ctx, W * 0.5, H * 0.42, 820, '#000000', 0.24);
        grain(ctx, rng, '#ffffff', 0.06, 2800);
      }
    }
  ];

  /* ---------- الخطوط ---------- */
  var FONTS = [
    { id: 'naskh', name: 'نسخ', family: 'NotoNaskhArabic', weight: 400, lh: 1.88 },
    { id: 'naskhB', name: 'نسخ عريض', family: 'NotoNaskhArabic', weight: 700, lh: 1.88 },
    { id: 'mushafi', name: 'مصحفي', family: 'ScheherazadeNew', weight: 700, lh: 2.0 },
    { id: 'kufi', name: 'كوفي', family: 'NotoKufiArabic', weight: 700, lh: 1.74 }
  ];

  /* ---------- عناصر الزينة ---------- */
  function diamond(ctx, x, y, r, color, alpha, filled) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y);
    ctx.closePath();
    if (filled) { ctx.fillStyle = rgba(color, alpha); ctx.fill(); }
    else { ctx.strokeStyle = rgba(color, alpha); ctx.lineWidth = 2; ctx.stroke(); }
    ctx.restore();
  }

  function rule(ctx, y, halfW, color, alpha) {
    var cx = W / 2;
    ctx.save();
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - halfW, y); ctx.lineTo(cx - 34, y);
    ctx.moveTo(cx + 34, y); ctx.lineTo(cx + halfW, y);
    ctx.stroke();
    diamond(ctx, cx, y, 15, color, alpha, false);
    diamond(ctx, cx, y, 5.5, color, alpha, true);
    ctx.beginPath(); ctx.arc(cx - halfW, y, 3.2, 0, Math.PI * 2); ctx.fillStyle = rgba(color, alpha); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + halfW, y, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function frame(ctx, color, alpha) {
    ctx.save();
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = 2.2;
    ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.strokeStyle = rgba(color, alpha * 0.45);
    ctx.lineWidth = 1.1;
    ctx.strokeRect(74, 74, W - 148, H - 148);
    var pts = [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]];
    pts.forEach(function (p) { diamond(ctx, p[0], p[1], 13, color, Math.min(1, alpha * 1.8), true); });
    ctx.restore();
  }

  /* ---------- لفّ النص ---------- */
  function inkWidth(ctx, str) {
    var m = ctx.measureText(str);
    var adv = m.width || 0;
    var ink = (m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || 0);
    return Math.max(adv, ink);
  }

  function wrapLines(ctx, text, maxW) {
    var paras = String(text).split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var out = [];
    for (var p = 0; p < paras.length; p++) {
      var words = paras[p].split(/\s+/);
      var line = '';
      for (var i = 0; i < words.length; i++) {
        var cand = line ? line + ' ' + words[i] : words[i];
        if (!line || inkWidth(ctx, cand) <= maxW) { line = cand; }
        else { out.push(line); line = words[i]; }
      }
      if (line) out.push(line);
    }
    return out.length ? out : [''];
  }

  function fitText(ctx, text, font, maxW, maxH, maxSize, minSize) {
    var firstFit = null, bestFit = null;
    for (var size = maxSize; size >= minSize; size -= 2) {
      ctx.font = font.weight + ' ' + size + 'px "' + font.family + '"';
      var lines = wrapLines(ctx, text, maxW);
      var lh = size * font.lh;
      var widest = 0;
      for (var i = 0; i < lines.length; i++) widest = Math.max(widest, inkWidth(ctx, lines[i]));
      if (lines.length * lh <= maxH && widest <= maxW) {
        var cand = { size: size, lines: lines, lh: lh, widest: widest };
        if (!firstFit) firstFit = cand;
        var lastWords = lines[lines.length - 1].split(' ').length;
        var orphan = lines.length > 1 && lastWords === 1 && lines.length > 1 && widest > 0 &&
          inkWidth(ctx, lines[lines.length - 1]) < widest * 0.34;
        if (!orphan) { bestFit = cand; break; }
      }
    }
    var pick = bestFit || firstFit;
    if (!pick) {
      ctx.font = font.weight + ' ' + minSize + 'px "' + font.family + '"';
      pick = { size: minSize, lines: wrapLines(ctx, text, maxW), lh: minSize * font.lh };
    }
    ctx.font = font.weight + ' ' + pick.size + 'px "' + font.family + '"';
    return pick;
  }

  /* ---------- الرسم الكامل ---------- */
  function render(canvas, opts) {
    opts = opts || {};
    var bg = BACKGROUNDS.filter(function (b) { return b.id === opts.bg; })[0] || BACKGROUNDS[0];
    var font = FONTS.filter(function (f) { return f.id === opts.font; })[0] || FONTS[0];
    var text = (opts.text || '').trim() || 'اكتب حكمتك هنا';
    var author = (opts.author || '').trim();
    var footer = (opts.footer || '').trim();
    var showTitle = opts.showTitle !== false;
    var showFrame = opts.frame !== false;
    var scale = opts.scale ? Math.max(0.7, Math.min(1.35, opts.scale)) : 1;

    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    ctx.save();

    bg.paint(ctx, mulberry32(20261212));
    if (showFrame) frame(ctx, bg.accent, bg.dark ? 0.34 : 0.30);

    /* سكاف خفيف خلف النص لتحسين القراءة */
    var scrim = ctx.createRadialGradient(W / 2, H * 0.5, 60, W / 2, H * 0.5, 820);
    scrim.addColorStop(0, bg.dark ? 'rgba(0,0,0,0.30)' : 'rgba(255,255,255,0.30)');
    scrim.addColorStop(1, bg.dark ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,0)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, W, H);

    /* العنوان العلوي */
    if (showTitle) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 46px "NotoKufiArabic"';
      ctx.fillStyle = rgba(bg.accent, 0.92);
      ctx.fillText('حِكْمَة', W / 2, 250);
      ctx.restore();
      rule(ctx, 320, 210, bg.accent, 0.55);
    }

    /* النص */
    var boxW = W - 2 * 165;
    var yTop = showTitle ? 430 : 270;
    var yBot = 1690;
    var authorH = author ? 96 : 0;
    var bandH = Math.max(240, yBot - yTop - 90 - authorH);
    var fit = fitText(ctx, text, font, boxW, bandH, Math.round(146 * scale), Math.round(40 * Math.min(1, scale)));
    var blockH = fit.lines.length * fit.lh;
    var groupH = blockH + 90 + authorH;
    var top = yTop + Math.max(0, (yBot - yTop - groupH) / 2);

    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = font.weight + ' ' + fit.size + 'px "' + font.family + '"';
    ctx.fillStyle = bg.text;
    ctx.shadowColor = bg.dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0)';
    ctx.shadowBlur = bg.dark ? 24 : 0;
    ctx.shadowOffsetY = bg.dark ? 5 : 0;
    for (var i = 0; i < fit.lines.length; i++) {
      ctx.fillText(fit.lines[i], W / 2, top + fit.lh * (i + 0.5));
    }
    ctx.restore();

    var bottomY = top + blockH;
    canvas.setAttribute('data-fit', fit.size + ':' + fit.lines.length + ':' + Math.round(fit.lines.map(function(l){return inkWidth(ctx,l);}).reduce(function(a,b){return Math.max(a,b);},0)));

    /* زينة أسفل النص + القائل */
    rule(ctx, bottomY + 90, 190, bg.accent, 0.5);

    if (author) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '600 42px "Cairo"';
      ctx.fillStyle = rgba(bg.text, 0.86);
      ctx.fillText('— ' + author, W / 2, bottomY + 90 + 62);
      ctx.restore();
    }

    /* التوقيع الصغير */
    if (footer) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '400 34px "Cairo"';
      ctx.fillStyle = rgba(bg.accent, 0.75);
      ctx.fillText(footer, W / 2, H - 150);
      ctx.restore();
    } else {
      diamond(ctx, W / 2, H - 150, 9, bg.accent, 0.45, false);
    }

    ctx.restore();
  }

  global.HikmaCard = { W: W, H: H, render: render, BACKGROUNDS: BACKGROUNDS, FONTS: FONTS };
})(window);
