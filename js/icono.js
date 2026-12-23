// Icono plano de 5 x 5 con simetría, como los avatares por defecto de GitHub. El mismo nombre da siempre el mismo icono.
(() => {
  const P = (globalThis.Pagurus ??= {});

  const mezclar = (h) => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  };

  // 15 celdas: la columna central y las dos de la derecha, que se reflejan a la izquierda.
  P.celdas = (nombre) => {
    let h = 2166136261;
    for (const c of nombre) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    for (let intento = 0; ; intento++) {
      const bits = mezclar(h + intento * 2654435769);
      const on = Array.from({ length: 15 }, (_, i) => Boolean((bits >>> i) & 1));
      const llenas = on.filter(Boolean).length;
      if (llenas >= 5 && llenas <= 11) return on;
    }
  };

  P.icono = (nombre, color = "var(--c)", fondo = "#f0f0f0") => {
    const cuadros = P.celdas(nombre).flatMap((on, i) => {
      if (!on) return [];
      const col = Math.floor(i / 5), y = i % 5;
      return (col ? [2 - col, 2 + col] : [2]).map((x) => `M${x * 70 + 35} ${y * 70 + 35}h70v70h-70z`);
    });
    return `<svg viewBox="0 0 420 420" aria-hidden="true"><path fill="${fondo}" d="M0 0h420v420H0z"/><path fill="${color}" shape-rendering="crispEdges" d="${cuadros.join("")}"/></svg>`;
  };
})();
