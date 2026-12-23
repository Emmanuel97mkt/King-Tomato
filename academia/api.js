// Academia King Tomato: registro, acceso con enlace por correo, avance y panel.
// Datos en SQLite dentro del volumen de Railway. Sin dependencias externas.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ENV = process.env;
const EN_RAILWAY = !!ENV.RAILWAY_ENVIRONMENT, CARPETA = ENV.RAILWAY_VOLUME_MOUNT_PATH || (EN_RAILWAY ? "" : path.join(__dirname, "..", "datos"));
const URL_SITIO = ENV.URL_SITIO || "https://kingtomato.com.mx";
const REMITE = ENV.ACADEMIA_REMITE || "Academia King Tomato <academia@kingtomato.com.mx>";
const ADMINS = String(ENV.ACADEMIA_ADMINS || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
const RUTAS = ["empleado", "negocio", "independiente"], MINUTOS = [10, 20, 40, 60], LECCIONES = 12, CURSOS = ["operacion", "edicion"], VENCE = 7;
const plan = b => RUTAS.includes(b.ruta) && MINUTOS.includes(b.minutos) && [0, 1, 2].includes(b.meta);
const MIN = 60e3, DIA = 864e5;

let db = null;
try {
  if (CARPETA) {
    fs.mkdirSync(CARPETA, { recursive: true });
    const { DatabaseSync } = require("node:sqlite");
    db = new DatabaseSync(path.join(CARPETA, "academia.db"));
    db.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
      CREATE TABLE IF NOT EXISTS alumnos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, correo TEXT NOT NULL UNIQUE, whatsapp TEXT, instagram TEXT, ruta TEXT NOT NULL, minutos INTEGER NOT NULL, meta INTEGER NOT NULL, estado TEXT NOT NULL, avisos INTEGER NOT NULL, alta INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS enlaces(hash TEXT PRIMARY KEY, alumno INTEGER NOT NULL REFERENCES alumnos(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS sesiones(hash TEXT PRIMARY KEY, alumno INTEGER NOT NULL REFERENCES alumnos(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS avance(alumno INTEGER NOT NULL REFERENCES alumnos(id) ON DELETE CASCADE, leccion INTEGER NOT NULL, dia TEXT NOT NULL, cara INTEGER, PRIMARY KEY(alumno, leccion));
      CREATE TABLE IF NOT EXISTS invitaciones(codigo TEXT PRIMARY KEY, nombre TEXT NOT NULL, creada INTEGER NOT NULL, vence INTEGER NOT NULL, alumno INTEGER, usada INTEGER);
      CREATE TABLE IF NOT EXISTS opiniones(alumno INTEGER PRIMARY KEY REFERENCES alumnos(id) ON DELETE CASCADE, texto TEXT NOT NULL, publicar INTEGER NOT NULL, sigue TEXT NOT NULL, fecha INTEGER NOT NULL);`);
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
setInterval(() => { const t = Date.now(); for (const [k, v] of cuentas) if (!v.length || t - v[v.length - 1] > DIA) cuentas.delete(k); if (db) { run("DELETE FROM enlaces WHERE expira<?", t); run("DELETE FROM sesiones WHERE expira<?", t); } }, 60 * MIN).unref();

async function correo(para, asunto, html, texto) {
  if (!ENV.RESEND_API_KEY) { if (!EN_RAILWAY) console.log("[correo de prueba]", para, texto); return !EN_RAILWAY; }
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + ENV.RESEND_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ from: REMITE, reply_to: "hola@kingtomato.com.mx", to: [para], subject: asunto, html, text: texto }), signal: AbortSignal.timeout(12000) });
    if (!r.ok) console.error("Resend respondió", r.status); return r.ok;
  } catch (e) { console.error("Correo:", e.message); return false; }
}
function plantilla(titulo, cuerpo, boton, liga) {
  return `<div style="background:#F0EDE3;padding:32px 16px;font-family:Arial,sans-serif;color:#12201f"><div style="max-width:480px;margin:auto;background:#fff;border-radius:28px;padding:36px 28px"><h1 style="font-size:30px;line-height:1.15;margin:0 0 16px;color:#164c4a">${titulo}</h1><p style="font-size:19px;line-height:1.5;margin:0 0 26px">${cuerpo}</p>${liga ? `<a href="${liga}" style="display:block;text-align:center;background:#164c4a;color:#fff;text-decoration:none;font-size:20px;font-weight:bold;padding:20px;border-radius:99px">${boton}</a>` : ""}<p style="font-size:16px;line-height:1.5;color:#5a6664;margin:26px 0 0">Emmanuel Moreno<br>Academia King Tomato, Guadalajara</p></div></div>`;
}
async function mandarEnlace(a) {
  const t = clave(); run("INSERT INTO enlaces VALUES(?,?,?)", huella(t), a.id, Date.now() + 30 * MIN);
  const liga = `${URL_SITIO}/academia#entrar=${t}`, n = esc(a.nombre.split(" ")[0]);
  return correo(a.correo, "Tu entrada a la Academia", plantilla(`Hola, ${n}`, "Toca el botón para entrar a tu curso. Funciona una vez y dura 30 minutos.", "Entrar a mi curso", liga), `Hola, ${a.nombre}. Entra a tu curso aquí: ${liga} (funciona una vez y dura 30 minutos)`);
}

const nom = v => String(v || "").replace(/[\s<>]+/g, " ").trim().slice(0, 60);
// Cupón personal de un solo uso, por ejemplo LAURA-7K3PQ
const invitacion = c => { c = String(c || "").trim().toUpperCase(); return /^[A-Z0-9]{2,10}-[A-Z0-9]{5}$/.test(c) ? uno("SELECT * FROM invitaciones WHERE codigo=? AND usada IS NULL AND vence>?", c, Date.now()) : undefined; };
const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const cupon = n => (n.split(" ")[0].normalize("NFD").replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 10).padEnd(2, "K")) + "-" + Array.from({ length: 5 }, () => ABC[crypto.randomInt(ABC.length)]).join("");

const leer = req => new Promise((ok, mal) => { let b = ""; req.on("data", c => { b += c; if (b.length > 8192) { mal(new Error("grande")); req.destroy(); } }); req.on("end", () => { try { const j = JSON.parse(b || "{}"); ok(j && typeof j === "object" ? j : {}); } catch (e) { mal(e); } }); req.on("error", mal); });
const galleta = req => (/(?:^|;\s*)academia=([\w-]{20,})/.exec(req.headers.cookie || "") || [])[1];
const seguro = req => (req.headers["x-forwarded-proto"] || "") === "https" ? "; Secure" : "";
const quien = req => { const g = galleta(req); return g && uno("SELECT a.* FROM sesiones s JOIN alumnos a ON a.id=s.alumno WHERE s.hash=? AND s.expira>? AND a.estado='activo'", huella(g), Date.now()); };
const esAdmin = a => !!a && ADMINS.includes(a.correo);

function ficha(a) {
  const av = q("SELECT leccion, dia, cara FROM avance WHERE alumno=? ORDER BY leccion", a.id);
  return { nombre: a.nombre, ruta: a.ruta, minutos: a.minutos, meta: a.meta, hechas: av.map(x => x.leccion), racha: racha(av.map(x => x.dia)), hoy: av.filter(x => x.dia === hoy()).map(x => x.leccion), admin: esAdmin(a), opinion: !!uno("SELECT 1 x FROM opiniones WHERE alumno=?", a.id) };
}

module.exports = async function academia(req, res, ruta, SEG) {
  const di = (code, obj, extra) => { res.writeHead(code, Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, SEG, extra)); res.end(JSON.stringify(obj)); };
  try {
    if (!db) return di(503, { error: "La Academia abre muy pronto." });
    const que = ruta.replace("/api/academia/", ""), ip = String(req.headers["x-real-ip"] || req.socket.remoteAddress || "");
    if (req.method === "GET") {
      const a = quien(req);
      if (que === "yo") return a ? di(200, ficha(a)) : di(401, { error: "Entra con tu correo." });
      if (que === "panel" && esAdmin(a)) {
        const av = q("SELECT alumno, leccion, dia, cara FROM avance");
        return di(200, { alumnos: q("SELECT id,nombre,correo,whatsapp,instagram,ruta,minutos,meta,estado,avisos,alta FROM alumnos ORDER BY alta DESC").map(x => { const m = av.filter(v => v.alumno === x.id); return Object.assign({}, x, { hechas: m.length, racha: racha(m.map(v => v.dia)), ultima: m.map(v => v.dia).sort().pop() || "" }); }), caras: av.map(v => [v.leccion, v.cara]), invitaciones: q("SELECT codigo,nombre,vence,usada FROM invitaciones ORDER BY creada DESC LIMIT 200"), opiniones: q("SELECT a.nombre, o.texto, o.publicar, o.sigue FROM opiniones o JOIN alumnos a ON a.id=o.alumno ORDER BY o.fecha DESC") });
      }
      return di(que === "panel" ? 403 : 404, { error: "Sin acceso." });
    }
    if (req.method !== "POST") return di(405, { error: "Método no permitido." });
    // Solo se aceptan envíos hechos desde la propia página
    let origen = ""; try { origen = new URL(req.headers.origin || "").host; } catch (e) {}
    if (origen !== req.headers.host || !/^application\/json/.test(req.headers["content-type"] || "")) return di(403, { error: "Envío no permitido." });
    let b; try { b = await leer(req); } catch (e) { return di(400, { error: "Revisa los datos e intenta de nuevo." }); }

    if (que === "invitacion") {
      if (tope("i" + ip, 30, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const i = invitacion(b.codigo); return i ? di(200, { codigo: i.codigo, nombre: i.nombre, vence: i.vence }) : di(410, { error: "Este cupón ya se usó o venció." });
    }
    if (que === "registro") {
      if (tope("r" + ip, 8, 60 * MIN)) return di(429, { error: "Espera unos minutos e intenta de nuevo." });
      const nombre = nom(b.nombre), ig = String(b.instagram || "").trim().replace(/^@/, "").slice(0, 30), mail = String(b.correo || "").trim().toLowerCase().slice(0, 120), wa = String(b.whatsapp || "").replace(/\D/g, "").slice(0, 15);
      if (nombre.length < 2) return di(400, { error: "Escribe tu nombre." });
      if (!/^[^\s@"<>]+@[^\s@"<>]+\.[a-z]{2,}$/.test(mail)) return di(400, { error: "Revisa tu correo, parece que le falta algo." });
      if (wa.length < 10) return di(400, { error: "Tu WhatsApp lleva 10 números." });
      if (ig && !/^[\w.]+$/.test(ig)) return di(400, { error: "Escribe solo tu usuario de Instagram." });
      if (!plan(b)) return di(400, { error: "Elige tu camino, tu meta y tus minutos." });
      if (b.codigo && b.compromiso !== true) return di(400, { error: "Falta tu compromiso para usar el cupón." });
      if (b.acepta !== true) return di(400, { error: "Acepta el aviso de privacidad para continuar." });
      const inv = b.codigo ? invitacion(b.codigo) : undefined, entra = ADMINS.includes(mail) || !!inv;
      if (b.codigo && !entra) return di(410, { error: "Este cupón ya se usó o venció. Escríbeme por Instagram y lo vemos." });
      let a = uno("SELECT * FROM alumnos WHERE correo=?", mail);
      if (!a) { run("INSERT INTO alumnos(nombre,correo,whatsapp,instagram,ruta,minutos,meta,estado,avisos,alta) VALUES(?,?,?,?,?,?,?,?,?,?)", nombre, mail, wa, ig, b.ruta, b.minutos, b.meta, entra ? "activo" : "espera", b.avisos === true ? 1 : 0, Date.now()); a = uno("SELECT * FROM alumnos WHERE correo=?", mail); }
      else if (entra && a.estado === "espera") { run("UPDATE alumnos SET estado='activo' WHERE id=?", a.id); a.estado = "activo"; }
      if (inv) run("UPDATE invitaciones SET usada=?, alumno=? WHERE codigo=?", Date.now(), a.id, inv.codigo);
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
      return di(200, { ok: true }, { "Set-Cookie": `academia=${s}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${90 * 86400}${seguro(req)}` });
    }
    const a = quien(req); if (!a) return di(401, { error: "Entra con tu correo." });
    if (que === "hecho") {
      const n = Number(b.leccion), cara = [1, 2, 3].includes(b.cara) ? b.cara : null, max = (uno("SELECT MAX(leccion) m FROM avance WHERE alumno=?", a.id).m || 0) + 1;
      if (!Number.isInteger(n) || n < 1 || n > LECCIONES || n > max) return di(400, { error: "Termina primero la lección anterior." });
      run("INSERT INTO avance VALUES(?,?,?,?) ON CONFLICT(alumno,leccion) DO UPDATE SET cara=excluded.cara", a.id, n, hoy(), cara); return di(200, ficha(a));
    }
    if (que === "plan" && plan(b)) { run("UPDATE alumnos SET ruta=?, minutos=?, meta=? WHERE id=?", b.ruta, b.minutos, b.meta, a.id); return di(200, ficha(uno("SELECT * FROM alumnos WHERE id=?", a.id))); }
    if (que === "salir") { run("DELETE FROM sesiones WHERE hash=?", huella(galleta(req))); return di(200, { ok: true }, { "Set-Cookie": "academia=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" }); }
    if (que === "borrar" && b.confirmo === true) { run("DELETE FROM alumnos WHERE id=?", a.id); return di(200, { ok: true }, { "Set-Cookie": "academia=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" }); }
    if (que === "opinion") {
      const t = String(b.texto || "").replace(/[<>]/g, "").trim().slice(0, 800);
      if (uno("SELECT COUNT(*) n FROM avance WHERE alumno=?", a.id).n < 4) return di(400, { error: "Termina primero el nivel Domina." });
      if (t.length < 20) return di(400, { error: "Cuéntame un poco más, con una o dos frases está bien." });
      run("INSERT INTO opiniones VALUES(?,?,?,?,?) ON CONFLICT(alumno) DO UPDATE SET texto=excluded.texto, publicar=excluded.publicar, sigue=excluded.sigue, fecha=excluded.fecha", a.id, t, b.publicar === true ? 1 : 0, CURSOS.includes(b.sigue) ? b.sigue : "", Date.now()); return di(200, ficha(a));
    }
    if (que === "invitar" && esAdmin(a)) { const n = nom(b.nombre); if (n.length < 2) return di(400, { error: "Escribe el nombre de la persona." }); const c = cupon(n), v = Date.now() + VENCE * DIA; run("INSERT INTO invitaciones(codigo,nombre,creada,vence) VALUES(?,?,?,?)", c, n, Date.now(), v); return di(200, { codigo: c, nombre: n, vence: v }); }
    if (que === "activar" && esAdmin(a)) { const x = uno("SELECT * FROM alumnos WHERE id=?", Number(b.id) || 0); if (!x) return di(404, { error: "No está ese alumno." }); run("UPDATE alumnos SET estado='activo' WHERE id=?", x.id); return di(200, { ok: await mandarEnlace(x) }); }
    return di(404, { error: "Sin acceso." });
  } catch (e) { console.error("Academia:", e); if (!res.headersSent) di(500, { error: "Algo falló de nuestro lado. Intenta de nuevo." }); }
};
module.exports.racha = racha;
