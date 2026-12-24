// Bloqueos y copia del progreso. Sin DOM, para poder probarlo.
(() => {
  const P = (globalThis.Pagurus ??= {});

  P.CASTIGO = 24 * 3600000; // lo que cuesta rendirse más de una vez por semana
  P.SEMANA = 7 * 24 * 3600000;

  // La primera rendición en siete días es gratis.
  P.rendirseEsGratis = (est, ahora = Date.now()) => !est.rendidas.some((t) => ahora - t < P.SEMANA);
  P.rendirse = (est, ahora = Date.now()) => ({
    castigo: P.rendirseEsGratis(est, ahora) ? 0 : ahora + P.CASTIGO,
    rendidas: [...est.rendidas.filter((t) => ahora - t < P.SEMANA), ahora],
  });

  // Por qué no se puede abrir la caja de repos, o null si se puede.
  P.bloqueo = (est, ahora = Date.now()) => {
    if (est.pendientes.length) return { motivo: "pendiente" };
    if (est.castigo > ahora) return { motivo: "castigo", hasta: est.castigo };
    return null;
  };

  P.nuevoProgreso = () => ({ cambios: {}, mias: [], historial: [], mejorados: {}, pendientes: [], castigo: 0, rendidas: [], packs: [], pack: "" });

  P.exportar = (est, usuario, ahora = Date.now()) => {
    const { cambios, mias, historial, mejorados, pendientes, castigo, rendidas, packs } = est;
    return JSON.stringify({ pagurus: 2, usuario, guardado: new Date(ahora).toISOString(), cambios, mias, historial, mejorados, pendientes, castigo, rendidas, packs }, null, 2);
  };

  // Lee una copia y devuelve solo lo que reconoce. Lanza un error si no es de Pagurus.
  P.importar = (texto) => {
    let d;
    try { d = JSON.parse(texto); } catch { throw new Error(P.t("Ese texto no es una copia válida.")); }
    if (![1, 2].includes(d?.pagurus)) throw new Error(P.t("Esa copia no es de Pagurus."));
    const cadena = (v, max = 400) => (typeof v === "string" ? v.slice(0, max) : "");
    const numero = (v) => (Number.isFinite(v) && v > 0 ? v : 0);
    const nivel = (v) => ([0, 1, 2, 3, 4].includes(v) ? v : 0);
    const lista = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);
    const pares = (v) => (v && typeof v === "object" && !Array.isArray(v) ? Object.entries(v) : []);
    const pendiente = (p) => ({
      t: p.t, prob: numero(p.prob), meta: cadena(p.meta), borrador: cadena(p.borrador),
      ficha: {
        id: "r:" + cadena(p.ficha.nombre), tipo: "repo", nombre: cadena(p.ficha.nombre), que: cadena(p.ficha.que), lenguaje: cadena(p.ficha.lenguaje, 40),
        ultimo: Number.isNaN(Date.parse(p.ficha.ultimo)) ? new Date(p.t).toISOString() : p.ficha.ultimo,
        commits: Number.isInteger(p.ficha.commits) ? p.ficha.commits : null, nivel: nivel(p.ficha.nivel),
      },
    });
    return {
      cambios: Object.fromEntries(pares(d.cambios).filter(([, v]) => typeof v === "boolean")),
      mias: lista(d.mias).filter((x) => cadena(x.id).startsWith("m:") && cadena(x.nombre)).map((x) => ({
        id: cadena(x.id), tipo: "idea", nombre: cadena(x.nombre, 60), que: cadena(x.que), nivel: nivel(x.nivel), origen: "Tuya", propia: true,
      })),
      historial: lista(d.historial).filter((h) => cadena(h.nombre) && numero(h.t)).slice(0, 200).map((h) => ({
        tipo: h.tipo === "idea" ? "idea" : "repo", nombre: cadena(h.nombre), t: h.t, meta: cadena(h.meta),
        estado: ["pendiente", "cumplido", "abandonado"].includes(h.estado) ? h.estado : "",
      })),
      mejorados: Object.fromEntries(pares(d.mejorados).filter(([, v]) => numero(v?.veces) && numero(v?.t))
        .map(([n, v]) => [n, { veces: v.veces, t: v.t, meta: cadena(v.meta) }])),
      // Las copias de la versión 1 traen un solo pendiente.
      pendientes: lista(d.pendientes ?? [d.pendiente]).filter((p) => cadena(p.ficha?.nombre) && numero(p.t)).slice(0, 5).map(pendiente),
      castigo: Math.min(numero(d.castigo), Date.now() + P.CASTIGO),
      rendidas: (Array.isArray(d.rendidas) ? d.rendidas : []).filter((t) => numero(t) && t <= Date.now()).slice(-50),
      packs: lista(d.packs).filter((x) => cadena(x.id).startsWith("m:") && cadena(x.nombre) && Array.isArray(x.ideas)).map((x) => ({
        id: cadena(x.id), nombre: cadena(x.nombre, 40), ideas: x.ideas.filter((i) => cadena(i)).slice(0, 500),
      })),
    };
  };
})();
