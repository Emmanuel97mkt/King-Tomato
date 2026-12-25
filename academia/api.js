// Academia King Tomato: registro, acceso con enlace por correo, avance y panel.
// Datos en SQLite dentro del volumen de Railway. Sin dependencias externas.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ENV = process.env;
const EN_RAILWAY = !!ENV.RAILWAY_ENVIRONMENT, CARPETA = ENV.RAILWAY_VOLUME_MOUNT_PATH || (EN_RAILWAY ? "" : path.join(__dirname, "..", "datos"));
const URL_SITIO = ENV.URL_SITIO || "https://kingtomato.com.mx";
const REMITE = ENV.ACADEMIA_REMITE || "Academia King Tomato <academia@kingtomato.com.mx>";
const ADMINS = String(ENV.ACADEMIA_ADMINS || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
const RUTAS = ["empleado", "negocio", "independiente"], MINUTOS = [10, 20, 40, 60], LECCIONES = 12, CURSOS = ["operacion", "edicion"];
const plan = b => RUTAS.includes(b.ruta) && MINUTOS.includes(b.minutos) && [0, 1, 2].includes(b.meta);
const MIN = 60e3, DIA = 864e5;

let db = null;
try {
  if (CARPETA) {
    fs.mkdirSync(CARPETA, { recursive: true });
    const { DatabaseSync } = require("node:sqlite");
    db = new DatabaseSync(path.join(CARPETA, "academia.db"));
    db.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
      CREATE TABLE IF NOT EXISTS alumnos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, correo TEXT NOT NULL UNIQUE, whatsapp TEXT, instagram TEXT, ruta TEXT NOT NULL, minutos INTEGER NOT NULL, meta INTEGER NOT NULL, estado TEXT NOT NULL, avisos INTEGER NOT NULL, alta INTEGER NOT NULL, cupon TEXT, confirmado INTEGER, inicio TEXT, recordado INTEGER);
      CREATE TABLE IF NOT EXISTS enlaces(hash TEXT PRIMARY KEY, alumno INTEGER NOT NULL REFERENCES alumnos(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS sesiones(hash TEXT PRIMARY KEY, alumno INTEGER NOT NULL REFERENCES alumnos(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS avance(alumno INTEGER NOT NULL REFERENCES alumnos(id) ON DELETE CASCADE, leccion INTEGER NOT NULL, dia TEXT NOT NULL, cara INTEGER, PRIMARY KEY(alumno, leccion));
      CREATE TABLE IF NOT EXISTS cupones(codigo TEXT PRIMARY KEY, lugares INTEGER NOT NULL, creada INTEGER NOT NULL, vence INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS opiniones(alumno INTEGER PRIMARY KEY REFERENCES alumnos(id) ON DELETE CASCADE, texto TEXT NOT NULL, publicar INTEGER NOT NULL, sigue TEXT NOT NULL, fecha INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS pagos(id INTEGER PRIMARY KEY, alumno INTEGER REFERENCES alumnos(id) ON DELETE SET NULL, monto INTEGER NOT NULL, metodo TEXT NOT NULL, fecha TEXT NOT NULL, nota TEXT NOT NULL, creado INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS progreso(alumno INTEGER PRIMARY KEY REFERENCES alumnos(id) ON DELETE CASCADE, datos TEXT NOT NULL, fecha INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS gestion(hash TEXT PRIMARY KEY, tipo TEXT NOT NULL, correo TEXT NOT NULL, expira INTEGER NOT NULL);`);
  }
} catch (e) { console.error("Academia sin base de datos:", e.message); db = null; }

const q = (sql, ...a) => db.prepare(sql).all(...a), uno = (sql, ...a) => db.prepare(sql).get(...a), run = (sql, ...a) => db.prepare(sql).run(...a);
const huella = t => crypto.createHash("sha256").update(t).digest("hex"), clave = () => crypto.randomBytes(32).toString("base64url");
const hoy = (t = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City" }).format(t);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Días de estudio seguidos. Sábado y domingo son descanso: no rompen la racha.
function racha(dias, ref = hoy()) {
  const s = new Set(dias); let n = 0; const d = new Date(ref + "T12:00:00Z");
  for (let i = 0; i < 400; i++, d.setUTCDate(d.getUTCDate() - 1)) {
    const k = d.toISOString().slice(0, 10), fin = [0, 6].includes(d.getUTCDay());
    if (s.has(k)) n++; else if (i && !fin) break;
  }
  return n;
}

const cuentas = new Map();
function tope(k, max, ms) { const t = Date.now(), v = (cuentas.get(k) || []).filter(x => t - x < ms); if (v.length >= max) { cuentas.set(k, v); return true; } v.push(t); cuentas.set(k, v); return false; }
setInterval(() => { const t = Date.now(); for (const [k, v] of cuentas) if (!v.length || t - v[v.length - 1] > DIA) cuentas.delete(k); if (db) { run("DELETE FROM enlaces WHERE expira<?", t); run("DELETE FROM sesiones WHERE expira<?", t); run("DELETE FROM gestion WHERE expira<?", t); } }, 60 * MIN).unref();

async function correo(para, asunto, html, texto, op = {}) {
  if (!ENV.RESEND_API_KEY) { if (!EN_RAILWAY) console.log("[correo de prueba]", para, texto); return !EN_RAILWAY; }
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + ENV.RESEND_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ from: op.de || REMITE, reply_to: op.responder || "hola@kingtomato.com.mx", to: [para], subject: asunto, html, text: texto }), signal: AbortSignal.timeout(12000) });
    if (!r.ok) console.error("Resend respondió", r.status); return r.ok;
  } catch (e) { console.error("Correo:", e.message); return false; }
}
function plantilla(titulo, cuerpo, boton, liga) {
  return `<div style="background:#F0EDE3;padding:32px 16px;font-family:Arial,sans-serif;color:#12201f"><div style="max-width:480px;margin:auto;background:#fff;border-radius:28px;padding:36px 28px"><h1 style="font-size:30px;line-height:1.15;margin:0 0 16px;color:#164c4a">${titulo}</h1><p style="font-size:19px;line-height:1.5;margin:0 0 26px">${cuerpo}</p>${liga ? `<a href="${liga}" style="display:block;text-align:center;background:#164c4a;color:#fff;text-decoration:none;font-size:20px;font-weight:bold;padding:20px;border-radius:99px">${boton}</a>` : ""}<p style="font-size:16px;line-height:1.5;color:#5a6664;margin:26px 0 0">Emmanuel Moreno<br>Academia King Tomato, Guadalajara</p></div></div>`;
}
async function mandarEnlace(a) {
  const nuevo = !a.confirmado, t = clave(); run("INSERT INTO enlaces VALUES(?,?,?)", huella(t), a.id, Date.now() + (nuevo ? DIA : 30 * MIN));
  const liga = `${URL_SITIO}/academia#entrar=${t}`, n = esc(a.nombre.split(" ")[0]);
  return nuevo ? correo(a.correo, "Confirma tu correo y activa tu curso", plantilla(`${n}, falta un paso`, "Confirma tu correo con este botón. Después eliges qué día quieres empezar. El enlace dura 24 horas.", "Confirmar mi correo", liga), `Hola, ${a.nombre}. Confirma tu correo aquí: ${liga} (dura 24 horas)`)
    : correo(a.correo, "Tu entrada a la Academia", plantilla(`Hola, ${n}`, "Toca el botón para entrar a tu curso. Funciona una vez y dura 30 minutos.", "Entrar a mi curso", liga), `Hola, ${a.nombre}. Entra a tu curso aquí: ${liga} (funciona una vez y dura 30 minutos)`);
}
const PORTAL = URL_SITIO + "/academia#camino";
const bienvenida = a => correo(a.correo, "Ya estás dentro de thinKING con IA", plantilla("Te doy la bienvenida", `Hola, ${esc(a.nombre.split(" ")[0])}. Tienes 12 proyectos para hacer mejor tu trabajo, a tu ritmo y sin fecha límite.<br><br>El primero toma 12 minutos y te deja la semana ordenada. Ten a la mano tu lista de pendientes.<br><br>Al terminar el primer nivel, comparte tus resultados. Los leo yo.`, "Ir a mi curso", PORTAL), `Hola, ${a.nombre}. Ya estás dentro. Tu primer proyecto toma 12 minutos: ${PORTAL}`);
const recibido = a => correo(a.correo, "Recibí tu registro", plantilla(`Gracias, ${esc(a.nombre.split(" ")[0])}`, "Tu registro a thinKING con IA está listo. El curso cuesta $999 MXN, precio final. Te escribo por WhatsApp para completar tu pago y activar tu acceso.<br><br>Si tienes un cupón, regístrate de nuevo con este mismo correo y escríbelo en el último paso."), `Gracias, ${a.nombre}. Tu registro está listo. Te escribo por WhatsApp para completar tu pago.`);
// El día que cada quien eligió para empezar, un correo por la mañana
async function avisaInicio(ahora = Date.now()) {
  if (!db || +new Intl.DateTimeFormat("en-GB", { timeZone: "America/Mexico_City", hour: "2-digit", hourCycle: "h23" }).format(ahora) < 7) return;
  for (const a of q("SELECT * FROM alumnos a WHERE estado='activo' AND confirmado IS NOT NULL AND inicio<=? AND recordado IS NULL AND NOT EXISTS(SELECT 1 FROM avance v WHERE v.alumno=a.id)", hoy(ahora))) {
    if (!run("UPDATE alumnos SET recordado=? WHERE id=? AND recordado IS NULL", ahora, a.id).changes) continue;
    const n = esc(a.nombre.split(" ")[0]);
    if (!(await correo(a.correo, "Hoy empiezas", plantilla(`${n}, hoy es el día`, "Elegiste hoy para empezar. Tu primer proyecto toma 12 minutos y te deja la semana ordenada.", "Empezar mi primer proyecto", PORTAL), `${a.nombre}, hoy empiezas. Tu primer proyecto toma 12 minutos: ${PORTAL}`))) run("UPDATE alumnos SET recordado=NULL WHERE id=?", a.id);
  }
}
setInterval(() => avisaInicio().catch(e => console.error("Avisos:", e.message)), 20 * MIN).unref();

const nom = v => String(v || "").replace(/[\s<>]+/g, " ").trim().slice(0, 60);
// Un cupón lo comparten varias personas y se agota por lugares o por fecha.
// Quien se registra y no confirma su correo en 3 días libera su lugar.
const usados = c => uno("SELECT COUNT(*) n FROM alumnos WHERE cupon=? AND (confirmado IS NOT NULL OR alta>?)", c, Date.now() - 3 * DIA).n;
const cupon = c => { c = String(c || "").trim().toUpperCase(); const x = /^[A-Z0-9]{4,16}$/.test(c) && uno("SELECT * FROM cupones WHERE codigo=? AND vence>?", c, Date.now()); if (!x) return; x.quedan = x.lugares - usados(c); return x.quedan > 0 ? x : undefined; };

const leer = req => new Promise((ok, mal) => { let b = ""; req.on("data", c => { b += c; if (b.length > 8192) { mal(new Error("grande")); req.destroy(); } }); req.on("end", () => { try { const j = JSON.parse(b || "{}"); ok(j && typeof j === "object" ? j : {}); } catch (e) { mal(e); } }); req.on("error", mal); });
const galleta = req => (/(?:^|;\s*)academia=([\w-]{20,})/.exec(req.headers.cookie || "") || [])[1];
const seguro = req => (req.headers["x-forwarded-proto"] || "") === "https" ? "; Secure" : "";
const quien = req => { const g = galleta(req); return g && uno("SELECT a.* FROM sesiones s JOIN alumnos a ON a.id=s.alumno WHERE s.hash=? AND s.expira>? AND a.estado='activo'", huella(g), Date.now()); };
// El Panel de Gestión tiene su propia entrada por correo, sin registrarse como alumno
const METODOS = ["transferencia", "efectivo", "tarjeta", "otro"];
const llave = req => (/(?:^|;\s*)gestion=([\w-]{20,})/.exec(req.headers.cookie || "") || [])[1];
const gestor = req => { const g = llave(req), x = g && uno("SELECT correo FROM gestion WHERE hash=? AND tipo='sesion' AND expira>?", huella(g), Date.now()); return !!x && ADMINS.includes(x.correo); };
const esAdmin = a => !!a && ADMINS.includes(a.correo);

function ficha(a) {
  const av = q("SELECT leccion, dia, cara FROM avance WHERE alumno=? ORDER BY leccion", a.id);
  return { nombre: a.nombre, ruta: a.ruta, minutos: a.minutos, meta: a.meta, hechas: av.map(x => x.leccion), racha: racha(av.map(x => x.dia)), hoy: av.filter(x => x.dia === hoy()).map(x => x.leccion), admin: esAdmin(a), inicio: a.inicio || "", opinion: !!uno("SELECT 1 x FROM opiniones WHERE alumno=?", a.id) };
}

// Avance de la ruta nueva. Se limpia campo por campo y se une con lo guardado, así dos dispositivos no se pisan
const ent = (v, max) => Math.min(max, Math.max(0, Math.round(Number(v)) || 0)), esDia = d => typeof d === "string" && /^\d{4}-\d\d-\d\d$/.test(d);
function limpia(b) {
  const o = v => v && typeof v === "object" && !Array.isArray(v) ? v : {}, h = {}, vi = {}, rep = {};
  for (const [k, v] of Object.entries(o(b.hechas)).slice(0, 60)) if (/^[abpc]\d{1,2}$/.test(k) && ent(v, 3)) h[k] = ent(v, 3);
  for (const k of Object.keys(o(b.vistos)).slice(0, 30)) if (/^[a-z]{2,14}$/.test(k)) vi[k] = 1;
  for (const [k, v] of Object.entries(o(b.rep)).slice(0, 250)) if (/^(q\d{1,3}|r[abp]\d{1,2}[ab])$/.test(k) && Array.isArray(v) && ent(v[0], 5) && esDia(v[1])) rep[k] = [ent(v[0], 5), v[1]];
  const l = (v, f, n) => Array.isArray(v) ? [...new Set(v.filter(f))].slice(-n) : [];
  return { nivel: [0, 1, 2].includes(b.nivel) ? b.nivel : null, ia: ["chatgpt", "gemini", "claude"].includes(b.ia) ? b.ia : "", pts: ent(b.pts, 1e6), hechas: h, vistos: vi, fallos: l(b.fallos, x => typeof x === "string" && /^q\d{1,3}$/.test(x), 120), dias: l(b.dias, esDia, 120), sonido: b.sonido !== false, meta: [50, 100, 150].includes(b.meta) ? b.meta : 50, hoy: ent(b.hoy, 1e5), dia: esDia(b.dia) ? b.dia : "", rep, ruta: ["empleado", "negocio", "independiente"].includes(b.ruta) ? b.ruta : "" };
}
const progreso = id => { const x = uno("SELECT datos FROM progreso WHERE alumno=?", id); try { return x ? limpia(JSON.parse(x.datos)) : null; } catch (e) { return null; } };
function guardaProgreso(id, b) {
  const n = limpia(b), v = b.reinicia === true ? null : progreso(id);
  if (v) { for (const k in v.hechas) n.hechas[k] = Math.max(n.hechas[k] || 0, v.hechas[k]); Object.assign(n.vistos, v.vistos); n.rep = Object.assign({}, v.rep, n.rep); if (!n.ruta) n.ruta = v.ruta; n.pts = Math.max(n.pts, v.pts); n.dias = [...new Set([...v.dias, ...n.dias])].sort().slice(-120); if (n.nivel === null) n.nivel = v.nivel; if (v.dia === n.dia) n.hoy = Math.max(n.hoy, v.hoy); }
  run("INSERT INTO progreso VALUES(?,?,?) ON CONFLICT(alumno) DO UPDATE SET datos=excluded.datos, fecha=excluded.fecha", id, JSON.stringify(n), Date.now()); return n;
}

const sitio = require("./sitio")({ db, q, uno, run, tope, hoy, correo, plantilla, esc, MIN, DIA, CARPETA, ADMINS });

module.exports = async function academia(req, res, ruta, SEG) {
  const di = (code, obj, extra) => { res.writeHead(code, Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, SEG, extra)); res.end(JSON.stringify(obj)); };
  try {
    if (!db || (EN_RAILWAY && !ENV.RESEND_API_KEY)) return di(503, { error: "La Academia abre muy pronto." });
    const que = ruta.replace("/api/academia/", ""), ip = String(req.headers["x-real-ip"] || req.socket.remoteAddress || "");
    if (req.method === "GET") {
      const a = quien(req);
      if (que === "progreso") return a ? di(200, { nombre: a.nombre, ruta: a.ruta, admin: esAdmin(a), proyectos: q("SELECT leccion FROM avance WHERE alumno=? ORDER BY leccion", a.id).map(x => x.leccion), datos: progreso(a.id) }) : di(401, { error: "Entra con tu correo." });
      if (que === "yo") return a ? di(200, ficha(a)) : di(401, { error: "Entra con tu correo." });
      if (que === "panel" && (gestor(req) || esAdmin(a))) {
        const av = q("SELECT alumno, leccion, dia, cara FROM avance");
        return di(200, { alumnos: q("SELECT id,nombre,correo,whatsapp,instagram,ruta,minutos,meta,estado,avisos,alta,cupon,confirmado,inicio FROM alumnos ORDER BY alta DESC").filter(x => !ADMINS.includes(x.correo)).map(x => { const m = av.filter(v => v.alumno === x.id); return Object.assign({}, x, { hechas: m.length, racha: racha(m.map(v => v.dia)), ultima: m.map(v => v.dia).sort().pop() || "" }); }), caras: av.map(v => [v.leccion, v.cara]), cupones: q("SELECT codigo,lugares,vence FROM cupones ORDER BY creada DESC").map(c => Object.assign({}, c, { usados: usados(c.codigo) })), opiniones: q("SELECT a.nombre, o.texto, o.publicar, o.sigue FROM opiniones o JOIN alumnos a ON a.id=o.alumno ORDER BY o.fecha DESC"), pagos: q("SELECT p.id, p.alumno, p.contacto, COALESCE(a.nombre, c.nombre) nombre, p.concepto, p.monto, p.metodo, p.fecha, p.nota FROM pagos p LEFT JOIN alumnos a ON a.id=p.alumno LEFT JOIN contactos c ON c.id=p.contacto ORDER BY p.fecha DESC, p.id DESC"), contactos: sitio.contactos(), meta: +(sitio.ajuste("meta") || 0), hoy: hoy() });
      }
      if (["metricas", "imagenes"].includes(que) && (gestor(req) || esAdmin(a))) return di(200, que === "imagenes" ? sitio.galeria() : sitio.metricas(+new URL(req.url, "http://x").searchParams.get("dias")));
      return di(["panel", "metricas", "imagenes"].includes(que) ? 403 : 404, { error: "Sin acceso." });
    }
    if (req.method !== "POST") return di(405, { error: "Método no permitido." });
    // Solo se aceptan envíos hechos desde la propia página
    let origen = ""; try { origen = new URL(req.headers.origin || "").host; } catch (e) {}
    if (que === "imagen" && origen === req.headers.host) {
      if (!gestor(req) && !esAdmin(quien(req))) return di(401, { error: "Entra de nuevo al panel." });
      const e = await sitio.subir(req, new URL(req.url, "http://x").searchParams.get("ruta")); return e ? di(400, { error: e }) : di(200, { ok: true });
    }
    if (origen !== req.headers.host || !/^application\/json/.test(req.headers["content-type"] || "")) return di(403, { error: "Envío no permitido." });
    let b; try { b = await leer(req); } catch (e) { return di(400, { error: "Revisa los datos e intenta de nuevo." }); }

    if (que === "visita") { if (!gestor(req)) sitio.visita(req, b, ip); return di(200, {}); }
    if (que === "contacto") { const [c, e] = sitio.nuevoContacto(b, ip); return di(c, e ? { error: e } : { ok: true }); }
    if (que === "cupon") {
      if (tope("i" + ip, 30, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const i = cupon(b.codigo); return i ? di(200, { codigo: i.codigo, vence: i.vence, quedan: i.quedan }) : di(410, { error: "Este cupón ya se agotó o venció." });
    }
    if (que === "registro") {
      if (tope("r" + ip, 8, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const nombre = nom(b.nombre), mail = String(b.correo || "").trim().toLowerCase().slice(0, 120), wa = String(b.whatsapp || "").replace(/\D/g, "").slice(0, 15);
      if (nombre.length < 2) return di(400, { error: "Escribe tu nombre." });
      if (!/^[^\s@"<>]+@[^\s@"<>]+\.[a-z]{2,}$/.test(mail)) return di(400, { error: "Revisa tu correo, parece que le falta algo." });
      if (wa.length < 10) return di(400, { error: "Tu WhatsApp lleva 10 números." });
      if (!plan(b)) return di(400, { error: "Elige tu camino, tu meta y tus minutos." });
      if (b.codigo && b.compromiso !== true) return di(400, { error: "Marca tu compromiso para activar tu descuento." });
      if (b.acepta !== true) return di(400, { error: "Acepta el aviso de privacidad para continuar." });
      const inv = b.codigo ? cupon(b.codigo) : undefined, entra = ADMINS.includes(mail) || !!inv;
      if (b.codigo && !entra) return di(410, { error: "Este cupón ya se agotó o venció. Escríbeme por Instagram y lo vemos." });
      let a = uno("SELECT * FROM alumnos WHERE correo=?", mail); const cod = inv ? inv.codigo : null, trae = () => uno("SELECT * FROM alumnos WHERE correo=?", mail);
      if (!a) { run("INSERT INTO alumnos(nombre,correo,whatsapp,ruta,minutos,meta,estado,avisos,alta,cupon) VALUES(?,?,?,?,?,?,?,?,?,?)", nombre, mail, wa, b.ruta, b.minutos, b.meta, entra ? "activo" : "espera", b.avisos === true ? 1 : 0, Date.now(), cod); a = trae(); if (!entra && !tope("c" + mail, 4, 60 * MIN)) recibido(a); }
      else if (entra && a.estado === "espera") { run("UPDATE alumnos SET estado='activo', cupon=?, alta=? WHERE id=?", cod, Date.now(), a.id); a = trae(); }
      else if (cod && !a.confirmado) { run("UPDATE alumnos SET cupon=?, alta=? WHERE id=?", cod, Date.now(), a.id); }
      // La respuesta depende solo de lo enviado, así no revela si un correo ya existía
      if (a.estado === "activo" && !tope("c" + mail, 4, 60 * MIN) && !(await mandarEnlace(a)) && entra) return di(502, { error: "Tu registro quedó listo, pero el correo tardó. Intenta entrar en unos minutos." });
      return di(200, { espera: !entra });
    }
    if (que === "entrar") {
      const mail = String(b.correo || "").trim().toLowerCase().slice(0, 120);
      if (tope("e" + ip, 12, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const a = uno("SELECT * FROM alumnos WHERE correo=? AND estado='activo'", mail);
      if (a && !tope("c" + mail, 4, 60 * MIN)) mandarEnlace(a);
      return di(200, { ok: true });
    }
    if (que === "canje") {
      if (tope("k" + ip, 30, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const h = huella(String(b.t || "")), e = uno("SELECT * FROM enlaces WHERE hash=? AND expira>?", h, Date.now());
      if (!e || !run("DELETE FROM enlaces WHERE hash=?", h).changes) return di(410, { error: "Este enlace ya se usó o venció. Pide uno nuevo, toma un minuto." });
      const s = clave(); run("INSERT INTO sesiones VALUES(?,?,?)", huella(s), e.alumno, Date.now() + 90 * DIA);
      const al = uno("SELECT * FROM alumnos WHERE id=?", e.alumno), nuevo = !al.confirmado;
      if (nuevo) { run("UPDATE alumnos SET confirmado=? WHERE id=?", Date.now(), al.id); bienvenida(al); }
      return di(200, { ok: true, nuevo }, { "Set-Cookie": `academia=${s}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${90 * 86400}${seguro(req)}` });
    }
    if (que === "gestion-entrar") {
      const mail = String(b.correo || "").trim().toLowerCase().slice(0, 120);
      if (tope("g" + ip, 8, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      if (ADMINS.includes(mail) && !tope("gc" + mail, 5, 60 * MIN)) {
        const t = clave(), liga = `${URL_SITIO}/paneldegestion#entrar=${t}`; run("INSERT INTO gestion VALUES(?,?,?,?)", huella(t), "enlace", mail, Date.now() + 15 * MIN);
        correo(mail, "Entra a tu Panel de Gestión", plantilla("Tu Panel de Gestión", "Toca el botón para entrar. Funciona una vez y dura 15 minutos. Si no lo pediste, ignora este correo.", "Entrar al panel", liga), `Entra a tu Panel de Gestión: ${liga} (funciona una vez y dura 15 minutos)`);
      }
      return di(200, { ok: true });
    }
    if (que === "gestion-canje") {
      if (tope("gk" + ip, 20, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const h = huella(String(b.t || "")), e = uno("SELECT * FROM gestion WHERE hash=? AND tipo='enlace' AND expira>?", h, Date.now());
      if (!e || !run("DELETE FROM gestion WHERE hash=?", h).changes) return di(410, { error: "Este enlace ya se usó o venció. Pide uno nuevo." });
      const s = clave(); run("INSERT INTO gestion VALUES(?,?,?,?)", huella(s), "sesion", e.correo, Date.now() + 30 * DIA);
      return di(200, { ok: true }, { "Set-Cookie": `gestion=${s}; Path=/api/academia; HttpOnly; SameSite=Strict; Max-Age=${30 * 86400}${seguro(req)}` });
    }
    if (que === "gestion-salir") { run("DELETE FROM gestion WHERE hash=?", huella(llave(req) || "")); return di(200, { ok: true }, { "Set-Cookie": "gestion=; Path=/api/academia; HttpOnly; SameSite=Strict; Max-Age=0" }); }
    const a = quien(req), jefe = gestor(req) || esAdmin(a);
    if (jefe && ["pago", "quitar-pago", "acceso", "reenviar", "cerrar-cupon", "contacto-guardar", "contacto-borrar", "meta", "imagen-original"].includes(que)) {
      if (que === "quitar-pago") return di(200, { ok: !!run("DELETE FROM pagos WHERE id=?", Number(b.id) || 0).changes });
      if (que === "cerrar-cupon") return di(200, { ok: !!run("UPDATE cupones SET vence=? WHERE codigo=? AND vence>?", Date.now(), String(b.codigo || ""), Date.now()).changes });
      if (que === "contacto-guardar") { const e = sitio.guardaContacto(b); return e ? di(400, { error: e }) : di(200, { ok: true }); }
      if (que === "contacto-borrar") return di(200, { ok: !!run("DELETE FROM contactos WHERE id=?", Number(b.id) || 0).changes });
      if (que === "meta") { const m = Math.round(Number(b.monto) * 100); if (!(m >= 0 && m <= 1e9)) return di(400, { error: "Escribe tu meta en pesos." }); sitio.ajuste("meta", m); return di(200, { ok: true }); }
      if (que === "imagen-original") { sitio.original(String(b.ruta || "")); return di(200, { ok: true }); }
      const deContacto = que === "pago" && b.contacto === true;
      const x = uno(`SELECT * FROM ${deContacto ? "contactos" : "alumnos"} WHERE id=?`, Number(b.id) || 0); if (!x) return di(404, { error: "No está en tu lista." });
      if (que === "acceso") { run("UPDATE alumnos SET estado=? WHERE id=?", b.activo === true ? "activo" : "pausa", x.id); return di(200, { ok: true }); }
      if (que === "reenviar") return x.estado === "activo" ? di(200, { ok: await mandarEnlace(x) }) : di(400, { error: "Primero dale acceso." });
      const m = Math.round(Number(b.monto) * 100), f = String(b.fecha || "");
      if (!(m > 0 && m <= 10000000)) return di(400, { error: "Escribe el monto que recibiste." });
      if (!METODOS.includes(b.metodo)) return di(400, { error: "Elige cómo te pagó." });
      if (!/^\d{4}-\d\d-\d\d$/.test(f) || isNaN(Date.parse(f)) || f > hoy()) return di(400, { error: "Revisa la fecha del pago." });
      run("INSERT INTO pagos(alumno,contacto,concepto,monto,metodo,fecha,nota,creado) VALUES(?,?,?,?,?,?,?,?)", deContacto ? null : x.id, deContacto ? x.id : null, nom(b.concepto) || (deContacto ? "Servicio" : "Curso thinKING con IA"), m, b.metodo, f, String(b.nota || "").replace(/[<>]/g, "").trim().slice(0, 160), Date.now());
      if (deContacto) { run("UPDATE contactos SET estado='ganado', seguimiento='' WHERE id=?", x.id); return di(200, { ok: true, correo: true }); }
      if (b.acceso !== true || x.estado === "activo") return di(200, { ok: true, correo: true });
      run("UPDATE alumnos SET estado='activo' WHERE id=?", x.id); return di(200, { ok: true, correo: await mandarEnlace(x) });
    }
    if (!a && !(jefe && ["crear-cupon", "activar"].includes(que))) return di(401, { error: "Entra con tu correo." });
    if (que === "progreso") return di(200, { datos: guardaProgreso(a.id, b) });
    if (que === "hecho") {
      const n = Number(b.leccion), cara = [1, 2, 3].includes(b.cara) ? b.cara : null, max = (uno("SELECT MAX(leccion) m FROM avance WHERE alumno=?", a.id).m || 0) + 1;
      if (!Number.isInteger(n) || n < 1 || n > LECCIONES || n > max) return di(400, { error: "Termina primero la lección anterior." });
      run("INSERT INTO avance VALUES(?,?,?,?) ON CONFLICT(alumno,leccion) DO UPDATE SET cara=excluded.cara", a.id, n, hoy(), cara); return di(200, ficha(a));
    }
    if (que === "plan" && plan(b)) { run("UPDATE alumnos SET ruta=?, minutos=?, meta=? WHERE id=?", b.ruta, b.minutos, b.meta, a.id); return di(200, ficha(uno("SELECT * FROM alumnos WHERE id=?", a.id))); }
    if (que === "salir") { run("DELETE FROM sesiones WHERE hash=?", huella(galleta(req))); return di(200, { ok: true }, { "Set-Cookie": "academia=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" }); }
    if (que === "borrar" && b.confirmo === true) { run("DELETE FROM alumnos WHERE id=?", a.id); return di(200, { ok: true }, { "Set-Cookie": "academia=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" }); }
    if (que === "inicio") {
      const f = String(b.fecha || ""); if (!/^\d{4}-\d\d-\d\d$/.test(f) || isNaN(Date.parse(f)) || f < hoy() || f > hoy(Date.now() + 180 * DIA)) return di(400, { error: "Elige una fecha de hoy en adelante." });
      run("UPDATE alumnos SET inicio=?, recordado=? WHERE id=?", f, f === hoy() ? Date.now() : null, a.id); return di(200, ficha(uno("SELECT * FROM alumnos WHERE id=?", a.id)));
    }
    if (que === "opinion") {
      const t = String(b.texto || "").replace(/[<>]/g, "").trim().slice(0, 800);
      if (uno("SELECT COUNT(*) n FROM avance WHERE alumno=?", a.id).n < 4) return di(400, { error: "Termina primero el nivel Domina." });
      if (t.length < 20) return di(400, { error: "Cuéntame un poco más, con una o dos frases está bien." });
      run("INSERT INTO opiniones VALUES(?,?,?,?,?) ON CONFLICT(alumno) DO UPDATE SET texto=excluded.texto, publicar=excluded.publicar, sigue=excluded.sigue, fecha=excluded.fecha", a.id, t, b.publicar === true ? 1 : 0, CURSOS.includes(b.sigue) ? b.sigue : "", Date.now()); return di(200, ficha(a));
    }
    if (que === "crear-cupon" && jefe) {
      const c = String(b.codigo || "").trim().toUpperCase(), l = Number(b.lugares), d = Number(b.dias);
      if (!/^[A-Z0-9]{4,16}$/.test(c)) return di(400, { error: "El código lleva de 4 a 16 letras o números, sin espacios." });
      if (!Number.isInteger(l) || l < 1 || l > 500 || !Number.isInteger(d) || d < 1 || d > 60) return di(400, { error: "Escribe de 1 a 500 lugares y de 1 a 60 días." });
      run("INSERT INTO cupones VALUES(?,?,?,?) ON CONFLICT(codigo) DO UPDATE SET lugares=excluded.lugares, vence=excluded.vence", c, l, Date.now(), Date.now() + d * DIA); return di(200, { codigo: c });
    }
    if (que === "activar" && jefe) { const x = uno("SELECT * FROM alumnos WHERE id=?", Number(b.id) || 0); if (!x) return di(404, { error: "No está ese alumno." }); run("UPDATE alumnos SET estado='activo' WHERE id=?", x.id); return di(200, { ok: await mandarEnlace(x) }); }
    return di(404, { error: "Sin acceso." });
  } catch (e) { console.error("Academia:", e); if (!res.headersSent) di(500, { error: "Algo falló de nuestro lado. Intenta de nuevo." }); }
};
module.exports.archivo = sitio.archivo; module.exports.editable = sitio.editable; module.exports.racha = racha; module.exports.avisaInicio = avisaInicio;
