// Sonidos generados en el momento, sin archivos de audio.
(() => {
  const P = (globalThis.Pagurus ??= {});
  let audio;

  // Notas de cada rareza, de azul a dorado: más raro, más largo y más alto.
  P.MELODIAS = [
    [330],
    [330, 440],
    [392, 494, 587],
    [392, 494, 587, 784],
    [392, 494, 587, 784, 988, 1175, 1568],
  ];

  const nota = (hz, en = 0, dura = 0.03, vol = 0.05, tipo = "triangle") => {
    if (!audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + en;
    o.type = tipo;
    o.frequency.value = hz;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + dura);
  };

  P.sonido = {
    despertar: () => { try { audio ??= new AudioContext(); audio.resume(); } catch { /* sin audio */ } },
    paso: () => nota(900),
    tapa: () => { nota(90, 0, 0.35, 0.16); nota(1400, 0.03, 0.05, 0.03, "square"); nota(60, 0.12, 0.4, 0.14); },
    rareza: (nivel) => {
      P.MELODIAS[nivel].forEach((hz, i) => nota(hz, i * 0.09, 0.5, 0.09));
      if (nivel >= 3) nota(98, 0, 1.4, 0.14);
      if (nivel === 4) [784, 988, 1175].forEach((hz) => nota(hz, 0.7, 1.6, 0.06));
    },
  };
})();
