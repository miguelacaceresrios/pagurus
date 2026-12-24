// Cuenta los commits de los repos públicos de un usuario y escribe js/actividad.js.
// Uso: npm run medir -- tu-usuario
// Lee la lista desde GitHub y cuenta con git, sin descargar archivos. No necesita token.
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import "../js/textos.js";
import "../js/reglas.js";
import "../js/github.js";

const P = globalThis.Pagurus;
const git = (...args) => promisify(execFile)("git", args, {
  maxBuffer: 64 * 1024 * 1024,
  env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
});

const fechasDe = async (url, carpeta) => {
  await git("clone", "--quiet", "--bare", "--filter=tree:0", url, carpeta);
  const refs = await git("-C", carpeta, "for-each-ref", "--count=1");
  if (!refs.stdout.trim()) return []; // repo vacío
  const { stdout } = await git("-C", carpeta, "log", "--format=%cI", "HEAD");
  return stdout.split("\n").filter(Boolean);
};

await import("../js/local.js").catch((e) => { if (e.code !== "ERR_MODULE_NOT_FOUND") throw e; });
const usuario = P.leerUsuario(process.argv[2] || process.env.PAGURUS_USUARIO || P.local?.usuario || ""), hoy = Date.now();
if (!usuario) throw new Error("Falta el usuario: npm run medir -- tu-usuario");
P.token = process.env.GITHUB_TOKEN;
const lista = await P.listarRepos(usuario);
const base = await mkdtemp(join(tmpdir(), "pagurus-"));
const medidos = [], cola = lista.map((r, i) => [r, i]);

const obrero = async () => {
  for (let par; (par = cola.shift()); ) {
    const [r, i] = par;
    const fechas = await fechasDe(`https://github.com/${usuario}/${r.nombre}.git`, join(base, String(i)));
    medidos[i] = { nombre: r.nombre, commits: fechas.length, puntos: Number(P.actividad(fechas, hoy).toFixed(4)) };
  }
};

try {
  await Promise.all(Array.from({ length: 6 }, obrero));
} finally {
  await rm(base, { recursive: true, force: true, maxRetries: 5 });
}

const filas = medidos.map((r) => "    " + JSON.stringify(r)).join(",\n");
await writeFile(fileURLToPath(new URL("../js/actividad.js", import.meta.url)),
  `// Generado por "npm run medir". No editar a mano.
(globalThis.Pagurus ??= {}).medicion = {
  usuario: ${JSON.stringify(usuario)},
  generado: ${JSON.stringify(new Date(hoy).toISOString())},
  repos: [
${filas}
  ],
};
`);
console.log(`${medidos.length} repos medidos.`);
