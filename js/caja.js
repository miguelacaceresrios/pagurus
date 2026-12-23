// La caja dibujada. La tapa y la luz se mueven con las clases del escenario.
(() => {
  const P = (globalThis.Pagurus ??= {});

  P.dibujarCaja = () => {
    const nervios = [92, 136, 224, 268].map((x) => `<path d="M${x} 134h10v96h-10z" fill="#39464a"/><path d="M${x + 10} 134h3v96h-3z" fill="#1a2123"/>`).join("");
    const cierre = (x) => `<path d="M${x} 112h26v34h-26z" fill="#1a2123"/><path d="M${x + 3} 115h20v26h-20z" fill="#8d9a9c"/><path d="M${x + 3} 115h20v5h-20z" fill="#c9d2d2"/><path d="M${x + 9} 126h8v9h-8z" fill="#1a2123"/>`;
    return `<svg class="cofre" viewBox="0 0 360 260" aria-hidden="true">
      <ellipse cx="180" cy="238" rx="158" ry="12" fill="#000" opacity=".45"/>
      <path class="luz" d="M58 124L10 -40H350L302 124Z" fill="var(--c)"/>
      <path d="M46 104h268v30H46z" fill="#0a0d0e"/><path class="brillo" d="M54 112h252v20H54z" fill="var(--c)"/>
      <path d="M40 128h280v104H40z" fill="#2b3639"/><path d="M40 128h280v6H40z" fill="#55666a"/><path d="M40 214h280v18H40z" fill="#1e2729"/>
      ${nervios}
      <path d="M40 128h22v10H50v94H40zM320 128h-22v10h12v94h10z" fill="#66787c"/>
      <path d="M150 150h60v60h-60z" fill="#1a2123"/>
      <path d="M180 197c-14 0-22-9-22-19 0-11 9-18 19-18 9 0 16 6 16 14s-6 13-13 13-11-5-11-10 4-8 8-8" fill="none" stroke="var(--go)" stroke-width="5" stroke-linecap="round"/><path d="M180 197c14 0 23-7 24-19" fill="none" stroke="var(--go)" stroke-width="5" stroke-linecap="round"/>
      <g class="tapa"><path d="M34 82l14-18h264l14 18z" fill="#6f8286"/><path d="M34 82h292v44H34z" fill="#354347"/><path d="M34 82h292v5H34z" fill="#8a9da1"/><path d="M34 118h292v8H34z" fill="#1e2729"/>
      <path d="M34 82h20v44H34zM306 82h20v44h-20z" fill="#66787c"/><path d="M150 92h60v18h-60z" fill="#1a2123"/><path d="M157 97h46v6h-46z" fill="#8d9a9c"/></g>
      ${cierre(78)}${cierre(256)}</svg>`;
  };
})();
