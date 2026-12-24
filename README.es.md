<p align="center">
  <img src="assets/banner.svg" alt="Pagurus" width="100%">
</p>

<p align="center">
  Una ruleta de cajas que sortea uno de tus repos de GitHub.<br>
  Mientras más olvidado esté, más fácil sale.
</p>

<p align="center"><a href="README.md">English</a> · Español</p>

<p align="center">[![Pruebas](https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml/badge.svg)](https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml)</p>

---

<p align="center">
  <img src="assets/apertura.svg" alt="Abriendo una caja: la ruleta frena en un repo dorado" width="100%">
</p>

<p align="center"><b><a href="https://miguelacaceresrios.github.io/pagurus/">Pruébala en línea →</a></b></p>

## Qué es

Pagurus elige por ti qué repo mejorar. Escribes un usuario de GitHub, abres una caja y te toca un repo. Te pones una meta, haces commits y el repo se ilumina en tu colección.

Solo lee repos públicos. No necesita cuenta ni instalación. Está en español e inglés.

> El nombre viene del cangrejo ermitaño, que revisa conchas hasta elegir la siguiente.

<p align="center">
  <img src="assets/captura.png" alt="La app Pagurus con un perfil cargado y una caja cerrada" width="100%">
</p>

## Cómo se juega

1. Escribe un usuario de GitHub (o pega la dirección del perfil).
2. Abre una caja, o un lote de 3 o 5.
3. Escribe qué vas a dejar listo en cada repo que salga.
4. Haz commits y súbelos. Sin commits nuevos la meta no se cierra.
5. El repo mejorado queda iluminado en tu colección.

La caja queda cerrada hasta resolver todos sus repos. Puedes rendirte gratis una vez por semana; si repites, esperas 24 horas.

En **Ideas** hay otra caja con 160 proyectos para empezar de cero. Esa no se bloquea. Elige un pack por categoría (backend, web, móvil, juegos, datos y más), sigue un plan ya armado o crea tus propios packs con las ideas que quieras.

## Rareza

Los repos con menos actividad son los más comunes.

| Color | Repos | Probabilidad |
| --- | --- | --- |
| 🟡 Dorado | El 5 % más trabajado | 0,26 % |
| 🔴 Rojo | Hasta el 15 % | 0,64 % |
| 🩷 Rosa | Hasta el 30 % | 3,2 % |
| 🟣 Morado | Hasta el 55 % | 15,98 % |
| 🔵 Azul | El resto | 79,92 % |

Si un color queda vacío, su parte pasa a los demás. La página muestra la probabilidad real de cada repo.

<details>
<summary>Cómo se mide la actividad</summary>

- **Medida:** cada commit vale 1 punto y pierde la mitad de su valor cada 90 días. Hay que contarlos antes (ver abajo).
- **Estimada:** usa el tamaño del repo y la fecha del último push, con la misma pérdida de valor. Se usa para cualquier usuario no medido.

</details>

## Empezar

Abre `index.html` en el navegador. Eso es todo: sin dependencias ni compilación.

- Enlazar un perfil: `index.html?u=octocat`. Con `&lang=en` o `&lang=es` abre en ese idioma.
- Publicada en la web, se puede instalar como app y funciona sin conexión.
- El progreso se guarda en el navegador, por usuario. En **Colección** puedes descargar y restaurar una copia.

## Opcional

**Contar commits reales** (Node 20+ y git). Crea `js/actividad.js`, que git ignora:

```sh
npm run medir -- tu-usuario
```

**Ajustes propios.** Crea `js/local.js` (también ignorado) para cargar tu usuario al abrir o dejar repos fuera:

```js
(globalThis.Pagurus ??= {}).local = {
  usuario: "octocat",
  excluir: ["repo-que-no-quiero"],
};
```

**Pruebas:** `npm test`

## Publicar en GitHub Pages

En el repo: **Settings → Pages → Source: GitHub Actions**. El flujo `pagina.yml` publica la página en cada push a `main` y una vez al día, contando antes tus commits, así tu propio perfil siempre usa la actividad medida. Queda en `https://tu-usuario.github.io/pagurus/`.

También se puede correr a mano desde la pestaña **Actions**. `pruebas.yml` corre las pruebas en cada push y pull request.

## Límites

- GitHub permite 60 consultas por hora sin iniciar sesión.
- Pagurus comprueba que haya commits, no que la meta esté bien hecha. Eso lo decides tú.
