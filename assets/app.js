/* 動き: テーマ・動画の差し替え・比較の軸の札・節の札・地図・節の現れ方。ページの文字は書き出し済みの HTML にある（JS なしでも読める）。 */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var D = window.DATA || {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  /* テーマ（端末の設定に従い、押すと固定） */
  var themeBtn = document.querySelector('.theme');
  function isDark() {
    var t = doc.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    doc.setAttribute('data-theme', next);
    try { localStorage.setItem('snow2027-theme', next); } catch (e) { /* 保存できなくても表示は変わる */ }
  });

  /* 動画: サムネイルを押したら youtube-nocookie の iframe に差し替える */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('button.yt');
    if (!b) return;
    var id = b.getAttribute('data-yt'), s = parseInt(b.getAttribute('data-s') || '0', 10);
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1' + (s ? '&start=' + s : '');
    f.title = b.getAttribute('aria-label') || 'YouTube';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure';
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    b.replaceWith(f);
  });

  /* 上に固定される物の高さ（上部バー＋節の札／比較の列見出し） */
  function stickyH() {
    var h = 0;
    var top = document.querySelector('.top'); if (top) h += top.getBoundingClientRect().height;
    var chips = document.querySelector('.chips'); if (chips && getComputedStyle(chips).position === 'sticky') h += chips.getBoundingClientRect().height;
    var cs = document.querySelector('.cmp-stick'); if (cs && getComputedStyle(cs).position === 'sticky') h += cs.getBoundingClientRect().height;
    var ax = document.querySelector('.axes'); if (ax && getComputedStyle(ax).position === 'sticky') h += ax.getBoundingClientRect().height;
    return h;
  }
  function scrollToEl(el, smooth) {
    var y = el.getBoundingClientRect().top + window.scrollY - stickyH() - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }
  function openFolds(el) {
    if (!el) return;
    if (el.tagName === 'DETAILS') el.open = true;
    $$('details[data-autoopen]', el).forEach(function (d) { d.open = true; });
  }
  function showAll() { $$('.rv-pre').forEach(function (el) { el.classList.remove('rv-pre'); }); }

  /* 比較: 軸の札（tablist）。押したら答えの 3 列が見える所へ */
  var tablist = document.querySelector('.axes[role="tablist"]');
  if (tablist) {
    var tabs = $$('[role="tab"]', tablist);
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var select = function (i, focus, user) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
        panels[j].classList.toggle('ax-in', on && !reduce);
      });
      if (focus) tabs[i].focus();
      if (user) {
        try { history.replaceState(null, '', '#' + panels[i].id); } catch (e) { /* file:// など */ }
        tabs[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
        /* 見出し（軸の名前と補足）が追従する帯の下に見える位置へ。見出しが帯に隠れる・答えが画面の外なら寄せる */
        var r = panels[i].getBoundingClientRect();
        var limit = stickyH();
        if (r.top < limit || r.bottom > window.innerHeight - 70) scrollToEl(panels[i], true);
      }
    };
    var start = 0;
    var h = location.hash.replace('#', '');
    panels.forEach(function (p, i) { if (p.id === h) start = i; });
    select(start, false);
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i, false, true); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length;
        if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select((i + 1) % n, true, true); }
        else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select((i - 1 + n) % n, true, true); }
        else if (k === 'Home') { e.preventDefault(); select(0, true, true); }
        else if (k === 'End') { e.preventDefault(); select(n - 1, true, true); }
      });
    });
  }

  /* ページ内の札（節の札など）: 履歴を増やさず（replaceState）、畳んだ節は開いて飛ぶ */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('skip')) return;
    var id = a.getAttribute('href').slice(1);
    var el = id && document.getElementById(id);
    if (!el || el.getAttribute('role') === 'tabpanel') return;
    e.preventDefault();
    showAll();
    openFolds(el);
    try { history.replaceState(null, '', '#' + id); } catch (x) { /* file:// など */ }
    scrollToEl(el, true);
  });
  if (location.hash.length > 1) {
    var t0 = document.getElementById(location.hash.slice(1));
    if (t0 && t0.getAttribute('role') !== 'tabpanel') { openFolds(t0); showAll(); window.addEventListener('load', function () { scrollToEl(t0, false); }); }
  }

  /* 節の札: いまの節に印を付け、札の列の中で見える位置へ */
  var chipBar = document.querySelector('.chips');
  if (chipBar && 'IntersectionObserver' in window) {
    var chipLinks = $$('a', chipBar), chipHold = false, holdT = 0;
    var hold = function () { chipHold = true; clearTimeout(holdT); };
    var release = function () { clearTimeout(holdT); holdT = setTimeout(function () { chipHold = false; mark(); }, 700); };
    chipBar.addEventListener('pointerdown', hold); chipBar.addEventListener('pointerup', release); chipBar.addEventListener('pointercancel', release);
    chipBar.addEventListener('touchstart', hold, { passive: true }); chipBar.addEventListener('touchend', release, { passive: true });
    chipBar.addEventListener('wheel', function () { hold(); release(); }, { passive: true });
    var secs = chipLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var current = -1;
    var mark = function () {
      var line = stickyH() + 24, idx = -1;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) idx = i; });
      if (idx === current) return;
      current = idx;
      chipLinks.forEach(function (a, i) { if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      /* 押している最中・指で送っている最中は動かさない。端で切れているときだけ、見える分だけ送る */
      if (idx >= 0 && !chipHold && chipBar.scrollWidth > chipBar.clientWidth) {
        var a = chipLinks[idx], bl = chipBar.scrollLeft, pad = 16;
        var left = a.offsetLeft - pad, right = a.offsetLeft + a.offsetWidth + pad;
        var to = left < bl ? left : (right > bl + chipBar.clientWidth ? right - chipBar.clientWidth : null);
        if (to != null) chipBar.scrollTo({ left: Math.max(0, to), behavior: 'auto' });
      }
    };
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; mark(); }); } }, { passive: true });
    mark();
  }

  /* 節の現れ方: 画面外の節だけを、見えたら一度だけ現す */
  if (!reduce && 'IntersectionObserver' in window && !location.hash) {
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('rv-pre'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { if (el.getBoundingClientRect().top > vh) { el.classList.add('rv-pre'); io.observe(el); } });
  }

  /* 印刷: 遅延の写真も読む・畳みを開く */
  var forPrint = function () {
    $$('img[loading="lazy"]').forEach(function (i) { i.loading = 'eager'; });
    $$('details').forEach(function (d) { d.open = true; });
  };
  window.addEventListener('beforeprint', forPrint);
  if (window.matchMedia) { var pm = window.matchMedia('print'); if (pm.matches) forPrint(); if (pm.addEventListener) pm.addEventListener('change', function (e) { if (e.matches) forPrint(); }); }

  /* 地図（Leaflet＋OpenStreetMap）。見える近くまで来たら作る。指 1 本のドラッグとホイールではページのスクロールを奪わない */
  var maps = {};
  function buildMap(el) {
    if (!window.L || el._built) return;
    el._built = true;
    var key = el.getAttribute('data-map');
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var pts, zoom, color = '', fitAll = false;
    if (key === 'wide') pts = D.wideMap.points;
    else {
      var c = (D.candidates || []).filter(function (x) { return x.id === key; })[0];
      if (!c) return;
      pts = c.map.points; zoom = c.map.zoom; color = c.color; fitAll = !!c.map.fitAll;
    }
    var map = L.map(el, { scrollWheelZoom: false, dragging: !coarse, touchZoom: !coarse, tap: false, zoomControl: key !== 'wide', attributionControl: true });
    /* 広域の地図は名札が左へ伸びる点があるので、拡大縮小のボタンを右上に置く */
    if (key === 'wide') L.control.zoom({ position: 'topright' }).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors' }).addTo(map);
    var latlngs = [], markers = [];
    pts.forEach(function (p, i) {
      var dots = (p.kinds || [p.kind]).map(function (k) { return '<span class="mdot k-' + k + (k === 'stay' ? ' ' + color : '') + '"></span>'; }).join('');
      var showLabel = key === 'wide' ? !!p.label : (p.kind === 'stay' || p.kind === 'warn');
      var html = '<span class="pin ' + p.kind + (p.labelLeft ? ' left' : '') + (p.labelUp ? ' up' : '') + '">' + (p.kinds ? '<span class="duo">' + dots + '</span>' : dots) + (showLabel ? '<span class="pin-l">' + p.n.replace(/</g, '&lt;') + '</span>' : '') + '</span>';
      var icon = L.divIcon({ className: 'pin-wrap', html: html, iconSize: [0, 0] });
      var m = L.marker([p.lat, p.lon], { icon: icon, title: p.n, keyboard: true, riseOnHover: true, zIndexOffset: p.kind === 'stay' ? 1000 : (p.kinds ? 500 : 0) }).addTo(map);
      m.bindPopup('<b>' + p.n.replace(/</g, '&lt;') + '</b>' + (p.note ? '<br>' + p.note.replace(/</g, '&lt;') : ''));
      markers.push({ m: m, p: p, i: i });
      /* 範囲: 広域と fitAll の地図は全ピン、それ以外は駅と日帰り温泉を除く（歩ける範囲を大きく見せる） */
      if (key === 'wide' || fitAll || (p.kind !== 'station' && p.kind !== 'onsen')) latlngs.push([p.lat, p.lon]);
    });
    if (key === 'wide') {
      /* 範囲合わせに名札の幅を含める: 左へ伸びる名札は左の余白、右へ伸びる名札は右の余白、上へ伸びる名札は上の余白に足す */
      var ruler = document.createElement('span'); ruler.className = 'pin-l'; ruler.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap';
      el.appendChild(ruler);
      var needL = 0, needR = 0, needT = 0;
      pts.forEach(function (p) {
        if (!p.label) return;
        ruler.textContent = p.n; var w = Math.ceil(ruler.getBoundingClientRect().width) + 26;
        if (p.labelLeft) needL = Math.max(needL, w); else if (p.labelUp) needT = Math.max(needT, 34); else needR = Math.max(needR, w);
      });
      ruler.parentNode.removeChild(ruler);
      map.fitBounds(latlngs, { paddingTopLeft: [Math.max(40, needL + 12), Math.max(40, needT + 12)], paddingBottomRight: [Math.max(40, needR + 12), 40] });
    }
    /* fitAll の地図は宿の名札（上に中央寄せ）が端で切れないよう、左右の余白を広くとる */
    else map.fitBounds(latlngs, fitAll ? { padding: [80, 44], maxZoom: zoom + 1 } : { padding: [28, 28], maxZoom: zoom + 1 });
    /* 近すぎる点は、押し分けられる距離までずらして描く（宿を先に置く）。拡大すると元の位置に戻る */
    var spread = function () {
      var MIN = 26, placed = [], R = 13;
      var mr = el.getBoundingClientRect();
      var rel = function (r) { return { l: r.left - mr.left, t: r.top - mr.top, r: r.right - mr.left, b: r.bottom - mr.top }; };
      /* よけるもの: 拡大縮小のボタン・帰属表示・置いた点の名札 */
      var boxes = [].slice.call(el.querySelectorAll('.leaflet-control')).map(function (c) { return rel(c.getBoundingClientRect()); });
      var order = markers.slice().sort(function (a, b) { return (b.p.kind === 'stay') - (a.p.kind === 'stay'); });
      order.forEach(function (o) { var e0 = o.m.getElement(); if (e0) { e0.style.marginLeft = '0px'; e0.style.marginTop = '0px'; } });
      order.forEach(function (o) {
        var pt = map.latLngToContainerPoint(o.m.getLatLng());
        var best = { x: 0, y: 0 };
        var hit = function (dx, dy) {
          var x = pt.x + dx, y = pt.y + dy;
          if (placed.some(function (q) { var ax = x - q.x, ay = y - q.y; return ax * ax + ay * ay < MIN * MIN; })) return true;
          return boxes.some(function (bx) { return x + R > bx.l && x - R < bx.r && y + R > bx.t && y - R < bx.b; });
        };
        if (hit(0, 0)) {
          var found = false;
          for (var r = MIN; r <= MIN * 3 && !found; r += MIN) {
            for (var k = 0; k < 8 && !found; k++) {
              var ang = (k * Math.PI) / 4 + Math.PI / 2, dx = Math.round(Math.cos(ang) * r), dy = Math.round(Math.sin(ang) * r);
              if (!hit(dx, dy)) { best = { x: dx, y: dy }; found = true; }
            }
          }
        }
        placed.push({ x: pt.x + best.x, y: pt.y + best.y });
        var el2 = o.m.getElement();
        if (el2) {
          el2.style.marginLeft = best.x + 'px'; el2.style.marginTop = best.y + 'px'; el2.classList.toggle('moved', !!(best.x || best.y));
          var lab = el2.querySelector('.pin-l'); if (lab) boxes.push(rel(lab.getBoundingClientRect()));
        }
      });
    };
    map.whenReady(spread);
    map.on('zoomend', spread);
    maps[key] = { map: map, markers: markers, el: el };
    var btn = el.parentNode.parentNode.querySelector('.map-lock');
    if (coarse && btn) {
      btn.hidden = false; btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? '地図を固定する' : '地図を動かす';
        if (on) { map.dragging.enable(); map.touchZoom.enable(); } else { map.dragging.disable(); map.touchZoom.disable(); }
      });
    }
  }
  var mapEls = $$('[data-map]');
  if (window.L && mapEls.length) {
    if ('IntersectionObserver' in window) {
      var mio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { buildMap(e.target); mio.unobserve(e.target); } }); }, { rootMargin: '600px 0px' });
      mapEls.forEach(function (el) { mio.observe(el); });
    } else mapEls.forEach(buildMap);
  }
  /* 地点の一覧から開く */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-map-pt]');
    if (!b) return;
    var parts = b.getAttribute('data-map-pt').split(':');
    var el = document.querySelector('[data-map="' + parts[0] + '"]');
    if (!el) return;
    buildMap(el);
    var M = maps[parts[0]]; if (!M) return;
    var o = M.markers[+parts[1]];
    scrollToEl(el.parentNode, true);
    M.map.setView(o.m.getLatLng(), Math.max(M.map.getZoom(), 16), { animate: !reduce });
    setTimeout(function () { o.m.openPopup(); }, reduce ? 0 : 350);
  });
})();
