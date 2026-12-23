// Probabilidades y sorteo. Sin DOM, para poder probarlo.
(() => {
  const P = (globalThis.Pagurus ??= {});

  P.azar = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

  // Probabilidad de cada ficha según su peso. Las ideas no tienen peso: van todas iguales.
  P.probabilidades = (fichas) => {
    const total = fichas.reduce((a, x) => a + (x.peso ?? 1), 0);
    return fichas.map((x) => (x.peso ?? 1) / total);
  };

  // Devuelve el índice que sale.
  P.sortear = (probs, u = P.azar()) => {
    for (let i = 0; i < probs.length; i++) if ((u -= probs[i]) < 0) return i;
    return probs.length - 1;
  };

  // Saca varias fichas distintas. Cada una lleva la probabilidad que tenía en su turno.
  P.sortearLote = (fichas, cuantas, azar = P.azar) => {
    const quedan = [...fichas], salen = [];
    while (salen.length < cuantas && quedan.length) {
      const probs = P.probabilidades(quedan), i = P.sortear(probs, azar());
      salen.push({ x: quedan[i], prob: probs[i] });
      quedan.splice(i, 1);
    }
    return salen;
  };
})();
