{
const app = document.getElementById("app"), N = window.NIVEL1, $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CORONA = `<svg viewBox="0 0 60 48" aria-hidden="true"><path fill="#d9a93a" d="M5 42 1 11l16 11L30 2l13 20 16-11-4 31z"/></svg>`;
const DIB = {
  raices: `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#164c4a" d="M12 48 50 14l38 34v40H12z"/><path fill="#F0EDE3" d="M50 78C22 60 33 42 50 54c17-12 28 6 0 24z"/></svg>`,
  impulso: `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#F0EDE3" d="M16 44h68v44H16z"/><path fill="#94C4B4" d="M10 18h80l6 26a11 11 0 0 1-23 0 11 11 0 0 1-23 0 11 11 0 0 1-23 0 11 11 0 0 1-23 0z"/><path fill="#164c4a" d="M56 58h18v30H56zM26 58h20v16H26z"/></svg>`,
  chispa: `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#164c4a" d="M50 4c4 28 18 42 46 46-28 4-42 18-46 46C46 68 32 54 4 50 32 46 46 32 50 4z"/></svg>`
};
const RUTAS = { raices: ["Raíces", "Hogar y familia", "#94C4B4"], impulso: ["Impulso", "Negocio y ventas", "#164c4a"], chispa: ["Chispa", "Crear y explorar", "#fff"] };
const bola = r => `<span class="bola" style="background:${RUTAS[r][2]}">${DIB[r]}</span>`;
const HORAS = { manana: "Mañana", tarde: "Tarde", noche: "Noche" };
let yo = null, paso = 0, cara = null, vistas = new Set(), correoPend = "", espera = false;

async function api(que, datos) {
  if (window.DEMO) return window.DEMO(que, datos);
  const r = await fetch("/api/academia/" + que, datos ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) } : {});
  const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(j.error || "Intenta de nuevo en un momento."); e.code = r.status; throw e; } return j;
}
const ir = h => { if (location.hash === "#" + h) ruta(); else location.hash = h; };
const pinta = (h, foco = true) => { app.innerHTML = h; scrollTo(0, 0); const t = $("h1"); if (foco && t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } };
const tope = (der = "") => `<header class="top"><a class="marca" href="#inicio"><i></i>Academia</a>${der}</header>`;
const PIE = `<footer class="pie"><div class="w"><span>Un curso de King Tomato Marketing, Guadalajara</span><a href="${window.DEMO ? "https://kingtomato.com.mx" : ""}/aviso-de-privacidad">Aviso de privacidad</a></div></footer>`;

function inicio() {
  pinta(`<div class="w">${tope(yo ? `<a class="lk" href="#camino">Mi curso</a>` : `<a class="lk" href="#entrar">Entrar</a>`)}
  <section class="ini"><div><h1>Aprende a usar la IA desde tu celular</h1><p class="s">Un curso gratis de 10 minutos al día. Empiezas de cero y cada día terminas algo que te sirve.</p>
  <div class="ac"><a class="bt" href="${yo ? "#camino" : "#registro"}">${yo ? "Seguir mi curso" : "Quiero aprender"}</a></div></div>
  <svg class="arte" viewBox="0 0 520 560" role="img" aria-label="Un camino de lecciones que sube hasta una corona"><path d="M90 480C230 520 330 450 250 370S90 270 200 200s230 10 210-100" fill="none" stroke="#164c4a" stroke-width="10" stroke-dasharray="2 26" stroke-linecap="round"/><circle cx="90" cy="480" r="62" fill="#164c4a"/><path d="m62 482 20 20 38-42" fill="none" stroke="#F0EDE3" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="270" cy="402" r="84" fill="#94C4B4"/><path d="M226 372h88a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14h-50l-24 22v-22h-14a14 14 0 0 1-14-14v-34a14 14 0 0 1 14-14z" fill="#164c4a"/><circle cx="246" cy="403" r="6" fill="#F0EDE3"/><circle cx="270" cy="403" r="6" fill="#F0EDE3"/><circle cx="294" cy="403" r="6" fill="#F0EDE3"/><circle cx="170" cy="222" r="70" fill="#fff"/><rect x="154" y="184" width="32" height="50" rx="16" fill="#164c4a"/><path d="M142 218a28 28 0 0 0 56 0M170 246v18" fill="none" stroke="#164c4a" stroke-width="8" stroke-linecap="round"/><circle cx="400" cy="110" r="106" fill="#164c4a"/><path fill="#d9a93a" d="m344 158-8-78 34 28 30-52 30 52 34-28-8 78z"/></svg></section></div>
  <section class="fr"><div class="w"><h2>Tu día de estudio cabe en un café</h2><ol><li><b>Recuerda</b>Dos preguntas rápidas de lo que ya viste.</li><li><b>Practica</b>Un reto real en ChatGPT, Gemini o Claude, con el texto listo para copiar.</li><li><b>Celebra</b>Marcas tu logro y tu camino avanza un círculo.</li></ol></div></section>
  <section class="ru"><div class="w"><h2>Tres caminos, el mismo curso</h2><div class="g">${Object.entries({ raices: "Recetas, mensajes para la familia y pendientes de la casa.", impulso: "Mensajes para clientes, promociones y orden en tu negocio.", chispa: "Ideas, historias y proyectos para quien disfruta crear." }).map(([k, d]) => `<div>${bola(k)}<h3>${RUTAS[k][0]}</h3><p>${d}</p></div>`).join("")}</div><a class="bt" href="${yo ? "#camino" : "#registro"}">${yo ? "Seguir mi curso" : "Elegir mi camino"}</a></div></section>${PIE}`, false);
}

const error = e => { const b = $(".er"); if (b) { b.textContent = e.message; b.scrollIntoView({ block: "center" }); } };
function registro() {
  pinta(`<div class="n">${tope(`<a class="lk" href="#entrar">Ya tengo cuenta</a>`)}<form class="fo" novalidate><h1>Empecemos</h1><p>Toma un minuto. El curso es gratis.</p>
  <fieldset><legend class="ley">¿Para qué quieres usar la IA?</legend><div class="op">${Object.entries(RUTAS).map(([k, r], i) => `<label><input type="radio" name="ruta" value="${k}"${i ? "" : " checked"}>${bola(k)}<span><b>${r[1]}</b><small>Camino ${r[0]}</small></span></label>`).join("")}</div></fieldset>
  <div class="cp"><label for="nombre">Tu nombre</label><input id="nombre" name="nombre" autocomplete="given-name" maxlength="60"></div>
  <div class="cp"><label for="correo">Tu correo</label><input id="correo" name="correo" type="email" inputmode="email" autocomplete="email" autocapitalize="none" maxlength="120"></div>
  <div class="cp"><label for="wa">Tu WhatsApp (opcional)</label><input id="wa" name="whatsapp" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="20"></div>
  <fieldset><legend class="ley">¿A qué hora te acomoda estudiar?</legend><div class="op h">${Object.entries(HORAS).map(([k, t], i) => `<label><input type="radio" name="hora" value="${k}"${i ? "" : " checked"}>${t}</label>`).join("")}</div></fieldset>
  <div class="cp"><label for="codigo">Código de invitación (si tienes uno)</label><input id="codigo" name="codigo" autocapitalize="none" autocomplete="off" maxlength="40"></div>
  <label class="ck"><input type="checkbox" name="acepta"><span>Leí y acepto el <a href="${window.DEMO ? "https://kingtomato.com.mx" : ""}/aviso-de-privacidad" target="_blank" rel="noopener">aviso de privacidad</a>.</span></label>
  <label class="ck"><input type="checkbox" name="avisos"><span>Quiero recibir recordatorios del curso.</span></label>
  <div class="er" role="alert"></div><button class="bt">Crear mi cuenta</button></form></div>`);
  $("form").addEventListener("submit", async e => {
    e.preventDefault(); const f = new FormData(e.target), d = Object.fromEntries(f); d.acepta = f.has("acepta"); d.avisos = f.has("avisos"); const b = $(".bt"); b.disabled = true;
    try { const r = await api("registro", d); correoPend = d.correo; espera = r.espera; ir("correo"); } catch (x) { error(x); b.disabled = false; }
  });
}
function entrar(aviso = "") {
  pinta(`<div class="n">${tope()}<form class="fo" novalidate><h1>Qué gusto verte</h1><p>Escribe tu correo y te mando un botón para entrar. Aquí no se usan contraseñas.</p><div class="cp"><label for="correo">Tu correo</label><input id="correo" name="correo" type="email" inputmode="email" autocomplete="email" autocapitalize="none"></div><div class="er" role="alert">${esc(aviso)}</div><button class="bt">Mandarme el botón</button><a class="lk" style="display:inline-block" href="#registro">Es mi primera vez</a></form></div>`);
  $("form").addEventListener("submit", async e => { e.preventDefault(); const c = $("#correo").value; if (!/.+@.+\..+/.test(c)) return error(new Error("Revisa tu correo, parece que le falta algo.")); $(".bt").disabled = true; try { await api("entrar", { correo: c }); correoPend = c; espera = false; ir("correo"); } catch (x) { error(x); $(".bt").disabled = false; } });
}
function correo() {
  pinta(`<div class="n">${tope()}<div class="fo">${espera ? `<h1>Ya tienes tu lugar</h1><p class="gr">Estamos abriendo el curso en grupos pequeños. Te escribimos a <b>${esc(correoPend)}</b> en cuanto se abra el tuyo.</p><a class="bt" href="#inicio">Listo</a>`
    : `<h1>Revisa tu correo</h1><p>Si tu cuenta está activa, en un minuto llega un botón a <b>${esc(correoPend || "tu correo")}</b>. Tócalo y entras directo. Revisa también la carpeta de spam.</p>${window.DEMO ? `<button class="bt" data-a="demo">Simular el botón del correo</button>` : ""}<a class="lk" style="display:inline-block" href="#entrar">Pedir otro</a>`}</div></div>`);
  $("[data-a=demo]")?.addEventListener("click", () => ir("entrar=demo"));
}
// El enlace del correo abre esta pantalla; el acceso se usa hasta tocar el botón, así los antivirus del correo no lo gastan
function puerta(t) {
  pinta(`<div class="n">${tope()}<div class="fo"><h1>Todo listo</h1><p>Toca para entrar. Tu celular te va a recordar por 90 días.</p><div class="er" role="alert"></div><button class="bt">Entrar a mi curso</button></div></div>`);
  $(".bt").addEventListener("click", async () => { $(".bt").disabled = true; try { await api("canje", { t }); yo = await api("yo"); history.replaceState(null, "", "#camino"); ruta(); } catch (x) { entrar(x.message); } });
}

const sigue = () => N.findIndex((_, i) => !yo.hechas.includes(i + 1)) + 1;
function camino() {
  const s = sigue(), X = [24, 60, 78, 50, 22, 34, 70, 76, 44, 22, 50];
  let d = ""; X.forEach((x, i) => { const a = x * 4.2, b = i * 138 + 46; d += i ? ` C ${X[i - 1] * 4.2} ${b - 60} ${a} ${b - 78} ${a} ${b}` : `M ${a} ${b}`; });
  pinta(`<div class="n">${tope(yo.admin ? `<a class="lk" href="#panel">Panel</a>` : "")}<div class="sal"><h1>Hola, ${esc(yo.nombre.split(" ")[0])}</h1><div class="ra"><b>${yo.racha}</b>${yo.racha === 1 ? "día seguido" : "días seguidos"}</div></div>
  ${s ? `<section class="hoy"><p>${yo.hoy ? "Hoy ya cumpliste. Si quieres más:" : `Tu lección de hoy, ${N[s - 1].m} minutos`}</p><h2>${N[s - 1].t}</h2><a class="bt" href="#leccion-${s}">Empezar</a></section>` : `<section class="hoy"><p>Nivel 1 completo</p><h2>Ganaste tu corona</h2><a class="bt" href="#leccion-11">Repasar el reto</a></section>`}
  <ol class="ca" aria-label="Tus lecciones"><svg class="li" viewBox="0 0 420 ${N.length * 138}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#c9d3c8" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 20"/></svg>
  ${N.map((l, i) => { const n = i + 1, ok = yo.hechas.includes(n), ya = n === s; return `<li class="${X[i] > 45 ? "iz" : ""} ${ok || ya ? "" : "no"}" style="--x:${X[i]}%"><button class="c ${ok ? "ok" : ya ? "ya" : ""}" data-l="${n}" ${ok || ya ? "" : "disabled"} aria-label="Lección ${n}: ${l.t}${ok ? ", completada" : ya ? ", es la que sigue" : ", se abre después"}">${n === 11 ? CORONA : ok ? `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="m8 21 9 9 16-19" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>` : n}</button><span class="t" aria-hidden="true">${l.t}</span></li>`; }).join("")}</ol>
  <div class="sig"><b>Nivel 2: La IA trabaja para mí</b>Lo estamos preparando. Llegas a él con tu corona.</div>
  <div class="cta"><button class="lk" data-a="ruta">Cambiar mi camino</button><button class="lk" data-a="salir">Salir</button><button class="lk" data-a="borrar">Borrar mi cuenta</button><div class="er" role="alert" style="width:100%"></div></div></div>`);
  $$("[data-l]").forEach(b => b.addEventListener("click", () => ir("leccion-" + b.dataset.l)));
  $("[data-a=salir]").addEventListener("click", async () => { try { await api("salir", {}); yo = null; ir("inicio"); } catch (x) { error(x); } });
  $("[data-a=ruta]").addEventListener("click", e => { e.target.insertAdjacentHTML("afterend", `<div class="op" style="width:100%">${Object.entries(RUTAS).map(([k, r]) => `<label><input type="radio" name="r" value="${k}"${k === yo.ruta ? " checked" : ""}>${bola(k)}<span><b>${r[0]}</b><small>${r[1]}</small></span></label>`).join("")}</div>`); e.target.remove(); $$("[name=r]").forEach(i => i.addEventListener("change", async () => { try { yo = await api("ruta", { ruta: i.value }); } catch (x) { error(x); } })); });
  $("[data-a=borrar]").addEventListener("click", async e => { if (!e.target.dataset.si) { e.target.dataset.si = 1; e.target.textContent = "Toca otra vez para borrar tu cuenta y tu avance"; return; } try { await api("borrar", { confirmo: true }); yo = null; ir("inicio"); } catch (x) { error(x); } });
}

const CARAS = [["Difícil", "M20 41q10-9 20 0"], ["Bien", "M20 38h20"], ["Fácil", "M18 35q12 13 24 0"]];
function leccion(n) {
  const l = N[n - 1]; if (!l || (n !== sigue() && !yo.hechas.includes(n))) return ir("camino");
  const ps = [...(l.r.length ? ["r"] : []), "e", "p", "c", "f"], k = ps[paso], ult = paso === ps.length - 1;
  const cu = { r: () => `<p class="k">Recuerda</p><h1>Intenta contestar primero</h1>${l.r.map(([q, a], i) => `<div class="re"><p>${q}</p>${vistas.has(i) ? `<div class="rs">${a}</div>` : `<button class="bt cl" data-r="${i}">Ver la respuesta</button>`}</div>`).join("")}`,
    e: () => `<p class="k">Lección ${n}</p><h1>${l.t}</h1>${l.v ? `<iframe class="vd" src="${esc(l.v)}" title="Video de la lección" allow="fullscreen; encrypted-media" loading="lazy"></iframe>` : ""}<ul class="pt">${l.e.map(x => `<li><span>${x}</span></li>`).join("")}</ul>`,
    p: () => `<p class="k">Hazlo tú</p><h1>${n === 11 ? "Tu proyecto" : "Copia, pega y cambia lo tuyo"}</h1><div class="pm" id="pm">${esc(l.p[yo.ruta])}</div><button class="bt" data-a="copia" style="width:100%;margin-top:14px">Copiar</button><div class="ab"><a class="bt cl" target="_blank" rel="noopener" href="https://chatgpt.com">ChatGPT</a><a class="bt cl" target="_blank" rel="noopener" href="https://gemini.google.com">Gemini</a><a class="bt cl" target="_blank" rel="noopener" href="https://claude.ai">Claude</a></div><details class="pb"><summary>¿Te salió algo distinto?</summary><p>${l.b}</p></details>`,
    c: () => `<p class="k">Un minuto para tu mente</p><h1>${l.c[0]}</h1><p class="gr">${l.c[1]}</p>`,
    f: () => `<p class="k">Última pregunta</p><h1>¿Cómo se te hizo?</h1><div class="cr">${CARAS.map(([t, b], i) => `<button data-c="${i + 1}" aria-pressed="${cara === i + 1}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="#94C4B4"/><circle cx="21" cy="25" r="3.6" fill="#12201f"/><circle cx="39" cy="25" r="3.6" fill="#12201f"/><path d="${b}" fill="none" stroke="#12201f" stroke-width="4" stroke-linecap="round"/></svg>${t}</button>`).join("")}</div>` }[k]();
  pinta(`<div class="n le"><div class="ba"><button class="x" aria-label="Volver a mi camino">✕</button><div class="pr" role="progressbar" aria-valuemin="0" aria-valuemax="${ps.length}" aria-valuenow="${paso + 1}" aria-label="Avance de la lección"><i style="width:${(paso + 1) / ps.length * 100}%"></i></div></div><div class="ps">${cu}</div><div class="pa"><div class="er" role="alert" style="margin:0 0 12px"></div><button class="bt" data-a="ok">${ult ? "Ya lo hice" : k === "p" ? "Ya lo probé" : "Seguir"}</button>${paso ? `<button class="lk" data-a="at" style="width:100%;padding-bottom:0">Regresar</button>` : ""}</div></div>`);
  $(".x").addEventListener("click", () => ir("camino"));
  $$("[data-r]").forEach(b => b.addEventListener("click", () => { const y = scrollY; vistas.add(+b.dataset.r); leccion(n); scrollTo(0, y); }));
  $$("[data-c]").forEach(b => b.addEventListener("click", () => { cara = +b.dataset.c; $$("[data-c]").forEach(x => x.setAttribute("aria-pressed", x === b)); }));
  $("[data-a=at]")?.addEventListener("click", () => { paso--; leccion(n); });
  $("[data-a=copia]")?.addEventListener("click", async e => { try { await navigator.clipboard.writeText(l.p[yo.ruta]); e.target.textContent = "Copiado. Ahora abre tu IA"; } catch (x) { getSelection().selectAllChildren($("#pm")); e.target.textContent = "Mantén presionado el texto y copia"; } });
  $("[data-a=ok]").addEventListener("click", async e => { if (!ult) { paso++; return leccion(n); } e.target.disabled = true; try { yo = await api("hecho", { leccion: n, cara }); logro(n); } catch (x) { error(x); e.target.disabled = false; } });
}
function logro(n) {
  pinta(`<div class="n fi"><div class="bola">${n === 11 ? CORONA : `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="m8 21 9 9 16-19" fill="none" stroke="#164c4a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}</div><h1>${n === 11 ? "Esa corona es tuya" : "Lo hiciste"}</h1><p class="gr" style="margin:18px 0 34px">${n === 11 ? "Terminaste el nivel 1 usando tres IA. Hace unos días apenas empezabas." : yo.racha > 1 ? `Llevas ${yo.racha} días seguidos.` : "Tu camino ya empezó."}</p><button class="bt" style="width:100%">Ver mi camino</button></div>`);
  $(".bt").addEventListener("click", () => ir("camino"));
}

async function panel() {
  let p; try { p = await api("panel"); } catch (x) { return ir(yo ? "camino" : "entrar"); }
  const A = p.alumnos, act = A.filter(a => a.estado === "activo"), f = p.caras.filter(c => c[1]), hace = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
  pinta(`<div class="w pl">${tope(`<a class="lk" href="#camino">Mi curso</a>`)}<h1>Tus alumnos</h1><div class="nu"><div><b>${act.length}</b><span>con acceso</span></div><div><b>${A.length - act.length}</b><span>en lista de espera</span></div><div><b>${act.filter(a => a.ultima >= hace).length}</b><span>estudiaron esta semana</span></div><div><b>${f.length ? Math.round(f.filter(c => c[1] > 1).length / f.length * 100) + "%" : "0"}</b><span>de lecciones calificadas bien o fácil</span></div></div>
  <div class="er" role="alert" style="margin-bottom:20px"></div><ul class="al">${A.map(a => `<li><div><b>${esc(a.nombre)}</b><small>${esc(a.correo)}${a.whatsapp ? " · " + esc(a.whatsapp) : ""}</small></div><span>${RUTAS[a.ruta]?.[0] || ""}, ${(HORAS[a.hora] || "").toLowerCase()}</span><span>${a.hechas} de 11 lecciones${a.ultima ? `<br><small>Última: ${esc(a.ultima)}</small>` : ""}</span>${a.estado === "espera" ? `<button class="bt" data-id="${a.id}">Dar acceso</button>` : `<span>${a.racha ? a.racha + (a.racha === 1 ? " día" : " días") : ""}</span>`}</li>`).join("") || "<li>Aquí aparecerán tus alumnos cuando se registren.</li>"}</ul></div>`);
  $$("[data-id]").forEach(b => b.addEventListener("click", async () => { b.disabled = true; try { const r = await api("activar", { id: +b.dataset.id }); await panel(); if (!r.ok) error(new Error("Ya tiene acceso, pero el correo no salió. Pídele que entre con su correo.")); } catch (x) { error(x); b.disabled = false; } }));
}

let ult = "";
async function ruta() {
  const h = location.hash.slice(1), m = /^leccion-(\d+)$/.exec(h), e = /^entrar=(.+)$/.exec(h);
  if (h !== ult) { paso = 0; cara = null; vistas = new Set(); } ult = h;
  if (e) return puerta(e[1]);
  if (["camino", "panel"].includes(h) || m) { try { if (!yo) yo = await api("yo"); } catch (x) { return entrar(x.code === 401 ? "" : x.message); } }
  if (m) leccion(+m[1]); else if (h === "camino") camino(); else if (h === "panel") panel(); else if (h === "registro") registro(); else if (h === "entrar") entrar(); else if (h === "correo") correo(); else inicio();
}
addEventListener("hashchange", ruta);
(async () => { if (!window.DEMO) try { yo = await api("yo"); } catch (e) {} ruta(); })();
}
