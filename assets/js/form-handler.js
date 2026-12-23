/* ============================================================
   KING TOMATO — form-handler.js
   Envío real de los formularios de contacto (Inicio y Contacto).
   Usa FormSubmit (https://formsubmit.co), sin servidor propio.
   El primer envío manda un correo de activación a CONTACT_EMAIL:
   hay que abrirlo y confirmar una sola vez.
   Si el servicio falla, abre el correo del visitante con el mensaje
   ya escrito, para que ningún contacto se pierda.
   ============================================================ */
(function () {
  'use strict';

  var CONTACT_EMAIL = 'hola@kingtomato.com.mx';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;

  function val(form, selectors) {
    for (var i = 0; i < selectors.length; i++) {
      var el = form.querySelector(selectors[i]);
      if (el && el.value) return el.value.trim();
    }
    return '';
  }

  function setLabel(btn, text) {
    var span = btn.querySelector('span');
    if (span) span.textContent = text; else btn.textContent = text;
  }

  function mailtoFallback(data) {
    var body = 'Nombre: ' + data.nombre + '\nCorreo: ' + data.correo + '\n\n' + data.mensaje;
    window.location.href = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent('Nuevo proyecto desde kingtomato.com.mx') +
      '&body=' + encodeURIComponent(body);
  }

  function attach(form) {
    if (!form || form.dataset.ktBound) return;
    form.dataset.ktBound = '1';
    var btn = form.querySelector('button[type="submit"]');
    var original = btn ? (btn.querySelector('span') ? btn.querySelector('span').textContent : btn.textContent) : '';

    // Campo trampa anti-spam (invisible para personas)
    var honey = document.createElement('input');
    honey.type = 'text'; honey.name = '_honey'; honey.tabIndex = -1;
    honey.setAttribute('autocomplete', 'off'); honey.setAttribute('aria-hidden', 'true');
    honey.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0;';
    form.appendChild(honey);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (honey.value) return; // bot

      var nombre = [val(form, ['[name="nombre"]', '#name']), val(form, ['[name="apellido"]'])].join(' ').trim();
      var data = {
        nombre: nombre,
        correo: val(form, ['[name="correo"]', '[type="email"]']),
        mensaje: val(form, ['[name="mensaje"]', 'textarea'])
      };

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.correo);
      if (!data.nombre || !emailOk || data.mensaje.length < 3) {
        if (btn) { setLabel(btn, !emailOk ? 'REVISA TU CORREO' : 'COMPLETA LOS CAMPOS'); }
        setTimeout(function () { if (btn) setLabel(btn, original); }, 2500);
        var firstEmpty = form.querySelector('input:invalid, textarea:invalid');
        if (firstEmpty) firstEmpty.focus();
        return;
      }

      if (btn) { btn.disabled = true; setLabel(btn, 'ENVIANDO...'); }

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          Nombre: data.nombre,
          Correo: data.correo,
          Mensaje: data.mensaje,
          Pagina: window.location.pathname,
          _replyto: data.correo,
          _subject: 'Nuevo proyecto desde kingtomato.com.mx: ' + data.nombre,
          _template: 'table',
          _captcha: 'false'
        })
      })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || String(res.j.success) === 'false') throw new Error(res.j.message || 'error');
          if (btn) setLabel(btn, '¡MENSAJE ENVIADO!');
          form.reset();
          if (window.gtag) window.gtag('event', 'generate_lead', { form: window.location.pathname });
          if (window.fbq) window.fbq('track', 'Lead');
        })
        .catch(function () {
          if (btn) setLabel(btn, 'ABRIENDO TU CORREO...');
          mailtoFallback(data);
        })
        .finally(function () {
          setTimeout(function () { if (btn) { btn.disabled = false; setLabel(btn, original); } }, 3500);
        });
    });
  }

  function init() {
    attach(document.getElementById('contactForm'));
    attach(document.querySelector('.cp-form'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
