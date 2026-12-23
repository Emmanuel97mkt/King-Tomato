{
const app = document.getElementById("app"), N = window.NIVEL1, B = window.BASE ?? "/assets/academia/", $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const TOM = `<img src="${B}tomate.webp" alt="" width="360" height="389">`, TOTAL = N.reduce((a, l) => a + l.m, 0), MIN = [10, 20, 40, 60], NIV = window.NIVELES, num = n => String(n).padStart(3, "0");
const R = {
  empleado: { n: "Empleado", d: "Haz mejor tu trabajo y que se note", m: ["Terminar más rápido mis pendientes", "Entregar reportes y presentaciones impecables", "Crecer o buscar un mejor puesto"] },
  negocio: { n: "Negocio propio", d: "Vende más y ordena tu operación", m: ["Vender más", "Ahorrar horas de administración", "Dar una imagen más profesional"] },
  independiente: { n: "Profesionista independiente", d: "Consigue clientes y entrega con otro nivel", m: ["Conseguir más clientes", "Cotizar y entregar más rápido", "Dar una imagen más profesional"] }
};
const DOM = window.DEMO ? "https://kingtomato.com.mx" : "";
const nuevo = { ruta: "empleado", meta: 0, minutos: 20, nombre: "", correo: "", whatsapp: "", codigo: "" };
let yo = null, paso = 0, cara = null, vistas = new Set(), correoPend = "", espera = false, tab = "empleado";

async function api(que, datos) {
  if (window.DEMO) return window.DEMO(que, datos);
  const r = await fetch("/api/academia/" + que, datos ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) } : {});
  const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(j.error || "Intenta de nuevo en un momento."); e.code = r.status; throw e; } return j;
}
const ir = h => { if (location.hash === "#" + h) ruta(); else location.hash = h; };
const pinta = (h, foco = true) => { app.innerHTML = h; scrollTo(0, 0); const t = $("h1"); if (foco && t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } };
const error = e => { const b = $(".er"); if (b) { b.textContent = e.message; b.scrollIntoView({ block: "center" }); } };
const nav = (der = "") => `<nav class="w b"><a class="lg" href="#inicio" aria-label="Inicio de la Academia">${TOM}</a><div class="r">${der}</div></nav>`;
const RIT = { 10: "Un proyecto cada 2 sesiones", 20: "Un proyecto por sesión", 40: "Dos proyectos por sesión", 60: "Tres proyectos por sesión" };
// Videos de Emmanuel: mientras no exista el archivo, solo la versión de prueba enseña el lugar que ocupan
const VID = window.VIDEOS, hay = i => !!VID[i] && (!!VID[i].v || !!window.DEMO);
const clase = i => VID[i].v ? `<video class="cv" src="${esc(VID[i].v)}" controls playsinline preload="metadata"></video>` : `<div class="cv ph">${TOM}<p>Aquí vas tú, Emmanuel</p><span class="b">${VID[i].t}, ${VID[i].s} segundos</span></div>`;
const capsula = m => `<span class="cap" style="--p:${MIN.indexOf(m) / 3}"><span class="fl"></span>${TOM}<input type="range" min="0" max="3" step="1" value="${MIN.indexOf(m)}" aria-label="Minutos de estudio al día" aria-valuetext="${m} minutos"></span>`;
const marcas = () => `<div class="tk b">${MIN.map(m => `<span>${m} min</span>`).join("")}</div>`;
function mueve(f) { const i = $(".cap input"); i.addEventListener("input", () => { nuevo.minutos = MIN[i.value]; i.parentElement.style.setProperty("--p", i.value / 3); i.setAttribute("aria-valuetext", nuevo.minutos + " minutos"); f(); }); }
const diploma = (nom, hecho) => `<div class="di${hecho ? "" : " bl"}">${TOM}<div class="nm">${esc(nom)}</div><p class="de">Completó thinKING con IA: 12 proyectos propios, de su primera instrucción a dirigir un proyecto completo de trabajo.</p><div class="b"><span>King Tomato Academia</span><span>${hecho || "12 proyectos"}</span></div></div>`;

function inicio() {
  const cta = yo ? ["#camino", "Seguir mi curso"] : ["#registro", "Empezar gratis"];
  const lista = () => NIV.map((nv, v) => `<li class="nv"><h3>${nv}</h3><ol>${N.slice(v * 4, v * 4 + 4).map((l, k) => `<li style="--n:${v * 4 + k}"><span class="b">${num(v * 4 + k + 1)}</span>${l.g[tab]}</li>`).join("")}</ol></li>`).join("");
  const CV = [["original", "Original", "Así salió de la cámara, con la luz de frente y los edificios oscuros."], ["color", "Color", "“Aclara las sombras, da vida a los verdes y conserva el cielo natural.”"], ["subtitulos", "Subtítulos", "“Pon subtítulos amarillos con contorno negro, máximo dos palabras a la vez.”"], ["vertical", "Vertical", "“Dame la versión 9:16 para historias, con los subtítulos en zona segura.”"]];
  const mx = n => "$" + Math.round(n).toLocaleString("es-MX");
  const V = [["Ene", 48200], ["Feb", 51900], ["Mar", 47300], ["Abr", 58600], ["May", 63100], ["Jun", 71400]], tot = V.reduce((a, v) => a + v[1], 0), cre = Math.round((V[5][1] / V[0][1] - 1) * 100);
  const Q = [["Menú de 3 tiempos", 60, 280], ["Meseros", 3, 850], ["Mobiliario", 1, 4500]], sub = Q.reduce((a, x) => a + x[1] * x[2], 0);
  pinta(`<header class="he">${nav(yo ? `<a href="#camino">Mi curso</a>` : `<a href="#entrar">Entrar</a>`)}
  <div class="cu w"><h1><span>thinKING</span>${capsula(nuevo.minutos)}<span class="n2">con <span style="color:var(--teal)">IA</span></span></h1></div>
  <div class="w"><div class="ab"><p>Aprende a usarla en tu trabajo: reportes, propuestas, presentaciones, fotos y video. 12 proyectos reales, a tu ritmo. Gratis.</p><div class="fe" aria-live="polite"><span class="b">Tú eliges: <span id="mi"></span></span><b id="fe"></b></div><a class="bt" href="${cta[0]}">${cta[1]}</a></div></div></header>
  <section class="k1"><div class="fz" id="fz">${["original", "quitar", "agregar", "vertical"].map((k, n) => `<img src="${B}sala-${k}.webp" data-k="${k}" class="${n ? "" : "on"}" alt="${["Sala original", "La misma sala, sin cuadros ni objetos", "La misma sala al atardecer, con un perro y un olivo", "La misma sala en formato vertical"][n]}">`).join("")}</div>
  <div class="w kx"><h2>Una foto. Las versiones que necesites.</h2><div><div class="tb b" role="group" aria-label="Versiones de la foto">${[["original", "Original"], ["quitar", "Quitar"], ["agregar", "Agregar"], ["vertical", "Vertical"]].map(([k, t], n) => `<button data-f="${k}" aria-pressed="${!n}">${t}</button>`).join("")}</div><p class="pq" id="pq" aria-live="polite"></p></div></div></section>
  <section class="k2"><div class="w"><div class="kh"><h2>De una tabla a un reporte ejecutivo</h2><p>Subes tus datos y pides la conclusión, las gráficas y qué hacer después.</p></div>
  <div class="ad"><div class="cr2"><span class="b">Lo que tienes</span><pre>${V.map(v => v[0].toLowerCase() + "   " + v[1]).join("\n")}</pre></div>
  <div class="rp2"><span class="b">Lo que entregas</span><h3>Junio vendió ${cre}% más que enero</h3><div class="bars" role="img" aria-label="Ventas por mes: ${V.map(v => v[0] + " " + mx(v[1])).join(", ")}">${V.map((v, n) => `<div><span>${mx(v[1] / 1000)}k</span><i style="height:calc((100% - 66px)*${(v[1] / 71400).toFixed(3)})"${n === 5 ? ' class="on"' : ""}></i><span>${v[0]}</span></div>`).join("")}</div><div class="kp"><div><b>${mx(tot)}</b><span>en 6 meses</span></div><div><b>${mx(tot / 6)}</b><span>promedio mensual</span></div></div><p><b>Qué sigue:</b> marzo fue el único mes a la baja. Revisa qué cambió en abril y repítelo.</p></div></div></div></section>
  <section class="k3"><div class="w"><div class="kh"><h2>De una nota de voz a una cotización</h2><p>Tú pones los precios y el criterio. La IA ordena, calcula y presenta.</p></div>
  <div class="ad"><div class="cr2"><span class="b">Lo que dictas</span><p class="vz">“Es una comida para 60 personas, a 280 el menú de tres tiempos. Van 3 meseros de 850 cada uno y el mobiliario sale en 4,500. Más IVA. Que quede bien presentada.”</p></div>
  <div class="ct2"><div class="tp"><h3>Comida para 60 personas</h3><span class="b">Cotización 014</span></div><table><thead><tr><th>Concepto</th><th>Cant.</th><th>Importe</th></tr></thead><tbody>${Q.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td>${mx(x[1] * x[2])}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="2">Subtotal</td><td>${mx(sub)}</td></tr><tr><td colspan="2">IVA 16%</td><td>${mx(sub * .16)}</td></tr><tr class="tt"><td colspan="2">Total</td><td>${mx(sub * 1.16)}</td></tr></tfoot></table><p>Vigencia de 15 días. Aparta tu fecha con 50% de anticipo.</p></div></div><p class="nt">Los casos de reporte y cotización usan datos de ejemplo.</p></div></section>
  <section class="k4"><div class="w kh"><h2>Una toma. Un video listo para compartir.</h2><p>Grabado con dron en Guadalajara. El color, los subtítulos y el formato se pidieron por escrito.</p></div>
  <div class="vz4" id="vz">${CV.map(([k, t], n) => `<video data-k="${k}" class="${n ? "" : "on"}" muted loop playsinline preload="none"${n ? "" : ` poster="${B}video-original.webp"`} aria-label="Toma aérea de Guadalajara, versión ${t.toLowerCase()}"></video>`).join("")}</div>
  <div class="w kx"><div class="tb b" role="group" aria-label="Versiones del video">${CV.map(([k, t], n) => `<button data-v="${k}" aria-pressed="${!n}">${t}</button>`).join("")}</div><p class="pq" id="pv" aria-live="polite"></p></div></section>
  <section class="rs"><div class="tx"><h2>12 proyectos para tu <span class="i">trabajo</span></h2><div class="tb b" role="group" aria-label="Elige un camino">${Object.entries(R).map(([k, r]) => `<button data-t="${k}" aria-pressed="${k === tab}">${r.n}</button>`).join("")}</div><ul id="li" class="nvs">${lista()}</ul></div></section>
  <section class="em"><div class="tx"><h2>Lo enseña quien lo usa para trabajar</h2><p>King Tomato hace campañas, fotos y videos para marcas reales, con IA en el proceso y criterio humano en cada decisión. Emmanuel Moreno abre y cierra cada nivel en video contigo.</p></div><video id="rl" src="${B}reel.mp4" poster="${B}reel.webp" muted loop playsinline preload="none" aria-label="Trabajos de King Tomato para distintas marcas"></video></section>
  <section class="ce"><div class="w g"><div><h2>Tu nombre va aquí</h2><p class="t">Termina los 12 proyectos, gana tu corona y llévate tu reconocimiento y un portafolio para enseñar.</p><a class="bt m" href="${cta[0]}">${cta[1]}</a></div>${diploma("Tu nombre", "")}</div><div class="gi" aria-hidden="true">KING TOMATO</div><div class="w pi"><span>© 2026 King Tomato Marketing, Guadalajara</span><a href="${DOM}/aviso-de-privacidad">Aviso de privacidad</a></div></section>`, false);
  const f = () => { $("#mi").textContent = nuevo.minutos + " minutos al día"; $("#fe").textContent = RIT[nuevo.minutos]; }; f(); mueve(f);
  const PQ = { original: "Esta es la foto original. Toca las otras opciones para ver qué hizo la IA y cómo se lo pedimos.", quitar: "“Quita los cuadros, los cojines y todo lo que está sobre la mesa. Conserva la sala igual.”", agregar: "“Agrega un golden retriever en el tapete, un olivo junto a la cortina y luz de atardecer. Cambia los cojines naranjas a verde.”", vertical: "“Extiende la foto a formato vertical 9:16 para historias. Continúa la pared, el techo y el piso.”" };
  const foto = k => { $("#pq").textContent = PQ[k]; $$("[data-f]").forEach(x => x.setAttribute("aria-pressed", x.dataset.f === k)); $$("#fz img").forEach(x => x.classList.toggle("on", x.dataset.k === k)); }; foto("original");
  $$("[data-f]").forEach(b => b.addEventListener("click", () => foto(b.dataset.f)));
  const toma = k => { $("#pv").textContent = CV.find(c => c[0] === k)[2]; $$("[data-v]").forEach(x => x.setAttribute("aria-pressed", x.dataset.v === k)); const de = $("#vz .on"), a = $(`#vz [data-k=${k}]`); if (!a.getAttribute("src")) a.src = `${B}video-${k}.mp4`; const pon = () => { if (a.dataset.k !== $("[data-v][aria-pressed=true]")?.dataset.v) return; $$("#vz video").forEach(x => { x.classList.toggle("on", x === a); if (x !== a) x.pause(); }); }; if (a === de) return; if (de.currentTime && a.readyState) a.currentTime = de.currentTime; a.play().then(pon, pon); };
  $("#pv").textContent = CV[0][2]; $$("[data-v]").forEach(b => b.addEventListener("click", () => toma(b.dataset.v)));
  // Los videos se cargan y corren solo cuando están a la vista
  const ver = new IntersectionObserver(es => es.forEach(({ target: t, isIntersecting: v }) => { const x = t.id === "vz" ? t.querySelector(".on") : t; if (!v) return t.id === "vz" ? t.querySelectorAll("video").forEach(y => y.pause()) : x.pause(); if (!x.getAttribute("src")) x.src = `${B}video-${x.dataset.k}.mp4`; if (!matchMedia("(prefers-reduced-motion:reduce)").matches) x.play().catch(() => {}); }), { rootMargin: "200px 0px" }); ver.observe($("#vz")); ver.observe($("#rl"));
  $$("[data-t]").forEach(b => b.addEventListener("click", () => { tab = nuevo.ruta = b.dataset.t; $$("[data-t]").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#li").innerHTML = lista(); }));
}

// Registro en 4 pantallas. Con "ajusta" cambia el plan de quien ya tiene cuenta.
function registro(p = 1, ajusta = false) {
  const d = nuevo, r = R[d.ruta], fin = ajusta ? 3 : 4;
  const c = [, () => `<h1>¿Cómo trabajas hoy?</h1><div class="fl3">${Object.entries(R).map(([k, x]) => `<label><input type="radio" name="ruta" value="${k}"${k === d.ruta ? " checked" : ""}><img src="${B}${k}.webp" alt=""><span>${x.n}<small>${x.d}</small></span></label>`).join("")}</div>`,
    () => `<h1>¿Qué quieres lograr primero?</h1><div class="me">${r.m.map((m, i) => `<label><input type="radio" name="meta" value="${i}"${i === d.meta ? " checked" : ""}>${m}${TOM}</label>`).join("")}</div>`,
    () => `<h1>¿Cuánto tiempo te quieres dar al día?</h1><div class="mi">${capsula(d.minutos)}${marcas()}<p class="fe" id="fe" aria-live="polite"></p></div>`,
    () => `<h1>¿A dónde te mando tu acceso?</h1><div class="da"><div class="f"><label for="nombre">Tu nombre</label><input id="nombre" autocomplete="given-name" maxlength="60" value="${esc(d.nombre)}"></div><div class="f"><label for="correo">Tu correo</label><input id="correo" type="email" inputmode="email" autocomplete="email" autocapitalize="none" maxlength="120" value="${esc(d.correo)}"></div><div class="f"><label for="whatsapp">WhatsApp (opcional)</label><input id="whatsapp" type="tel" autocomplete="tel-national" maxlength="20" value="${esc(d.whatsapp)}"></div><div class="f"><label for="codigo">Código de invitación (si tienes)</label><input id="codigo" autocapitalize="none" autocomplete="off" maxlength="40" value="${esc(d.codigo)}"></div></div><div style="margin-top:34px"><label class="ck"><input type="checkbox" id="acepta"><span>Leí y acepto el <a href="${DOM}/aviso-de-privacidad" target="_blank" rel="noopener">aviso de privacidad</a>.</span></label><label class="ck"><input type="checkbox" id="avisos"><span>Quiero recibir recordatorios del curso.</span></label></div>`][p]();
  pinta(`<div class="rg">${nav(ajusta ? `<a href="#camino">Volver</a>` : `<a href="#entrar">Ya tengo cuenta</a>`)}<form novalidate>${c}<div class="er" role="alert" style="margin-top:26px"></div><div class="ac"><button class="bt">${p < fin ? "Seguir" : ajusta ? "Guardar mi plan" : "Crear mi cuenta"}</button>${p > 1 ? `<button type="button" class="lk" data-a="at">Regresar</button>` : ""}<span class="b ps3">${p} de ${fin}</span></div></form></div>`);
  $$("[name=ruta]").forEach(i => i.addEventListener("change", () => { if (d.ruta !== i.value) d.meta = 0; d.ruta = tab = i.value; })); $$("[name=meta]").forEach(i => i.addEventListener("change", () => { d.meta = +i.value; }));
  if (p === 3) { const f = () => { const res = ajusta ? resta() : TOTAL; $("#fe").textContent = `${d.minutos} minutos al día. ${res ? RIT[d.minutos] + ", a tu ritmo y sin fecha límite." : "Mantienes viva tu práctica."} Lo cambias cuando quieras.`; }; f(); mueve(f); }
  const guarda = () => ["nombre", "correo", "whatsapp", "codigo"].forEach(k => { const i = $("#" + k); if (i) d[k] = i.value.trim(); });
  $("[data-a=at]")?.addEventListener("click", () => { guarda(); registro(p - 1, ajusta); });
  $("form").addEventListener("submit", async e => {
    e.preventDefault(); if (p < fin) return registro(p + 1, ajusta); const b = $(".ac .bt"); b.disabled = true;
    try {
      if (ajusta) { yo = await api("plan", { ruta: d.ruta, meta: d.meta, minutos: d.minutos }); return ir("camino"); }
      guarda(); const x = await api("registro", { ...d, acepta: $("#acepta").checked, avisos: $("#avisos").checked }); correoPend = d.correo; espera = x.espera; ir("correo");
    } catch (x) { error(x); b.disabled = false; }
  });
}
const una = h => pinta(`<div class="rg">${nav()}<div class="un">${h}</div></div>`);
function entrar(aviso = "") {
  una(`<form novalidate><h1>Qué gusto verte</h1><p class="sb">Escribe tu correo y te mando un botón para entrar. Así te olvidas de contraseñas.</p><div class="da"><div class="f"><label for="correo">Tu correo</label><input id="correo" type="email" inputmode="email" autocomplete="email" autocapitalize="none"></div></div><div class="er" role="alert" style="margin-top:26px">${esc(aviso)}</div><div class="ac"><button class="bt">Mandarme el botón</button><a class="lk" href="#registro">Es mi primera vez</a></div></form>`);
  $("form").addEventListener("submit", async e => { e.preventDefault(); const c = $("#correo").value.trim(); if (!/.+@.+\..+/.test(c)) return error(new Error("Revisa tu correo, parece que le falta algo.")); $(".bt").disabled = true; try { await api("entrar", { correo: c }); correoPend = c; espera = false; ir("correo"); } catch (x) { error(x); $(".bt").disabled = false; } });
}
function correo() {
  una(espera ? `<h1>Tu lugar está apartado</h1><p class="sb">Abrimos en grupos pequeños para acompañar bien a cada persona. Te escribimos a ${esc(correoPend)} en cuanto se abra el tuyo.</p><div class="ac"><a class="bt" href="#inicio">Listo</a></div>`
    : `<h1>Revisa tu correo</h1><p class="sb">Si tu cuenta está activa, en un minuto llega tu botón a ${esc(correoPend || "tu correo")}. Échale un ojo también a la carpeta de spam.</p><div class="ac">${window.DEMO ? `<button class="bt" data-a="demo">Simular el botón del correo</button>` : ""}<a class="lk" href="#entrar">Pedir otro</a></div>`);
  $("[data-a=demo]")?.addEventListener("click", () => ir("entrar=demo"));
}
// El acceso se usa hasta tocar el botón, así los antivirus del correo no lo gastan
function puerta(t) {
  una(`<h1>Todo listo</h1><p class="sb">Este dispositivo te va a recordar por 90 días.</p><div class="er" role="alert"></div><div class="ac"><button class="bt">Entrar a mi curso</button></div>`);
  $(".bt").addEventListener("click", async () => { $(".bt").disabled = true; try { await api("canje", { t }); yo = await api("yo"); history.replaceState(null, "", "#camino"); ruta(); } catch (x) { entrar(x.message); } });
}

const sigue = () => N.findIndex((_, i) => !yo.hechas.includes(i + 1)) + 1, suma = a => a.reduce((t, n) => t + N[n - 1].m, 0), resta = () => TOTAL - suma(yo.hechas);
const baja = s => s[0].toLowerCase() + s.slice(1);
function camino() {
  const s = sigue(), h = new Date().getHours(), sal = h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches", nom = yo.nombre.split(" ")[0], van = suma(yo.hoy), cum = van >= yo.minutos, l = N[(s || 12) - 1];
  const fv = i => { if (!hay(i)) return ""; const ab = yo.hechas.length >= i * 4, c = `<span class="b">Video</span><span class="t">${VID[i].t}</span><span class="r">${VID[i].d}</span><span class="x"><span class="b">${VID[i].s} seg</span></span>`; return `<li class="fv ${ab ? "" : "no"}">${ab ? `<button data-w="${i}">${c}</button>` : `<div>${c}</div>`}</li>`; };
  pinta(`<div class="po">${nav(`${yo.admin ? `<a href="#panel">Panel</a>` : ""}<a href="#plan">Mi plan</a>`)}<div class="w"><h1>${sal}, ${esc(nom)}</h1><p class="su">Tu meta: <b>${baja(R[yo.ruta].m[yo.meta])}</b>.${s ? " Avanza a tu ritmo, tu lugar se queda guardado." : ""}</p>
  <div class="md"><span class="b">${cum ? "Meta de hoy cumplida" : "Tu meta de hoy"}</span><span class="b">${van} de ${yo.minutos} min</span><span class="cap" style="--p:${Math.min(1, van / yo.minutos)}" role="img" aria-label="Llevas ${van} de ${yo.minutos} minutos hoy"><span class="fl"></span>${TOM}</span></div></div></div>
  <section class="sg"><img src="${B}${yo.ruta}.webp" alt=""><div class="w"><div><span class="b">${s ? `${NIV[(s - 1) / 4 | 0]}, proyecto ${s} de 12, ${l.m} minutos` : "12 proyectos completos"}</span><h2>${s ? l.t : "Esa corona es tuya"}</h2><p class="g">${s ? `Vas a crear: ${baja(l.g[yo.ruta])}.` : "Repasa cualquier lección cuando quieras."}</p></div>${s ? `<a class="bt m" href="#${!yo.hechas.length && hay(0) ? "video-0" : "leccion-" + s}">${yo.hechas.length ? "Seguir" : "Empezar"}</a>` : ""}</div></section>
  <div class="w"><div class="nu"><div><b>${yo.hechas.length}</b><span>${yo.hechas.length === 1 ? "proyecto creado" : "proyectos creados"}</span></div><div><b>${yo.racha}</b><span>${yo.racha === 1 ? "día seguido" : "días seguidos"}</span></div><div><b>${suma(yo.hechas)}</b><span>minutos invertidos en ti</span></div></div>
  <section class="ls"><h2>Tus 12 proyectos</h2><ol>${N.map((x, i) => { const n = i + 1, cab = i % 4 ? "" : `${i ? "" : fv(0)}<li class="nh"><h3>${NIV[i / 4]}</h3></li>`, ok = yo.hechas.includes(n), ya = n === s, c = `<span class="b">${num(n)}</span><span class="t">${x.g[yo.ruta]}</span><span class="r">${ok ? "Hecho. " : ""}${x.t}</span><span class="x">${ok ? TOM : `<span class="b">${x.m} min</span>`}</span>`; return cab + `<li class="${ok ? "ok" : ya ? "ya" : "no"}">${ok || ya ? `<button data-l="${n}">${c}</button>` : `<div>${c}</div>`}</li>${n % 4 ? "" : fv(n / 4)}`; }).join("")}</ol></section>
  <section class="dp"><div class="g"><div><h2>${s ? "Este lleva tu nombre" : "Lo lograste"}</h2><p class="su">${s ? `Te ${12 - yo.hechas.length === 1 ? "falta 1 proyecto" : `faltan ${12 - yo.hechas.length} proyectos`} para ganarlo.` : "Compártelo, te lo ganaste."}</p>${s || window.DEMO ? "" : `<button class="bt m" data-a="img" style="margin-top:28px">Guardar imagen</button>`}</div>${diploma(yo.nombre, s ? "" : String(new Date().getFullYear()))}</div></section>
  <div class="cta"><a class="lk" href="#plan">Cambiar mi plan</a><button class="lk" data-a="salir">Salir</button><button class="lk" data-a="borrar">Borrar mi cuenta</button><div class="er" role="alert" style="width:100%"></div></div></div>`);
  $$("[data-l]").forEach(b => b.addEventListener("click", () => ir("leccion-" + b.dataset.l)));
  $$("[data-w]").forEach(b => b.addEventListener("click", () => ir("video-" + b.dataset.w)));
  $("[data-a=salir]").addEventListener("click", async () => { try { await api("salir", {}); yo = null; ir("inicio"); } catch (x) { error(x); } });
  $("[data-a=borrar]").addEventListener("click", async e => { if (!e.target.dataset.si) { e.target.dataset.si = 1; e.target.textContent = "Toca otra vez para borrar tu cuenta y tu avance"; return; } try { await api("borrar", { confirmo: true }); yo = null; ir("inicio"); } catch (x) { error(x); } });
  $("[data-a=img]")?.addEventListener("click", imagen);
}
async function imagen() {
  const c = document.createElement("canvas"), x = c.getContext("2d"), t = $(".di img"); c.width = 1080; c.height = 1350; await document.fonts.ready;
  x.fillStyle = "#F0EDE3"; x.fillRect(0, 0, 1080, 1350); x.drawImage(t, 90, 90, 190, 205); x.fillStyle = "#0b0b0b"; let z = 150; do x.font = `500 ${z -= 4}px "Inter Tight",sans-serif`; while (x.measureText(yo.nombre).width > 900 && z > 40); x.fillText(yo.nombre, 90, 960);
  x.font = '400 34px "Inter Tight",sans-serif'; ["Completó thinKING con IA: 12 proyectos propios, de su", "primera instrucción a dirigir un proyecto completo de trabajo."].forEach((l, i) => x.fillText(l, 90, 1040 + i * 50)); x.fillRect(90, 1180, 900, 4); x.font = '44px "Bebas Neue",sans-serif'; x.fillText("KING TOMATO ACADEMIA", 90, 1250); x.textAlign = "right"; x.fillText(String(new Date().getFullYear()), 990, 1250);
  c.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "Reconocimiento King Tomato.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
}

function leccion(n) {
  const l = N[n - 1]; if (!l || (n !== sigue() && !yo.hechas.includes(n))) return ir("camino");
  const ps = [...(l.r.length ? ["r"] : []), "e", "p", "c", "f"], k = ps[paso], ult = paso === ps.length - 1;
  const [et, ti, cu] = { r: () => ["Recuerda", "Intenta contestar primero", l.r.map(([q, a], i) => `<div class="re"><p>${q}</p>${vistas.has(i) ? `<div class="rp">${a}</div>` : `<button class="bt o" data-r="${i}">Ver la respuesta</button>`}</div>`).join("")],
    e: () => [NIV[(n - 1) / 4 | 0] + ", " + n + " de 12", l.t, `${l.v ? `<iframe class="vd" src="${esc(l.v)}" title="Video de la lección" allow="fullscreen; encrypted-media" loading="lazy"></iframe>` : ""}<ul class="pt">${l.e.map(x => `<li>${x}</li>`).join("")}</ul>`],
    p: () => ["Hazlo tú", l.g[yo.ruta], `<div class="pm"><div id="pm">${esc(l.p[yo.ruta]).replace(/\[[^\]]+\]/g, "<mark>$&</mark>")}</div><button class="bt m" data-a="copia">Copiar</button></div>${l.d ? `<details class="pb"><summary>¿Sin datos a la mano? Usa estos</summary><pre class="dt">${esc(l.d)}</pre><button class="bt o" data-a="datos">Copiar datos</button></details>` : ""}<div class="ia"><a class="bt o" target="_blank" rel="noopener" href="https://chatgpt.com">ChatGPT</a><a class="bt o" target="_blank" rel="noopener" href="https://gemini.google.com">Gemini</a><a class="bt o" target="_blank" rel="noopener" href="https://claude.ai">Claude</a></div><details class="pb"><summary>¿Te salió algo distinto?</summary><p>${l.b}</p></details>`],
    c: () => ["Un minuto para tu mente", l.c[0], `<p class="gr">${l.c[1]}</p>`],
    f: () => ["Última pregunta", "¿Cómo se te hizo?", `<div class="cr">${["Me costó", "Bien", "Fácil"].map((t, i) => `<button data-c="${i + 1}" aria-pressed="${cara === i + 1}">${t}${TOM}</button>`).join("")}</div>`] }[k]();
  pinta(`<div class="le"><div class="w ba"><button class="x" aria-label="Volver a mi curso">✕</button><span class="cap c" style="--p:${paso / (ps.length - 1)}" role="img" aria-label="Paso ${paso + 1} de ${ps.length}"><span class="fl"></span>${TOM}</span></div><div class="w ps"><div><span class="b">${et}</span><h1>${ti}</h1></div><div>${cu}</div></div><div class="pa"><div class="w"><div class="er" role="alert"></div>${paso ? `<button class="lk" data-a="at">Regresar</button>` : ""}<button class="bt" data-a="ok">${ult ? "Terminar" : k === "p" ? "Ya lo tengo" : "Seguir"}</button></div></div></div>`);
  $(".x").addEventListener("click", () => ir("camino"));
  $$("[data-r]").forEach(b => b.addEventListener("click", () => { const y = scrollY; vistas.add(+b.dataset.r); leccion(n); scrollTo(0, y); }));
  $$("[data-c]").forEach(b => b.addEventListener("click", () => { cara = +b.dataset.c; $$("[data-c]").forEach(x => x.setAttribute("aria-pressed", x === b)); }));
  $("[data-a=at]")?.addEventListener("click", () => { paso--; leccion(n); });
  $("[data-a=copia]")?.addEventListener("click", async e => { try { await navigator.clipboard.writeText(l.p[yo.ruta]); e.target.textContent = "Copiado. Abre tu IA y pégalo"; } catch (x) { getSelection().selectAllChildren($("#pm")); e.target.textContent = "Texto seleccionado, cópialo"; } });
  $("[data-a=datos]")?.addEventListener("click", async e => { try { await navigator.clipboard.writeText(l.d); e.target.textContent = "Copiados"; } catch (x) { getSelection().selectAllChildren($(".dt")); } });
  $("[data-a=ok]").addEventListener("click", async e => { if (!ult) { paso++; return leccion(n); } e.target.disabled = true; try { yo = await api("hecho", { leccion: n, cara }); logro(n); } catch (x) { error(x); e.target.disabled = false; } });
}
function video(i) {
  if (!hay(i) || yo.hechas.length < i * 4) return ir("camino"); const s = sigue(), n = i * 4 + 1, sig = i < 3;
  pinta(`<div class="fi vi">${nav(`<a href="#camino">Mi curso</a>`)}<div class="w g"><div class="mc">${clase(i)}</div><div><span class="b">${VID[i].t}</span><h1>${VID[i].d}</h1><div class="ac" style="margin:0"><a class="bt m" href="#${sig && (n === s || yo.hechas.includes(n)) ? "leccion-" + n : "camino"}">${sig ? `Empezar ${NIV[i]}` : "Ver mi reconocimiento"}</a></div></div></div></div>`);
}
function logro(n) {
  const s = sigue(), van = suma(yo.hoy), f = yo.minutos - van;
  pinta(`<div class="fi"><div class="w g"><div><span class="b">${n === 12 ? "12 proyectos completos" : n % 4 ? "Ya es tuyo" : `Nivel ${NIV[n / 4 - 1]} completo`}</span><h1>${n === 12 ? "Esa corona es tuya" : N[n - 1].g[yo.ruta]}</h1><p class="gr">${!s ? "Pasaste de pedir a dirigir. Tu portafolio ya tiene 12 proyectos." : f > 0 ? `Llevas ${van} de ${yo.minutos} minutos hoy. El que sigue toma ${N[s - 1].m}.` : `Meta de hoy cumplida.${yo.racha > 1 ? ` Llevas ${yo.racha} días seguidos.` : " Tu racha ya empezó."}`}</p><div class="ac" style="margin:0">${s && f > 0 ? `<button class="bt m" data-h="leccion-${s}">Siguiente proyecto</button><button class="lk" data-h="camino">Por hoy está bien</button>` : `<button class="bt m" data-h="camino">Ver mi avance</button>${s ? `<button class="lk" data-h="leccion-${s}">Quiero seguir</button>` : ""}`}</div></div><div class="bl2">${TOM}</div></div></div>`);
  if (n % 4 === 0 && hay(n / 4)) $(".fi .ac").innerHTML = `<button class="bt m" data-h="video-${n / 4}">Ver el cierre de nivel</button><button class="lk" data-h="camino">Ver mi avance</button>`;
  $$("[data-h]").forEach(b => b.addEventListener("click", () => ir(b.dataset.h)));
}

async function panel() {
  let p; try { p = await api("panel"); } catch (x) { return ir(yo ? "camino" : "entrar"); }
  const A = p.alumnos, act = A.filter(a => a.estado === "activo"), f = p.caras.filter(c => c[1]), hace = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
  pinta(`${nav(`<a href="#camino">Mi curso</a>`)}<div class="w pl"><h1>Tus alumnos</h1><div class="nu"><div><b>${act.length}</b><span>con acceso</span></div><div><b>${A.length - act.length}</b><span>en lista de espera</span></div><div><b>${act.filter(a => a.ultima >= hace).length}</b><span>estudiaron esta semana</span></div><div><b>${f.length ? Math.round(f.filter(c => c[1] > 1).length / f.length * 100) + "%" : "0"}</b><span>de lecciones salieron bien o fácil</span></div></div>
  <div class="er" role="alert" style="margin:20px 0"></div><ul class="al">${A.map(a => `<li><div><b>${esc(a.nombre)}</b><small>${esc(a.correo)}${a.whatsapp ? ", " + esc(a.whatsapp) : ""}</small></div><span class="z">${esc(R[a.ruta]?.m[a.meta] || "")}<br><small>${esc(a.minutos)} min al día</small></span><span class="z">${a.hechas} de 12 proyectos${a.ultima ? `<br><small>Última: ${new Date(a.ultima + "T12:00").toLocaleDateString("es-MX", { day: "numeric", month: "short" })}</small>` : ""}</span>${a.estado === "espera" ? `<button class="bt" data-id="${a.id}">Dar acceso</button>` : `<span>${a.racha ? a.racha + (a.racha === 1 ? " día" : " días") + " de racha" : ""}</span>`}</li>`).join("") || "<li>Aquí aparecerán tus alumnos cuando se registren.</li>"}</ul></div>`);
  $$("[data-id]").forEach(b => b.addEventListener("click", async () => { b.disabled = true; try { const r = await api("activar", { id: +b.dataset.id }); await panel(); if (!r.ok) error(new Error("Ya tiene acceso, pero el correo no salió. Pídele que entre con su correo.")); } catch (x) { error(x); b.disabled = false; } }));
}

let ult = null;
async function ruta() {
  const h = location.hash.slice(1), m = /^leccion-(\d+)$/.exec(h), w = /^video-(\d)$/.exec(h), e = /^entrar=(.+)$/.exec(h);
  if (h !== ult) { paso = 0; cara = null; vistas = new Set(); } ult = h;
  if (e) return puerta(e[1]);
  if (["camino", "panel", "plan"].includes(h) || m || w) { try { if (!yo) yo = await api("yo"); } catch (x) { return entrar(x.code === 401 ? "" : x.message); } }
  if (m) leccion(+m[1]); else if (w) video(+w[1]); else if (h === "camino") camino(); else if (h === "panel") panel(); else if (h === "plan") { Object.assign(nuevo, { ruta: yo.ruta, meta: yo.meta, minutos: yo.minutos }); registro(1, true); }
  else if (h === "registro") registro(); else if (h === "entrar") entrar(); else if (h === "correo") correo(); else inicio();
}
addEventListener("hashchange", ruta);
(async () => { if (!window.DEMO) try { yo = await api("yo"); } catch (e) {} ruta(); })();
}
