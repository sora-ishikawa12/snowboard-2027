/* 動き: テーマ・動画の差し替え・比較の軸の札・地図・節の現れ方。ページの文字は書き出し済みの HTML にある（JS なしでも読める）。 */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var D = window.DATA || {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* 比較: 軸の札（tablist） */
  var tablist = document.querySelector('.axes[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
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
      if (user) { try { history.replaceState(null, '', '#' + panels[i].id); } catch (e) { /* file:// など */ } }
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

  /* 節の現れ方: 画面外の節だけを、見えたら一度だけ現す */
  if (!reduce && 'IntersectionObserver' in window) {
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('rv-pre'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('.rv'), function (el) {
      if (el.getBoundingClientRect().top > vh) { el.classList.add('rv-pre'); io.observe(el); }
    });
    window.addEventListener('hashchange', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.rv-pre'), function (el) { el.classList.remove('rv-pre'); });
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (a) Array.prototype.forEach.call(document.querySelectorAll('.rv-pre'), function (el) { el.classList.remove('rv-pre'); });
    });
  }

  /* 地図（Leaflet＋OpenStreetMap）。指 1 本のドラッグとホイールではページのスクロールを奪わない */
  if (window.L) {
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var cssVar = function (n) { return getComputedStyle(doc).getPropertyValue(n).trim(); };
    var LABEL = { stay: 1, warn: 1 };
    Array.prototype.forEach.call(document.querySelectorAll('[data-map]'), function (el) {
      var key = el.getAttribute('data-map');
      var pts, center, zoom, color = '';
      if (key === 'wide') { pts = D.wideMap.points; }
      else {
        var c = (D.candidates || []).filter(function (x) { return x.id === key; })[0];
        if (!c) return;
        pts = c.map.points; center = c.map.center; zoom = c.map.zoom; color = c.color;
      }
      var map = L.map(el, { scrollWheelZoom: false, dragging: !coarse, touchZoom: !coarse, tap: false, zoomControl: true, attributionControl: true });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
      var latlngs = [];
      pts.forEach(function (p) {
        var cls = 'k-' + p.kind + (p.kind === 'stay' ? ' ' + color : '');
        var showLabel = key === 'wide' ? !!p.label : !!LABEL[p.kind];
        var icon = L.divIcon({ className: '', html: '<span class="pin ' + p.kind + '"><span class="mdot ' + cls + '"></span>' + (showLabel ? '<span class="pin-l">' + p.n.replace(/</g, '&lt;') + '</span>' : '') + '</span>', iconSize: [0, 0] });
        var m = L.marker([p.lat, p.lon], { icon: icon, title: p.n, keyboard: true, riseOnHover: true }).addTo(map);
        m.bindPopup('<b>' + p.n.replace(/</g, '&lt;') + '</b>' + (p.note ? '<br>' + p.note.replace(/</g, '&lt;') : ''));
        if (key === 'wide' || (p.kind !== 'station' && p.kind !== 'onsen')) latlngs.push([p.lat, p.lon]);
      });
      if (key === 'wide' || !center) map.fitBounds(latlngs, { padding: [28, 28] });
      else map.fitBounds(latlngs, { padding: [24, 24], maxZoom: zoom });
      if (coarse) {
        var btn = el.parentNode.querySelector('.map-lock');
        if (btn) {
          btn.hidden = false; btn.setAttribute('aria-pressed', 'false');
          btn.addEventListener('click', function () {
            var on = btn.getAttribute('aria-pressed') !== 'true';
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
            btn.textContent = on ? '地図を固定する' : '地図を動かす';
            if (on) { map.dragging.enable(); map.touchZoom.enable(); } else { map.dragging.disable(); map.touchZoom.disable(); }
          });
        }
      }
    });
  }
})();
