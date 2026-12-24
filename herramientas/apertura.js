// Genera assets/apertura.svg y assets/apertura.en.svg: la apertura de caja de la app, solo con CSS,
// para el README (GitHub no ejecuta JavaScript dentro de las imágenes). Uso: node herramientas/apertura.js
import { readFileSync, writeFileSync } from "node:fs";

const raiz = new URL("../", import.meta.url);
new Function(readFileSync(new URL("js/caja.js", raiz), "utf8"))();
const ORO = "#f3c43c";
const cofre = globalThis.Pagurus.dibujarCaja()
  .replace(/var\(--c\)|var\(--go\)/g, ORO)
  .replace(/^<svg[^>]*>|<\/svg>$/g, "");

const COLORES = { azul: "#5b8cff", morado: "#a06bff", rosa: "#e64ce0", rojo: "#f25555", oro: ORO };
// Casi todo azul, como en la caja real. La 26 es la ganadora.
const orden = "aamaararamaapamaaraamapama" + "o" + "amaraa";
const letra = { a: "azul", m: "morado", p: "rosa", r: "rojo", o: "oro" };
const nombres = ["todo-app", "dotfiles", "blog-viejo", "api-notas", "scraper", "tp-final", "bot-discord", "portfolio",
  "clima-cli", "chat-ws", "juego-snake", "auth-jwt", "landing", "tienda-api", "pomodoro", "markdown-cv"];
const GANA = 26, PASO = 158, ANCHO = 150, CENTRO = 600;
const fin = -(GANA * PASO + ANCHO / 2 - CENTRO) + 9; // frena un poco fuera del centro, como la app

const carta = (c, i) => {
  const color = COLORES[letra[c]], x = i * PASO, nombre = i === GANA ? "dotfiles-2019" : nombres[i % nombres.length];
  return `<g transform="translate(${x} 0)"${i === GANA ? ' class="gana"' : ""}>
    <rect width="${ANCHO}" height="188" fill="url(#g-${letra[c]})"/><rect y="183" width="${ANCHO}" height="5" fill="${color}"/>
    <path d="M51 28h48v48h-48z" fill="#1b1f21"/><path d="M57 34h16v16h-16zM77 34h16v16h-16zM57 54h16v16h-16z" fill="${color}"/>
    <text x="75" y="140" text-anchor="middle" fill="#eef1ef" font-family="'Segoe UI', Helvetica, Arial, sans-serif" font-size="17" font-weight="600">${nombre}</text></g>`;
};

const svg = (t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" role="img" aria-label="${t.aria}">
  <style>
    .cofre { transform-box: fill-box; transform-origin: 50% 100%; opacity: 0; animation: sacudir .8s ease-in-out .3s both, irse .3s ease-in 1.7s both; }
    .tapa { transform-box: fill-box; transform-origin: 0 100%; animation: tapa .5s cubic-bezier(.2,1.4,.4,1) 1.1s both; }
    .luz, .brillo { animation: luz .45s ease-out 1.15s both; }
    .tira { transform: translateX(${fin}px); animation: girar 5.2s cubic-bezier(.08,.6,.12,1) 1.8s both; }
    .zona { animation: aparecer .3s ease-out 1.8s both; }
    .marca { animation: aparecer .3s ease-out 1.8s both; }
    .fondo { animation: aparecer .6s ease-out 7s both; }
    .gana rect:first-child { animation: brillo .5s ease-in-out 7.1s 2 alternate; }
    .texto { animation: entrar .5s ease-out 7.3s both; }
    @keyframes sacudir {
      0% { opacity: 1; transform: rotate(0) } 20% { transform: rotate(-3deg) } 40% { transform: rotate(3deg) }
      60% { transform: rotate(-4deg) } 80% { transform: rotate(4deg) } 100% { opacity: 1; transform: rotate(0) }
    }
    @keyframes irse { from { opacity: 1 } to { opacity: 0; transform: scale(.9) } }
    @keyframes tapa { from { transform: none } to { transform: translate(-20px,-40px) rotate(-28deg) } }
    @keyframes luz { from { opacity: 0 } to { opacity: .8 } }
    @keyframes girar { from { transform: translateX(0) } to { transform: translateX(${fin}px) } }
    @keyframes aparecer { from { opacity: 0 } to { opacity: 1 } }
    @keyframes brillo { to { opacity: .55 } }
    @keyframes entrar { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: none } }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important } }
  </style>
  <defs>
    ${Object.entries(COLORES).map(([k, c]) => `<linearGradient id="g-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3437"/><stop offset="1" stop-color="${c}" stop-opacity=".45"/></linearGradient>`).join("\n    ")}
    <radialGradient id="r-oro" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${ORO}" stop-opacity=".55"/><stop offset="1" stop-color="${ORO}" stop-opacity="0"/></radialGradient>
    <linearGradient id="bordes" x1="0" x2="1"><stop offset="0" stop-color="#0c0e0f"/><stop offset=".18" stop-color="#0c0e0f" stop-opacity="0"/><stop offset=".82" stop-color="#0c0e0f" stop-opacity="0"/><stop offset="1" stop-color="#0c0e0f"/></linearGradient>
    <clipPath id="recorte"><rect width="1200" height="400"/></clipPath>
  </defs>
  <g clip-path="url(#recorte)">
  <rect width="1200" height="400" fill="#141819"/>
  <rect class="fondo" width="1200" height="400" fill="url(#r-oro)"/>
  <g class="zona">
    <g transform="translate(0 76)"><g class="tira">${[...orden].map(carta).join("")}</g></g>
    <rect width="1200" height="400" fill="url(#bordes)"/>
  </g>
  <g class="marca" fill="${ORO}"><path d="M592 58h16l-8 12z"/><path d="M592 282h16l-8-12z"/><rect x="599" y="70" width="2" height="200" opacity=".7"/></g>
  <g class="cofre"><g transform="translate(384 60) scale(1.2)">${cofre}</g></g>
  <g class="texto">
    <text x="600" y="334" text-anchor="middle" fill="#eef1ef" font-family="'Saira Condensed', Impact, 'Arial Narrow', sans-serif" font-size="34" font-weight="700" letter-spacing="2">${t.titulo}</text>
    <text x="600" y="366" text-anchor="middle" fill="#a9b3b3" font-family="'Segoe UI', Helvetica, Arial, sans-serif" font-size="18">${t.lema}</text>
  </g>
  </g>
</svg>
`;

writeFileSync(new URL("assets/apertura.svg", raiz), svg({
  aria: "Apertura de una caja de Pagurus: la ruleta frena en un repo dorado",
  titulo: "TE TOCÓ: DOTFILES-2019 · DORADO", lema: "Ponle una meta, haz commits y se ilumina en tu colección.",
}));
writeFileSync(new URL("assets/apertura.en.svg", raiz), svg({
  aria: "Pagurus case opening: the roulette stops on a gold repo",
  titulo: "YOU GOT: DOTFILES-2019 · GOLD", lema: "Set a goal, make commits and it lights up in your collection.",
}));
console.log("apertura.svg y apertura.en.svg listos");
