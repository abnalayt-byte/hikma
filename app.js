(function () {
  'use strict';

  var WISDOMS = [
    {c:'الحياة', t:'مَنْ جَدَّ وَجَدَ، وَمَنْ زَرَعَ حَصَدَ.'},
    {c:'الحياة', t:'فِي التَّأَنِّي السَّلَامَةُ، وَفِي العَجَلَةِ النَّدَامَةُ.'},
    {c:'الحياة', t:'مَنْ سَارَ عَلَى الدَّرْبِ وَصَلَ.'},
    {c:'الحياة', t:'خَيْرُ الكَلَامِ مَا قَلَّ وَدَلَّ.'},
    {c:'الحياة', t:'مَنْ لَا يَشْكُرُ القَلِيلَ لَا يَشْكُرُ الكَثِيرَ.'},
    {c:'الحياة', t:'التَّجْرِبَةُ أَفْضَلُ مُعَلِّمٍ.'},
    {c:'الحياة', t:'الحَيَاةُ كِتَابٌ لَا يُقْرَأُ إِلَّا مَرَّةً.'},
    {c:'الحياة', t:'الأَمَلُ نِصْفُ الحَيَاةِ.'},
    {c:'الحياة', t:'مَنْ أَحْسَنَ إِلَى غَيْرِهِ أَحْسَنَ إِلَى نَفْسِهِ.'},
    {c:'الحياة', t:'مَنْ تَعَلَّمَ مِنْ أَمْسِ عَاشَ لِلْغَدِ.'},
    {c:'الصبر', t:'الصَّبْرُ مِفْتَاحُ الفَرَجِ.'},
    {c:'الصبر', t:'مَنْ صَبَرَ ظَفِرَ، وَمَنْ جَزِعَ خَسِرَ.'},
    {c:'الصبر', t:'العَجْزُ آفَةٌ، وَالصَّبْرُ شَجَاعَةٌ، وَالزُّهْدُ ثَرْوَةٌ.', a:'الإمام علي بن أبي طالب'},
    {c:'العلم', t:'العِلْمُ نُورٌ وَالجَهْلُ ظَلَامٌ.'},
    {c:'العلم', t:'مَنْ سَأَلَ تَعَلَّمَ، وَمَنْ سَكَتَ نَدِمَ.'},
    {c:'العلم', t:'العِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الحَجَرِ.'},
    {c:'الوقت', t:'الوَقْتُ كَالسَّيْفِ، إِنْ لَمْ تَقْطَعْهُ قَطَعَكَ.'},
    {c:'الوقت', t:'الوَقْتُ أَثْمَنُ مَا تَمْلِكُ.'},
    {c:'الطموح', t:'مَنْ طَلَبَ العُلَا سَهِرَ اللَّيَالِي.'},
    {c:'الطموح', t:'الخُطْوَةُ الأُولَى هِيَ أَصْعَبُ الخُطُوَاتِ.'},
    {c:'الطموح', t:'لَا تَنْتَظِرْ أَنْ يَأْتِيَكَ الغَدُ، اِصْنَعْهُ بِيَدِكَ.'},
    {c:'الطموح', t:'عَلَى قَدْرِ أَهْلِ العَزْمِ تَأْتِي العَزَائِمُ.', a:'المتنبي'},
    {c:'القلب', t:'لَا يُوجَعُ القَلْبُ إِلَّا مِمَّنْ سَكَنَهُ.'},
    {c:'القلب', t:'الابْتِسَامَةُ صَدَقَةٌ.'},
    {c:'القلب', t:'الرَّاحَةُ فِي القَنَاعَةِ.'},
    {c:'القلب', t:'لَا تَحْزَنْ عَلَى مَا فَاتَ، وَلَا تَخَفْ مِنْ مَا هُوَ آتٍ.'},
    {c:'الناس', t:'الشَّدَائِدُ تُظْهِرُ مَعَادِنَ الرِّجَالِ.'},
    {c:'الناس', t:'صَدِيقُكَ مَنْ صَدَقَكَ، لَا مَنْ صَدَّقَكَ.'},
    {c:'الناس', t:'الجَارُ قَبْلَ الدَّارِ، وَالرَّفِيقُ قَبْلَ الطَّرِيقِ.'},
    {c:'الناس', t:'الكَلَامُ اللَّيِّنُ يَفْتَحُ القُلُوبَ.'},
    {c:'الناس', t:'قِيمَةُ كُلِّ امْرِئٍ مَا يُحْسِنُ.', a:'الإمام علي بن أبي طالب'},
    {c:'الناس', t:'الظُّلْمُ مُؤْذِنٌ بِخَرَابِ العُمْرَانِ.', a:'ابن خلدون'}
  ];

  var canvas = document.getElementById('card');
  var state = { text: '', author: '', footer: '', bg: 'layl', font: 'naskh', scale: 1, frame: true, showTitle: true };
  var q = new URLSearchParams(location.search);
  var exportMode = q.get('card') === '1';

  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var fams = [['400','NotoNaskhArabic'],['700','NotoNaskhArabic'],['700','ScheherazadeNew'],['700','NotoKufiArabic'],['600','Cairo'],['400','Cairo']];
    return Promise.all(fams.map(function (f) {
      return document.fonts.load(f[0] + ' 120px "' + f[1] + '"').catch(function () {});
    }));
  }

  function render() {
    HikmaCard.render(canvas, {
      text: state.text, author: state.author, footer: state.footer,
      bg: state.bg, font: state.font, scale: state.scale,
      frame: state.frame, showTitle: state.showTitle
    });
  }

  var timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(render, 90); }

  /* ---------- وضع التصدير ---------- */
  if (exportMode) {
    document.documentElement.classList.add('export-mode');
    if (q.get('t')) state.text = q.get('t');
    if (q.get('a')) state.author = q.get('a');
    if (q.get('f')) state.footer = q.get('f');
    if (q.get('bg')) state.bg = q.get('bg');
    if (q.get('fn')) state.font = q.get('fn');
    if (q.get('sz')) state.scale = parseFloat(q.get('sz')) || 1;
    if (q.get('fr') === '0') state.frame = false;
    if (q.get('ti') === '0') state.showTitle = false;
    var go = function () {
      render();
      if (q.get('png') === '1') {
        document.documentElement.classList.add('png-mode');
        var img = document.createElement('img');
        img.src = canvas.toDataURL('image/png');
        document.getElementById('pngview').appendChild(img);
      }
      document.body.setAttribute('data-ready', '1');
    };
    loadFonts().then(go);
    window.HIKMA_READY = go;
    return;
  }

  /* ---------- الأكورديون ---------- */
  var panels = [].slice.call(document.querySelectorAll('.panel'));
  [].forEach.call(document.querySelectorAll('.ph'), function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.parentNode;
      var open = panel.classList.contains('open');
      panels.forEach(function (p) { p.classList.remove('open'); });
      if (!open) panel.classList.add('open');
    });
  });

  /* ---------- مكتبة الحكم ---------- */
  var cats = ['الكل'].concat(WISDOMS.map(function (w) { return w.c; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  var activeCat = 'الكل';
  var catsEl = document.getElementById('cats');
  var listEl = document.getElementById('wisdoms');

  cats.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'chip' + (c === activeCat ? ' on' : '');
    b.textContent = c;
    b.onclick = function () { activeCat = c; drawCats(); drawList(); };
    catsEl.appendChild(b);
  });
  function drawCats() {
    [].forEach.call(catsEl.children, function (el, i) { el.className = 'chip' + (cats[i] === activeCat ? ' on' : ''); });
  }
  function drawList() {
    listEl.innerHTML = '';
    WISDOMS.filter(function (w) { return activeCat === 'الكل' || w.c === activeCat; }).forEach(function (w) {
      var b = document.createElement('button');
      b.className = 'wis';
      b.innerHTML = w.t + (w.a ? '<small>' + w.a + '</small>' : '');
      b.onclick = function () { applyWisdom(w); };
      listEl.appendChild(b);
    });
  }
  function applyWisdom(w) {
    state.text = w.t;
    state.author = w.a || '';
    textEl.value = w.t;
    authorEl.value = state.author;
    updateCount(); render();
    document.querySelector('.stage').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  drawList();
  document.getElementById('sum-lib').textContent = WISDOMS.length + ' حكمة';

  /* ---------- الخلفيات ---------- */
  var bgsEl = document.getElementById('bgs');
  HikmaCard.BACKGROUNDS.forEach(function (bg) {
    var b = document.createElement('button');
    b.className = 'bg' + (bg.id === state.bg ? ' on' : '');
    b.dataset.id = bg.id;
    b.title = bg.name;
    var c = document.createElement('canvas');
    c.width = 108; c.height = 192;
    var cx = c.getContext('2d');
    cx.scale(108 / HikmaCard.W, 192 / HikmaCard.H);
    bg.paint(cx, (function (a) {
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    })(20261212));
    b.appendChild(c);
    var s = document.createElement('span'); s.textContent = bg.name; b.appendChild(s);
    b.onclick = function () {
      state.bg = bg.id;
      [].forEach.call(bgsEl.children, function (el) { el.classList.toggle('on', el.dataset.id === state.bg); });
      render(); updateSummaries();
    };
    bgsEl.appendChild(b);
  });

  /* ---------- الخطوط ---------- */
  var fEl = document.getElementById('fonts');
  HikmaCard.FONTS.forEach(function (f) {
    var b = document.createElement('button');
    b.className = 'fbtn' + (f.id === state.font ? ' on' : '');
    b.dataset.id = f.id;
    b.innerHTML = '<span style="font-family:\'' + f.family + '\';font-weight:' + f.weight + '">حكمة</span><small>' + f.name + '</small>';
    b.onclick = function () {
      state.font = f.id;
      [].forEach.call(fEl.children, function (el) { el.classList.toggle('on', el.dataset.id === state.font); });
      render(); updateSummaries();
    };
    fEl.appendChild(b);
  });

  /* ---------- الحقول ---------- */
  var textEl = document.getElementById('text');
  var authorEl = document.getElementById('author');
  var footerEl = document.getElementById('footer');
  var sizeEl = document.getElementById('size');
  var frameEl = document.getElementById('frame');
  var titleEl = document.getElementById('showTitle');
  var countEl = document.getElementById('count');

  function updateCount() { countEl.textContent = textEl.value.length + ' حرف'; }
  function updateSummaries() {
    var bg = HikmaCard.BACKGROUNDS.filter(function (b) { return b.id === state.bg; })[0];
    var f = HikmaCard.FONTS.filter(function (x) { return x.id === state.font; })[0];
    document.getElementById('sum-look').textContent = (bg ? bg.name : '') + ' · ' + (f ? f.name : '');
    var t = (state.text || '').trim();
    document.getElementById('sum-text').textContent = t ? (t.length > 26 ? t.slice(0, 26) + '…' : t) : 'اكتب حكمتك';
  }

  textEl.addEventListener('input', function () { state.text = textEl.value; updateCount(); updateSummaries(); schedule(); });
  authorEl.addEventListener('input', function () { state.author = authorEl.value; schedule(); });
  footerEl.addEventListener('input', function () { state.footer = footerEl.value; schedule(); });
  sizeEl.addEventListener('input', function () { state.scale = parseInt(sizeEl.value, 10) / 100; schedule(); });
  frameEl.addEventListener('change', function () { state.frame = frameEl.checked; render(); });
  titleEl.addEventListener('change', function () { state.showTitle = titleEl.checked; render(); });

  document.getElementById('random').onclick = function () {
    var w = WISDOMS[Math.floor(Math.random() * WISDOMS.length)];
    applyWisdom(w);
    toast('حكمة جديدة');
  };

  /* ---------- التصدير ---------- */
  function toast(msg) {
    var box = document.getElementById('toast');
    box.firstElementChild.textContent = msg;
    box.classList.add('show');
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.classList.remove('show'); }, 2000);
  }
  function toBlob() {
    return new Promise(function (res) {
      if (canvas.toBlob) canvas.toBlob(res, 'image/png');
      else {
        var d = canvas.toDataURL('image/png').split(',')[1];
        var bin = atob(d), arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        res(new Blob([arr], { type: 'image/png' }));
      }
    });
  }
  function fileName() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'hikma-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.png';
  }
  document.getElementById('save').onclick = function () {
    toBlob().then(function (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = fileName();
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 8000);
      toast('تم حفظ الصورة في التنزيلات');
    });
  };
  document.getElementById('preview-btn').onclick = function () {
    toBlob().then(function (blob) {
      document.getElementById('modal-img').src = URL.createObjectURL(blob);
      document.getElementById('modal').classList.add('show');
    });
  };
  document.getElementById('modal-close').onclick = function () {
    document.getElementById('modal').classList.remove('show');
  };
  document.getElementById('share').onclick = function () {
    toBlob().then(function (blob) {
      var file = new File([blob], fileName(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'حكمة' }).catch(function () {});
      } else {
        toast('المشاركة مش متاحة هنا — استخدم حفظ الصورة');
      }
    });
  };
  document.getElementById('copylink').onclick = function () {
    var p = new URLSearchParams();
    p.set('card', '1'); p.set('png', '1');
    if (state.text) p.set('t', state.text);
    if (state.author) p.set('a', state.author);
    if (state.footer) p.set('f', state.footer);
    p.set('bg', state.bg); p.set('fn', state.font);
    if (state.scale !== 1) p.set('sz', String(state.scale));
    if (!state.frame) p.set('fr', '0');
    if (!state.showTitle) p.set('ti', '0');
    var url = location.origin + location.pathname + '?' + p.toString();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('تم نسخ رابط البطاقة'); }, function () { toast(url); });
    } else { toast(url); }
  };

  /* ---------- البداية ---------- */
  state.text = WISDOMS[0].t;
  textEl.value = state.text;
  updateCount(); updateSummaries();
  render();
  loadFonts().then(render);
})();
