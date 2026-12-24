(() => {
  const P = globalThis.Pagurus;
  const t = P.t;
  const LOCAL = P.local ?? {}, MEDIDA = P.medicion;
  const $ = (id) => document.getElementById(id);
  const TIPOS = ["repo", "idea"];
  const GANADORA = 52; // posición donde cae la ganadora
  const quietud = matchMedia("(prefers-reduced-motion:reduce)");

  // ---------- Estado ----------
  // gen: lo que vale para todo el navegador. est: el progreso, uno por cada usuario de GitHub
  const leer = (clave) => { try { return JSON.parse(localStorage.getItem(clave)); } catch { return null; } };
  const escribir = (clave, v) => { try { localStorage.setItem(clave, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };
  const gen = { usuario: "", sonido: true, lote: [1, 1], idioma: "", ...leer("pagurus") };
  const consulta = new URLSearchParams(location.search);
  if (["es", "en"].includes(consulta.get("lang"))) gen.idioma = consulta.get("lang");
  P.idioma = gen.idioma || (navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
  document.documentElement.lang = P.idioma;
  P.traducirPagina(document.body);
  const REGION = P.idioma === "es" ? "es-CO" : "en-US";
  const claveDe = (u) => "pagurus:" + u.toLowerCase();
  let est;
  const guardar = () => { escribir("pagurus", gen); escribir(claveDe(gen.usuario), est); };

  // El progreso de versiones anteriores, que solo servían a un usuario, pasa a su lugar nuevo.
  const viejo = leer("pagurus-v2");
  if (viejo && LOCAL.usuario && !leer(claveDe(LOCAL.usuario))) {
    const { pendiente, sonido, ...resto } = viejo;
    escribir(claveDe(LOCAL.usuario), { ...resto, pendientes: pendiente ? [pendiente] : [] });
    if (sonido === false) gen.sonido = false;
  }

  const abrirProgreso = (usuario) => {
    gen.usuario = usuario;
    est = { ...P.nuevoProgreso(), vivos: null, ...leer(claveDe(usuario)) };
  };

  const sumarMejora = (nombre, t, meta = "") => {
    est.mejorados[nombre] = { veces: (est.mejorados[nombre]?.veces || 0) + 1, t, meta };
  };

  let repos = [], salidas = [], revelando = false, cargando = false;
  const girando = [false, false];
  const ideas = P.ideas.map((x) => ({ ...x, id: "i:" + x.nombre, tipo: "idea" }));
  const esMio = () => gen.usuario.toLowerCase() === (LOCAL.usuario ?? "").toLowerCase();
  const medicion = () => (MEDIDA?.usuario.toLowerCase() === gen.usuario.toLowerCase() ? MEDIDA : null);

  // Packs de ideas. armando: el pack propio que se está creando o editando.
  let armando = null;
  const todasLasIdeas = () => [...ideas, ...est.mias];
  const packs = () => P.armarPacks(todasLasIdeas(), est.packs);
  const packActual = () => { const l = packs(); return l.find((p) => p.id === est.pack) ?? l[0]; };

  const fichas = (k) => (k ? packActual().ideas : repos);
  const dentro = (x) => est.cambios[x.id] ?? !x.fuera;
  const caja = (k) => fichas(k).filter(dentro);
  const poner = (x, si) => {
    if (si === !x.fuera) delete est.cambios[x.id];
    else est.cambios[x.id] = si;
  };

  const usar = (vivos) => {
    const excluir = esMio() ? LOCAL.excluir ?? [] : [];
    repos = P.clasificar(P.unir(medicion(), vivos).map((r) => ({
      ...r, id: "r:" + r.nombre, tipo: "repo",
      fuera: r.inactivo || r.nombre.toLowerCase() === gen.usuario.toLowerCase() || excluir.includes(r.nombre),
    }))).sort((a, b) => a.puntos - b.puntos);
  };

  // ---------- Textos ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const pct = (v) => (v * 100).toLocaleString(REGION, { maximumFractionDigits: v < 0.01 ? 3 : 2 }) + (P.idioma === "es" ? " %" : "%");
  const cuando = (t) => new Date(t).toLocaleString(REGION, { dateStyle: "medium", timeStyle: "short", hour12: false });
  const plural = (n, uno, varios, datos) => t(n === 1 ? uno : varios, { n, ...datos });
  const que = (x) => (x.que ? t(x.que) : t("Sin descripción en GitHub."));
  const enlace = (nombre) => `https://github.com/${esc(gen.usuario)}/${encodeURIComponent(nombre)}`;
  const quieto = (x) => {
    const d = P.diasQuieto(x.ultimo);
    return d ? plural(d, "{n} día quieto", "{n} días quieto") : t("con push de hoy");
  };
  const medida = (x) => `${x.commits === null ? "" : plural(x.commits, "{n} commit", "{n} commits") + " · "}${quieto(x)}`;
  const ficha = (x, gana) => `<div class="t r${x.nivel}${gana ? " gan" : ""}">${P.icono(x.nombre)}<b>${esc(P.enIdioma(x).nombre)}</b></div>`;

  // ---------- Repos pendientes ----------
  const NOTA = "Mientras menos actividad tenga un repo, más fácil sale. Lo que salga se queda contigo hasta que lo mejores.";

  const tarjetaRepo = (p, i, aviso) => {
    const x = { ...p.ficha, ...repos.find((r) => r.id === p.ficha.id), nivel: p.ficha.nivel };
    const c = p.commits, dias = Math.floor((Date.now() - p.t) / 86400000);
    const ver = `<a href="${enlace(x.nombre)}" target="_blank" rel="noopener">${t("Ver en GitHub")}</a>`;
    const cuerpo = p.meta
      ? `<p class="meta">${esc(p.meta)}</p>
         <div class="cifras"><div><b>${dias}</b><span>${t(dias === 1 ? "día desde que salió" : "días desde que salió")}</span></div>
         <div><b>${c ? (c.length === 100 ? "100+" : c.length) : "–"}</b><span>${t(c?.length === 1 ? "commit desde que salió" : "commits desde que salió")}</span></div></div>
         ${c?.length ? `<ul>${c.slice(0, 5).map((m) => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}
         <div class="acts">${c?.length ? `<button class="go" data-accion="cumplir">${t("Ya cumplí la meta")}</button><button data-accion="comprobar">${t("Actualizar commits")}</button>` : `<button class="go" data-accion="comprobar">${t("Buscar mis commits")}</button>`}
         ${ver}<button data-accion="rendirse">${t("Rendirme")}</button></div>`
      : `<form class="fmeta"><label for="meta${i}">${t("¿Qué vas a dejar listo?")}</label>
         <textarea id="meta${i}" rows="2" maxlength="200" required placeholder="${esc(P.primerPaso(x))}">${esc(p.borrador || "")}</textarea>
         <div class="acts"><button class="go">${t("Fijar meta")}</button>${ver}<button type="button" data-accion="rendirse">${t("Rendirme")}</button></div></form>`;
    return `<div class="prota r${x.nivel}${est.pendientes.length > 1 ? " chica" : ""}" data-t="${p.t}" data-repo="${esc(x.nombre)}">${P.icono(x.nombre)}
      <div><h3>${esc(x.nombre)}</h3><p>${esc(que(x))}</p><p class="note">${t(P.NIVELES.repo[x.nivel])} · ${medida(x)} · ${t("salió con {p}", { p: pct(p.prob) })}</p>${cuerpo}${aviso}</div></div>`;
  };

  // aviso: { texto, error, p }. Con p sale dentro de ese repo; sin p, arriba.
  const pintarRepo = (aviso) => {
    const parrafo = aviso ? `<p class="${aviso.error ? "err" : "note"}" role="status">${esc(aviso.texto)}</p>` : "";
    $("e0").hidden = est.pendientes.length > 0 && !revelando;
    if (!est.pendientes.length) return void ($("w0").innerHTML = parrafo || `<p class="note">${t(gen.usuario ? NOTA : "Escribe arriba un usuario de GitHub para llenar la caja con sus repos públicos.")}</p>`);
    $("w0").innerHTML = (aviso && !aviso.p ? parrafo : "") + est.pendientes.map((p, i) => tarjetaRepo(p, i, aviso?.p === p ? parrafo : "")).join("");
  };

  const pendienteDe = (el) => est.pendientes.find((p) => p.ficha.nombre === el.closest(".prota")?.dataset.repo);
  const entradaDe = (p) => est.historial.find((h) => h.tipo === "repo" && h.t === p.t && h.nombre === p.ficha.nombre);

  const cerrar = (p, estado, texto) => {
    const h = entradaDe(p);
    if (h) Object.assign(h, { estado, meta: p.meta || "" });
    if (estado === "cumplido") sumarMejora(p.ficha.nombre, Date.now(), p.meta);
    else Object.assign(est, P.rendirse(est));
    est.pendientes = est.pendientes.filter((o) => o !== p);
    revelando = false;
    guardar();
    cerrada(0);
    const n = est.pendientes.length;
    pintarRepo({ texto: n ? `${texto} ${plural(n, "Te queda uno del lote.", "Te quedan {n} del lote.")}` : texto });
    pintar();
  };

  const comprobar = async (p, callado) => {
    const de = est;
    try {
      const commits = await P.commitsDesde(gen.usuario, p.ficha.nombre, p.t);
      if (est !== de || !est.pendientes.includes(p)) return;
      p.commits = commits;
      guardar();
      if (!callado) pintarRepo(commits.length ? null : { p, texto: t("Todavía no hay commits nuevos en GitHub. Sube tu avance y vuelve a buscar.") });
    } catch (e) {
      if (est === de && !callado) pintarRepo({ p, texto: e.message, error: true });
    }
  };

  // ---------- Ideas ----------
  const pintarIdea = () => {
    $("w1").innerHTML = salidas.map(({ x: idea, prob }) => [P.enIdioma(idea), prob, P.icono(idea.nombre)]).map(([x, prob, icono]) => `<div class="win r${x.nivel}" data-idea="${esc(x.id)}">${icono}<div><h3>${esc(x.nombre)}</h3><p>${esc(que(x))}</p>
      <p><b>${t("Empieza por:")}</b> ${esc(P.primerPaso(x))}</p>${x.demuestra ? `<p><b>${t("Demuestra:")}</b> ${esc(x.demuestra)}</p><p><b>${t("Base:")}</b> ${esc(x.tec)}</p>` : ""}
      <p class="m">${t(P.NIVELES.idea[x.nivel])} · ${esc(x.grupo || t(x.origen))} · ${t("salió con {p}", { p: pct(prob) })}</p></div>
      <div class="acts"><button data-accion="sacar">${t("Sacar de la caja")}</button></div></div>`).join("")
      || `<p class="note">${t("Sale una idea con su primera entrega. Todas tienen la misma probabilidad.")}</p>`;
  };

  // ---------- Caja ----------
  const cuantas = (k) => Math.min(gen.lote[k], caja(k).length);
  const cerrada = (k) => { $("e" + k).className = "esc"; $("e" + k).style.removeProperty("--alto"); $("s" + k).innerHTML = ""; };
  const puede = (k) => !girando.some(Boolean) && !cargando && caja(k).length > 0 && (k === 1 ? !armando : !P.bloqueo(est));
  const espera = (ms) => new Promise((r) => setTimeout(r, quietud.matches ? 0 : ms));
  const suena = (cual, ...a) => { if (gen.sonido) P.sonido[cual](...a); };

  // Mueve una tira hasta la ganadora. Solo la última del lote hace el sonido de paso.
  const girar = async (tira, dura, conSonido) => {
    const media = tira.firstElementChild.offsetWidth / 2, ancho = media * 2 + 8;
    const fin = GANADORA * ancho + media + (P.azar() - 0.5) * ancho * 0.75;
    const mover = (px) => { tira.style.transform = `translateX(${-px}px)`; };
    await new Promise((listo) => {
      const total = quietud.matches ? 0 : dura, t0 = performance.now();
      let pasada = -1;
      const cuadro = (ahora) => {
        const q = total ? Math.min(1, Math.max(0, (ahora - t0) / total)) : 1;
        const px = fin * (1 - (1 - q) ** 4), n = Math.floor(px / ancho);
        mover(px);
        if (n !== pasada) { pasada = n; if (conSonido) suena("paso"); }
        if (q < 1) requestAnimationFrame(cuadro); else listo();
      };
      requestAnimationFrame(cuadro);
    });
    await espera(200);
    tira.classList.add("para");
    mover(GANADORA * ancho + media);
  };

  const abrir = async (k) => {
    if (!puede(k)) return;
    P.sonido.despertar();
    girando[k] = true;
    const c = caja(k), probs = P.probabilidades(c), salen = P.sortearLote(c, cuantas(k)), hora = Date.now(), n = salen.length;

    // Se guarda antes de girar: recargar la página no cambia lo que salió.
    est.historial.unshift(...salen.map(({ x }) => ({ tipo: TIPOS[k], nombre: x.nombre, t: hora, estado: k ? "" : "pendiente", meta: "" })));
    est.historial.length = Math.min(est.historial.length, 200);
    if (!k) { est.pendientes = salen.map(({ x, prob }) => ({ ficha: x, t: hora, prob, meta: "", borrador: "" })); revelando = true; }
    guardar();

    const e = $("e" + k);
    cerrada(k);
    // El relleno sale con las mismas probabilidades: la tira no exagera lo que podía tocar.
    $("s" + k).innerHTML = salen.map(({ x }) => `<div class="strip">${Array.from({ length: 60 }, (_, i) => (i === GANADORA ? ficha(x, true) : ficha(c[P.sortear(probs)]))).join("")}</div>`).join("");
    if (n > 1) { e.classList.add("varias"); e.style.setProperty("--alto", `${Math.max(320, n * 80 + 80)}px`); }
    $("w" + k).innerHTML = `<p class="note">${t("Abriendo…")}</p>`;
    pintar();
    e.scrollIntoView({ block: "nearest" });

    suena("tapa");
    e.classList.add("abierta");
    await espera(750);
    e.scrollIntoView({ block: "nearest" }); // con el lote ya desplegado
    e.classList.add("gira");
    await Promise.all([...$("s" + k).children].map((tira, i) => girar(tira, (n > 1 ? 4500 : 6000) + i * 600, i === n - 1)));
    const mejor = Math.max(...salen.map(({ x }) => x.nivel));
    e.classList.add("gana", "r" + mejor);
    suena("rareza", mejor);
    await espera(1300);

    girando[k] = false;
    if (k) { salidas = salen; pintarIdea(); } else pintarRepo();
    pintar();
  };

  // ---------- Colección ----------
  const pintarColeccion = () => {
    const visibles = repos.filter((r) => dentro(r) || est.mejorados[r.nombre]).reverse();
    const n = visibles.filter((r) => est.mejorados[r.nombre]).length;
    const rendidos = est.historial.filter((h) => h.estado === "abandonado").length;
    $("marcador").textContent = `${plural(n, "{n} repo mejorado de {total}.", "{n} repos mejorados de {total}.", { total: visibles.length })} ${plural(rendidos, "{n} abandonado en el historial.", "{n} abandonados en el historial.")}`;
    $("colec").innerHTML = visibles.map((r) => {
      const m = est.mejorados[r.nombre];
      return `<a class="r${r.nivel} ${m ? "si" : ""}" href="${enlace(r.nombre)}" target="_blank" rel="noopener" title="${esc(m ? m.meta || t("Mejorado") : t("Sin mejorar"))}">${m ? P.icono(r.nombre) : P.icono(r.nombre, "#3b4549", "#24292c")}${esc(r.nombre)}${m ? `<small>${m.veces > 1 ? t("{n} mejoras", { n: m.veces }) : t("Mejorado")}</small>` : ""}</a>`;
    }).join("");
  };

  // ---------- Listas ----------
  const visibles = (k) => {
    const q = $("q" + k).value.trim().toLowerCase();
    // Al editar un pack, primero lo que ya tenía.
    const base = k && armando ? todasLasIdeas().sort((a, b) => armando.antes.has(b.id) - armando.antes.has(a.id)) : fichas(k);
    return base.filter((x) => [P.enIdioma(x)].flatMap((v) => [v.nombre, v.que, v.demuestra, v.tec, v.grupo]).join(" ").toLowerCase().includes(q));
  };

  const pintarLista = (k) => {
    const vistas = visibles(k), c = caja(k), probs = P.probabilidades(c), prob = new Map(c.map((x, i) => [x.id, probs[i]]));
    const elige = k && armando, marcada = (x) => (elige ? armando.ideas.has(x.id) : dentro(x));
    document.querySelector(`[data-solo="${k}"]`).disabled = !vistas.length;
    $("list" + k).innerHTML = vistas.map(P.enIdioma).map((x) => {
      const detalle = k ? esc(que(x)) + (x.demuestra ? `<br>${t(P.NIVELES.idea[x.nivel])} · ${esc(x.tec)}` : "") : medida(x);
      return `<label class="r${x.nivel} ${elige || marcada(x) ? "" : "off"}"><input type="checkbox" data-id="${esc(x.id)}" ${marcada(x) ? "checked" : ""}><em></em>
        <span><b>${esc(x.nombre)}</b><small>${detalle}${prob.has(x.id) && !elige ? ` · ${pct(prob.get(x.id))}` : ""}</small></span>${x.propia ? `<button type="button" data-borrar="${esc(x.id)}">${t("Borrar")}</button>` : ""}</label>`;
    }).join("") || `<p class="note">${t(k || gen.usuario ? "Nada coincide con la búsqueda." : "Carga un usuario para ver sus repos.")}</p>`;
    $("odds" + k).innerHTML = P.NIVELES[TIPOS[k]].map((texto, n) => {
      const suma = c.reduce((a, x, i) => a + (x.nivel === n ? probs[i] : 0), 0);
      return `<div class="r${n}"><b>${pct(suma)}</b><span>${t(texto)} (${c.filter((x) => x.nivel === n).length})</span></div>`;
    }).join("");
  };

  const pintarPacks = () => {
    const actual = packActual();
    const boton = (p) => `<button data-pack="${esc(p.id)}" aria-pressed="${!armando && p.id === actual.id}">${P.icono(p.nombre)}<b>${esc(t(p.nombre))}</b><small>${plural(p.ideas.length, "{n} idea", "{n} ideas")}</small></button>`;
    const fila = (tipos, titulo, vacio = "") => {
      const l = packs().filter((p) => tipos.includes(p.tipo));
      return `<h3>${t(titulo)}</h3>${l.length ? `<div class="packs">${l.map(boton).join("")}</div>` : `<p class="note">${t(vacio)}</p>`}`;
    };
    $("packs").innerHTML = fila(["propio"], "Tuyos", "Aún no tienes packs propios.") + fila(["todas", "plan"], "Planes") + fila(["categoria"], "Categorías");
    $("packs").querySelectorAll("button").forEach((b) => { b.disabled = girando[1]; });

    $("titulo-pack").textContent = armando ? t(armando.id ? "Editar pack" : "Nuevo pack") : t(actual.nombre);
    $("de-pack").hidden = Boolean(armando) || actual.tipo !== "propio";
    $("editor").hidden = !armando;
    $("crear").disabled = Boolean(armando) || girando[1];
    $("odds1").hidden = Boolean(armando);
    document.querySelectorAll('[data-solo="1"],[data-todos="1"],[data-inicial="1"]').forEach((b) => { b.hidden = Boolean(armando); });
    if (armando) { $("cuenta").textContent = plural(armando.ideas.size, "{n} idea elegida", "{n} ideas elegidas"); $("cuenta").className = ""; }
  };

  // Botones y textos que dependen de la hora: se repasan cada medio minuto.
  const pintarBloqueo = () => {
    const b = P.bloqueo(est);
    [0, 1].forEach((k) => {
      $("o" + k).disabled = document.querySelector(`[data-abre="${k}"]`).disabled = !puede(k);
      $("n" + k).textContent = k || gen.usuario ? t("{n} de {total} en la caja", { n: caja(k).length, total: fichas(k).length }) : t("La caja está vacía");
      if (k) $("n1").textContent = `${t(packActual().nombre)}: ${$("n1").textContent}`;
      const n = cuantas(k);
      $("o" + k).textContent = n > 1 ? t("Abrir {n} cajas", { n }) : t("Abrir caja");
      document.querySelectorAll(`[data-lote="${k}"]`).forEach((b) => {
        b.setAttribute("aria-pressed", Number(b.dataset.n) === gen.lote[k]);
        b.disabled = girando.some(Boolean);
      });
    });
    $("ver").disabled = $("user").disabled = girando.some(Boolean) || cargando;
    document.querySelector("#v-caja .tiro").hidden = b?.motivo === "pendiente" && !girando[0];
    if (b?.motivo === "pendiente") $("n0").textContent = est.pendientes.length > 1 ? t("La caja se abre de nuevo cuando cierres los {n} repos del lote.", { n: est.pendientes.length }) : t("La caja se abre de nuevo cuando cumplas la meta.");
    if (b?.motivo === "castigo") $("n0").textContent = t("Te rendiste. Puedes abrir otra desde el {fecha}.", { fecha: cuando(b.hasta) });
  };

  const pintar = () => {
    pintarBloqueo();
    $("snd").textContent = t(gen.sonido ? "Sonido: sí" : "Sonido: no");
    $("snd").setAttribute("aria-pressed", gen.sonido);
    pintarColeccion();
    pintarPacks();
    pintarLista(0);
    pintarLista(1);
    $("hist").innerHTML = est.historial.map((h) => `<li><b>${esc(h.tipo === "idea" ? P.enIdioma({ nombre: h.nombre, grupo: "" }).nombre : h.nombre)}</b><span>${esc(t(h.tipo === "idea" ? "Idea" : `Repo ${h.estado}`))} · ${cuando(h.t)}</span>${h.meta ? `<p>${esc(h.meta)}</p>` : ""}</li>`).join("")
      || `<li><span>${t("Aún no has abierto ninguna caja.")}</span></li>`;
  };

  // ---------- Vistas ----------
  const VISTAS = ["caja", "coleccion", "ideas"];
  const ver = () => {
    const v = VISTAS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "caja";
    VISTAS.forEach((n) => { $("v-" + n).hidden = n !== v; });
    document.querySelectorAll("nav a").forEach((a) => (a.hash === "#" + v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  };
  addEventListener("hashchange", () => { ver(); scrollTo(0, 0); });

  // ---------- Copia del progreso ----------
  const avisar = (texto, error) => { $("aviso").textContent = texto; $("aviso").className = error ? "err" : "note"; };

  $("bajar").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([P.exportar(est, gen.usuario)], { type: "application/json" }));
    a.download = `pagurus-${gen.usuario || "ideas"}-${new Date().toLocaleDateString("sv")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    avisar(t("Copia descargada."));
  };
  $("copiar").onclick = async () => {
    try { await navigator.clipboard.writeText(P.exportar(est, gen.usuario)); avisar(t("Copia en el portapapeles.")); }
    catch { $("pega").value = P.exportar(est, gen.usuario); $("pega").select(); avisar(t("El navegador no dejó copiar. El texto quedó seleccionado en el cuadro.")); }
  };
  const sinConfirmar = () => { delete $("restaurar").dataset.seguro; $("restaurar").textContent = t("Restaurar"); };
  $("arch").onchange = async (e) => {
    const f = e.target.files[0];
    if (f) { $("pega").value = await f.text(); avisar(t("Archivo listo: {f}. Pulsa Restaurar.", { f: f.name })); }
    e.target.value = "";
    sinConfirmar();
  };
  $("pega").oninput = sinConfirmar;
  $("imp").onsubmit = (e) => {
    e.preventDefault();
    if (girando.some(Boolean)) return avisar(t("Espera a que termine de abrirse la caja."), true);
    let nuevo;
    try { nuevo = P.importar($("pega").value); } catch (err) { return avisar(err.message, true); }
    const b = $("restaurar");
    if (!b.dataset.seguro) {
      b.dataset.seguro = "1";
      b.textContent = t("Reemplazar mi progreso");
      return avisar(t("La copia es válida. Va a reemplazar el progreso de {u}.", { u: gen.usuario || t("este navegador") }));
    }
    est = { ...est, ...nuevo };
    salidas = [];
    armando = null;
    est.pack = "";
    revelando = false;
    guardar();
    $("pega").value = "";
    sinConfirmar();
    [0, 1].forEach(cerrada);
    pintarRepo();
    pintarIdea();
    pintar();
    avisar(t("Progreso restaurado."));
  };

  // ---------- Eventos ----------
  const cambiar = (fn) => (e) => { fn(e); guardar(); pintar(); };

  [0, 1].forEach((k) => {
    const abre = document.querySelector(`[data-abre="${k}"]`);
    abre.innerHTML = P.dibujarCaja();
    abre.onclick = $("o" + k).onclick = () => abrir(k);
    $("q" + k).oninput = () => pintarLista(k);
    document.querySelectorAll(`[data-lote="${k}"]`).forEach((b) => { b.onclick = cambiar(() => { gen.lote[k] = Number(b.dataset.n); }); });
    document.querySelector(`[data-todos="${k}"]`).onclick = cambiar(() => fichas(k).forEach((x) => poner(x, true)));
    document.querySelector(`[data-inicial="${k}"]`).onclick = cambiar(() => fichas(k).forEach((x) => delete est.cambios[x.id]));
    document.querySelector(`[data-solo="${k}"]`).onclick = cambiar(() => {
      const vistas = new Set(visibles(k).map((x) => x.id));
      fichas(k).forEach((x) => poner(x, vistas.has(x.id)));
    });
    $("list" + k).onchange = (e) => {
      const x = (k ? todasLasIdeas() : repos).find((f) => f.id === e.target.dataset.id);
      if (!x) return;
      if (k && armando) armando.ideas[e.target.checked ? "add" : "delete"](x.id);
      else poner(x, e.target.checked);
      guardar();
      pintar();
      [...$("list" + k).querySelectorAll("input")].find((n) => n.dataset.id === x.id)?.focus();
    };
  });

  // Elegir, crear y editar packs
  $("packs").onclick = (e) => {
    const b = e.target.closest("[data-pack]");
    if (!b) return;
    armando = null;
    est.pack = b.dataset.pack;
    salidas = [];
    cerrada(1);
    guardar();
    pintarIdea();
    pintar();
    scrollTo(0, 0);
  };
  const armar = (p) => {
    armando = { id: p?.id ?? "", ideas: new Set(p?.ideas ?? []), antes: new Set(p?.ideas ?? []) };
    $("pnombre").value = p?.nombre ?? "";
    $("q1").value = "";
    pintar();
    $("contenido").scrollIntoView();
    $("pnombre").focus({ preventScroll: true });
  };
  const propio = () => est.packs.find((p) => p.id === est.pack);
  $("crear").onclick = () => armar();
  $("editar").onclick = () => armar(propio());
  $("cancelar").onclick = () => { armando = null; pintar(); };
  $("editor").onsubmit = (e) => {
    e.preventDefault();
    const nombre = $("pnombre").value.trim(), falta = !nombre ? "Ponle un nombre al pack." : !armando.ideas.size ? "Elige al menos una idea." : "";
    if (falta) { $("cuenta").textContent = t(falta); $("cuenta").className = "err"; return; }
    const pack = { id: armando.id || "m:" + Date.now(), nombre, ideas: [...armando.ideas] };
    est.packs = armando.id ? est.packs.map((p) => (p.id === pack.id ? pack : p)) : [...est.packs, pack];
    est.pack = pack.id;
    armando = null;
    salidas = [];
    cerrada(1);
    guardar();
    pintarIdea();
    pintar();
    scrollTo(0, 0);
  };
  $("borrar").onclick = (e) => {
    const b = e.target;
    if (!b.dataset.seguro) {
      b.dataset.seguro = "1";
      b.textContent = t("Confirmar borrado");
      return setTimeout(() => { delete b.dataset.seguro; b.textContent = t("Borrar pack"); }, 4000);
    }
    est.packs = est.packs.filter((p) => p.id !== est.pack);
    est.pack = "";
    guardar();
    pintar();
  };
  $("idioma").textContent = P.idioma === "es" ? "English" : "Español";
  $("idioma").onclick = () => { gen.idioma = P.idioma === "es" ? "en" : "es"; guardar(); history.replaceState(null, "", location.pathname + (gen.usuario && !LOCAL.sinEnlace ? `?u=${gen.usuario}` : "") + location.hash); location.reload(); };
  $("snd").onclick = cambiar(() => { gen.sonido = !gen.sonido; });
  $("clr").onclick = cambiar(() => { est.historial = est.historial.filter((h) => h.estado === "pendiente"); });

  $("list1").onclick = (e) => {
    const id = e.target.dataset.borrar;
    if (!id) return;
    e.preventDefault();
    est.mias = est.mias.filter((x) => x.id !== id);
    est.packs = est.packs.map((p) => ({ ...p, ideas: p.ideas.filter((i) => i !== id) }));
    armando?.ideas.delete(id);
    delete est.cambios[id];
    guardar();
    pintar();
  };

  $("f").onsubmit = (e) => {
    e.preventDefault();
    const nombre = $("iname").value.trim();
    if (!nombre) return;
    const id = "m:" + Date.now();
    est.mias.push({ id, tipo: "idea", nombre, que: $("idesc").value.trim() || "Sin descripción.", nivel: 1, origen: "Tuya", propia: true });
    // La idea nueva entra en el pack propio que esté abierto. Si se está viendo otro, se pasa a todas para que se vea.
    if (armando) armando.ideas.add(id);
    else if (propio()) propio().ideas.push(id);
    else est.pack = "";
    e.target.reset();
    guardar();
    pintar();
  };

  $("w0").addEventListener("input", (e) => {
    const p = e.target.matches("textarea") && pendienteDe(e.target);
    if (p) { p.borrador = e.target.value; e.target.setCustomValidity(""); guardar(); }
  });
  $("w0").addEventListener("submit", (e) => {
    e.preventDefault();
    const campo = e.target.querySelector("textarea"), meta = campo.value.trim(), p = pendienteDe(campo);
    if (meta.length < 12) { campo.setCustomValidity(t("Escribe algo que se pueda comprobar, de al menos 12 letras.")); return campo.reportValidity(); }
    Object.assign(p, { meta, borrador: "", commits: [] });
    const h = entradaDe(p);
    if (h) h.meta = meta;
    if (est.pendientes.every((o) => o.meta)) revelando = false;
    guardar();
    pintarRepo();
    pintar();
    if (!revelando) scrollTo(0, 0);
  });

  document.addEventListener("click", (e) => {
    const b = e.target, a = b.dataset?.accion;
    if (!a) return;
    if (a === "sacar") {
      poner(salidas.find(({ x }) => x.id === b.closest("[data-idea]").dataset.idea).x, false);
      b.disabled = true;
      b.textContent = t("Fuera de la caja");
      guardar();
      return pintar();
    }
    const p = pendienteDe(b);
    if (a === "comprobar") { b.disabled = true; b.textContent = t("Buscando…"); comprobar(p); }
    if (a === "cumplir") cerrar(p, "cumplido", t("{repo} ya brilla en tu colección.", { repo: p.ficha.nombre }));
    if (a === "rendirse") {
      const gratis = P.rendirseEsGratis(est);
      if (b.dataset.seguro) return cerrar(p, "abandonado", t(gratis ? "{repo} queda abandonado. Usaste la rendición gratis de la semana." : "{repo} queda abandonado.", { repo: p.ficha.nombre }));
      b.dataset.seguro = "1";
      b.textContent = gratis ? t("Usar la rendición gratis de la semana") : t("Rendirme y esperar 24 horas");
    }
  });

  // ---------- Usuario ----------
  const decir = (texto, error) => { $("quien").textContent = texto; $("quien").className = error ? "err" : ""; };

  const pintarTodo = () => {
    usar(est.vivos ?? []);
    [0, 1].forEach(cerrada);
    pintarRepo();
    pintarIdea();
    pintar();
    const m = medicion();
    $("estado").textContent = !gen.usuario ? "" : m
      ? t("Actividad medida con los commits de cada repo, contados el {fecha}.", { fecha: cuando(m.generado) })
      : t("Actividad estimada con el tamaño de cada repo y la fecha de su último push.");
  };

  const cargar = async (usuario) => {
    const guardado = leer(claveDe(usuario));
    cargando = true;
    pintarBloqueo();
    decir(t("Buscando los repos de {u}…", { u: usuario }));
    let vivos = guardado?.vivos, falla = "";
    try { vivos = await P.listarRepos(usuario); } catch (e) { falla = e.message; }
    cargando = false;
    if (!vivos) { pintarBloqueo(); return decir(falla, true); }
    salidas = [];
    armando = null;
    revelando = false;
    abrirProgreso(usuario);
    est.vivos = vivos;
    guardar();
    $("user").value = usuario;
    try { if (!LOCAL.sinEnlace) history.replaceState(null, "", `?u=${encodeURIComponent(usuario)}${location.hash}`); } catch { /* abierta como archivo */ }
    pintarTodo();
    const resumen = vivos.length ? plural(vivos.length, "{n} repo público de {u}", "{n} repos públicos de {u}", { u: usuario }) : t("{u} no tiene repos públicos.", { u: usuario });
    const pocas = P.limite && P.limite.quedan < 10 ? ` ${t("Quedan {n} consultas a GitHub hasta las {hora}.", { n: P.limite.quedan, hora: P.hora(P.limite.vuelve) })}` : "";
    decir(falla ? `${falla} ${t("Se usa la última lista guardada.")}` : resumen + pocas, Boolean(falla));
    const de = est;
    await Promise.all(est.pendientes.filter((p) => p.meta).map((p) => comprobar(p, true)));
    if (est === de && !revelando && !document.activeElement?.closest("#w0")) pintarRepo();
  };

  $("buscar").onsubmit = (e) => {
    e.preventDefault();
    if (cargando || girando.some(Boolean)) return;
    const u = P.leerUsuario($("user").value);
    if (u) cargar(u); else decir(t("Escribe un usuario de GitHub, por ejemplo octocat."), true);
  };

  // ---------- Arranque ----------
  const inicial = P.leerUsuario(consulta.get("u") ?? "") || gen.usuario || LOCAL.usuario || "";
  abrirProgreso(leer(claveDe(inicial)) ? inicial : "");
  $("user").value = inicial;
  ver();
  pintarTodo();
  setInterval(pintarBloqueo, 30000);
  if (inicial) cargar(inicial); else decir(t("Funciona con cualquier perfil. Solo se leen repos públicos."));

  // Instalable y sin conexión solo cuando se sirve por web; abierta como archivo funciona igual.
  if (location.protocol === "https:" || location.hostname === "localhost") {
    const l = document.createElement("link");
    l.rel = "manifest";
    l.href = "manifest.webmanifest";
    document.head.append(l);
    navigator.serviceWorker?.register("sw.js").catch(() => {});
  }
})();
