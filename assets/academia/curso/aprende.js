// Academia King Tomato: ruta, lecciones interactivas, repaso y biblioteca
{
const app = document.getElementById("app"), $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const quieto = () => matchMedia("(prefers-reduced-motion:reduce)").matches, espera = ms => new Promise(r => setTimeout(r, ms));
const LLAVE = "kt-academia-2", base = { nivel: null, ia: "", pts: 0, hechas: {}, vistos: {}, fallos: [], dias: [], sonido: true, meta: 50, hoy: 0, dia: "", rep: {}, ruta: "" };
let E = { ...base }; if (!window.KT) try { E = { ...base, ...JSON.parse(localStorage.getItem(LLAVE) || "{}") }; } catch (e) {}
// En el portal, el avance vive en la cuenta. En la vista previa, solo en el navegador
const KT = window.KT, RAIZ = KT ? KT.raiz : ""; let cuenta = null, espG = 0, pend = false, reinicia = false;
async function api(que, datos, sigueVivo) {
  const r = await fetch("/api/academia/" + que, datos ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos), keepalive: !!sigueVivo } : {});
  const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(j.error || "Intenta de nuevo en un momento."); e.code = r.status; throw e; } return j;
}
async function manda(v) {
  if (!cuenta || !pend) return; pend = false; const b = { ...E, reinicia }; reinicia = false;
  try { await api("progreso", b, v); for (let n = Math.max(0, ...cuenta.proyectos) + 1; E.hechas["p" + n]; n++) { await api("hecho", { leccion: n, cara: 2 }, v); cuenta.proyectos.push(n); } }
  catch (e) { pend = true; if (b.reinicia) reinicia = true; if (e.code === 401) return salgo(); clearTimeout(espG); espG = setTimeout(manda, 15000); }
}
const salgo = () => location.replace(KT.viejo + "#entrar");
const guarda = () => { try { localStorage.setItem(KT ? LLAVE + "-c" : LLAVE, JSON.stringify(KT ? { de: cuenta?.nombre, E } : E)); } catch (e) {} if (cuenta) { pend = true; clearTimeout(espG); espG = setTimeout(manda, 700); } };
if (KT) { addEventListener("pagehide", () => manda(true)); document.addEventListener("visibilitychange", () => { if (document.hidden) manda(true); }); addEventListener("online", () => manda()); }
const HOY = () => new Date().toLocaleDateString("en-CA"); if (E.dia !== HOY()) { E.dia = HOY(); E.hoy = 0; }
// Repaso espaciado: cada acierto aleja la pregunta y cada tropiezo la trae de vuelta. rep guarda [caja, próximo día]
const DIAS = [0, 1, 3, 7, 16, 35], en = n => new Date(Date.now() + n * 864e5).toLocaleDateString("en-CA");
const anota = (id, ok, ya) => { if (!id) return; if (ok && E.rep[id]?.[1] > HOY()) return; const c = E.rep[id]?.[0] || 0, n = ok ? Math.min(5, c ? c + 1 : 2) : 1; E.rep[id] = [n, ya ? HOY() : en(DIAS[n])]; };
const tocan = () => Object.keys(E.rep).filter(id => E.rep[id][1] <= HOY() && POR[id]);
const migra = () => { E.rep ||= {}; E.fallos.forEach(id => { E.rep[id] ||= [1, HOY()]; }); E.fallos = []; };
const ru = () => E.ruta || cuenta?.ruta || "empleado", RUTAS = { empleado: "Empleado", negocio: "Negocio propio", independiente: "Independiente" };
const racha = () => { let n = 0; for (let i = E.dias.includes(HOY()) ? 0 : 1; ; i++) { if (E.dias.includes(new Date(Date.now() - i * 864e5).toLocaleDateString("en-CA"))) n++; else return n; } };
const LEC = UNIDADES.flatMap(u => u.l), NIV = ["Explorador", "Practicante", "Pro"], lista = () => LEC;
const toca = p => !p.n || (p.n === "x" ? E.nivel === 2 : p.n === "b" ? !E.nivel : E.nivel < 2);
const revuelve = a => { a = a.map((x, i) => [x, i]); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const equipo = () => { const u = navigator.userAgent; return /iPhone|iPad|iPod/.test(u) || (/Mac/.test(u) && navigator.maxTouchPoints > 1) ? "ios" : /Android/.test(u) ? "android" : "pc"; };

// Emma, la guía del curso. xl usa medio cuerpo; los demás tamaños, solo la cara
// Cada momento usa un video. veces: cuántas veces se reproduce al aparecer (0 = sin parar). pausa: descanso entre repeticiones
const FILM = { hola: { veces: 2, pausa: 900 }, habla: { veces: 1 }, piensa: { veces: 0, pausa: 2600 }, celebra: { veces: 0, pausa: 500 }, anima: { veces: 2, pausa: 700 }, pulgar: { veces: 0, pausa: 900 }, invita: { veces: 0, pausa: 1800 }, senala: { veces: 0, pausa: 2200 }, empuja: { veces: 0, desde: 1.75 }, corona: { veces: 0, pausa: 900 } };
const MOMENTO = { feliz: "habla", consejo: "habla", celular: "senala", guino: "invita", trabaja: "anima", sorpresa: "piensa" };
const rey = (cara = "hola", cl = "") => { if (cl === "mini") return `<span class="rey mini" aria-hidden="true"><img src="${RAIZ}emma/hola-c.webp" alt=""></span>`; const k = MOMENTO[cara] || cara; return `<span class="rey film ${cl}" data-film="${k}" aria-hidden="true"><img src="${RAIZ}emma/${k}.webp" alt=""></span>`; };
let hablando = false;
// El video trae el color arriba y la silueta abajo; aquí se unen para que salga sin fondo
const PINCEL = (() => { try {
  const c = document.createElement("canvas"), g = c.getContext("webgl", { premultipliedAlpha: true, alpha: true }); if (!g) return null;
  const sh = (t, x) => { const o = g.createShader(t); g.shaderSource(o, x); g.compileShader(o); return o; }, p = g.createProgram();
  g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}")); g.attachShader(p, sh(g.FRAGMENT_SHADER, "precision mediump float;varying vec2 u;uniform sampler2D t;void main(){float y=clamp(u.y*.5,.001,.499);float a=smoothstep(.04,.96,texture2D(t,vec2(u.x,y+.5)).r);gl_FragColor=vec4(texture2D(t,vec2(u.x,y)).rgb*a,a);}"));
  g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return null; g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(([a, b]) => g.texParameteri(g.TEXTURE_2D, a, b));
  return (v, x) => { const w = v.videoWidth, h = v.videoHeight / 2; if (!w) return false; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } g.viewport(0, 0, w, h); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); if (x.canvas.width !== w) { x.canvas.width = w; x.canvas.height = h; } x.clearRect(0, 0, w, h); x.drawImage(c, 0, 0); return true; };
} catch (e) { return null; } })();
const filma = () => document.querySelectorAll(".film:not([data-ok])").forEach(el => {
  el.dataset.ok = 1; if (quieto() || !PINCEL) return; const k = el.dataset.film, F = FILM[k], v = document.createElement("video"), c = document.createElement("canvas"), x = c.getContext("2d"); let n = 0, vivo = false;
  v.muted = v.defaultMuted = v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.preload = "auto"; v.src = `${RAIZ}emma/${k}.mp4`; el.append(v, c);
  const pinta1 = () => { try { if (PINCEL(v, x)) el.classList.add("vivo"); } catch (e) { el.classList.remove("vivo"); vivo = false; } };
  const cuadro = () => { if (!vivo || !el.isConnected) return; pinta1(); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(cuadro) : requestAnimationFrame(cuadro); };
  const va = () => { if (el.isConnected && F.desde && !n) v.currentTime = F.desde; if (el.isConnected) v.play().catch(() => {}); };
  v.addEventListener("playing", () => { if (!vivo) { vivo = true; cuadro(); } }); v.addEventListener("pause", () => { vivo = false; });
  v.addEventListener("ended", () => { vivo = false; n++; if (k === "habla" && hablando) va(); else if (!F.veces || n < F.veces) setTimeout(va, F.pausa || 0); });
  el.addEventListener("click", va); va();
});
new MutationObserver(filma).observe(document.body, { childList: true, subtree: true });
const voces = si => { hablando = si; if (si) document.querySelectorAll('.film[data-film="habla"] video').forEach(v => v.play().catch(() => {})); };
const trae = (...k) => { if (!quieto() && PINCEL) k.forEach(x => { if (!trae[x]) { trae[x] = 1; fetch(`${RAIZ}emma/${x}.mp4`).then(r => r.blob()).catch(() => { trae[x] = 0; }); } }); };
addEventListener("load", () => { Object.keys(FILM).forEach(k => { new Image().src = `${RAIZ}emma/${k}.webp`; }); trae("empuja", "habla", "pulgar"); });
const ICO = { cerebro: "M4 7h10M4 12h16M4 17h7", tres: "M6 8a3 3 0 1 0 .01 0M18 8a3 3 0 1 0 .01 0M12 15a3 3 0 1 0 .01 0", celular: "M8 3h8a1.5 1.5 0 0 1 1.500 1.500v15a1.500 1.500 0 0 1-1.500 1.500H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3ZM11 18h2", chispa: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3", escudo: "M12 3l7 3v6c0 5-3 7.500-7 9-4-1.500-7-4-7-9V6l7-3ZM9 12l2 2 4-4", corona: "M4 18h16M4 15 3 7l5 4 4-6 4 6 5-4-1 8H4Z", calendario: "M4 6h16v14H4ZM4 10h16M8 3v4M16 3v4", hoja: "M6 3h8l4 4v14H6ZM9 12h6M9 16h6", voz: "M12 4a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-5 0v-5A2.500 2.500 0 0 1 12 4ZM6 11a6 6 0 0 0 12 0M12 17v4", lupa: "M11 5a6 6 0 1 0 .01 0M15.500 15.500 20 20", tabla: "M4 5h16v14H4ZM4 10h16M4 14.500h16M10 5v14", barras: "M5 20v-7M12 20V5M19 20v-10", pantalla: "M3 5h18v11H3ZM9 20h6M12 16v4", foto: "M4 7h4l2-3h4l2 3h4v12H4ZM12 10a3 3 0 1 0 .01 0", ruta: "M6 20c0-5 12-4 12-9S6 8 6 4M6 4h.01M18 11h.01M6 20h.01", repaso: "M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5", libro: "M4 5c3-1.500 6-1 8 1 2-2 5-2.500 8-1v14c-3-1.500-6-1-8 1-2-2-5-2.500-8-1ZM12 6v14", yo: "M12 4a4 4 0 1 0 .01 0M5 20c1-4 4-6 7-6s6 2 7 6", ok: "M5 13l4 4L19 7", son: "M4 10v4h4l5 4V6L8 10ZM17 9a4 4 0 0 1 0 6", mudo: "M4 10v4h4l5 4V6L8 10ZM17 10l4 4M21 10l-4 4" };
const ic = k => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;

// Sonido de cristal, corto y suave
let au; const suena = (notas, v = .07) => { if (!E.sonido) return; try { au ||= new (window.AudioContext || window.webkitAudioContext)(); notas.forEach(([f, t]) => [1, 2.76].forEach((k, i) => { const o = au.createOscillator(), g = au.createGain(), a = au.currentTime + t; o.frequency.value = f * k; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v / (i * 4 + 1), a + .008); g.gain.exponentialRampToValueAtTime(.0001, a + .55 / (i + 1)); o.connect(g).connect(au.destination); o.start(a); o.stop(a + .6); })); } catch (e) {} };
const S = { ok: () => suena([[880, 0], [1318, .09]]), mal: () => suena([[330, 0], [277, .11]], .06), toc: () => suena([[1046, 0]], .025), fin: () => suena([[659, 0], [880, .11], [1108, .22], [1318, .36]], .08) };

const ir = h => { if (location.hash === "#" + h) ruta(); else location.hash = h; };
const lee = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices(); u.lang = "es-MX"; u.rate = .95; u.voice = v.find(x => /es[-_]MX/i.test(x.lang)) || v.find(x => /^es/i.test(x.lang)) || null; u.onstart = () => voces(true); u.onend = u.onerror = () => voces(false); speechSynthesis.speak(u); } catch (e) {} };
const voz = "speechSynthesis" in window;
const pinta = h => { voces(false); try { speechSynthesis.cancel(); } catch (e) {} app.innerHTML = h; scrollTo(0, 0); };
const pie = v => `<nav class="tb" aria-label="Secciones">${[["ruta", "Ruta"], ["repaso", "Repaso"], ["libro", "Biblioteca"], ["yo", "Tú"]].map(([k, t]) => `<a href="#${k}"${k === v ? ' aria-current="page"' : ""}>${ic(k)}<span>${t}</span>${k === "repaso" && tocan().length ? `<i>${tocan().length}</i>` : ""}</a>`).join("")}</nav>`;
const cap = p => `<span class="cp" style="--p:${p}" role="img" aria-label="Avance ${Math.round(p * 100)} por ciento"><i></i>${rey("hola", "mini")}</span>`;
const abierta = l => { const L = lista(), i = L.indexOf(l); if (i < 0) return false; if (E.hechas[l.k] || i === 0 || libre(l) || libre(L[i - 1])) return true; if (l.reto) return l.k === "a6" || UNI(l).l.every(x => x === l || E.hechas[x.k]); return E.nivel === 2 || !!E.hechas[L[i - 1].k] || (!!L[i - 1].reto && L[i - 1].k !== "a6" && !!E.hechas[L[i - 2].k]); };
const UNI = l => UNIDADES.find(u => u.l.includes(l));
const BASE = new Set(UNIDADES[0].l.map(l => l.k)), libre = l => E.nivel > 0 && BASE.has(l.k), actual = () => lista().find(l => !E.hechas[l.k] && !libre(l));

// Todo lo que se puede repasar, por clave: preguntas de las lecciones y preguntas para recordar sin pistas
const POR = {}; LEC.forEach(l => { (l.p || []).forEach(p => { if (p.id && p.y !== "previa") POR[p.id] = { ...p, de: l.k }; }); (l.r || []).forEach(([t, e], i) => { const id = "r" + l.k + "ab"[i]; POR[id] = { y: "recuerda", id, t, e, de: l.k }; }); }); migra();

/* ---------- Diagnóstico ---------- */
function diagnostico() {
  let i = -1, r = [];
  const paso = () => {
    if (i < 0) { pinta(`<div class="le teal"><div class="ma hi">${rey("hola", "xl")}<h1>Hola, soy Emma. Vamos a encontrar tu punto de partida.</h1><p>4 preguntas, 30 segundos. Y cuando necesites ayuda en una lección, toca <b>Hey Emma</b>.</p></div><div class="pi"><button class="bt m">Empezar</button></div></div>`); $(".bt").addEventListener("click", () => { S.toc(); i++; paso(); }); return; }
    if (i >= DIAG.length) {
      const b = [1, 2, 3].filter(k => r[k] === DIAG[k].ok).length; E.nivel = r[0] === 2 && b >= 2 || b === 3 && r[0] ? 2 : r[0] >= 1 || b >= 2 ? 1 : 0; guarda(); S.fin();
      const T = [["Empiezas desde la base, paso a paso.", "Primero las bases: qué es, cómo piensa, cuándo confiar y cómo se le pide. Después dejamos una IA lista en tu equipo y la usas en tu trabajo."], ["Ya le perdiste el miedo.", "Vamos directo a que te entregue mejor trabajo. Lo básico pasa rápido y puedes ganarlo con un reto."], ["Juegas en modo pro.", "Todas las lecciones quedan abiertas, con ejercicios extra: proyectos, criterios y que la IA se critique sola."]][E.nivel];
      pinta(`<div class="le mint"><div class="ma hi">${rey("celebra", "xl")}<span class="b">Tu punto de partida</span><h1>${NIV[E.nivel]}</h1><p><b>${T[0]}</b> ${T[1]}</p></div><div class="pi"><button class="bt">Ver mi ruta</button></div></div>`); $(".bt").addEventListener("click", () => ir("ruta")); return;
    }
    const q = DIAG[i]; pinta(`<div class="le"><div class="to"><span class="cp" style="--p:${i / DIAG.length}"><i></i>${rey("hola", "mini")}</span></div><div class="ma"><div class="ha">${rey("piensa")}<h1>${q.t}</h1></div><div class="op">${q.o.map((o, k) => `<button data-k="${k}">${o}</button>`).join("")}</div></div></div>`);
    $$("[data-k]").forEach(b => b.addEventListener("click", async () => { S.toc(); b.classList.add("si"); r.push(+b.dataset.k); await espera(220); i++; paso(); }));
  };
  paso();
}

/* ---------- Ruta ---------- */
function mapa() {
  const act = actual(), rt = racha(), pct = Math.min(1, E.hoy / E.meta), hechas = Object.keys(E.hechas).length; let n = 0;
  const saluda = !hechas ? "Aquí empieza tu ruta" : !act ? "Completaste todo el curso" : E.hoy >= E.meta ? "Meta de hoy cumplida" : rt > 1 ? `Llevas ${rt} días seguidos` : "Seguimos donde te quedaste";
  pinta(`<div class="mp"><header class="es"><a href="#yo" class="nv">${NIV[E.nivel]}</a><div><span title="Días seguidos"><b>${rt}</b> ${rt === 1 ? "día" : "días"}</span><span title="Puntos"><b>${E.pts}</b> pts</span></div></header>
  <section class="hy"><div><h1>${saluda}</h1><p>${E.hoy >= E.meta ? `${E.hoy} puntos hoy, tu meta era ${E.meta}` : `${E.hoy} de ${E.meta} puntos hoy`}</p></div>${cap(pct)}</section>
  ${tocan().length >= 3 ? `<a class="rt" href="#repaso">${ic("repaso")}<span><b>Tu repaso de hoy</b>${tocan().length} preguntas, ${Math.max(1, Math.round(Math.min(10, tocan().length) / 3))} min</span></a>` : ""}<div class="cam">${UNIDADES.map((u, ui) => { return `<section class="un ${u.base ? "bas" : "u" + (ui - 1)}"><div class="ub"><div><span class="b">${u.base ? E.nivel ? "Opcional para ti" : "Empieza aquí" : `Nivel ${ui}`}</span><h2>${u.t}</h2><p>${u.s}</p></div><span class="b">${u.l.filter(l => E.hechas[l.k]).length} de ${u.l.length}</span></div><ol>${u.l.map(l => { const x = Math.round(Math.sin(n++ * 1.05) * 76), ok = E.hechas[l.k], ab = abierta(l), ya = l === act; return `<li style="--x:${x}px" class="${x > 0 ? "iz " : ""}${ok ? "ok" : ab ? "ab" : "no"}${ya ? " ya" : ""}${l.reto ? " re" : ""}"><button ${ab ? `data-l="${l.k}"` : `data-no="${l.reto ? "Termina las lecciones de este nivel para abrirla" : "Termina la anterior para abrirla"}"`} aria-label="${l.t}${ok ? ", hecha" : ab ? "" : ", cerrada"}">${ic(ok && !l.reto ? "ok" : l.i)}</button><span>${l.t}</span>${ya ? `<em>${rey("senala", "gu")}<b>${hechas ? "Sigue aquí" : "Empieza aquí"}</b></em>` : ""}</li>`; }).join("")}</ol></section>`; }).join("")}</div></div>${pie("ruta")}<div class="ho" hidden></div>`);
  $$("[data-l]").forEach(b => b.addEventListener("click", () => { S.toc(); const l = LEC.find(x => x.k === b.dataset.l), h = $(".ho"); h.hidden = false; h.innerHTML = `<div class="hf"></div><div class="hc" role="dialog" aria-modal="true" aria-label="${l.t}"><h2>${l.t}</h2><p>${l.reto ? "6 preguntas de todo el nivel, revueltas. Con 5 correctas te llevas la corona." : `${l.m} minutos, ${l.p.filter(toca).length + 1} pasos cortos`}${E.hechas[l.k] ? ". Ya la completaste, puedes repetirla." : ""}</p><a class="bt m" href="#l-${l.k}">${E.hechas[l.k] ? "Repetir" : "Empezar"}</a>${!l.reto && !E.hechas[l.k] && l.k[0] === "a" ? `<a class="lk" href="#l-a6">Esto ya lo sé, quiero el reto</a>` : ""}</div>`; $(".hf").addEventListener("click", () => { h.hidden = true; b.focus(); }); $(".hc a").focus({ preventScroll: true }); }));
  $$("[data-no]").forEach(b => b.addEventListener("click", () => aviso(b.dataset.no)));
  const y = $("li.ya"); if (y && hechas) y.scrollIntoView({ block: "center" });
}
const aviso = t => { document.querySelector(".av")?.remove(); const a = document.createElement("div"); a.className = "av"; a.setAttribute("role", "status"); a.textContent = t; document.body.append(a); setTimeout(() => a.remove(), 2600); };

/* ---------- Lección ---------- */
let Z = null; // sesión en curso
const PREG = () => Object.values(POR).filter(p => !["recuerda", "previa"].includes(p.y) && (p.n !== "x" || E.nivel === 2));
// Al ir a otra app, el celular puede recargar la página. El punto exacto de la lección se guarda aquí
const SES = LLAVE + "-s2", idp = p => p.y === "resumen" ? "fin" : Z.l.p.includes(p) ? Z.l.p.indexOf(p) : p.id;
const recuerdaZ = x => { if (!Z || Z.rep || Z.l.reto) return; Z.x = x; try { localStorage.setItem(SES, JSON.stringify({ k: Z.l.k, de: cuenta?.nombre || "", t: Date.now(), ps: Z.ps.map(idp), re: [...Z.repite].map(idp), i: Z.i, prim: Z.prim, preg: Z.preg, pts: Z.pts, x })); } catch (e) {} };
const olvidaZ = () => { try { localStorage.removeItem(SES); } catch (e) {} };
function retoma(l) {
  try { const g = JSON.parse(localStorage.getItem(SES) || "null"); if (!g || g.k !== l.k || g.de !== (cuenta?.nombre || "") || !g.i || Date.now() - g.t > 2 * 864e5) return false;
    const de = x => x === "fin" ? { y: "resumen" } : typeof x === "number" ? l.p[x] : POR[x], ps = g.ps.map(de); if (ps.some(p => !p) || g.i >= ps.length) return false;
    Z = { l, ps, tot: ps.length, i: g.i, bien: 0, prim: g.prim, preg: g.preg, pts: g.pts, repite: new Set(g.re.map(de)), ini: Date.now() }; const p = ps[g.i]; if (g.x && p.y === "practica") TIPO.practica(p, g.x.d, g.x.e); else if (g.x && p.y === "escribe") TIPO.escribe(p, g.x.tx); else paso(); aviso("Seguimos donde te quedaste"); return true;
  } catch (e) { return false; }
}
function abre(k) {
  const l = LEC.find(x => x.k === k); if (!l || !abierta(l)) return ir("ruta"); if (!l.reto && retoma(l)) return;
  let ps; if (l.reto) { const de = UNI(l).l.map(x => x.k); ps = revuelve(PREG().filter(p => de.includes(p.de) && ["elige", "vuelve", "caza", "pares", "arma", "tabla", "barras", "secuencia"].includes(p.y))).slice(0, 6).map(x => x[0]); }
  else {
    // Antes de lo nuevo, una o dos preguntas de lo que ya viste. Primero las que tocan hoy
    const an = LEC.slice(0, LEC.indexOf(l)).filter(x => E.hechas[x.k] && x.r), cand = an.flatMap(x => x.r.map((_, i) => POR["r" + x.k + "ab"[i]])).sort((a, b) => ((E.rep[a.id]?.[1] || "9") < (E.rep[b.id]?.[1] || "9") ? -1 : 1));
    const ult = an.at(-1), pr = cand.find(p => tocan().includes(p.id)) || (ult && POR["r" + ult.k + "ab"[Math.random() * 2 | 0]]), ot = cand.find(p => p !== pr && tocan().includes(p.id)); ps = [pr, ot, ...l.p.filter(toca), { y: "resumen" }].filter(Boolean);
  }
  Z = { l, ps: [...ps], tot: ps.length, i: 0, bien: 0, prim: 0, preg: 0, pts: 0, repite: new Set(), ini: Date.now() }; paso(); telon(l.t);
}
// Mezcla temas a propósito: cambiar de uno a otro ayuda a distinguir cuándo usar cada cosa
function repasa(todo) { const f = todo ? Object.keys(E.rep).filter(id => POR[id]) : tocan(); if (!f.length) return ir("repaso"); const o = f.sort((a, b) => E.rep[a][1] < E.rep[b][1] ? -1 : 1).slice(0, 10), ps = revuelve(o).map(([id]) => POR[id]); Z = { l: { k: "", t: "Repaso" }, rep: 1, ps, tot: ps.length, i: 0, bien: 0, prim: 0, preg: 0, pts: 0, repite: new Set(), ini: Date.now() }; paso(); }
// Emma empuja la pared y aparece la lección
function telon(t) {
  if (quieto()) return; document.querySelector(".te")?.remove(); const d = document.createElement("div"); d.className = "te"; d.setAttribute("aria-hidden", "true"); d.innerHTML = `<div class="tp"><b>${t}</b>${rey("empuja")}</div>`; document.body.append(d); const q = () => d.remove(); d.addEventListener("click", q); d.addEventListener("animationend", e => { if (e.target === d.firstChild) q(); }); setTimeout(q, 3600);
}
// Marco común de cada pantalla
function marco(c, medio, boton, activo = true) {
  pinta(`<div class="le ${c}"><div class="to"><button class="x" aria-label="Salir de la lección">✕</button>${cap(Z.i / Z.ps.length)}<button class="ay"><img src="${RAIZ}emma/hola-c.webp" alt="">Hey Emma</button></div><div class="ma">${medio}</div><div class="pi" aria-live="polite">${boton === null ? "" : `<button class="bt${["teal", "negro"].includes(c) ? " m" : ""}"${activo ? "" : " disabled"}>${boton || "Seguir"}</button>`}</div></div>`);
  $(".x").addEventListener("click", () => ir(Z.rep ? "repaso" : "ruta")); $(".ay").addEventListener("click", ayuda);
  const t = $("h1"); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
}
const textoDe = () => [...$(".ma").querySelectorAll("h1,.su,.lee,.ctx,.op button,.rs button,.nt p,.ct p")].map(x => x.innerText).join(". ");
function ayuda() {
  const y = Z.ps[Z.i].y, n = x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), tx = n(textoDe()), l = Z.rep ? LEC.find(x => x.k === Z.ps[Z.i].de) : Z.l, facil = l?.fa || l?.tl?.join(" ");
  const pal = GLOSARIO.filter(([t]) => n(t).split(" o ").some(w => new RegExp("\\b" + w + "(s|es)?\\b").test(tx))).slice(0, 4), h = document.createElement("div"); h.className = "ho";
  h.innerHTML = `<div class="hf"></div><div class="hc he" role="dialog" aria-modal="true" aria-label="Emma te ayuda"><div class="ha">${rey("invita")}<h2>Aquí estoy</h2></div><section><b>Qué hago en esta pantalla</b><p>${COMO[y] || "Lee con calma y toca el botón de abajo cuando termines."}</p>${DEMO[y] ? `<div class="dm"></div>` : ""}</section>${facil ? `<details><summary>Explícamelo más fácil</summary><p>${facil}</p></details>` : ""}${pal.length ? `<details><summary>¿Qué significa?</summary><dl>${pal.map(([t, x]) => `<dt>${t}</dt><dd>${x}</dd>`).join("")}</dl></details>` : ""}<div class="dos">${voz ? `<button class="bt o" data-le>Léemelo</button>` : ""}<button class="bt o" data-so>${E.sonido ? "Quitar sonidos" : "Poner sonidos"}</button></div><button class="bt m" data-ce>Gracias, Emma</button></div>`;
  $(".le").append(h); const c = () => { h.remove(); $(".ay")?.focus(); }; h.querySelector(".hf").onclick = c; h.querySelector("[data-ce]").onclick = c; h.querySelector("[data-le]")?.addEventListener("click", () => { const t = textoDe(); c(); lee(t); }); h.querySelector("[data-so]").onclick = e => { E.sonido = !E.sonido; guarda(); e.target.textContent = E.sonido ? "Quitar sonidos" : "Poner sonidos"; S.toc(); }; h.addEventListener("keydown", e => { if (e.key === "Escape") c(); }); h.querySelector("[data-ce]").focus({ preventScroll: true }); if (DEMO[y]) demo(h.querySelector(".dm"), DEMO[y]);
}
// Un dedo hace el ejercicio con un ejemplo de todos los días
async function demo(c, d) {
  const dedo = `<svg class="dd" viewBox="0 0 40 48" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l9 2c4 1 5 4 5 7l-2 10c-1 5-4 7-9 7h-6c-4 0-6-2-8-5L3 31c-2-3 2-7 5-4l6 5Z" fill="#fff" stroke="#0b0b0b" stroke-width="2.500" stroke-linejoin="round"/></svg>`;
  const hace = (el, k, q) => { if (k === "pon") { const u = c.querySelectorAll("u"), v = [...u].find(x => !x.textContent); v.textContent = el.textContent; v.className = "ll"; el.style.visibility = "hidden"; const b = c.querySelector("p b"); b.textContent = [...u].some(x => !x.textContent) ? "lo que va en medio" : "listo"; } else { el.classList.add(k); if (k === "num") el.dataset.n = c.querySelectorAll(".num").length; if (q) { const z = c.querySelector(q); z.classList.remove("sel"); z.classList.add(k); } } };
  if (quieto()) { c.innerHTML = d.h; d.s.forEach(([q, k, z]) => hace(c.querySelector(q), k, z)); return; }
  while (c.isConnected) {
    c.innerHTML = d.h + dedo; const m = c.querySelector(".dd"); await espera(700);
    for (const [q, k, z] of d.s) { if (!c.isConnected) return; const el = c.querySelector(q), a = el.getBoundingClientRect(), b = c.getBoundingClientRect(); m.style.transform = `translate(${a.left - b.left + a.width / 2 - 8}px,${a.top - b.top + a.height / 2}px)`; await espera(850); m.classList.add("ta"); hace(el, k, z); await espera(260); m.classList.remove("ta"); await espera(650); }
    await espera(1500);
  }
}
const sigue = () => { Z.i++; Z.i < Z.ps.length ? paso() : fin(); };
const alSeguir = f => $(".pi .bt")?.addEventListener("click", () => { S.toc(); (f || sigue)(); });
const BIEN = ["Exacto", "Eso es", "Muy bien", "Así se hace"], MAL = ["Casi", "Por poco", "Buena intención"];
function juzga(p, ok) {
  const re = Z.repite.has(p); if (!re) { Z.preg++; if (ok) Z.prim++; anota(p.id, ok, !ok && Z.l.reto); }
  if (ok) { Z.pts += re ? 5 : 10; S.ok(); } else { S.mal(); if (!re && !Z.l.reto) { Z.repite.add(p); Z.ps.at(-1).y === "resumen" ? Z.ps.splice(-1, 0, p) : Z.ps.push(p); } }
  guarda(); const b = $(".pi"), m = ok ? BIEN : MAL; b.className = "pi " + (ok ? "si" : "ca");
  b.innerHTML = `<div class="fb">${rey(ok ? Z.prim % 3 === 0 ? "celebra" : "pulgar" : "anima", "sm")}<div><b>${m[Math.random() * m.length | 0]}${ok ? ` <span>+${re ? 5 : 10}</span>` : ""}</b><p>${p.e || ""}${ok || re || Z.l.reto ? "" : " Te la vuelvo a preguntar al final."}</p></div></div><button class="bt">Seguir</button>`; alSeguir(); $(".pi .bt").focus({ preventScroll: true }); const H = document.documentElement; if (H.scrollHeight > innerHeight + 8) scrollTo({ top: H.scrollHeight, behavior: quieto() ? "auto" : "smooth" });
}
const escribe = async (el, t, v = 13) => { if (quieto()) return void (el.textContent = t); for (let i = 1; i <= t.length && el.isConnected; i += 2) { el.textContent = t.slice(0, i); await espera(v); } el.textContent = t; };
const copia = async (t, b, el) => { try { await navigator.clipboard.writeText(t); b.textContent = "Copiada"; } catch (e) { getSelection().selectAllChildren(el); b.textContent = "Seleccionada, cópiala"; } S.toc(); };

const EJ = {
  chat: a => `<div class="ch">${a.map(([q, t]) => `<p class="${q}"><small>${q === "yo" ? "Tú" : "La IA"}</small>${t}</p>`).join("")}</div>`,
  antes: (a, t) => `<div class="an"><div><b>${t[0]}</b><p>${a[0]}</p></div><div class="bu2"><b>${t[1]}</b><p>${a[1]}</p></div></div>`,
  pasos: a => `<ol class="ps">${a.map((t, i) => `<li><b>${i + 1}</b><span>${t}</span></li>`).join("")}</ol>`,
  hoja: a => `<div class="tw"><table class="hj"><thead><tr><th></th>${a[0].map((_, i) => `<th>${"ABCDEF"[i]}</th>`).join("")}</tr></thead><tbody>${a.map((f, i) => `<tr><th>${i + 1}</th>${f.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,
  partes: a => `<ol class="pt4">${a.map(([k, t]) => `<li><b>${k}</b><p>${t}</p></li>`).join("")}</ol>`
};
const oir = () => voz ? `<button class="oi">${ic("son")}Escuchar</button>` : "";
// Clips: Emma explica con escenas animadas. Avanzan solos, se pausan y pueden llevar voz
const ESC = {
  frase: a => `<p class="fz">${a.map((t, i) => `<span style="--i:${i}">${t}</span>`).join(" ")}</p>`,
  libros: a => `<div class="lb">${a.map((t, i) => `<i style="--i:${i}">${t}</i>`).join("")}<b>IA</b></div>`,
  chat: a => `<div class="ch"><p class="yo"><small>Tú</small>${a[0]}</p><p class="ia"><small>La IA</small>${a[1]}</p></div>`,
  duelo: a => `<div class="du"><div><b>${a[0]}</b><p>${a[1]}</p></div><div><b>${a[2]}</b><p>${a[3]}</p></div></div>`,
  lista: a => `<ul class="ls">${a.map((t, i) => `<li style="--i:${i}">${t}</li>`).join("")}</ul>`,
  trozos: a => `<div class="tz">${a.map((t, i) => `<i style="--i:${i}">${t}</i>`).join("")}</div>`,
  prob: a => { const m = Math.max(...a[1].map(x => x[1])); return `<div class="pb"><h3>${a[0]}</h3>${a[1].map(([t, n], i) => `<div style="--i:${i};--w:${n / m * 100}%"><i></i><span>${t}</span></div>`).join("")}</div>`; },
  teclea: a => `<p class="tc2">${a[0].split(" ").map((t, i) => `<span style="--i:${i}">${t}</span>`).join(" ")}</p>`,
  linea: a => `<div class="ln"><i></i><span>${a[0]}</span><b>${a[1]}</b></div>`,
  luz: a => `<div class="lz"><div class="sm3">${[0, 1, 2].map(i => `<i class="${i === a[0] ? "on" : ""}" data-c="${i}"></i>`).join("")}</div><div><h3>${a[1]}</h3><p>${a[2]}</p></div></div>`
};
let conVoz = false;
function clip([t, esc3]) {
  marco("negro", `<div class="cl"><div class="cl-t"><h1>${t}</h1>${voz ? `<button class="cv" aria-pressed="${conVoz}">${ic(conVoz ? "son" : "mudo")}<span>Con voz</span></button>` : ""}</div><div class="cl-b" aria-hidden="true">${esc3.map(() => "<i><u></u></i>").join("")}</div><div class="cl-e"></div><div class="cl-s"><p aria-live="polite"></p>${rey("consejo")}</div><div class="cl-c"><button data-c="-1" aria-label="Escena anterior">${"<svg viewBox='0 0 24 24'><path d='M15 5l-7 7 7 7'/></svg>"}</button><button data-c="0" aria-label="Pausar"></button><button data-c="1" aria-label="Siguiente escena">${"<svg viewBox='0 0 24 24'><path d='M9 5l7 7-7 7'/></svg>"}</button></div></div>`, "Ya lo vi");
  const raiz = $(".cl"), B = [...raiz.querySelectorAll(".cl-b u")], play = raiz.querySelector('[data-c="0"]'); let i = 0, pas = 0, corre = !quieto(), visto = false, ult = 0, hablo = false;
  const dur = () => Math.max(4200, 1500 + esc3[i][2].length * 62), boton = () => { play.innerHTML = corre ? "<svg viewBox='0 0 24 24'><path d='M8 5v14M16 5v14'/></svg>" : "<svg viewBox='0 0 24 24'><path d='M8 5l11 7-11 7z' fill='currentColor'/></svg>"; play.setAttribute("aria-label", corre ? "Pausar" : "Reproducir"); raiz.classList.toggle("pau", !corre); };
  const dilo = () => { try { speechSynthesis.cancel(); } catch (e) {} voces(false); hablo = false; if (!conVoz || !corre) return; const n = i, u = new SpeechSynthesisUtterance(esc3[i][2]), v = speechSynthesis.getVoices(); u.lang = "es-MX"; u.voice = v.find(x => /es[-_]MX/i.test(x.lang) && /natural|premium|enhanced|paulina|google/i.test(x.name)) || v.find(x => /es[-_]MX/i.test(x.lang)) || v.find(x => /^es/i.test(x.lang)) || null; hablo = true; u.onstart = () => voces(true); u.onend = () => { voces(false); if (n === i) hablo = false; }; u.onerror = u.onend; speechSynthesis.speak(u); };
  const escena = k => { i = Math.max(0, Math.min(esc3.length - 1, k)); pas = 0; const [v, d, tx] = esc3[i]; raiz.querySelector(".cl-e").innerHTML = ESC[v](d); raiz.querySelector(".cl-s p").textContent = tx; B.forEach((b, n) => { b.style.width = n < i ? "100%" : "0"; }); if (i === esc3.length - 1) visto = true; dilo(); };
  const cuadro = t => { if (!raiz.isConnected) return; const d = Math.min(100, t - ult); ult = t; if (corre) { pas += d; const p = Math.min(1, pas / dur()); B[i].style.width = p * 100 + "%"; if (p === 1 && !hablo) { if (i < esc3.length - 1) escena(i + 1); else { corre = false; boton(); fin2(); } } } requestAnimationFrame(cuadro); };
  const fin2 = () => { const b = $(".pi .bt"); if (b) b.textContent = "Seguir"; };
  raiz.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { const c = +b.dataset.c; if (c) { if (!corre && !quieto()) { corre = true; boton(); } escena(i + c); if (i === esc3.length - 1) fin2(); } else { if (!corre && i === esc3.length - 1 && pas >= dur()) { corre = true; boton(); return escena(0); } corre = !corre; boton(); if (corre) dilo(); else { try { speechSynthesis.cancel(); } catch (e) {} hablo = false; voces(false); } } }));
  raiz.querySelector(".cv")?.addEventListener("click", e => { conVoz = !conVoz; const b = e.currentTarget; b.setAttribute("aria-pressed", conVoz); b.querySelector("svg").outerHTML = ic(conVoz ? "son" : "mudo"); if (conVoz && !corre) { corre = true; boton(); } pas = 0; dilo(); });
  boton(); escena(0); requestAnimationFrame(x => { ult = x; cuadro(x); }); alSeguir(() => { try { speechSynthesis.cancel(); } catch (e) {} sigue(); });
}
const TIPO = {
  clase(p) { marco("", `<div class="ha${p.t.length > 42 ? " lg" : ""}">${rey("consejo")}<h1>${p.t}</h1></div>${oir()}<div class="lee">${p.x.map(t => `<p>${t}</p>`).join("")}</div>${EJ[p.ej[0]](p.ej[1], p.ej[2])}`); $(".oi")?.addEventListener("click", () => lee([p.t, ...p.x, ...p.ej[1].map(x => Array.isArray(x) ? x.join(". ") : x)].join(". "))); alSeguir(); },
  resumen() {
    const l = Z.l, k = E.ia || "chatgpt", con = E.nivel > 0 || E.hechas.a3 || l.k === "a4";
    const tu = `Sé mi tutor. Acabo de estudiar "${l.t}". Lo más importante fue: ${(l.tl || []).join(" ")} Hazme 4 preguntas sobre situaciones reales ${{ empleado: "de mi trabajo como empleado", negocio: "de mi negocio", independiente: "de mi trabajo por mi cuenta" }[ru()]}, una a la vez, y espera mi respuesta antes de seguir. Si me equivoco, explícamelo con otro ejemplo y vuelve a preguntarme. Al final dime qué ya domino, qué me falta y déjame un ejercicio de 5 minutos.`;
    marco("crema2", `<h1>Lo que te llevas</h1><ul class="tl">${l.tl.map(t => `<li>${ic("ok")}<span>${t}</span></li>`).join("")}</ul><div class="hoy"><b>Úsalo hoy</b><p>${l.hoy}</p></div>${con ? `<details class="mu tut"><summary>Practica 5 minutos más con un tutor</summary><p>Pega esto en ${IAS[k].t}. Te hace preguntas una por una y te corrige.</p><div class="tx">${esc(tu)}</div><div class="dos"><button class="bt" data-tu>Copiar</button><a class="bt o" href="${IAS[k].web}" target="_blank" rel="noopener">Abrir ${IAS[k].t}</a></div></details>` : ""}`, "Terminar lección");
    $("[data-tu]")?.addEventListener("click", e => copia(tu, e.target, $(".tut .tx"))); alSeguir();
  },
  meta(p) { marco("mint", `<div class="ha">${rey("hola")}<h1>Al terminar vas a poder</h1></div><ol class="mts">${p.o.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol>`, "Vamos"); alSeguir(); },
  previa(p) {
    marco("crema2", `<div class="ha">${rey("piensa")}<h1>${p.t}</h1></div><p class="su cm">${COMO.previa}</p><div class="op">${p.o.map(t => `<button>${t}</button>`).join("")}</div>`, null);
    $$(".op button").forEach(b => b.addEventListener("click", async () => { if ($(".op.ya")) return; $(".op").classList.add("ya"); b.classList.add("si"); S.toc(); Z.prev = { ...Z.prev, [p.id]: b.textContent }; await espera(420); if (b.isConnected) sigue(); }));
  },
  vuelve(p) { const a = Z.prev?.[p.id]; TIPO.elige(p); if (a) $(".ma").insertAdjacentHTML("afterbegin", `<p class="ctx">Al empezar contestaste: <b>${a}</b></p>`); },
  clip(p) { clip(CLIP[p.c]); },
  platica(p) {
    let i = 0, mal = 0; marco("", `<h1>${p.t}</h1><p class="ctx">${p.s}</p><div class="ch pla" aria-live="polite"></div><div class="tur"></div>`, null); const C = $(".pla");
    const baja = () => $(".tur").scrollIntoView({ block: "end", behavior: quieto() ? "auto" : "smooth" });
    const turno = () => { const v = p.v[i]; $(".tur").innerHTML = `<h2>${v.q}</h2><div class="op">${revuelve(v.o).map(([o, k]) => `<button data-o="${k}">${o[0]}</button>`).join("")}</div>`; if (i) baja();
      $$("[data-o]").forEach(b => b.addEventListener("click", async () => { if ($(".tur .op.ya")) return; const o = v.o[b.dataset.o]; $(".tur .op").classList.add("ya"); S.toc(); C.insertAdjacentHTML("beforeend", `<p class="yo"><small>Tú</small>${o[0]}</p><p class="ia"><small>${o[1] && i === p.v.length - 1 ? "Resultado" : "La IA"}</small><span></span></p>`); await escribe(C.lastElementChild.lastElementChild, o[2]); if (!C.isConnected) return;
        if (o[1]) { S.ok(); if (++i < p.v.length) turno(); else { $(".tur").remove(); juzga(p, mal < 2); } }
        else { mal++; S.mal(); $(".tur .op").classList.remove("ya"); b.remove(); $(".tur h2").insertAdjacentHTML("afterend", `<div class="nt por"><b>Salió flojo</b><p>${o[3]}</p></div>`); baja(); } })); };
    turno();
  },
  historia(p) { marco(p.c, `<div class="hi">${rey(p.r, "xl")}<h1>${p.t}</h1><p>${p.s}</p></div>`); alSeguir(); },
  predice(p) {
    marco("", `<span class="b">Tú eres la IA</span>${p.x ? `<p class="ctx">${p.x}</p>` : ""}<h1 class="fr">${p.f} <u>&nbsp;</u> ${p.d || ""}</h1><p class="su cm">${COMO.predice}</p><div class="pr">${revuelve(p.o).map(([[w, n], i]) => `<button data-i="${i}"><span>${w}</span><b>${n}%</b><i style="--w:${n}%"></i></button>`).join("")}</div>`, null);
    $$("[data-i]").forEach(b => b.addEventListener("click", () => { if ($(".pr.ya")) return; S.toc(); $(".pr").classList.add("ya"); b.classList.add("mi"); $("u").textContent = p.o[b.dataset.i][0]; $("u").classList.add("ll"); $(".pi").innerHTML = `<div class="fb">${rey("feliz", "sm")}<div><p>${p.e}</p><small>Porcentajes de ejemplo</small></div></div><button class="bt">Seguir</button>`; $(".pi").classList.add("si"); alSeguir(); }));
  },
  elige(p) {
    const o = revuelve(p.o); marco("crema2", `<div class="ha${p.t.length > 62 ? " lg" : ""}">${rey("piensa")}<h1>${p.t}</h1></div>${p.ej ? EJ[p.ej[0]](p.ej[1], p.ej[2]) : ""}<div class="op">${o.map(([t, i]) => `<button data-i="${i}">${t}</button>`).join("")}</div>`, null);
    $$("[data-i]").forEach(b => b.addEventListener("click", () => { if ($(".op.ya")) return; $(".op").classList.add("ya"); const ok = +b.dataset.i === p.ok; b.classList.add(ok ? "si" : "no"); $(`[data-i="${p.ok}"]`).classList.add("si"); juzga(p, ok); }));
  },
  tienda(p) {
    const o = revuelve(p.o); marco("crema2", `<h1>${p.t}</h1><div class="op ti">${o.map(([[t, d, e], i]) => `<button data-i="${i}"><i>${t[0]}</i><span><b>${t}</b><small>${d}</small><small>★ ${e}</small></span><em>Obtener</em></button>`).join("")}</div>`, null);
    $$("[data-i]").forEach(b => b.addEventListener("click", () => { if ($(".op.ya")) return; $(".op").classList.add("ya"); const ok = +b.dataset.i === p.ok; b.classList.add(ok ? "si" : "no"); $(`[data-i="${p.ok}"]`).classList.add("si"); juzga(p, ok); }));
  },
  caza(p) {
    marco("", `<div class="ha">${rey("sorpresa")}<h1>${p.t}</h1></div><div class="cz"><div class="nt"><span class="b">1. ${p.f[0]}</span><p>${p.f[1]}</p></div><div class="rs"><span class="b">2. Lo que contestó la IA</span>${p.l.map((t, i) => `<button data-i="${i}">${t}</button>`).join("")}</div></div>`, null);
    $$("[data-i]").forEach(b => b.addEventListener("click", () => { if ($(".rs.ya")) return; $(".rs").classList.add("ya"); const ok = +b.dataset.i === p.ok; if (!ok) b.classList.add("no"); $(`[data-i="${p.ok}"]`).classList.add("fa"); juzga(p, ok); }));
  },
  pares(p) {
    const iz = revuelve(p.o.map(x => x[0])), de = revuelve(p.o.map(x => x[1])); let s = null, van = 0, mal = 0;
    marco("crema2", `<h1>${p.t}</h1><p class="su cm">Paso 1. Toca una tarjeta de la izquierda.</p><div class="pz"><div>${iz.map(([t, i]) => `<button data-a="${i}">${t}</button>`).join("")}</div><div>${de.map(([t, i]) => `<button data-b="${i}">${t}</button>`).join("")}</div></div>`, null);
    const di = () => { $(".cm").textContent = !s ? (van ? "Muy bien. Toca otra tarjeta de la izquierda." : "Paso 1. Toca una tarjeta de la izquierda.") : s.dataset.a !== undefined ? "Paso 2. Ahora toca su pareja, a la derecha." : "Ahora toca su pareja, a la izquierda."; };
    const cl = b => { tap(b); if ($(".cm")) di(); }, tap = b => { if (b.disabled) return; if (!s || (s.dataset.a !== undefined) === (b.dataset.a !== undefined)) { s?.classList.remove("se"); s = b; b.classList.add("se"); return S.toc(); } const x = s; s = null; x.classList.remove("se"); if ((x.dataset.a ?? x.dataset.b) === (b.dataset.a ?? b.dataset.b)) { [x, b].forEach(q => { q.classList.add("si"); q.disabled = true; }); if (++van === p.o.length) setTimeout(() => juzga(p, !mal), 250); else S.toc(); } else { mal++; S.mal(); [x, b].forEach(q => { q.classList.add("no"); setTimeout(() => q.classList.remove("no"), 500); }); } };
    $$(".pz button").forEach(b => b.addEventListener("click", () => cl(b)));
  },
  tabla(p) {
    const v = new Set(), n = p.ok.length, k = p.c.length;
    marco("crema2", `<h1>${p.t}</h1><div class="ta" style="--k:${k}"><div class="tc">${p.c.map(x => `<b>${x}</b>`).join("")}</div>${p.f.map((f, i) => `<button data-i="${i}" aria-pressed="false" aria-label="${esc(f.map((x, z) => p.c[z] + ": " + (x || "vacío")).join(", "))}">${f.map(x => `<span${x ? "" : ' class="va"'}>${x || "vacío"}</span>`).join("")}</button>`).join("")}</div>`, n > 1 ? `Elige ${n}` : null, false);
    const listo = () => { $(".ta").classList.add("ya"); $$(".ta [data-i]").forEach(b => { const i = +b.dataset.i; b.classList.add(p.ok.includes(i) ? "si" : v.has(i) ? "no" : "x"); }); juzga(p, [...v].every(i => p.ok.includes(i))); };
    $$(".ta [data-i]").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.i; if ($(".ta.ya")) return; S.toc(); if (n === 1) { v.add(i); return listo(); } if (v.has(i)) v.delete(i); else if (v.size < n) v.add(i); b.setAttribute("aria-pressed", v.has(i)); const s = $(".pi .bt"), f = n - v.size; s.disabled = f > 0; s.textContent = f ? `Te ${f === 1 ? "falta 1" : "faltan " + f}` : "Revisar"; }));
    if (n > 1) $(".pi .bt").addEventListener("click", listo);
  },
  barras(p) {
    const mx = Math.max(...p.f.map(x => x[1])); marco("", `<h1>${p.t}</h1><div class="gb" role="group" aria-label="${p.u}">${p.f.map(([t, n], i) => `<button data-i="${i}" style="--h:${n / mx * 100}%" aria-label="${t}, ${n}"><span>${n}</span><i></i><b>${t}</b></button>`).join("")}</div><p class="un2">${p.u}, eje desde cero</p>`, null);
    $$(".gb [data-i]").forEach(b => b.addEventListener("click", () => { if ($(".gb.ya")) return; $(".gb").classList.add("ya"); const ok = +b.dataset.i === p.ok; if (!ok) b.classList.add("no"); $(`.gb [data-i="${p.ok}"]`).classList.add("si"); juzga(p, ok); }));
  },
  recuerda(p) {
    marco("teal", `<div class="hi">${rey("piensa")}</div><span class="b">${Z.rep ? "Repaso" : "Antes de empezar, ¿te acuerdas?"}</span><h1>${p.t}</h1><p class="su cm">${COMO.recuerda}</p>`, "Ver la respuesta"); alSeguir(() => {
      $(".cm").remove(); $("h1").insertAdjacentHTML("afterend", `<div class="ct2" role="status"><p>${p.e}</p></div>`); S.ok();
      $(".pi").innerHTML = `<p class="cal">¿Cómo te fue?</p><div class="tres">${[["Todavía no", 0], ["Casi", 1], ["La supe", 2]].map(([t, n]) => `<button class="bt${n === 2 ? " m" : " o"}" data-v="${n}">${t}</button>`).join("")}</div>`;
      $$("[data-v]").forEach(b => b.addEventListener("click", () => { const n = +b.dataset.v, re = Z.repite.has(p); if (!re) anota(p.id, n === 2); Z.pts += re ? 5 : n * 5; if (!n && !re) { Z.repite.add(p); Z.ps.at(-1).y === "resumen" ? Z.ps.splice(-1, 0, p) : Z.ps.push(p); } S.toc(); guarda(); sigue(); }));
    });
  },
  escribe(p, tx = "") {
    marco("", `<h1>${p.t}</h1><p class="su">${p.s}</p><textarea class="li" rows="6" aria-label="${p.t}" placeholder="Empieza aquí">${esc(tx)}</textarea><p class="su qf"></p>`, "Comparar con un ejemplo", tx.length >= 25);
    const a = $(".li"), m = () => { tx = a.value.trim().slice(0, 1500); recuerdaZ({ tx }); $(".pi .bt").disabled = tx.length < 25; $(".qf").textContent = tx.length < 25 ? "Escribe al menos una frase completa." : "Muy bien. Agrega lo que quieras o compárala."; }; a.addEventListener("input", m); m();
    alSeguir(() => { marco("crema2", `<div class="ha">${rey("invita")}<h1>¿Qué le agregarías?</h1></div><div class="an"><div class="bl"><b>La tuya</b><p>${esc(tx)}</p></div><div class="bu2"><b>Un ejemplo</b><p>${p.mo}</p></div></div><p class="su">Marca lo que la tuya sí tiene.</p><div class="ck">${p.ck.map(t => `<label><input type="checkbox"><span>${t}</span></label>`).join("")}</div><div class="dos"><button class="bt o" data-x="ed">Mejorar la mía</button><button class="bt o" data-x="co">Copiar la mía</button></div>`, "Listo, seguir");
      $("[data-x=ed]").addEventListener("click", () => TIPO.escribe(p, tx)); $("[data-x=co]").addEventListener("click", e => copia(tx, e.target, $(".an p"))); alSeguir(() => { Z.pts += 10 + $$("input:checked").length * 5; sigue(); }); });
  },
  arma(p) {
    const o = revuelve(p.o); let i = 0, mal = 0;
    marco("", `<h1>${p.t}</h1><p class="su cm" aria-live="polite"></p><ol class="hu">${p.s.map((t, k) => `<li data-h="${k}"><span>${t}</span><p></p></li>`).join("")}</ol><div class="fi">${o.map(([t, k]) => `<button data-f="${k}">${t}</button>`).join("")}</div>`, null);
    const di = x => { $$("[data-h]").forEach((h, k) => h.classList.toggle("ac", k === i)); $(".cm").innerHTML = x || `Toca la frase que <b>${p.g[i]}</b>.`; }; di();
    $$("[data-f]").forEach(f => f.addEventListener("click", () => { const k = +f.dataset.f; if (k !== i) { mal++; S.mal(); f.classList.add("no"); setTimeout(() => f.classList.remove("no"), 450); return di(`Esa frase ${p.g[k]}. Busca la que <b>${p.g[i]}</b>.`); } S.toc(); const h = $(`[data-h="${i}"]`); h.classList.add("ll"); h.lastChild.textContent = p.o[i]; f.remove(); if (++i < p.o.length) di(); else { $(".cm").textContent = "Así queda completa."; $$(".ac").forEach(x => x.classList.remove("ac")); juzga(p, mal < 2); } }));
  },
  desliza(p) {
    let i = 0, mal = 0; marco("crema2", `<h1>${p.t}</h1><div class="ds"><div class="mz"></div></div><div class="db"><button data-r="0">${p.a}</button><span class="b"></span><button data-r="1">${p.b}</button></div>`, null);
    const carta = () => { $(".db span").textContent = `${i + 1} de ${p.o.length}`; const c = document.createElement("div"); c.className = "ct"; c.innerHTML = `<p>${p.o[i][0]}</p>`; $(".mz").replaceChildren(c); let x0 = null, dx = 0; c.addEventListener("pointerdown", e => { x0 = e.clientX; c.setPointerCapture(e.pointerId); c.style.transition = "none"; }); c.addEventListener("pointermove", e => { if (x0 === null) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; $(".ds").dataset.l = dx > 40 ? 1 : dx < -40 ? 0 : ""; }); const su = () => { if (x0 === null) return; x0 = null; c.style.transition = ""; $(".ds").dataset.l = ""; if (Math.abs(dx) > 90) resp(dx > 0 ? 1 : 0); else c.style.transform = ""; dx = 0; }; c.addEventListener("pointerup", su); c.addEventListener("pointercancel", su); };
    let ocup = false; const resp = async r => { if (ocup) return; ocup = true; const c = $(".ct"), ok = r === p.o[i][1]; ok ? S.toc() : (mal++, S.mal()); c.classList.add(ok ? "si" : "no"); if (!ok) c.insertAdjacentHTML("beforeend", `<small>Va en “${p.o[i][1] ? p.b : p.a}”</small>`); await espera(ok ? 260 : 1100); if (!c.isConnected) return; c.style.transform = `translateX(${p.o[i][1] ? 130 : -130}%) rotate(${p.o[i][1] ? 14 : -14}deg)`; c.style.opacity = 0; await espera(230); if (!$(".mz")) return; ocup = false; if (++i < p.o.length) carta(); else { $(".mz").innerHTML = `<div class="ct ya"><p>${p.o.length - mal} de ${p.o.length} a la primera</p></div>`; $(".db").remove(); juzga(p, mal < 2); } };
    $$("[data-r]").forEach(b => b.addEventListener("click", () => resp(+b.dataset.r))); carta();
  },
  chat(p) {
    const v = new Set(); marco("", `<h1>${p.t}</h1><div class="cs">${p.o.map(([q], i) => `<article><p class="yo">${q}</p><button class="bt o" data-p="${i}">Enviar</button><div class="el" hidden></div></article>`).join("")}</div><div class="qe" hidden><h2>${p.q}</h2><div class="dos"><button class="bt o" data-e="0">La primera</button><button class="bt o" data-e="1">La segunda</button></div></div>`, null);
    $$("[data-p]").forEach(b => b.addEventListener("click", async () => { const i = +b.dataset.p, el = b.nextElementSibling; b.remove(); S.toc(); el.hidden = false; el.innerHTML = `<span class="pt"><i></i><i></i><i></i></span>`; await espera(quieto() ? 0 : 700); if (!el.isConnected) return; el.textContent = ""; await escribe(el, p.o[i][1]); v.add(i); if (v.size === 2 && $(".qe")) { $(".qe").hidden = false; $(".qe").scrollIntoView({ block: "center", behavior: quieto() ? "auto" : "smooth" }); } }));
    $$("[data-e]").forEach(b => b.addEventListener("click", () => { if ($(".qe.ya")) return; $(".qe").classList.add("ya"); const ok = +b.dataset.e === p.ok; b.classList.add(ok ? "si" : "no"); const b0 = $(".pi"); ok ? S.ok() : S.mal(); b0.className = "pi si"; b0.innerHTML = `<div class="fb">${rey("feliz", "sm")}<div><b>${ok ? "La segunda, claro" : "La segunda le habla a Laura"}</b><p>${p.e}</p></div></div><button class="bt">Seguir</button>`; if (ok) Z.pts += 10; alSeguir(); }));
  },
  perfil(p) {
    const a = IAS[p.ia], F = [["Su fuerte", a.fuerte], ["Elígela si", a.si], ["Ten en cuenta", a.ojo]]; marco(a.col, `<div class="pf"><span class="b">De ${a.de}</span><h1>${a.t}</h1><p class="ap">${a.ap}</p><dl class="fl">${F.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join("")}</dl><div class="pd"><b>Un ejemplo de lo que le puedes pedir</b><p>${a.pide}</p></div></div>`); alSeguir();
  },
  otras(p) { marco("", `<h1>${p.t}</h1><div class="ot">${OTRAS.map(o => `<article><h2>${o.t}</h2><small>${o.de}</small><p>${o.x}</p></article>`).join("")}</div>`); alSeguir(); },
  tuia() {
    const Q = [["Quiero una sola para todo", "chatgpt"], ["Vivo entre Gmail, Calendario y Drive", "gemini"], ["Escribo mucho y leo documentos largos", "claude"]];
    marco("", `<div class="ha">${rey("guino")}<h1>¿Con cuál te quedas para el curso?</h1></div><p class="su">Dime cómo es tu día y te recomiendo una.</p><div class="op">${Q.map(([t, k]) => `<button data-k="${k}">${t}</button>`).join("")}</div>`, null);
    $$("[data-k]").forEach(b => b.addEventListener("click", () => { const k = b.dataset.k; E.ia = k; guarda(); S.ok(); marco(IAS[k].col, `<div class="hi">${rey("celebra", "xl")}<span class="b">Tu compañera de curso</span><h1>${IAS[k].t}</h1><p>${IAS[k].ap}. Los ejercicios la abren directo, y puedes cambiarla cuando quieras.</p><div class="ca">${Object.keys(IAS).filter(x => x !== k).map(x => `<button class="lk" data-c="${x}">Prefiero ${IAS[x].t}</button>`).join("")}</div></div>`, `Me quedo con ${IAS[k].t}`); $$("[data-c]").forEach(c => c.addEventListener("click", () => { E.ia = c.dataset.c; guarda(); sigue(); })); alSeguir(); }));
  },
  instala() {
    let d = equipo(); E.ia ||= "chatgpt"; const D = { ios: "iPhone", android: "Android", pc: "Computadora" };
    const dib = () => { const a = IAS[E.ia], P = d === "pc" ? ["Abre la página oficial", E.ia === "gemini" ? "Entra con tu cuenta de Google" : "Descarga la app o úsala en tu navegador", "Inicia sesión con tu correo de siempre"] : ["Toca el botón y se abre la tienda", `Revisa que diga ${a.de} y descárgala`, "Entra con tu correo de siempre"];
      marco("", `<h1>Deja ${a.t} lista</h1><div class="sg" role="group" aria-label="Tu equipo">${Object.entries(D).map(([k, t]) => `<button data-d="${k}" aria-pressed="${k === d}">${t}</button>`).join("")}</div><div class="in"><ol>${P.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol><a class="bt m" href="${a[d]}" target="_blank" rel="noopener">${d === "pc" ? "Abrir página oficial" : d === "ios" ? "Abrir en App Store" : "Abrir en Google Play"}</a>${d === "pc" ? "" : `<a class="lk" href="${a.web}" target="_blank" rel="noopener">Prefiero usarla en el navegador</a>`}</div><div class="sg se2" role="group" aria-label="Cambiar de IA">${Object.keys(IAS).map(k => `<button data-k="${k}" aria-pressed="${k === E.ia}">${IAS[k].t}</button>`).join("")}</div>`, "Ya la tengo lista");
      $$("[data-d]").forEach(b => b.addEventListener("click", () => { d = b.dataset.d; dib(); })); $$("[data-k]").forEach(b => b.addEventListener("click", () => { E.ia = b.dataset.k; guarda(); dib(); })); alSeguir(() => { Z.pts += 10; sigue(); }); }; dib();
  },
  puntos(p) {
    const P = [["nu", "Chat nuevo", "Úsalo cada vez que cambies de tema."], ["hi2", "Tus conversaciones", "Todo queda guardado y puedes buscarlo después."], ["ma2", "Adjuntar", "Sube un PDF, una foto o un Excel y pídele que trabaje con él."], ["mi2", "Voz", "Háblale como en una llamada. Sirve para ideas largas."]], v = new Set();
    marco("", `<h1>${p.t}</h1><div class="pn"><div class="p1"><button class="hi2" data-i="1" aria-label="Tus conversaciones"></button><span>Tu IA</span><button class="nu" data-i="0" aria-label="Chat nuevo"></button></div><div class="p2"><p>¿En qué trabajamos hoy?</p></div><div class="p3"><button class="ma2" data-i="2" aria-label="Adjuntar"></button><span>Escribe aquí</span><button class="mi2" data-i="3" aria-label="Voz"></button></div></div><div class="ex" aria-live="polite">Toca un punto</div>`, "Faltan 4", false);
    $$("[data-i]").forEach(b => b.addEventListener("click", () => { const x = P[b.dataset.i]; v.add(b.dataset.i); b.classList.add("ok"); S.toc(); $(".ex").innerHTML = `<b>${x[1]}.</b> ${x[2]}`; const s = $(".pi .bt"); s.disabled = v.size < 4; s.textContent = v.size < 4 ? `Faltan ${4 - v.size}` : "Seguir"; })); alSeguir();
  },
  semana(p) {
    const T = [["Factura 2 pm", 0, 1], ["12 correos", 1, 0], ["Propuesta", 2, 1], ["Junta", 3, 0], ["Llamar a Luis", 0, 0], ["Reporte", 2, 0], ["Cotizar", 1, 1], ["Tarjetas", 4, 0]], D = ["Lun", "Mar", "Mié", "Jue", "Vie"];
    marco("crema2", `<h1>${p.t}</h1><div class="smn"><div class="gd">${D.map(d => `<span class="b">${d}</span>`).join("")}</div>${T.map(([t, d, f], i) => `<span class="pe${f ? " f" : ""}" style="--d:${d};--f:${T.slice(0, i).filter(x => x[1] === d).length};--rx:${[4, 52, 20, 58, 8, 44, 16, 50][i]}%;--ry:${[5, 11, 27, 37, 47, 60, 70, 83][i]}%;--rr:${(i * 29 % 26) - 13}deg;transition-delay:${i * 45}ms">${t}</span>`).join("")}</div>`, "Ordenar mi semana");
    $(".pi .bt").addEventListener("click", async e => { const b = e.target; S.fin(); $(".smn").classList.add("or"); $("h1").textContent = "Esto vas a lograr con tus propios pendientes."; b.replaceWith(Object.assign(document.createElement("button"), { className: "bt", textContent: "Quiero hacerlo" })); alSeguir(); }, { once: true });
  },
  secuencia(p) {
    const o = revuelve(p.o); let i = 0, mal = 0; marco("crema2", `<div class="ha">${rey("piensa")}<h1>${p.t}</h1></div><div class="op sq">${o.map(([t, k]) => `<button data-i="${k}"><b></b>${t}</button>`).join("")}</div>`, null);
    $$("[data-i]").forEach(b => b.addEventListener("click", () => { if (+b.dataset.i === i) { b.classList.add("si"); b.disabled = true; b.firstChild.textContent = ++i; S.toc(); if (i === p.o.length) juzga(p, mal < 2); } else { mal++; S.mal(); b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 450); } }));
  },
  practica(q, d = {}, et = -1) {
    const p = q.v ? { ...q, ...q.v[ru()] } : q, cor = t => "[" + t.replace(/[¿?]/g, "").replace(/^./, x => x.toLowerCase()) + "]", con = { d: false };
    const ins = () => (typeof p.f === "function" ? p.f(d) : p.f.replace(/\{(\w+)\}/g, (_, z) => (d[z] || "").replace(/[.\s]+$/, "") || cor(p.c.find(x => x[0] === z)[1]))) + (con.d ? "\n\nEstos son los datos:\n" + p.d : "");
    const k = p.ia === "foto" && E.ia === "claude" ? "gemini" : E.ia || "chatgpt", tx = () => esc(ins()).replace(/\[[^\]]+\]/g, "<mark>$&</mark>");
    marco("", `<h1>${p.t}</h1><p class="su">${p.s}</p><div class="px">${p.c.map(([c, t, e, g]) => `<label>${t}${g ? `<textarea data-c="${c}" rows="3" placeholder="Ej. ${e}">${esc(d[c])}</textarea>` : `<input data-c="${c}" placeholder="Ej. ${e}" autocomplete="off" value="${esc(d[c])}">`}</label>`).join("")}</div>${E.nivel < 2 ? `<button class="lk" data-ej>Llenar con un ejemplo</button>` : ""}`, "Armar mi instrucción");
    $("[data-ej]")?.addEventListener("click", () => p.c.forEach(([c, , e]) => { const i = $(`[data-c="${c}"]`); i.value = d[c] = e; }));
    $$("[data-c]").forEach(i => i.addEventListener("input", () => { d[i.dataset.c] = i.value.trim().slice(0, 600); recuerdaZ({ d, e: -1 }); }));
    const rub = () => { marco("", `<div class="ha">${rey("invita")}<h1>¿Cómo te quedó?</h1></div><p class="su">Marca lo que sí cumple. Tú eres quien la califica.</p><div class="ck">${p.r.map(t => `<label><input type="checkbox"><span>${t}</span></label>`).join("")}</div><div class="tip" hidden>Pídele el cambio exacto en el mismo chat. Por ejemplo: “más corto”, “sin el saludo” o “que suene a mí, así escribo: [pega un mensaje tuyo]”.</div>`, "Terminé"); alSeguir(() => { const n = $$("input:checked").length; if (n < p.r.length && $(".tip").hidden) { $(".tip").hidden = false; $(".pi .bt").textContent = n ? "Listo, seguir" : "Lo ajusto después"; return; } Z.pts += 10 + n * 5; sigue(); }); };
    const lleva = e0 => { const pc = equipo() === "pc", a = IAS[k]; let e = e0;
      marco("", `<div class="ha">${rey("celular")}<h1>Llévala a ${a.t}</h1></div>${p.d ? `<label class="da"><input type="checkbox" data-da><span>Usar datos de ejemplo, no tengo los míos a la mano</span></label>` : ""}<ol class="gu2"><li><b>1</b><div><h2>Copia tu instrucción</h2><div class="tx">${tx()}</div><button class="lk" data-x="ed">Cambiar algo</button></div></li><li><b>2</b><div><h2>Abre ${a.t} y pégala</h2><p>${pc ? "Haz clic en el cuadro para escribir y presiona Ctrl + V, o Cmd + V en Mac. Luego presiona Enter." : "Deja el dedo un segundo sobre el cuadro para escribir, toca “Pegar” y después la flecha de enviar."}</p>${p.adj ? `<p><b>${p.adj}</b></p>` : ""}${/\[/.test(ins()) ? `<p>Cambia por tus datos lo que está entre corchetes.</p>` : ""}</div></li><li><b>3</b><div><h2>Regresa aquí</h2><p>Lee lo que te contestó y vuelve a esta página. Te espero en este mismo punto.</p></div></li></ol>${p.m ? `<details class="mu"><summary>Ver una respuesta de ejemplo</summary><p>${p.m}</p></details>` : ""}`, "Copiar mi instrucción");
      const pie3 = () => { recuerdaZ({ d, e }); $$(".gu2 li").forEach((x, i) => { x.classList.toggle("ac", i === e); x.classList.toggle("ok", i < e); }); const b = $(".pi");
        b.innerHTML = e === 0 ? `<button class="bt">Copiar mi instrucción</button><button class="lk" data-x="de">Hacerlo después</button>` : e === 1 ? `<a class="bt m" href="${a.web}" target="_blank" rel="noopener">Abrir ${a.t}</a><button class="lk" data-x="cp">Copiar otra vez</button>` : `<button class="bt">Ya me contestó</button><a class="lk" href="${a.web}" target="_blank" rel="noopener">Volver a abrir ${a.t}</a>`;
        const m = b.querySelector(".bt"); m.addEventListener("click", async () => { if (e === 0) { const li = document.createElement("i"); await copia(ins(), li, $(".tx")); if (/Selec/.test(li.textContent)) aviso("Mantén presionado el texto y toca Copiar"); else aviso("Instrucción copiada"); e = 1; pie3(); $(".pi .bt").focus({ preventScroll: true }); } else if (e === 1) { e = 2; recuerdaZ({ d, e }); setTimeout(pie3, 400); } else rub(); });
        b.querySelector("[data-x=cp]")?.addEventListener("click", async () => { const li = document.createElement("i"); await copia(ins(), li, $(".tx")); aviso("Instrucción copiada"); }); b.querySelector("[data-x=de]")?.addEventListener("click", () => { S.toc(); sigue(); });
      }; pie3();
      $("[data-da]")?.addEventListener("change", v => { con.d = v.target.checked; $(".tx").innerHTML = tx(); e = 0; pie3(); }); $("[data-x=ed]").addEventListener("click", () => TIPO.practica(q, d)); };
    alSeguir(() => { S.ok(); lleva(0); }); if (et >= 0) lleva(et);
  }
};
function paso() {
  const p = Z.ps[Z.i], y = p.y; recuerdaZ();
  if (DEMO[y] && !E.vistos[y] && E.nivel < 2) { E.vistos[y] = 1; guarda(); marco("", `<div class="ha">${rey("senala")}<h1>Primero, un ejemplo</h1></div><p class="su">${COMO[y]}</p><div class="dm"></div>`, "Ya entendí, me toca"); demo($(".dm"), DEMO[y]); return alSeguir(paso); }
  TIPO[y](p); const h = $("h1"); if (COMO[y] && !["practica", "clip", "platica"].includes(y) && h && !$(".cm")) (h.closest(".ha") || h).insertAdjacentHTML("afterend", `<p class="su cm">${COMO[y]}</p>`);
  const ha = $(".ma > .ha"), fi = ha?.querySelector(".film"), op = $(".ma > .op, .ma > .cz"), cm = $(".ma > .cm, .ma > .su"); if (fi && op && cm) { const d = document.createElement("div"); d.className = "aso"; op.before(d); d.append(cm, fi); fi.classList.remove("me"); $(".ma").classList.add("con"); }
}
function fin() {
  olvidaZ();
  const l = Z.l, pc = Z.preg ? Z.prim / Z.preg : 1, reto = l.reto, paso5 = !reto || Z.prim >= 5, antes = E.pts;
  if (paso5) { (l.r || []).forEach((_, i) => { E.rep["r" + l.k + "ab"[i]] ||= [1, en(1)]; }); if (l.k) E.hechas[l.k] = Math.max(E.hechas[l.k] || 0, pc === 1 ? 3 : pc >= .7 ? 2 : 1); if (reto) if (l.k === "a6") UNI(l).l.forEach(x => { E.hechas[x.k] ||= 1; }); Z.pts += reto ? 40 : 0; }
  E.pts += Z.pts; E.hoy += Z.pts; if (!E.dias.includes(HOY())) E.dias.push(HOY()); guarda(); S.fin(); const min = Math.max(1, Math.round((Date.now() - Z.ini) / 6e4)), sg = actual();
  pinta(`<div class="le ${paso5 ? "teal" : "crema2"}">${paso5 ? `<div class="cf" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="--x:${i * 29 % 100}%;--t:${(i * 17 % 20) / 10}s;--c:${["#94C4B4", "#F0EDE3", "#fff"][i % 3]};--r:${i * 47 % 360}deg"></i>`).join("")}</div>` : ""}<div class="ma hi">${rey(paso5 ? reto ? "corona" : "celebra" : "anima", "xl")}<h1>${Z.rep ? "Repaso hecho" : reto ? paso5 ? "Esta corona es tuya" : `${Z.prim} de 6. Ya casi` : pc === 1 ? "Perfecta" : "Lección completa"}</h1><p>${reto && !paso5 ? "Las que fallaste te esperan en Repaso. Practícalas y vuelve por tu corona." : reto ? `Dominas el nivel ${UNI(l).t}.` : Z.rep ? "Cada acierto aleja la pregunta. Las que cuestan regresan antes." : `Terminaste “${l.t}”.`}</p><div class="nu"><div><b data-n="${Z.pts}">0</b><span>puntos</span></div><div><b data-n="${Math.round(pc * 100)}">0</b><span>% a la primera</span></div><div><b data-n="${racha()}">0</b><span>${racha() === 1 ? "día seguido" : "días seguidos"}</span></div></div></div><div class="pi">${paso5 && sg && !Z.rep ? `<a class="bt m" href="#l-${sg.k}">Sigue: ${sg.t}</a><a class="lk" href="#ruta">Ver mi ruta</a>` : `<a class="bt${paso5 ? " m" : ""}" href="#${reto && !paso5 ? "repaso" : "ruta"}">${reto && !paso5 ? "Repasar" : "Ver mi ruta"}</a>`}</div></div>`);
  $$("[data-n]").forEach(async b => { const n = +b.dataset.n; if (quieto()) return void (b.textContent = n); for (let i = 1; i <= 24; i++) { b.textContent = Math.round(n * (1 - (1 - i / 24) ** 3)); await espera(28); } });
}

/* ---------- Repaso, biblioteca y perfil ---------- */
function repaso() {
  const n = tocan().length, ids = Object.keys(E.rep).filter(id => POR[id]), prox = ids.map(id => E.rep[id][1]).filter(d => d > HOY()).sort()[0], fijas = ids.filter(id => E.rep[id][0] >= 4).length, dia = d => d === en(1) ? "mañana" : "el " + new Date(d + "T12:00").toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });
  pinta(`<div class="pg ctr">${rey(n ? "anima" : ids.length ? "pulgar" : "invita", "xl")}<h1>${n ? `${n} ${n === 1 ? "pregunta" : "preguntas"} para hoy` : ids.length ? "Vas al día" : "Tu repaso empieza con tu primera lección"}</h1><p>${n ? "Regresan justo cuando empiezas a olvidarlas. Unos minutos hoy valen más que una hora al final." : prox ? `Tu próximo repaso es ${dia(prox)}.` : "Lo que aprendas vuelve aquí en 1, 3, 7, 16 y 35 días, hasta que se queda contigo."}</p>${ids.length ? `<p class="su">${fijas} de ${ids.length} ya están en tu memoria de largo plazo</p>` : ""}<a class="bt m" href="#${n ? "r" : "ruta"}">${n ? "Repasar ahora" : "Ir a mi ruta"}</a>${!n && ids.length ? `<a class="lk" href="#rt">Practicar de todos modos</a>` : ""}</div>${pie("repaso")}`);
}
let tab = "ias"; function biblio() {
  const d = equipo(); const V = { ias: () => `<div class="bi">${Object.values(IAS).map(a => `<article class="${a.col}"><span class="b">De ${a.de}</span><h2>${a.t}</h2><p class="ap">${a.ap}</p><dl><dt>Su fuerte</dt><dd>${a.fuerte}</dd><dt>Elígela si</dt><dd>${a.si}</dd><dt>Ten en cuenta</dt><dd>${a.ojo}</dd></dl><div class="dos"><a class="bt" href="${a[d]}" target="_blank" rel="noopener">${d === "pc" ? "Descargar" : "Instalar"}</a><a class="bt o" href="${a.web}" target="_blank" rel="noopener">Abrir</a></div></article>`).join("")}</div><h2 class="t2">Especialistas</h2><div class="ot">${OTRAS.map(o => `<article><h2>${o.t}</h2><small>${o.de}</small><p>${o.x}</p><a class="lk" href="${o.web}" target="_blank" rel="noopener">Abrir</a></article>`).join("")}</div><p class="su">Revisado en diciembre de 2026. Estas herramientas cambian seguido.</p>`,
    pal: () => `<input type="search" class="bu" placeholder="Buscar una palabra" aria-label="Buscar una palabra"><dl class="gl">${GLOSARIO.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join("")}</dl>`,
    ins: () => `<div class="pls">${PLANTILLAS.map(([t, x], i) => `<article><h2>${t}</h2><p id="t${i}">${esc(x).replace(/\[[^\]]+\]/g, "<mark>$&</mark>")}</p><button class="bt o" data-t="${i}">Copiar</button></article>`).join("")}</div>` };
  pinta(`<div class="pg"><h1>Biblioteca</h1><div class="sg" role="group" aria-label="Secciones">${[["ias", "Las IA"], ["ins", "Instrucciones"], ["pal", "Palabras"]].map(([k, t]) => `<button data-v="${k}" aria-pressed="${k === tab}">${t}</button>`).join("")}</div>${V[tab]()}</div>${pie("libro")}`);
  $$("[data-v]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.v; biblio(); })); $$("[data-t]").forEach(b => b.addEventListener("click", () => copia(PLANTILLAS[b.dataset.t][1], b, $("#t" + b.dataset.t))));
  $(".bu")?.addEventListener("input", e => { const n = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), q = n(e.target.value); $$(".gl div").forEach(x => { x.hidden = !n(x.textContent).includes(q); }); });
}
function perfil() { const h = Object.keys(E.hechas).length; pinta(`<div class="pg"><div class="ha">${rey("feliz")}<h1>${NIV[E.nivel]}</h1></div><div class="nu"><div><b>${E.pts}</b><span>puntos</span></div><div><b>${racha()}</b><span>${racha() === 1 ? "día seguido" : "días seguidos"}</span></div><div><b>${h}</b><span>${h === 1 ? "lección" : "lecciones"}</span></div></div><h2 class="t2">Tu meta diaria</h2><div class="sg">${[[50, "Ligera"], [100, "Constante"], [150, "Intensa"]].map(([n, t]) => `<button data-m="${n}" aria-pressed="${n === E.meta}">${t}, ${n} pts</button>`).join("")}</div><h2 class="t2">Tu trabajo</h2><div class="sg">${Object.entries(RUTAS).map(([k, t]) => `<button data-u="${k}" aria-pressed="${k === ru()}">${t}</button>`).join("")}</div><h2 class="t2">Tu IA para los ejercicios</h2><div class="sg">${Object.keys(IAS).map(k => `<button data-k="${k}" aria-pressed="${k === E.ia}">${IAS[k].t}</button>`).join("")}</div><h2 class="t2">Tu dificultad</h2><div class="sg">${NIV.map((t, i) => `<button data-n="${i}" aria-pressed="${i === E.nivel}">${t}</button>`).join("")}</div><h2 class="t2">Sonidos</h2><div class="sg">${[[1, "Con sonido"], [0, "En silencio"]].map(([k, t]) => `<button data-s="${k}" aria-pressed="${!!k === E.sonido}">${t}</button>`).join("")}</div>${KT ? `<a class="bt o" href="${KT.viejo}#cuenta" style="margin-top:36px">Mi cuenta y mi reconocimiento</a>` : ""}<h2 class="t2">Cómo aprendes con Emma</h2><dl class="mt">${[["Lo haces tú", "Cada lección termina en un trabajo real, hecho en tu IA."], ["Recuerdas sin pistas", "Intentar acordarte fija más que volver a leer."], ["Regresa a tiempo", "Tus preguntas vuelven en 1, 3, 7, 16 y 35 días."], ["Cada vez con menos ayuda", "Empiezas con ejemplos resueltos y terminas escribiendo tus propias instrucciones."]].map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join("")}</dl><button class="lk" data-z>Empezar de cero</button></div>${pie("yo")}`);
  const g = (s, f) => $$(s).forEach(b => b.addEventListener("click", () => { f(b.dataset); guarda(); S.toc(); perfil(); })); g("[data-m]", d => { E.meta = +d.m; }); g("[data-k]", d => { E.ia = d.k; }); g("[data-u]", d => { E.ruta = d.u; }); g("[data-s]", d => { E.sonido = d.s === "1"; }); g("[data-n]", d => { E.nivel = +d.n; });
  $("[data-z]").addEventListener("click", e => { if (!e.target.dataset.ya) { e.target.dataset.ya = 1; e.target.textContent = "Toca otra vez para confirmar"; return; } E = { ...base, hechas: {}, vistos: {}, fallos: [], dias: [], rep: {}, dia: HOY() }; reinicia = true; guarda(); ir("inicio"); }); }
function ruta() { const h = location.hash.slice(1); if (E.nivel === null) return diagnostico(); if (h.startsWith("l-")) return abre(h.slice(2)); ({ r: () => repasa(), rt: () => repasa(1), repaso, libro: biblio, yo: perfil }[h] || mapa)(); }
addEventListener("hashchange", () => { if (!KT || cuenta) ruta(); });
async function entra() {
  try { const c = await api("progreso"); if (c.datos) E = { ...base, ...c.datos }; migra(); c.proyectos.forEach(n => { E.hechas["p" + n] ||= 1; }); if (E.dia !== HOY()) { E.dia = HOY(); E.hoy = 0; } cuenta = c;
    try { const l = JSON.parse(localStorage.getItem(LLAVE + "-c") || "null"); if (l && l.de === c.nombre && l.E.pts > E.pts) { E = { ...base, ...l.E }; migra(); guarda(); } } catch (e) {} ruta(); }
  catch (e) { if (e.code === 401) return salgo(); pinta(`<div class="pg ctr"><h1>Vamos de nuevo</h1><p>${esc(e.message || "Revisa tu conexión.")}</p><button class="bt m">Intentar otra vez</button></div>`); $(".bt").addEventListener("click", entra); }
}
KT ? entra() : ruta();
}
