// Servidor del sitio de King Tomato en Railway: archivos estáticos, HTTPS forzado y cabeceras de seguridad.
const http = require("http"), fs = require("fs"), path = require("path");
const academia = require("./academia/api");
const ROOT = __dirname, PORT = process.env.PORT || 3000;
const DOMINIO = process.env.DOMINIO || "kingtomato.com.mx";
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".pdf": "application/pdf" };
// Solo se publica lo que el sitio usa; el resto del repositorio queda privado
const PUBLICO = /^\/(?:[a-z0-9-]+\.html|favicon\.ico|robots\.txt|sitemap\.xml|(?:assets|muestras|Recursos|Referencias)\/.+)$/i;
// Páginas que solo se abren con la liga: sin menú ni buscadores
const OCULTAS = /^(?:emmanuel-moreno|paneldegestion|curso)\.html$/;
const SEG = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
};

http.createServer((req, res) => {
  const host = String(req.headers.host || "").toLowerCase();
  if (host === "www." + DOMINIO) { res.writeHead(301, { Location: "https://" + DOMINIO + req.url }); return res.end(); }
  if (/^\/muestras(\.html)?\/?(\?|$)/.test(req.url)) { res.writeHead(302, { Location: "/promo#ejemplos" }); return res.end(); }
  if (req.url.startsWith("/api/academia/")) return academia(req, res, req.url.split("?")[0], SEG);
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  let ruta; try { ruta = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch (e) { res.writeHead(400); return res.end(); }
  if (ruta === "/" ) ruta = "/index.html";
  else if (!path.extname(ruta) && fs.existsSync(path.join(ROOT, ruta + ".html"))) ruta += ".html";
  ruta = path.posix.normalize(ruta); // evita salir de las carpetas públicas con ../
  const archivo = path.join(ROOT, path.normalize(ruta));
  const pieza = ruta.slice(1), cambiada = academia.archivo(pieza);
  const enviar = (f, code, mime) => {
    const tipo = mime || TIPOS[path.extname(f).toLowerCase()] || "application/octet-stream";
    const st = fs.statSync(f);
    const cab = Object.assign({ "Content-Type": tipo, "Content-Length": st.size, "Accept-Ranges": "bytes", "Cache-Control": tipo.startsWith("text/html") ? "public, max-age=0, must-revalidate" : academia.editable(pieza) ? "public, max-age=3600" : "public, max-age=604800" }, SEG);
    if (OCULTAS.test(path.relative(ROOT, f))) cab["X-Robots-Tag"] = "noindex, nofollow";
    // Safari (iPhone) solo reproduce video si el servidor entrega el archivo por partes
    const r = code === 200 && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (r && (r[1] || r[2])) {
      const ini = r[1] ? +r[1] : Math.max(0, st.size - +r[2]);
      const fin = r[1] && r[2] ? Math.min(+r[2], st.size - 1) : st.size - 1;
      if (ini > fin) { res.writeHead(416, { "Content-Range": "bytes */" + st.size }); return res.end(); }
      cab["Content-Length"] = fin - ini + 1; cab["Content-Range"] = "bytes " + ini + "-" + fin + "/" + st.size;
      res.writeHead(206, cab);
      if (req.method === "HEAD") return res.end();
      return fs.createReadStream(f, { start: ini, end: fin }).pipe(res);
    }
    res.writeHead(code, cab);
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(f).pipe(res);
  };
  if (cambiada) return enviar(cambiada.f, 200, cambiada.tipo);
  if (!archivo.startsWith(ROOT) || !PUBLICO.test(ruta) || !fs.existsSync(archivo) || !fs.statSync(archivo).isFile()) {
    res.writeHead(302, Object.assign({ Location: "/" }, SEG)); return res.end();
  }
  enviar(archivo, 200);
}).listen(PORT, () => console.log("King Tomato en el puerto " + PORT));
// Al actualizar, Railway apaga la versión anterior: se cierra en orden para que no lo reporte como falla
for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(0));
