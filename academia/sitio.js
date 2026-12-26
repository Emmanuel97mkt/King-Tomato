// Lo que el Panel de Gestión lleva del sitio: visitas, contactos, meta del mes e imágenes.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const GRUPOS = require("./imagenes.json");
const EDITABLES = new Map(GRUPOS.flatMap(p => p.g.flatMap(g => g.i.map(i => [i[1], i[2]]))));
const RAIZ = path.join(__dirname, ".."), ESTADOS = ["nuevo", "platica", "cotizado", "ganado", "perdido"];
const BOTS = /bot|crawl|spider|slurp|preview|headless|facebookexternalhit|lighthouse|monitor|curl|python|axios|node/i;
const FUENTES = [[/(^|\.)instagram\.com$/, "Instagram"], [/(^|\.)(facebook|fb)\.com$|^fb\.me$/, "Facebook"], [/(^|\.)google\./, "Google"], [/(^|\.)bing\.com$/, "Bing"], [/(^|\.)tiktok\.com$/, "TikTok"], [/(^|\.)(whatsapp\.com|wa\.me)$/, "WhatsApp"], [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"], [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"], [/(^|\.)(chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|gemini\.google\.com)$/, "Asistentes de IA"]];
const MARCAS = { ig: "Instagram", instagram: "Instagram", fb: "Facebook", facebook: "Facebook", tiktok: "TikTok", whatsapp: "WhatsApp", google: "Google", linkedin: "LinkedIn", youtube: "YouTube", correo: "Correo", email: "Correo" };

module.exports = ({ db, q, uno, run, tope, hoy, correo, plantilla, esc, MIN, DIA, CARPETA, ADMINS }) => {
  const sustitutos = new Map(), CARP = CARPETA && path.join(CARPETA, "imagenes");
  if (db) {
    db.exec(`CREATE TABLE IF NOT EXISTS visitas(dia TEXT NOT NULL, ruta TEXT NOT NULL, evento TEXT NOT NULL, fuente TEXT NOT NULL, equipo TEXT NOT NULL, quien TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS visitas_dia ON visitas(dia);
      CREATE TABLE IF NOT EXISTS ajustes(clave TEXT PRIMARY KEY, valor TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS contactos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, correo TEXT NOT NULL, telefono TEXT NOT NULL, mensaje TEXT NOT NULL, origen TEXT NOT NULL, estado TEXT NOT NULL, monto INTEGER NOT NULL, nota TEXT NOT NULL, seguimiento TEXT NOT NULL, creado INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS imagenes(ruta TEXT PRIMARY KEY, archivo TEXT NOT NULL, tipo TEXT NOT NULL, cuando INTEGER NOT NULL);`);
    if (!q("PRAGMA table_info(pagos)").some(c => c.name === "contacto")) db.exec("ALTER TABLE pagos ADD COLUMN contacto INTEGER REFERENCES contactos(id) ON DELETE SET NULL; ALTER TABLE pagos ADD COLUMN concepto TEXT NOT NULL DEFAULT '';");
    for (const i of q("SELECT * FROM imagenes")) if (EDITABLES.has(i.ruta)) sustitutos.set(i.ruta, i);
    const limpia = () => run("DELETE FROM visitas WHERE dia<?", hoy(Date.now() - 400 * DIA)); limpia(); setInterval(limpia, DIA).unref();
  }
  const ajuste = (k, v) => v === undefined ? (uno("SELECT valor FROM ajustes WHERE clave=?", k) || {}).valor : run("INSERT INTO ajustes VALUES(?,?) ON CONFLICT(clave) DO UPDATE SET valor=excluded.valor", k, String(v));
  const txt = (v, n) => String(v ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n), tel = v => String(v ?? "").replace(/\D/g, "").slice(0, 15);
  const mailOk = m => /^[^\s@"<>]+@[^\s@"<>]+\.[a-z]{2,}$/.test(m), fechaOk = f => /^\d{4}-\d\d-\d\d$/.test(f) && !isNaN(Date.parse(f));

  // Cuenta visitas sin cookies y sin guardar la IP: la huella cambia cada día y no se puede regresar a la persona
  function visita(req, b, ip) {
    const ua = String(req.headers["user-agent"] || ""); if (!ua || BOTS.test(ua) || tope("v" + ip, 240, 60 * MIN)) return;
    let r = String(b.p || "").replace(/\.html$/, "").replace(/\/+$/, "") || "/"; if (r === "/index") r = "/";
    if (r !== "/" && (!/^\/[a-z0-9-]{1,60}$/.test(r) || !fs.existsSync(path.join(RAIZ, r + ".html")))) return;
    const e = ["visita", "whatsapp", "registro"].includes(b.e) ? b.e : "visita", dia = hoy();
    let sal = String(ajuste("sal") || "").split(":"); if (sal[0] !== dia) { sal = [dia, crypto.randomBytes(16).toString("hex")]; ajuste("sal", sal.join(":")); }
    const quien = crypto.createHash("sha256").update(sal[1] + ip + ua).digest("hex").slice(0, 16);
    let h = ""; try { h = new URL(String(b.r || "")).hostname.toLowerCase(); } catch (x) {}
    const marca = MARCAS[String(b.u || "").toLowerCase()], propio = h === String(req.headers.host || "").split(":")[0] || h.endsWith("kingtomato.com.mx");
    const f = marca || (propio ? "" : !h ? "Directo" : (FUENTES.find(x => x[0].test(h)) || [0, /^[a-z0-9.-]{3,60}$/.test(h) ? h.replace(/^www\./, "") : "Otro"])[1]);
    run("INSERT INTO visitas VALUES(?,?,?,?,?,?)", dia, r, e, f, /iPad|Tablet/i.test(ua) ? "Tableta" : /Mobi|iPhone|Android/i.test(ua) ? "Celular" : "Computadora", quien);
  }
  const PERSONAS = "COUNT(DISTINCT dia||quien)";
  function metricas(dias) {
    const D = [7, 30, 90].includes(dias) ? dias : 7, fin = hoy(), ini = hoy(Date.now() - (D - 1) * DIA), a0 = hoy(Date.now() - (2 * D - 1) * DIA), a1 = hoy(Date.now() - D * DIA);
    const tot = (x, y) => Object.assign(uno(`SELECT ${PERSONAS} personas, COUNT(*) vistas FROM visitas WHERE evento='visita' AND dia BETWEEN ? AND ?`, x, y), { whatsapp: uno(`SELECT ${PERSONAS} n FROM visitas WHERE evento='whatsapp' AND dia BETWEEN ? AND ?`, x, y).n, contactos: q("SELECT creado FROM contactos").filter(c => { const d = hoy(c.creado); return d >= x && d <= y; }).length });
    const por = Object.fromEntries(q(`SELECT dia, ${PERSONAS} personas, COUNT(*) vistas FROM visitas WHERE evento='visita' AND dia>=? GROUP BY dia`, ini).map(x => [x.dia, x])), serie = [];
    for (let i = D - 1; i >= 0; i--) { const d = hoy(Date.now() - i * DIA); serie.push([d, por[d] ? por[d].personas : 0, por[d] ? por[d].vistas : 0]); }
    const de = (ruta, e) => uno(`SELECT ${PERSONAS} n FROM visitas WHERE evento=? AND ruta=? AND dia>=?`, e, ruta, ini).n;
    const al = q("SELECT alta, estado, confirmado, correo FROM alumnos").filter(a => !ADMINS.includes(a.correo) && hoy(a.alta) >= ini);
    const desde = (uno("SELECT MIN(dia) d FROM visitas") || {}).d || "", cero = { personas: 0, vistas: 0, whatsapp: 0, contactos: 0 };
    // Solo compara cuando ya hay un periodo anterior completo
    return { dias: D, desde, ahora: tot(ini, fin), antes: desde && desde <= a0 ? tot(a0, a1) : cero, serie,
      paginas: q(`SELECT ruta, ${PERSONAS} personas, COUNT(*) vistas FROM visitas WHERE evento='visita' AND dia>=? GROUP BY ruta ORDER BY personas DESC, vistas DESC LIMIT 8`, ini),
      fuentes: q(`SELECT fuente, ${PERSONAS} personas FROM visitas WHERE evento='visita' AND fuente<>'' AND dia>=? GROUP BY fuente ORDER BY personas DESC LIMIT 8`, ini),
      equipos: q(`SELECT equipo, ${PERSONAS} personas FROM visitas WHERE evento='visita' AND dia>=? GROUP BY equipo ORDER BY personas DESC`, ini),
      promo: [de("/promo", "visita"), de("/promo", "whatsapp")], academia: [de("/academia", "visita"), de("/academia", "registro"), al.length, al.filter(a => a.confirmado).length] };
  }
  function nuevoContacto(b, ip) {
    if (tope("ct" + ip, 6, 60 * MIN)) return [429, "Espera unos minutos e intenta de nuevo."];
    const nombre = txt(b.nombre, 80), mail = String(b.correo || "").trim().toLowerCase().slice(0, 120), mensaje = String(b.mensaje || "").replace(/[<>]/g, "").trim().slice(0, 2000);
    const promo = b.pagina === "/promo", movil = tel(b.telefono);
    if (promo && (nombre.length < 2 || movil.replace(/\D/g, "").length < 10 || (mail && !mailOk(mail)))) return [400, "Revisa tu nombre y tu WhatsApp."];
    if (!promo && (nombre.length < 2 || !mailOk(mail) || mensaje.length < 3)) return [400, "Revisa tu nombre, correo y mensaje."];
    const origen = "Formulario de " + (promo ? "Promo" : /contacto/.test(String(b.pagina || "")) ? "Contacto" : "Inicio");
    run("INSERT INTO contactos(nombre,correo,telefono,mensaje,origen,estado,monto,nota,seguimiento,creado) VALUES(?,?,?,?,?,'nuevo',0,'','',?)", nombre, mail, tel(b.telefono), mensaje, origen, Date.now());
    for (const a of ADMINS) correo(a, "Nuevo contacto: " + nombre, plantilla("Te escribió " + esc(nombre), `${esc(mensaje).replace(/\n/g, "<br>")}${movil ? `<br><br>WhatsApp: <b><a href="https://wa.me/${movil.length === 10 ? "52" + movil : movil}">${esc(movil)}</a></b>` : ""}${mail ? `<br><br><b>${esc(mail)}</b><br>Responde este correo y le llega directo.` : ""}`, "Ver en mi panel", "https://kingtomato.com.mx/paneldegestion"), `${nombre} (${[movil, mail].filter(Boolean).join(", ")}) escribió desde ${origen}:\n\n${mensaje}`, { de: "King Tomato <avisos@kingtomato.com.mx>", responder: mail || undefined });
    return [200];
  }
  function guardaContacto(b) {
    const nombre = txt(b.nombre, 80), mail = String(b.correo || "").trim().toLowerCase().slice(0, 120), monto = Math.round(Number(b.monto || 0) * 100), f = String(b.seguimiento || "");
    if (nombre.length < 2) return "Escribe el nombre."; if (mail && !mailOk(mail)) return "Revisa el correo."; if (!ESTADOS.includes(b.estado)) return "Elige en qué va.";
    if (!(monto >= 0 && monto <= 1e9)) return "Revisa el monto."; if (f && !fechaOk(f)) return "Revisa la fecha.";
    const v = [nombre, mail, tel(b.telefono), b.estado, monto, String(b.nota || "").replace(/[<>]/g, "").trim().slice(0, 1000), f];
    if (b.id) return run("UPDATE contactos SET nombre=?,correo=?,telefono=?,estado=?,monto=?,nota=?,seguimiento=? WHERE id=?", ...v, Number(b.id)).changes ? "" : "No está ese contacto.";
    run("INSERT INTO contactos(nombre,correo,telefono,estado,monto,nota,seguimiento,mensaje,origen,creado) VALUES(?,?,?,?,?,?,?,'',?,?)", ...v, txt(b.origen, 40) || "Agregado por ti", Date.now()); return "";
  }
  const galeria = () => GRUPOS.map(p => ({ k: p.k, t: p.t, g: p.g.map(g => ({ t: g.t, i: g.i.map(([t, r, c]) => ({ t, r, c, v: sustitutos.has(r) ? sustitutos.get(r).cuando : 0 })) })) }));
  const cuerpo = (req, max) => new Promise((ok, mal) => { const p = []; let n = 0; req.on("data", c => { n += c.length; if (n > max) { mal(new Error("grande")); req.destroy(); } else p.push(c); }); req.on("end", () => ok(Buffer.concat(p))); req.on("error", mal); });
  const tipoDe = b => b.length < 16 ? "" : b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ? "image/png" : b[0] === 255 && b[1] === 216 && b[2] === 255 ? "image/jpeg" : b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP" ? "image/webp" : b.toString("latin1", 4, 8) === "ftyp" && b.toString("latin1", 8, 10) !== "qt" ? "video/mp4" : "";
  async function subir(req, ruta) {
    const clase = EDITABLES.get(ruta); if (!clase) return "Esa imagen no se puede cambiar desde aquí.";
    let b; try { b = await cuerpo(req, clase === "video" ? 25e6 : 6e6); } catch (e) { return clase === "video" ? "El video puede pesar hasta 25 MB." : "La imagen puede pesar hasta 6 MB."; }
    const tipo = tipoDe(b); if (!tipo.startsWith(clase === "video" ? "video/" : "image/")) return clase === "video" ? "Sube un video en formato MP4." : "Sube una imagen JPG, PNG o WebP.";
    fs.mkdirSync(CARP, { recursive: true });
    const antes = sustitutos.get(ruta), usado = fs.readdirSync(CARP).reduce((n, f) => n + fs.statSync(path.join(CARP, f)).size, 0);
    if (usado + b.length > 300e6) return "Ya no queda espacio. Regresa alguna imagen a su original.";
    const cuando = Date.now(), archivo = crypto.createHash("sha1").update(ruta).digest("hex").slice(0, 16) + "-" + cuando + "." + tipo.split("/")[1];
    fs.writeFileSync(path.join(CARP, archivo), b); run("INSERT INTO imagenes VALUES(?,?,?,?) ON CONFLICT(ruta) DO UPDATE SET archivo=excluded.archivo, tipo=excluded.tipo, cuando=excluded.cuando", ruta, archivo, tipo, cuando);
    sustitutos.set(ruta, { ruta, archivo, tipo, cuando }); if (antes) fs.rmSync(path.join(CARP, antes.archivo), { force: true }); return "";
  }
  function original(ruta) { const s = sustitutos.get(ruta); if (!s) return; sustitutos.delete(ruta); run("DELETE FROM imagenes WHERE ruta=?", ruta); fs.rmSync(path.join(CARP, s.archivo), { force: true }); }
  // Para el servidor: si la imagen se cambió desde el panel, entrega la nueva
  function archivo(ruta) { const s = sustitutos.get(ruta), f = s && path.join(CARP, s.archivo); return f && fs.existsSync(f) ? { f, tipo: s.tipo } : null; }
  return { visita, metricas, nuevoContacto, guardaContacto, galeria, subir, original, archivo, editable: r => EDITABLES.has(r), ajuste, contactos: () => q("SELECT * FROM contactos ORDER BY creado DESC") };
};
