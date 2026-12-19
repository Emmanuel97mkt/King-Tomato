// Servidor del sitio de King Tomato en Railway: archivos estáticos, HTTPS forzado y cabeceras de seguridad.
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = __dirname, PORT = process.env.PORT || 3000;
const DOMINIO = process.env.DOMINIO || "kingtomato.com.mx";
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".pdf": "application/pdf" };
// Solo se publica lo que el sitio usa; el resto del repositorio queda privado
const PUBLICO = /^\/(?:[a-z0-9-]+\.html|favicon\.ico|robots\.txt|sitemap\.xml|(?:assets|Recursos|Referencias)\/.+)$/i;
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
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  let ruta; try { ruta = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch (e) { res.writeHead(400); return res.end(); }
  if (ruta === "/" ) ruta = "/index.html";
  else if (!path.extname(ruta) && fs.existsSync(path.join(ROOT, ruta + ".html"))) ruta += ".html";
  const archivo = path.join(ROOT, path.normalize(ruta));
  const enviar = (f, code) => {
    const tipo = TIPOS[path.extname(f).toLowerCase()] || "application/octet-stream";
    const st = fs.statSync(f);
    res.writeHead(code, Object.assign({ "Content-Type": tipo, "Content-Length": st.size, "Cache-Control": tipo.startsWith("text/html") ? "public, max-age=0, must-revalidate" : "public, max-age=604800" }, SEG));
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(f).pipe(res);
  };
  if (!archivo.startsWith(ROOT) || !PUBLICO.test(ruta) || !fs.existsSync(archivo) || !fs.statSync(archivo).isFile()) {
    res.writeHead(302, Object.assign({ Location: "/" }, SEG)); return res.end();
  }
  enviar(archivo, 200);
}).listen(PORT, () => console.log("King Tomato en el puerto " + PORT));
