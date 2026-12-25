<p align="center">
  <img src="assets/banner.svg" alt="Pagurus" width="100%">
</p>

<p align="center">
  Una ruleta de cajas que sortea uno de tus repos de GitHub.<br>
  Mientras más olvidado esté, más fácil sale.
</p>

<p align="center">
  <a href="https://miguelacaceresrios.github.io/pagurus/?lang=es"><b>Pruébala en línea →</b></a>
  &nbsp;·&nbsp;
  <a href="README.md">English</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml"><img src="https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml/badge.svg" alt="Pruebas" align="center"></a>
</p>

<p align="center">
  <img src="assets/apertura.svg" alt="Abriendo una caja: la ruleta frena en un repo dorado" width="100%">
</p>

## Cómo funciona

1. **Escribe un usuario de GitHub** (o pega la dirección del perfil).
2. **Abre una caja**, o un lote de 3 o 5. Te toca uno de sus repos públicos.
3. **Ponte una meta**: escribe qué vas a dejar listo en ese repo.
4. **Haz commits y súbelos.** La meta solo se cierra si hay commits nuevos.
5. **El repo se ilumina** en tu colección.

La caja queda cerrada hasta resolver todos sus repos. Puedes rendirte gratis una vez por semana; si repites, esperas 24 horas.

<p align="center">
  <img src="assets/captura.png" alt="La app Pagurus con un perfil cargado y una caja cerrada" width="100%">
</p>

### Ideas

¿Nada que mejorar? En **Ideas** hay otra caja con 160 proyectos para empezar de cero, en packs por categoría (backend, web, móvil, juegos, datos y más). Nunca se bloquea, trae planes listos y puedes armar tus propios packs.

## Rareza

Mientras menos trabajado esté un repo, más seguido sale.

| Color | Repos | Probabilidad |
| --- | --- | --- |
| 🔵 Azul | El 45 % menos trabajado | 79,92 % |
| 🟣 Morado | Hasta el 55 % más trabajado | 15,98 % |
| 🩷 Rosa | Hasta el 30 % más trabajado | 3,2 % |
| 🔴 Rojo | Hasta el 15 % más trabajado | 0,64 % |
| 🟡 Dorado | El 5 % más trabajado | 0,26 % |

La probabilidad de cada color se reparte por igual entre sus repos. Si un color queda vacío, su parte pasa a los demás. La app siempre muestra la probabilidad real de cada repo.

<details>
<summary>Cómo se calcula la actividad</summary>

- **Medida:** cada commit vale 1 punto y pierde la mitad de su valor cada 90 días. Se usa para el perfil del dueño del repo, contada cada día por GitHub Actions (o con `npm run medir` en tu equipo).
- **Estimada:** usa el tamaño del repo y la fecha de su último push, con la misma pérdida de valor. Se usa para todos los demás.

</details>

## Usarla

Abre la [página en línea](https://miguelacaceresrios.github.io/pagurus/?lang=es) o `index.html` en el navegador. Sin cuenta, sin dependencias, sin compilar.

- **Enlazar un perfil:** `?u=octocat`. Agrega `&lang=es` o `&lang=en` para elegir el idioma.
- **Instalarla:** desde la web se instala como app y funciona sin conexión.
- **Tu progreso** se guarda en el navegador, por usuario. En **Colección** puedes descargar y restaurar una copia.

## Tu propia copia

1. Haz un fork del repo.
2. En **Settings → Pages**, elige **Source: GitHub Actions**.
3. Haz un push a `main`, o corre **Página** desde la pestaña **Actions**.

Queda en `https://tu-usuario.github.io/pagurus/` y cada día cuenta tus commits, así tu perfil usa la actividad medida.

<details>
<summary>Ajustes locales</summary>

Crea `js/local.js` (git lo ignora) para cargar tu usuario al abrir o dejar repos fuera de la caja:

```js
(globalThis.Pagurus ??= {}).local = {
  usuario: "octocat",
  excluir: ["repo-que-no-quiero"],
};
```

Para contar tus commits en tu equipo (Node 20+ y git), corre `npm run medir -- tu-usuario`. Crea `js/actividad.js`, que también se ignora.

</details>

## Desarrollo

| Comando | Qué hace |
| --- | --- |
| `npm test` | Corre las pruebas |
| `npm run medir -- usuario` | Cuenta los commits de un usuario en `js/actividad.js` |
| `node herramientas/apertura.js` | Regenera la animación de apertura en `assets/` |

Flujos: `pruebas.yml` corre las pruebas en cada push y pull request; `pagina.yml` prueba, cuenta commits y publica la página.

## Límites

- Sin iniciar sesión, GitHub permite 60 consultas por hora. La app avisa cuántas quedan y cuándo se renuevan.
- Pagurus comprueba que haya commits nuevos, no que la meta esté bien hecha. Eso lo decides tú.

---

<sub>El nombre viene del cangrejo ermitaño (*Pagurus*), que revisa conchas hasta elegir la siguiente.</sub>
