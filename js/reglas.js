// Actividad, rareza y primer paso. Sin DOM, para poder probarlo.
(() => {
  const P = (globalThis.Pagurus ??= {});
  const DIA = 86400000;

  P.NIVELES = {
    repo: ["Olvidado", "Poco trabajado", "A medio camino", "Trabajado", "De los más trabajados"],
    idea: ["Un fin de semana", "Una o dos semanas", "Cerca de un mes", "Varios meses", "Se puede vender"],
  };

  // Porcentajes conocidos de las cajas de Counter, de azul a dorado.
  P.PESOS = [79.92, 15.98, 3.2, 0.64, 0.26];

  // Qué parte de los repos, contando desde el más trabajado, llega a cada nivel.
  const CORTES = [[0.05, 4], [0.15, 3], [0.3, 2], [0.55, 1], [Infinity, 0]];

  // Un commit vale 1 punto y pierde la mitad cada 90 días.
  P.VIDA_MEDIA = 90;
  P.decaer = (puntos, desde, hasta) => puntos * 2 ** (-Math.max(0, hasta - desde) / DIA / P.VIDA_MEDIA);
  P.actividad = (fechas, hoy = Date.now()) => fechas.reduce((a, f) => a + P.decaer(1, Date.parse(f), hoy), 0);

  // Sin commits contados se estima: el tamaño dice cuánto se trabajó y el último push, hace cuánto.
  P.estimar = (repo, hoy = Date.now()) => P.decaer(1 + Math.log2(1 + (repo.kb || 0)), Date.parse(repo.ultimo), hoy);

  P.diasQuieto = (fecha, hoy = Date.now()) => Math.max(0, Math.floor((hoy - Date.parse(fecha)) / DIA));

  // Pone nivel y peso a cada repo. Los que están fuera no cuentan para los cortes.
  P.clasificar = (repos) => {
    const cuentan = repos.filter((r) => !r.fuera);
    const total = cuentan.length || 1;
    const nivelDe = (r) => {
      const delante = cuentan.filter((o) => o.puntos > r.puntos || (o.puntos === r.puntos && o.nombre < r.nombre)).length;
      return CORTES.find(([corte]) => delante / total < corte)[1];
    };
    const conNivel = repos.map((r) => ({ ...r, nivel: nivelDe(r) }));
    // El peso de cada nivel se reparte entre sus repos. Queda fijo: sacar uno no altera el orden de los demás.
    const cuenta = P.PESOS.map((_, n) => conNivel.filter((r) => !r.fuera && r.nivel === n).length || 1);
    return conNivel.map((r) => ({ ...r, peso: P.PESOS[r.nivel] / cuenta[r.nivel] }));
  };

  P.primerPaso = (x, hoy = Date.now()) => {
    if (x.primera) return x.primera;
    if (x.tipo === "idea") return P.t("Escribe en una frase qué debe hacer la primera versión.");
    if (!x.lenguaje) return P.t("Deja una primera versión que corra de principio a fin.");
    return P.diasQuieto(x.ultimo, hoy) <= 30
      ? P.t("Elige una sola mejora, ciérrala y publica una versión.")
      : P.t("Haz que vuelva a correr y decide: seguir, reescribir o archivar.");
  };
})();
