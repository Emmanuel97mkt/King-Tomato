// Academia en el inicio: el tomate rueda con el scroll y el video corre solo a la vista
(function () {
  var s = document.getElementById('academia'); if (!s) return;
  var pill = s.querySelector('.aca-pill'), v = s.querySelector('video'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, espera = false;
  function rueda() { espera = false; var r = pill.getBoundingClientRect(), h = innerHeight, p = (h * 0.92 - r.top) / (h * 0.72); pill.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4)); }
  if (quieto) pill.style.setProperty('--p', 0.6);
  else { addEventListener('scroll', function () { if (!espera) { espera = true; requestAnimationFrame(rueda); } }, { passive: true }); rueda(); }
  new IntersectionObserver(function (e) { if (!e[0].isIntersecting) return v.pause(); if (!v.src) v.src = v.dataset.src; if (!quieto) v.play().catch(function () {}); }, { rootMargin: '200px 0px' }).observe(v);
})();
