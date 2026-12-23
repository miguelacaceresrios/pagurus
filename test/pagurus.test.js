import { test } from "node:test";
import assert from "node:assert/strict";
import "../js/ideas.js";
import "../js/reglas.js";
import "../js/sorteo.js";
import "../js/github.js";
import "../js/icono.js";
import "../js/progreso.js";
import "../js/sonido.js";
import { readFile } from "node:fs/promises";

const P = globalThis.Pagurus;
const HOY = Date.parse("2026-12-23T00:00:00Z");
const hace = (dias) => new Date(HOY - dias * 86400000).toISOString();
const cerca = (a, b, m = 1e-9) => assert.ok(Math.abs(a - b) < m, `${a} y ${b}`);
const suma = (a) => a.reduce((x, y) => x + y, 0);
// 80 repos ficticios con actividad muy distinta, algunos empatados y algunos fuera de la caja.
const muestra = () => P.clasificar(Array.from({ length: 80 }, (_, i) => ({
  nombre: "repo-" + i, puntos: i % 7 ? P.actividad(Array(1 + (i * 13) % 50).fill(hace((i * 37) % 700)), HOY) : 0, fuera: i % 11 === 0,
})));

test("un commit pierde la mitad de su valor cada 90 días", () => {
  cerca(P.actividad([hace(0), hace(90), hace(180)], HOY), 1.75);
});

test("un repo con muchos commits viejos queda por debajo de uno activo", () => {
  const viejo = P.actividad(Array(200).fill(hace(730)), HOY), activo = P.actividad(Array(10).fill(hace(5)), HOY);
  assert.ok(viejo < activo);
});

test("a menos actividad, nunca menos probabilidad", () => {
  const caja = muestra().filter((r) => !r.fuera).sort((a, b) => a.puntos - b.puntos);
  const p = P.probabilidades(caja);
  for (let i = 1; i < p.length; i++) assert.ok(p[i] <= p[i - 1], `${caja[i].nombre} supera a ${caja[i - 1].nombre}`);
  cerca(suma(p), 1);
});

test("cada color conserva el porcentaje de Counter", () => {
  const caja = muestra().filter((r) => !r.fuera), p = P.probabilidades(caja);
  P.PESOS.forEach((peso, n) => cerca(suma(p.filter((_, i) => caja[i].nivel === n)), peso / 100));
});

test("sacar repos de la caja no cambia el orden de los demás", () => {
  const caja = muestra().filter((r) => !r.fuera).filter((_, i) => i % 3).sort((a, b) => a.puntos - b.puntos);
  const p = P.probabilidades(caja);
  for (let i = 1; i < p.length; i++) assert.ok(p[i] <= p[i - 1]);
});

test("las ideas tienen todas la misma probabilidad", () => {
  assert.deepEqual(P.probabilidades([{ nivel: 0 }, { nivel: 4 }]), [0.5, 0.5]);
});

test("sortear respeta los límites", () => {
  assert.equal(P.sortear([0.5, 0.5], 0), 0);
  assert.equal(P.sortear([0.5, 0.5], 0.5), 1);
  assert.equal(P.sortear([0.1, 0.2, 0.7], 0.9999999999), 2);
});

test("200.000 sorteos se acercan a lo anunciado", () => {
  const p = P.PESOS.map((x) => x / 100), n = 200000, c = p.map(() => 0);
  for (let i = 0; i < n; i++) c[P.sortear(p)]++;
  p.forEach((q, i) => assert.ok(Math.abs(c[i] / n - q) < 6 * Math.sqrt((q * (1 - q)) / n), `nivel ${i}`));
});

test("unir usa los commits medidos, estima el resto y quita los borrados", () => {
  const medicion = { generado: hace(90), repos: [{ nombre: "a", commits: 9, puntos: 5 }, { nombre: "borrado", commits: 1, puntos: 1 }] };
  const r = P.unir(medicion, [{ nombre: "a", ultimo: hace(0), kb: 1 }, { nombre: "nuevo", ultimo: hace(90), kb: 1023 }], HOY);
  assert.deepEqual(r.map((x) => [x.nombre, x.commits]), [["a", 9], ["nuevo", null]]);
  cerca(r[0].puntos, 2.5);
  cerca(r[1].puntos, 5.5);
  assert.equal(P.unir(null, [{ nombre: "x", ultimo: hace(0), kb: 0 }], HOY)[0].commits, null);
});

test("la estimación sube con el tamaño y baja con el tiempo", () => {
  const e = (kb, dias) => P.estimar({ kb, ultimo: hace(dias) }, HOY);
  assert.ok(e(1000, 10) > e(10, 10) && e(1000, 10) > e(1000, 300));
});

test("leerUsuario acepta nombre, @ y direcciones, y rechaza lo demás", () => {
  for (const x of ["octocat", " @octocat ", "github.com/octocat", "https://github.com/octocat/Hello-World?tab=x"]) assert.equal(P.leerUsuario(x), "octocat");
  for (const x of ["", "-a", "a-", "a--b", "dos palabras", "<b>", "a".repeat(40), "../x"]) assert.equal(P.leerUsuario(x), "", x);
});

test("un lote no repite fichas, respeta el tamaño y conserva la probabilidad de cada turno", () => {
  const f = [1, 2, 1].map((peso, i) => ({ id: i, peso }));
  const s = P.sortearLote(f, 5, () => 0);
  assert.deepEqual(s.map(({ x }) => x.id), [0, 1, 2]);
  assert.deepEqual(s.map(({ prob }) => prob), [1 / 4, 2 / 3, 1]);
  assert.equal(new Set(P.sortearLote(muestra(), 5).map(({ x }) => x.nombre)).size, 5);
});

test("listarRepos sigue las páginas y explica los errores", async () => {
  const real = globalThis.fetch;
  try {
    globalThis.fetch = async (u) => ({ ok: true, status: 200, json: async () => Array.from({ length: u.endsWith("page=1") ? 100 : 5 }, (_, i) => ({ name: "r" + i, pushed_at: hace(1) })) });
    assert.equal((await P.listarRepos("u")).length, 105);
    globalThis.fetch = async () => ({ ok: false, status: 404 });
    await assert.rejects(P.listarRepos("nadie"), /no encuentra/);
    globalThis.fetch = async () => ({ ok: false, status: 403 });
    await assert.rejects(P.listarRepos("u"), /límite/);
  } finally {
    globalThis.fetch = real;
  }
});

test("cada nombre tiene un icono estable y casi siempre distinto", () => {
  const n = P.ideas.map((x) => x.nombre), i = n.map((x) => P.icono(x));
  assert.ok(new Set(i).size >= n.length - 2);
  assert.equal(P.icono(n[0]), i[0]);
});

test("las ideas tienen nombre único, primera entrega y nivel válido", () => {
  const { ideas } = P;
  assert.equal(new Set(ideas.map((x) => x.nombre)).size, ideas.length);
  for (const x of ideas) assert.ok(x.que && x.primera && P.NIVELES.idea[x.nivel], x.nombre);
});

test("son 100 ideas, diez por área, y la mayoría con base en C#", () => {
  const { ideas } = P;
  assert.equal(ideas.length, 100);
  for (const g of new Set(ideas.map((x) => x.grupo))) assert.equal(ideas.filter((x) => x.grupo === g).length, 10, g);
  for (const x of ideas) assert.ok(x.demuestra && x.tec, x.nombre);
  assert.ok(ideas.filter((x) => x.tec.includes("C#")).length >= 70);
});

test("un repo pendiente bloquea la caja y el castigo la cierra 24 horas exactas", () => {
  assert.equal(P.bloqueo(P.nuevoProgreso(), HOY), null);
  assert.equal(P.bloqueo({ pendientes: [{}], castigo: 0 }, HOY).motivo, "pendiente");
  const e = { pendientes: [], castigo: HOY + P.CASTIGO };
  assert.equal(P.bloqueo(e, HOY + P.CASTIGO - 1).motivo, "castigo");
  assert.equal(P.bloqueo(e, HOY + P.CASTIGO), null);
});

test("exportar e importar devuelve el mismo progreso", () => {
  const e = {
    cambios: { "r:a": false }, castigo: HOY, rendidas: [HOY],
    mias: [{ id: "m:1", tipo: "idea", nombre: "Mía", que: "Algo", nivel: 1, origen: "Tuya", propia: true }],
    historial: [{ tipo: "repo", nombre: "a", t: HOY, meta: "Que corra", estado: "cumplido" }],
    mejorados: { a: { veces: 2, t: HOY, meta: "Que corra" } },
    pendientes: [{ t: HOY, prob: 0.02, meta: "Que compile", borrador: "", ficha: { id: "r:b", tipo: "repo", nombre: "b", que: "", lenguaje: "C#", ultimo: hace(9), commits: 3, nivel: 0 } }],
  };
  assert.deepEqual(P.importar(P.exportar(e, "octocat")), e);
  const { pendientes, ...resto } = e;
  assert.deepEqual(P.importar(JSON.stringify({ ...resto, pagurus: 1, pendiente: pendientes[0] })), e); // copia de la versión 1
});

test("importar rechaza lo ajeno y limpia valores raros", () => {
  assert.throws(() => P.importar("hola"), /válida/);
  assert.throws(() => P.importar('{"a":1}'), /no es de Pagurus/);
  const r = P.importar(JSON.stringify({ pagurus: 1, cambios: { a: "x" }, mias: [{ id: "m:1", nombre: "x", nivel: '0"><b>' }], historial: [null, 3], mejorados: [], pendiente: { ficha: {} }, castigo: 9e15 }));
  assert.deepEqual([r.cambios, r.mias[0].nivel, r.historial, r.mejorados, r.pendientes], [{}, 0, [], {}, []]);
  assert.ok(r.castigo <= Date.now() + P.CASTIGO);
});

test("commitsDesde filtra por fecha y un repo vacío da cero", async () => {
  const real = globalThis.fetch;
  try {
    let url;
    globalThis.fetch = async (u) => { url = u; return { ok: true, status: 200, json: async () => [{ commit: { message: "Arregla login\n\ndetalle" } }] }; };
    assert.deepEqual(await P.commitsDesde("u", "r", HOY), ["Arregla login"]);
    assert.ok(url.includes("since=2026-12-23T00:00:00.000Z"));
    globalThis.fetch = async () => ({ ok: false, status: 409 });
    assert.deepEqual(await P.commitsDesde("u", "r", HOY), []);
  } finally {
    globalThis.fetch = real;
  }
});

test("cada rareza suena distinto y más larga que la anterior", () => {
  assert.equal(P.MELODIAS.length, 5);
  P.MELODIAS.slice(1).forEach((m, i) => assert.ok(m.length > P.MELODIAS[i].length));
});

test("la copia sin conexión incluye todos los archivos públicos de la página", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8"), sw = await readFile(new URL("../sw.js", import.meta.url), "utf8");
  for (const [, f] of html.matchAll(/(?:src|href)="((?:js|css|assets)\/[^"]+)"/g))
    if (!/local|actividad/.test(f)) assert.ok(sw.includes(`"${f}"`), f);
});

test("rendirse es gratis una vez cada siete días", () => {
  const uno = P.rendirse(P.nuevoProgreso(), HOY);
  assert.deepEqual(uno, { castigo: 0, rendidas: [HOY] });
  assert.equal(P.rendirse(uno, HOY + P.SEMANA - 1).castigo, HOY + P.SEMANA - 1 + P.CASTIGO);
  assert.equal(P.rendirse(uno, HOY + P.SEMANA).castigo, 0);
});

test("los archivos que se publican no llevan datos de una persona", async () => {
  for (const f of ["js/ideas.js", "js/app.js", "js/github.js", "js/reglas.js", "js/progreso.js", "index.html", "herramientas/medir.js"])
    assert.doesNotMatch(await readFile(new URL("../" + f, import.meta.url), "utf8"), /miguel|caceres|isometrical|@gmail/i, f);
});
