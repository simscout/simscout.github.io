/* SimScout polish (shared by the app and the website):
   1. Pictograph emoji in any text on the page are drawn as line icons (inline SVG, same colour as the text).
      Ratings (★), ticks (✓), flags and text inside form fields are left as they are.
   2. Cards that come into view while scrolling fade and slide in a little (skipped when the phone asks for less motion). */
(function () {
  if (window.__ssIcons) return; window.__ssIcons = 1;
  var P = {
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    signal: '<path d="M4 20v-3M9 20v-7M14 20V9M19 20V4"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    mobile: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    nomobile: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M3 3l18 18"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/>',
    alertc: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    swap: '<path d="M7 16V4M3 8l4-4 4 4M17 8v12M13 16l4 4 4-4"/>',
    chart: '<path d="M3 3v18h18M8 17v-5M13 17V8M18 17v-9"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    down: '<path d="M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    okc: '<circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
    palette: '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16.5" cy="10.5" r="1"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74V16h8v-1.26A7 7 0 0 0 12 2z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    wait: '<path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4"/>',
    sound: '<path d="M11 5 6 9H2v6h4l5 4zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    car: '<path d="M3 13l2-5.6A2 2 0 0 1 6.9 6h10.2a2 2 0 0 1 1.9 1.4L21 13v4a1 1 0 0 1-1 1h-1M3 13v4a1 1 0 0 0 1 1h1M3 13h18M9 18h6"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    party: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    drop: '<path d="M12 2.7 6.3 8.4a8 8 0 1 0 11.4 0z"/>',
    weather: '<path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.95 12.5A4 4 0 0 0 8.1 11M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6z"/>',
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    id: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M15 9h3M15 13h3M6 16h6"/>',
    bag: '<rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V4h6v3M10 11v5M14 11v5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    peak: '<path d="m8 3 4 8 5-5 5 15H2z"/>',
    snow: '<path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07 19.07 4.93"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    temple: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l9 5H3zM4 11h16"/>',
    coins: '<circle cx="9" cy="9" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82"/>',
    taxi: '<path d="M10 3h4l1 3M3 13l2-5.6A2 2 0 0 1 6.9 6h10.2a2 2 0 0 1 1.9 1.4L21 13v4a1 1 0 0 1-1 1h-1M3 13v4a1 1 0 0 0 1 1h1M3 13h18M9 18h6"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    lang: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    ext: '<path d="M7 17 17 7M7 7h10v10"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
    buoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24M14.83 14.83l4.24 4.24M14.83 9.17l4.24-4.24M4.93 19.07l4.24-4.24"/>',
    xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'
  };
  // emoji -> icon; "f" = filled shape, "a" = accent colour
  var M = {
    '🌍': 'globe', '🌎': 'globe', '🌏': 'globe', '🌐': 'globe', '📶': 'signal', '🛜': 'wifi', '📞': 'phone', '🔔': 'bell',
    '📱': 'mobile', '📵': 'nomobile', '⚠': 'alert', '🚨': 'alertc', '💬': 'chat', '🗣': 'lang', '✈': 'plane', '💱': 'swap',
    '📊': 'chart', '⚡': 'zap', '♡': 'heart', '♥': 'heart f a', '💜': 'heart f a', '💙': 'heart f a', '🏠': 'home', '📉': 'down',
    '👥': 'users', '🤝': 'users', '👋': 'smile', '🔍': 'search', '✅': 'okc a', '⚙': 'tool', '🛠': 'tool', '🎨': 'palette',
    '🧮': 'calc', '⭐': 'star f g', '⚖': 'scale', '✉': 'mail', '📩': 'mail', '🔒': 'lock', '📄': 'doc', '📋': 'doc', '🧭': 'compass',
    '💡': 'bulb', '🎯': 'target', '⏳': 'wait', '🔊': 'sound', '🔌': 'plug', '💁': 'info', '🚗': 'car', '🚕': 'taxi', '🕒': 'clock',
    '🎉': 'party', '💧': 'drop', '🌤': 'weather', '🗺': 'map', '💳': 'card', '🛂': 'id', '🧳': 'bag', '🛡': 'shield', '🪖': 'shield',
    '👀': 'eye', '🛒': 'cart', '📅': 'cal', '🏔': 'peak', '⛰': 'peak', '🏜': 'sun', '❄': 'snow', '🌴': 'sun', '🏯': 'temple', '🦘': 'globe', '📍': 'pin', '💵': 'coins', '↗': 'ext', '✎': 'edit', '🔠': 'type', '📤': 'share', '🛟': 'buoy', '❌': 'xc'
  };
  var keys = Object.keys(M).sort(function (a, b) { return b.length - a.length; });
  var RE = new RegExp('(' + keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')️?', 'g');
  var css = document.createElement('style');
  css.textContent = '.ei{display:inline-block;width:1.12em;height:1.12em;vertical-align:-.18em;line-height:0;flex:none}'
    + '.ei svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;overflow:visible}'
    + '.ei.f svg{fill:currentColor;stroke-width:1.5}.ei.a{color:var(--acc,#9B6BE8)}.ei.g{color:var(--gold,#F5C542)}'
    + '.eic .ei,.empty .eic .ei{width:1em;height:1em;opacity:.85}'
    + '@media (prefers-reduced-motion:no-preference){.rv{opacity:0;transform:translateY(16px)}'
    + '.rv.in{opacity:1;transform:none;transition:opacity .5s ease,transform .5s cubic-bezier(.2,.7,.2,1)}}';
  (document.head || document.documentElement).appendChild(css);
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT|INPUT|TITLE|NOSCRIPT|svg|SVG|CODE|PRE)$/;
  function icon(e) {
    var spec = M[e].split(' '), s = document.createElement('span');
    s.className = 'ei' + (spec.length > 1 ? ' ' + spec.slice(1).join(' ') : ''); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg viewBox="0 0 24 24">' + P[spec[0]] + '</svg>'; return s;
  }
  function fixText(t) {
    var p = t.parentNode; if (!p || SKIP.test(p.nodeName) || (p.closest && p.closest('[data-noic],svg,option,select'))) return;
    var v = t.data; RE.lastIndex = 0; if (!RE.test(v)) return;
    RE.lastIndex = 0; var f = document.createDocumentFragment(), last = 0, m;
    while ((m = RE.exec(v))) {
      if (m.index > last) f.appendChild(document.createTextNode(v.slice(last, m.index)));
      f.appendChild(icon(m[1])); last = m.index + m[0].length;
    }
    if (last < v.length) f.appendChild(document.createTextNode(v.slice(last)));
    p.replaceChild(f, t);
  }
  function walk(n) {
    if (n.nodeType === 3) return fixText(n);
    if (n.nodeType !== 1 || SKIP.test(n.nodeName)) return;
    var w = document.createTreeWalker(n, 4, null), a = [], t;
    while ((t = w.nextNode())) if (t.data.length && /[^\x00- ]/.test(t.data)) a.push(t);
    for (var i = 0; i < a.length; i++) fixText(a[i]);
  }
  // scroll reveal: only cards that arrive below the visible screen, so a re-sorted list never flickers
  var calm = !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var REV = 'article.pass,.ess,.tripcard,.usage,.grp,.pc,.card,.region,.faq details,section.blk';
  var io = (!calm && 'IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  var pend = [], raf = 0;
  function queue(n) {
    if (!io || n.nodeType !== 1) return;
    if (n.matches && n.matches(REV)) pend.push(n);
    if (n.querySelectorAll) { var q = n.querySelectorAll(REV); for (var i = 0; i < q.length && i < 400; i++) pend.push(q[i]); }
    if (!raf) raf = requestAnimationFrame(function () {
      raf = 0; var h = window.innerHeight || 800, list = pend; pend = [];
      for (var i = 0; i < list.length; i++) {
        var el = list[i]; if (el.classList.contains('rv') || !el.isConnected) continue;
        var r = el.getBoundingClientRect(); if (!r.height || r.top < h) continue;
        el.classList.add('rv'); io.observe(el);
      }
    });
  }
  function start() {
    walk(document.body); queue(document.body);
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === 'characterData') { fixText(m.target); continue; }
        for (var j = 0; j < m.addedNodes.length; j++) { walk(m.addedNodes[j]); queue(m.addedNodes[j]); }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
