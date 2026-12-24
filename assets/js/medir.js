// Cuenta visitas y toques al WhatsApp para el Panel de Gestión. Sin cookies y sin datos personales.
(function () {
  if (navigator.globalPrivacyControl) return;
  var u = (/[?&]utm_source=([\w-]{1,30})/.exec(location.search) || [])[1] || '';
  function manda(e) { try { fetch('/api/academia/visita', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ p: location.pathname, e: e, r: document.referrer.slice(0, 200), u: u }) }).catch(function () {}); } catch (x) {} }
  manda('visita');
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="wa.me/"],a[href*="whatsapp.com/"]'); if (a) manda('whatsapp'); }, true);
  var ya = false; function abre() { if (!ya && /^#(registro|cupon)/.test(location.hash)) { ya = true; manda('registro'); } }
  addEventListener('hashchange', abre); abre();
})();
