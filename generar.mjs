// Hace index.html, la página de enlaces de la bio de Vozcu Hogar, con productos.json y el ID de afiliado de
// ../afiliado.env. Uso: node generar.mjs  (los vídeos nuevos, arriba del todo en productos.json).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const aqui = dirname(fileURLToPath(import.meta.url));
const env = readFileSync(join(aqui, "..", "afiliado.env"), "utf8");
const TAG = (env.match(/^AMAZON_ES_TAG=(\S+-21)\s*$/m) || [])[1];
if (!TAG) { console.error("Falta AMAZON_ES_TAG en afiliado.env"); process.exit(1); }
const grupos = JSON.parse(readFileSync(join(aqui, "productos.json"), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const cuerpo = grupos.map((g) => `
  <h2>${esc(g.video)}</h2>
${g.productos.map(([asin, nombre, que]) => `  <a class="prod" href="https://www.amazon.es/dp/${asin}?tag=${TAG}" rel="sponsored noopener" target="_blank">
    <div><div class="nombre">${esc(nombre)}</div><div class="que">${esc(que)}</div></div><span class="ir">Ver en Amazon</span></a>`).join("\n")}`).join("\n");

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vozcu Hogar · los productos de los vídeos</title>
<meta name="description" content="Los productos de los vídeos de Vozcu Hogar: cafeteras y electrodomésticos para tu casa.">
<style>
  :root { --cobre: #c8642c; --cobre2: #8c2a1e; --tinta: #1c1e22; --gris: #6b6862; --fondo: #f3f1ee; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--tinta);
         background: radial-gradient(120% 60% at 50% 0%, #f6dcc8 0%, var(--fondo) 55%); min-height: 100vh; }
  main { max-width: 520px; margin: 0 auto; padding: 32px 18px 44px; }
  header { text-align: center; margin-bottom: 18px; }
  .logo { width: 84px; height: 84px; border-radius: 50%; margin: 0 auto 12px; display: grid; place-items: center;
          background: linear-gradient(135deg, var(--cobre2), var(--cobre) 60%, #ef9a1c); color: #fff; font-weight: 800;
          font-size: 30px; box-shadow: 0 8px 24px rgba(140,42,30,.3); }
  h1 { margin: 0; font-size: 26px; }
  header p { margin: 6px 0 0; color: var(--gris); font-size: 15px; }
  .aviso { font-size: 12px; color: var(--gris); text-align: center; margin: 0 0 6px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .08em; color: var(--cobre2); margin: 26px 4px 10px; }
  a.prod { display: flex; align-items: center; justify-content: space-between; gap: 12px; text-decoration: none;
           color: var(--tinta); background: #fff; border-radius: 16px; padding: 15px 18px; margin-bottom: 10px;
           box-shadow: 0 2px 10px rgba(40,36,32,.08); }
  .nombre { font-weight: 700; font-size: 16px; }
  .que { color: var(--gris); font-size: 13px; margin-top: 2px; }
  .ir { flex: none; background: var(--cobre); color: #fff; font-weight: 700; font-size: 13px; border-radius: 999px; padding: 7px 12px; }
  .redes { display: flex; justify-content: center; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
  .redes a { color: var(--tinta); text-decoration: none; font-size: 14px; background: rgba(255,255,255,.7); border-radius: 999px; padding: 7px 13px; }
  footer { margin-top: 24px; color: var(--gris); font-size: 12px; line-height: 1.5; text-align: center; }
</style>
</head>
<body>
<main>
  <header>
    <div class="logo">VH</div>
    <h1>Vozcu Hogar</h1>
    <p>Los productos de los vídeos. Lo último, arriba.</p>
  </header>
  <p class="aviso">#publicidad · Enlaces de afiliado: si compras por ellos, gano una comisión y a ti no te cuesta más.</p>
${cuerpo}
  <div class="redes">
    <a href="https://www.instagram.com/vozcuhogar/">Instagram</a>
    <a href="https://www.youtube.com/@vozcuhogar">YouTube</a>
    <a href="https://www.facebook.com/profile.php?id=61597173144788">Facebook</a>
  </div>
  <footer>En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos
    aplicables.<br>Precios y notas cambian: mira los de hoy en Amazon.</footer>
</main>
</body>
</html>
`;
writeFileSync(join(aqui, "index.html"), html);
console.log(`index.html: ${grupos.reduce((n, g) => n + g.productos.length, 0)} enlaces`);
