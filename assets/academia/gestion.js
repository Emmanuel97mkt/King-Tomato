// Panel de Gestión de King Tomato: alumnos, registros, pagos y cupones de la Academia
{
const app = document.getElementById("app"), $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PRECIO = 999, RUTA = { empleado: "Empleado", negocio: "Negocio propio", independiente: "Profesionista" }, COMO = { transferencia: "Transferencia", efectivo: "Efectivo", tarjeta: "Tarjeta o liga de pago", otro: "Otro" };
const TOM = `<img src="/assets/academia/tomate.webp" alt="" width="360" height="389">`;
const mx = c => (c / 100).toLocaleString("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 });
const fe = f => new Date(typeof f === "string" ? f + "T12:00" : f).toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" });
let P = null, vista = "resumen", filtro = "todos", busca = "";
async function api(que, datos) {
  const r = await fetch("/api/academia/" + que, datos ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) } : {});
  const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(j.error || "Intenta de nuevo en un momento."); e.code = r.status; throw e; } return j;
}
const aviso = t => { let a = document.querySelector(".av"); if (!a) { a = document.createElement("div"); a.className = "av"; a.setAttribute("role", "status"); document.body.append(a); } a.textContent = t; a.classList.add("on"); clearTimeout(a.t); a.t = setTimeout(() => a.classList.remove("on"), 4200); };

function entrar(msj = "") {
  app.innerHTML = `<div class="rg"><nav class="w b"><a class="lg" href="/" aria-label="Ir a King Tomato">${TOM}</a></nav><div class="un"><form novalidate><h1>Panel de Gestión</h1><p class="sb">Escribe tu correo de administrador y te llega un botón para entrar.</p><div class="da"><div class="f"><label for="correo">Tu correo</label><input id="correo" type="email" inputmode="email" autocomplete="email" autocapitalize="none"></div></div><div class="er" role="alert" style="margin-top:26px">${esc(msj)}</div><div class="ac"><button class="bt">Mandarme el botón</button><a class="lk" href="/panel-imagenes">Imágenes del sitio</a></div></form></div></div>`;
  $("form").addEventListener("submit", async e => {
    e.preventDefault(); const c = $("#correo").value.trim(); if (!/.+@.+\..+/.test(c)) return void ($(".er").textContent = "Revisa tu correo, parece que le falta algo."); $(".bt").disabled = true;
    try { await api("gestion-entrar", { correo: c }); $("form").outerHTML = `<div><h1>Revisa tu correo</h1><p class="sb">Si ${esc(c)} es administrador, en un minuto le llega el botón para entrar. Revisa también spam.</p><div class="ac"><button class="lk" id="otro">Pedir otro</button></div></div>`; $("#otro").addEventListener("click", () => entrar()); }
    catch (x) { $(".er").textContent = x.message; $(".bt").disabled = false; }
  });
}
// El enlace se canjea con un toque, para que un lector automático de correo no lo gaste
function puerta(t) {
  app.innerHTML = `<div class="rg"><nav class="w b"><span class="lg">${TOM}</span></nav><div class="un"><h1>Todo listo</h1><p class="sb">Este dispositivo te va a recordar por 30 días.</p><div class="ac"><button class="bt">Entrar al panel</button></div></div></div>`;
  $(".bt").addEventListener("click", async e => { e.target.disabled = true; try { await api("gestion-canje", { t }); history.replaceState(null, "", "/paneldegestion"); await carga(); } catch (x) { history.replaceState(null, "", "/paneldegestion"); entrar(x.message); } });
}
async function carga() { try { P = await api("panel"); pinta(); } catch (x) { entrar([401, 403].includes(x.code) ? "" : x.message); } }

const pagado = id => P.pagos.filter(p => p.alumno === id).reduce((s, p) => s + p.monto, 0);
const estado = a => a.estado === "espera" ? `<span class="es p">Por pagar</span>` : a.estado === "pausa" ? `<span class="es x">En pausa</span>` : `<span class="es">${pagado(a.id) ? "Pagado" : a.cupon ? "Cupón" : "Con acceso"}</span>`;
const wa = a => { const n = String(a.whatsapp || "").replace(/\D/g, ""); return n.length < 10 ? "" : `https://wa.me/${n.length === 10 ? "52" + n : n}?text=${encodeURIComponent(`Hola, ${a.nombre.split(" ")[0]}. Soy Emmanuel Moreno, de King Tomato.${a.estado === "espera" ? " Recibí tu registro a thinKING con IA." : ""}`)}`; };
const fila = a => `<li><div class="q"><b>${esc(a.nombre)}</b><small>${esc(a.correo)}<br>${esc(a.whatsapp)}</small></div><div class="e">${estado(a)}<small>${a.estado === "espera" ? "Se registró el " + fe(a.alta) : !a.confirmado ? "Falta que confirme su correo" : a.hechas + " de 12 proyectos"}${a.ultima ? "<br>Estudió el " + fe(a.ultima) : ""}</small></div>
  <div class="bs">${wa(a) ? `<a class="bt o" href="${esc(wa(a))}" target="_blank" rel="noopener">WhatsApp</a>` : ""}${a.estado === "espera" ? `<button class="bt" data-pago="${a.id}">Registrar pago</button>` : ""}<button class="bt o" data-mas="${a.id}">Más</button></div></li>`;
const filaPago = p => `<li><div class="q"><b>${p.nombre ? esc(p.nombre) : "Alumno dado de baja"}</b><small>${COMO[p.metodo]}, ${fe(p.fecha)}${p.nota ? "<br>" + esc(p.nota) : ""}</small></div><div class="e am">${mx(p.monto)}</div><div class="bs"><button class="bt o" data-quita="${p.id}">Quitar</button></div></li>`;
const lista = (x, v) => `<ul class="li">${x || `<li class="va">${v}</li>`}</ul>`;
const VISTAS = {
  resumen: ["Resumen", () => {
    const A = P.alumnos, act = A.filter(a => a.estado === "activo"), esp = A.filter(a => a.estado === "espera"), mes = P.hoy.slice(0, 7), sem = new Date(Date.parse(P.hoy) - 6 * 864e5).toISOString().slice(0, 10);
    return `<h1>Tu Academia hoy</h1><div class="nu"><div><b>${act.length}</b><span>alumnos con acceso</span></div><div><b>${esp.length}</b><span>registros por pagar</span></div><div><b>${mx(P.pagos.filter(p => p.fecha.startsWith(mes)).reduce((s, p) => s + p.monto, 0))}</b><span>cobrado este mes</span></div><div><b>${act.filter(a => a.ultima >= sem).length}</b><span>estudiaron esta semana</span></div></div>
    <h2>Por atender</h2>${lista(esp.map(fila).join(""), "Todo al día. Aquí aparece quien se registre sin cupón, para que le escribas.")}`;
  }],
  alumnos: ["Alumnos", () => `<h1>Alumnos y registros</h1><div class="fil"><input id="busca" type="search" placeholder="Buscar por nombre, correo o WhatsApp" aria-label="Buscar" value="${esc(busca)}"><select id="filtro" aria-label="Mostrar">${[["todos", "Todos"], ["activo", "Con acceso"], ["espera", "Por pagar"], ["pausa", "En pausa"]].map(([k, t]) => `<option value="${k}"${k === filtro ? " selected" : ""}>${t}</option>`).join("")}</select><button class="lk" id="baja">Descargar lista</button></div><div id="res"></div>`],
  pagos: ["Pagos", () => `<h1>Pagos</h1><div class="nu" style="grid-template-columns:1fr 1fr"><div><b>${mx(P.pagos.reduce((s, p) => s + p.monto, 0))}</b><span>cobrado en total</span></div><div><b>${P.pagos.length}</b><span>pagos registrados</span></div></div><div class="ac" style="margin:26px 0 10px"><button class="bt" data-pago="">Registrar pago</button></div>${lista(P.pagos.map(filaPago).join(""), "Cuando alguien te pague, regístralo aquí y su acceso se abre solo.")}`],
  cupones: ["Cupones", () => `<h1>Cupones</h1><form class="nf" novalidate><div class="f"><label for="cc">Código</label><input id="cc" maxlength="16" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase"></div><div class="f n"><label for="cl">Lugares</label><input id="cl" type="number" inputmode="numeric" min="1" max="500" value="20"></div><div class="f n"><label for="cv">Días</label><input id="cv" type="number" inputmode="numeric" min="1" max="60" value="7"></div><button class="bt">Crear cupón</button></form><div class="er" role="alert" style="margin-top:18px"></div>
    <div style="margin-top:26px">${lista(P.cupones.map(c => { const v = c.vence <= Date.now(); return `<li><div class="q"><b>${esc(c.codigo)}</b><small>${v ? "Cerró" : "Vence"} el ${fe(c.vence)}</small></div><div class="e"><b>${c.usados} de ${c.lugares}</b><small>lugares usados</small></div><div class="bs">${v ? "" : `<button class="bt" data-copia="${esc(c.codigo)}">Copiar mensaje</button><button class="bt o" data-cierra="${esc(c.codigo)}">Cerrar</button>`}</div></li>`; }).join(""), "Crea tu primer cupón. Cubre completo el curso y se cierra solo al llenarse o vencer.")}</div>`],
  resultados: ["Resultados", () => `<h1>Lo que te cuentan</h1><div class="nu" style="grid-template-columns:1fr 1fr">${window.CURSOS.map(c => `<div><b>${P.opiniones.filter(o => o.sigue === c.k).length}</b><span>votos por ${esc(c.t)}</span></div>`).join("")}</div>${P.opiniones.length ? `<ul class="ops" style="margin-top:30px">${P.opiniones.map(o => `<li><p>${esc(o.texto)}</p><span><b>${esc(o.nombre)}</b> ${o.publicar ? "Te autorizó publicarlo" : "Solo para ti"}</span></li>`).join("")}</ul>` : lista("", "Al terminar el primer nivel, tus alumnos te cuentan aquí qué cambió en su trabajo.")}`]
};
function pinta() {
  const esp = P.alumnos.filter(a => a.estado === "espera").length;
  app.innerHTML = `<div class="gs"><nav class="w b"><a class="lg" href="/">${TOM}<span>King Tomato</span></a><div class="r"><a href="/panel-imagenes">Imágenes</a><button id="salir">Salir</button></div></nav><div class="w"><div class="tabs b" role="navigation" aria-label="Secciones">${Object.entries(VISTAS).map(([k, v]) => `<button data-v="${k}"${k === vista ? ' aria-current="page"' : ""}>${v[0]}${k === "alumnos" && esp ? `<i>${esp}</i>` : ""}</button>`).join("")}</div></div><main class="w">${VISTAS[vista][1]()}</main><dialog></dialog></div>`;
  $$("[data-v]").forEach(b => b.addEventListener("click", () => { vista = b.dataset.v; pinta(); scrollTo(0, 0); $("[aria-current]").scrollIntoView({ inline: "center", block: "nearest" }); }));
  $("#salir").addEventListener("click", async () => { await api("gestion-salir", {}).catch(() => {}); P = null; entrar(); });
  if (vista === "alumnos") { const f = () => { const t = busca.toLowerCase(), x = P.alumnos.filter(a => (filtro === "todos" || a.estado === filtro) && (a.nombre + " " + a.correo + " " + a.whatsapp).toLowerCase().includes(t)); $("#res").innerHTML = lista(x.map(fila).join(""), P.alumnos.length ? "Nadie coincide con tu búsqueda." : "Aquí aparecerán tus alumnos cuando se registren."); }; f(); $("#busca").addEventListener("input", e => { busca = e.target.value; f(); }); $("#filtro").addEventListener("change", e => { filtro = e.target.value; f(); }); $("#baja").addEventListener("click", descarga); }
  if (vista === "cupones") $(".nf").addEventListener("submit", async e => { e.preventDefault(); try { const c = (await api("crear-cupon", { codigo: $("#cc").value, lugares: +$("#cl").value, dias: +$("#cv").value })).codigo; await carga(); aviso(`Cupón ${c} creado`); } catch (x) { $(".er").textContent = x.message; } });
}
const mensaje = c => `Aquí está tu cupón: ${c}. Cubre completo mi curso de IA para el trabajo, los $${PRECIO}, y no te pide tarjeta.\n\nActívalo aquí: ${location.origin}/academia#cupon=${c}\n\nA cambio te pido una cosa: termina el primer nivel y cuéntame qué cambió en tu trabajo.`;
const abre = h => { const d = $("dialog"); d.innerHTML = h; d.querySelectorAll("[data-x]").forEach(b => b.addEventListener("click", () => d.close())); d.showModal(); return d; };
function descarga() {
  const c = v => { v = String(v ?? ""); if (/^[=+\-@]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
  const f = [["Nombre", "Correo", "WhatsApp", "Perfil", "Estado", "Cupón", "Pagado", "Proyectos", "Registro", "Acepta avisos"], ...P.alumnos.map(a => [a.nombre, a.correo, a.whatsapp, RUTA[a.ruta], { activo: "Con acceso", espera: "Por pagar", pausa: "En pausa" }[a.estado], a.cupon, pagado(a.id) / 100, a.hechas, new Date(a.alta).toLocaleDateString("es-MX"), a.avisos ? "Sí" : "No"])];
  const l = document.createElement("a"); l.href = URL.createObjectURL(new Blob(["\ufeff" + f.map(r => r.map(c).join(",")).join("\r\n")], { type: "text/csv" })); l.download = `Alumnos Academia ${P.hoy}.csv`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000);
}
function pago(id) {
  const A = [...P.alumnos].sort((a, b) => (b.estado === "espera") - (a.estado === "espera") || a.nombre.localeCompare(b.nombre, "es"));
  if (!A.length) return aviso("Todavía no hay registros");
  const d = abre(`<form class="dl" novalidate><h2>Registrar pago</h2><div class="f"><label for="pa">Alumno</label><select id="pa">${A.map(a => `<option value="${a.id}"${a.id === id ? " selected" : ""}>${esc(a.nombre)}${a.estado === "espera" ? " (por pagar)" : ""}</option>`).join("")}</select></div><div class="du"><div class="f"><label for="pm">Monto en pesos</label><input id="pm" type="number" inputmode="decimal" min="1" step="any" value="${PRECIO}"></div><div class="f"><label for="pf">Fecha</label><input id="pf" type="date" max="${P.hoy}" value="${P.hoy}"></div></div><div class="f"><label for="pc">Cómo te pagó</label><select id="pc">${Object.entries(COMO).map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select></div><div class="f"><label for="pn">Nota (opcional)</label><input id="pn" maxlength="160" autocomplete="off"></div><label class="ck" id="ca"><input type="checkbox" id="pe" checked><span>Darle acceso y mandarle su correo para entrar</span></label><div class="er" role="alert"></div><div class="ac"><button class="bt">Guardar pago</button><button type="button" class="lk" data-x>Cancelar</button></div></form>`);
  const s = d.querySelector("#pa"), ve = () => { d.querySelector("#ca").style.display = P.alumnos.find(a => a.id === +s.value).estado === "activo" ? "none" : ""; }; s.addEventListener("change", ve); ve();
  d.querySelector("form").addEventListener("submit", async e => {
    e.preventDefault(); const b = d.querySelector(".bt"); b.disabled = true;
    try { const r = await api("pago", { id: +s.value, monto: +d.querySelector("#pm").value, fecha: d.querySelector("#pf").value, metodo: d.querySelector("#pc").value, nota: d.querySelector("#pn").value, acceso: d.querySelector("#pe").checked }); d.close(); await carga(); aviso(r.correo ? "Pago guardado" : "Pago guardado. El correo no salió, reenvíalo desde Más."); }
    catch (x) { d.querySelector(".er").textContent = x.message; b.disabled = false; }
  });
}
function mas(id) {
  const a = P.alumnos.find(x => x.id === id), G = P.pagos.filter(p => p.alumno === id);
  const d = abre(`<div class="dl"><h2>${esc(a.nombre)}</h2><p>${estado(a)}</p><ul class="li" style="margin-top:12px">${[["Correo", a.correo], ["WhatsApp", a.whatsapp], ["Perfil", RUTA[a.ruta]], ["Se registró", fe(a.alta)], ["Cupón", a.cupon || "Sin cupón"], ["Ha pagado", mx(pagado(id)) + (G.length > 1 ? ` en ${G.length} pagos` : "")], ["Avance", `${a.hechas} de 12 proyectos, ${a.minutos} min al día`], ["Recibe avisos", a.avisos ? "Sí" : "No"]].map(([k, v]) => `<li style="grid-template-columns:104px 1fr;gap:12px;padding:11px 0"><small>${k}</small><span style="overflow-wrap:anywhere">${esc(v)}</span></li>`).join("")}</ul><div class="er" role="alert"></div><div class="bs" style="justify-content:flex-start;margin-top:24px"><button class="bt" data-pago="${id}">Registrar pago</button>${a.estado === "activo" ? `<button class="bt o" data-h="reenviar">Mandar enlace de entrada</button><button class="bt o" data-h="pausa">Pausar acceso</button>` : a.estado === "pausa" ? `<button class="bt o" data-h="reactiva">Reactivar acceso</button>` : `<button class="bt o" data-h="activa">Dar acceso sin pago</button>`}</div><div class="ac"><button class="lk" data-x>Cerrar</button></div></div>`);
  const H = { reenviar: ["reenviar", {}, "Enlace enviado"], pausa: ["acceso", { activo: false }, "Acceso en pausa"], reactiva: ["acceso", { activo: true }, "Acceso reactivado"], activa: ["activar", {}, "Acceso abierto"] };
  d.querySelectorAll("[data-h]").forEach(b => b.addEventListener("click", async () => { const [q, x, t] = H[b.dataset.h]; if (["pausa", "activa"].includes(b.dataset.h) && !b.dataset.ya) { b.dataset.ya = 1; b.textContent = "Toca otra vez para confirmar"; return; } b.disabled = true; try { const r = await api(q, { id, ...x }); d.close(); await carga(); aviso(r.ok ? t : "Listo, pero el correo no salió. Intenta reenviarlo."); } catch (e) { d.querySelector(".er").textContent = e.message; b.disabled = false; } }));
}
app.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return; const t = b.dataset;
  if ("pago" in t) { $("dialog").close(); pago(+t.pago || null); } else if (t.mas) mas(+t.mas);
  else if (t.copia) { try { await navigator.clipboard.writeText(mensaje(t.copia)); aviso("Mensaje copiado"); } catch (x) { abre(`<div class="dl"><h2>Tu mensaje</h2><p style="white-space:pre-line;margin-top:16px;user-select:all">${esc(mensaje(t.copia))}</p><div class="ac"><button class="bt" data-x>Listo</button></div></div>`); } }
  else if (t.quita || t.cierra) { if (!t.ya) { t.ya = 1; b.textContent = "Toca otra vez para confirmar"; return; } b.disabled = true; try { await api(t.quita ? "quitar-pago" : "cerrar-cupon", t.quita ? { id: +t.quita } : { codigo: t.cierra }); await carga(); aviso(t.quita ? "Pago quitado" : "Cupón cerrado"); } catch (x) { aviso(x.message); b.disabled = false; } }
});
const inicia = () => { const t = /^#entrar=([\w-]+)$/.exec(location.hash); t ? puerta(t[1]) : carga(); };
addEventListener("hashchange", () => { if (/^#entrar=/.test(location.hash)) inicia(); }); inicia();
}
