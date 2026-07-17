/* LIVRY — Main Application Entry */

(function() {
  'use strict';

  let app = null;
  let dispatchInterval = null;

  function init() {
    if (typeof THREE === 'undefined') { console.warn('Three.js not loaded'); return; }
    if (typeof gsap === 'undefined') { console.warn('GSAP not loaded'); return; }
    if (typeof Lenis === 'undefined') { console.warn('Lenis not loaded, scrolling will be unsmooth'); }
    if (typeof ScrollTrigger === 'undefined') { console.warn('ScrollTrigger not loaded'); }

    try {
      app = new LivryAnimations();
    } catch(e) { console.error('Init error:', e); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Dispatch feed live simulation
  dispatchInterval = setInterval(() => {
    const list = document.getElementById('dispatch-list');
    if (!list) return;
    const names = ['Alex P.', 'Nina L.', 'Omar H.', 'Yuki T.', 'Sam B.', 'Zara K.', 'Leo M.'];
    const routes = [
      'Park Ave to Station', 'Library to Harbor', 'Cafe Row to Office Park',
      'Mall to Residential', 'Stadium to Downtown', 'Tech Park to Market',
      'Suburbs to City Center', 'University to Hospital'
    ];
    const types = ['walker', 'bike', 'moped', 'tricycle', 'car', 'truck'];
    const statuses = ['active', 'pending', 'complete'];

    const item = document.createElement('div');
    item.className = 'dispatch-item';
    const name = names[Math.floor(Math.random() * names.length)];
    const route = routes[Math.floor(Math.random() * routes.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    item.innerHTML = '<div class="dispatch-avatar">' + type.charAt(0).toUpperCase() + '</div>' +
      '<div class="dispatch-info"><div class="dispatch-name">' + name + '</div><div class="dispatch-route">' + route + '</div></div>' +
      '<span class="dispatch-status ' + status + '">' + status + '</span>';

    list.insertBefore(item, list.firstChild);
    if (list.children.length > 10) list.removeChild(list.lastChild);
  }, 4000);
})();
