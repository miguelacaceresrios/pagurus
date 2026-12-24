// Consultas a la API pública de GitHub. Sin token: 60 por hora. Solo ve lo público.
(() => {
  const P = (globalThis.Pagurus ??= {});

  const pedir = async (ruta) => {
    let res;
    try {
      res = await fetch("https://api.github.com/" + ruta, P.token ? { headers: { authorization: `Bearer ${P.token}` } } : undefined);
    } catch {
      throw new Error(P.t("No hay conexión con GitHub."));
    }
    // Cuántas consultas quedan y cuándo se renuevan, para avisar antes de quedarse sin ninguna.
    const quedan = res.headers?.get("x-ratelimit-remaining"), vuelve = res.headers?.get("x-ratelimit-reset");
    if (quedan != null) P.limite = { quedan: Number(quedan), vuelve: Number(vuelve) * 1000 };
    if (res.status === 409) return []; // repo sin commits
    if (res.status === 404) throw new Error(P.t("GitHub no encuentra ese usuario o repo. Revisa cómo está escrito."));
    // Un 403 con consultas de sobra es otro problema (repo bloqueado, por ejemplo), no el límite.
    if (res.status === 429 || (res.status === 403 && (quedan == null || quedan === "0"))) {
      throw new Error(vuelve
        ? P.t("GitHub llegó al límite de consultas por hora. Vuelve a las {hora}.", { hora: P.hora(Number(vuelve) * 1000) })
        : P.t("GitHub llegó al límite de consultas por hora."));
    }
    if (!res.ok) throw new Error(P.t("GitHub respondió con el error {n}.", { n: res.status }));
    return res.json();
  };

  P.hora = (t) => new Date(t).toLocaleTimeString(P.idioma === "en" ? "en" : "es", { hour: "2-digit", minute: "2-digit" });

  P.aRepo = (r) => ({
    nombre: r.name,
    que: r.description || "",
    lenguaje: r.language || "",
    ultimo: r.pushed_at,
    kb: r.size || 0,
    inactivo: Boolean(r.fork || r.archived),
  });

  // Acepta el nombre solo, con @ o la dirección del perfil. Devuelve "" si no es un usuario válido.
  P.leerUsuario = (texto) => {
    const u = String(texto).trim().replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
    return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(u) ? u : "";
  };

  P.listarRepos = async (usuario) => {
    const repos = [];
    for (let pagina = 1; ; pagina++) {
      const lote = await pedir(`users/${encodeURIComponent(usuario)}/repos?per_page=100&sort=pushed&page=${pagina}`);
      repos.push(...lote.map(P.aRepo));
      if (lote.length < 100) return repos;
    }
  };

  // Primera línea de cada commit hecho desde una fecha, del más nuevo al más viejo. Hasta 100.
  P.commitsDesde = async (usuario, nombre, t) => {
    const lote = await pedir(`repos/${encodeURIComponent(usuario)}/${encodeURIComponent(nombre)}/commits?since=${new Date(t).toISOString()}&per_page=100`);
    return lote.map((c) => c.commit.message.split("\n")[0]);
  };

  // Une la lista de GitHub con los commits medidos, si los hay. Lo que no está medido se estima.
  P.unir = (medicion, vivos, hoy = Date.now()) => {
    const previo = new Map((medicion?.repos ?? []).map((r) => [r.nombre, r]));
    return vivos.map((v) => {
      const m = previo.get(v.nombre);
      return m ? { ...v, commits: m.commits, puntos: P.decaer(m.puntos, Date.parse(medicion.generado), hoy) } : { ...v, commits: null, puntos: P.estimar(v, hoy) };
    });
  };
})();
