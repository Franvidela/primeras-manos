#!/usr/bin/env node
/**
 * Arma una carpeta `site/` con la app lista para GitHub Pages:
 *   site/index.html          portada con enlace a la app
 *   site/<todo lo de la app>  los archivos estáticos
 *
 * Uso: node scripts/build_site.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..");
const site = path.join(repo, "site");

const ENTRY = ["index.html", "styles.css", "app.js", "data.js", "img-list.json", "manifest.webmanifest", "sw.js"];
const DIRS = ["img", "icons"];

fs.rmSync(site, { recursive: true, force: true });
fs.mkdirSync(site, { recursive: true });

function copyFile(rel) {
  const src = path.join(repo, rel);
  if (!fs.existsSync(src)) throw new Error(`No existe ${src}`);
  fs.cpSync(src, path.join(site, rel));
}

for (const f of ENTRY) copyFile(f);
for (const d of DIRS) {
  const src = path.join(repo, d);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(site, d), { recursive: true });
}

const readme = fs.readFileSync(path.join(repo, "README.md"), "utf8");
const title = (readme.match(/^#\s+(.*)$/m) || ["Primeras Manos"])[1];

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title.replace(/</g, "&lt;")}</title>
<style>
  body { font-family: system-ui, sans-serif; background: #f4efe3; color: #1e2a24;
         display: grid; place-items: center; min-height: 100vh; margin: 0; }
  main { text-align: center; padding: 2rem; }
  a { color: #1e6c59; font-size: 1.25rem; }
</style>
</head>
<body>
  <main>
    <h1>${title.replace(/</g, "&lt;")}</h1>
    <p><a href="./index.html">Abrir la app →</a></p>
    <p style="font-size:.9rem; opacity:.7">ASL · 7 días · 44 señas</p>
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(site, "index.html"), html);

console.log("site/ generado con la app + portada");
