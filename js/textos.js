// Idiomas. El texto en español es la clave; aquí están sus versiones en inglés.
(() => {
  const P = (globalThis.Pagurus ??= {});

  P.idioma = "es";

  P.EN = {
    // Página
    "Abre una caja y mejora el repo que salga.": "Open a case and improve the repo you get.",
    "Vistas": "Views", "Caja": "Case", "Colección": "Collection", "Ideas": "Ideas",
    "Usuario de GitHub": "GitHub username", "tu-usuario": "your-username", "Cargar repos": "Load repos",
    "Repo para mejorar": "Repo to improve", "Idea para sumar": "Idea to build", "Cuántas abrir": "How many to open",
    "Abrir caja": "Open case", "Abrir {n} cajas": "Open {n} cases",
    "Abrir la caja de repos": "Open the repo case", "Abrir la caja de ideas": "Open the idea case",
    "Ideas en la caja": "Ideas in the case", "Repos en la caja": "Repos in the case",
    "Buscar idea": "Search ideas", "Buscar repo": "Search repos", "Área": "Area",
    "Dejar solo las que se ven": "Keep only the ones shown", "Dejar solo los que se ven": "Keep only the ones shown",
    "Marcar todas": "Select all", "Marcar todos": "Select all", "Selección inicial": "Reset selection",
    "Nombre de tu idea": "Name of your idea", "Qué hace, en una frase": "What it does, in one sentence", "Descripción": "Description", "Agregar idea": "Add idea",
    "Historial": "History", "Borrar historial": "Clear history",
    "Tu progreso": "Your progress", "Se guarda solo en este navegador. Haz una copia para no perderlo o para pasarlo a otro equipo.": "It is saved only in this browser. Make a copy so you don't lose it, or to move it to another computer.",
    "Descargar copia": "Download copy", "Copiar como texto": "Copy as text", "Pega aquí una copia": "Paste a copy here", "Copia del progreso": "Progress copy",
    "Elegir archivo": "Choose file", "Restaurar": "Restore",
    "Sonido: sí": "Sound: on", "Sonido: no": "Sound: off",

    // Repos
    "Sin descripción en GitHub.": "No description on GitHub.", "Sin descripción.": "No description.",
    "{n} día quieto": "idle for {n} day", "{n} días quieto": "idle for {n} days", "con push de hoy": "pushed today",
    "{n} commit": "{n} commit", "{n} commits": "{n} commits",
    "Mientras menos actividad tenga un repo, más fácil sale. Lo que salga se queda contigo hasta que lo mejores.": "The less active a repo is, the more likely you are to get it. Whatever you get stays with you until you improve it.",
    "Escribe arriba un usuario de GitHub para llenar la caja con sus repos públicos.": "Type a GitHub username above to fill the case with their public repos.",
    "Ver en GitHub": "View on GitHub",
    "día desde que salió": "day since you got it", "días desde que salió": "days since you got it",
    "commit desde que salió": "commit since you got it", "commits desde que salió": "commits since you got it",
    "Ya cumplí la meta": "Goal reached", "Actualizar commits": "Refresh commits", "Buscar mis commits": "Find my commits", "Buscando…": "Searching…",
    "¿Qué vas a dejar listo?": "What will you finish?", "Fijar meta": "Set goal", "Rendirme": "Give up",
    "salió con {p}": "you had a {p} chance",
    "Escribe algo que se pueda comprobar, de al menos 12 letras.": "Write something that can be checked, at least 12 characters long.",
    "Todavía no hay commits nuevos en GitHub. Sube tu avance y vuelve a buscar.": "There are no new commits on GitHub yet. Push your work and search again.",
    "{repo} ya brilla en tu colección.": "{repo} now shines in your collection.",
    "{repo} queda abandonado.": "{repo} is marked as abandoned.",
    "{repo} queda abandonado. Usaste la rendición gratis de la semana.": "{repo} is marked as abandoned. You used this week's free pass.",
    "Usar la rendición gratis de la semana": "Use this week's free pass", "Rendirme y esperar 24 horas": "Give up and wait 24 hours",
    "Te queda uno del lote.": "One left in this batch.", "Te quedan {n} del lote.": "{n} left in this batch.",

    // Caja
    "Abriendo…": "Opening…", "{n} de {total} en la caja": "{n} of {total} in the case", "La caja está vacía": "The case is empty",
    "La caja se abre de nuevo cuando cumplas la meta.": "The case opens again when you reach the goal.",
    "La caja se abre de nuevo cuando cierres los {n} repos del lote.": "The case opens again when you finish all {n} repos in the batch.",
    "Te rendiste. Puedes abrir otra desde el {fecha}.": "You gave up. You can open another one from {fecha}.",

    // Ideas
    "Empieza por:": "Start with:", "Demuestra:": "Shows:", "Base:": "Stack:", "Sacar de la caja": "Take out of the case", "Fuera de la caja": "Out of the case",
    "Sale una idea con su primera entrega. Todas tienen la misma probabilidad.": "You get an idea and its first milestone. They are all equally likely.",
    "Todas las áreas": "All areas", "Buenas para empezar": "Good to start with", "Con base en C#": "Built with C#", "Agregadas por ti": "Added by you",
    "Nada coincide con la búsqueda.": "Nothing matches your search.", "Carga un usuario para ver sus repos.": "Load a user to see their repos.", "Borrar": "Delete", "Tuya": "Yours",
    "Sistemas distribuidos": "Distributed systems", "APIs y plataformas": "APIs and platforms", "SQL Server y datos": "SQL Server and data", "Nube y Azure": "Cloud and Azure",
    "Operación y confiabilidad": "Operations and reliability", "Seguridad": "Security", "Librerías y herramientas": "Libraries and tools",
    "Tiempo real e integraciones": "Real time and integrations", "Sistemas para empresas": "Business systems", "IA, juegos y enseñanza": "AI, games and teaching",

    // Packs
    "Web y frontend": "Web and frontend",
    "Móvil": "Mobile",
    "Videojuegos": "Video games",
    "Automatización": "Automation",
    "Datos y visualización": "Data and visualization",
    "Sistemas y bajo nivel": "Systems and low level",
    "Packs": "Packs",
    "Pack": "Pack",
    "Categorías": "Categories",
    "Planes": "Plans",
    "Tuyos": "Yours",
    "Crear pack": "Create pack",
    "Todas las ideas": "All ideas",
    "Elige de dónde sale la idea. Un plan junta proyectos que van bien juntos.": "Choose where the idea comes from. A plan groups projects that go well together.",
    "Aún no tienes packs propios.": "You don't have packs of your own yet.",
    "{n} idea": "{n} idea",
    "{n} ideas": "{n} ideas",
    "Contenido del pack": "What's in the pack",
    "Nuevo pack": "New pack",
    "Editar pack": "Edit pack",
    "Nombre del pack": "Pack name",
    "Guardar pack": "Save pack",
    "Cancelar": "Cancel",
    "Borrar pack": "Delete pack",
    "Confirmar borrado": "Confirm deletion",
    "Marca las ideas que quieras. Puedes buscar y también agregar las tuyas abajo.": "Tick the ideas you want. You can search, and add your own below.",
    "{n} idea elegida": "{n} idea selected",
    "{n} ideas elegidas": "{n} ideas selected",
    "Ponle un nombre al pack.": "Give the pack a name.",
    "Elige al menos una idea.": "Choose at least one idea.",
    "Backend en C#, paso a paso": "C# backend, step by step",
    "SQL Server a fondo": "SQL Server in depth",
    "Azure desde cero": "Azure from scratch",
    "Seguridad práctica": "Hands-on security",
    "Paquetes para NuGet": "NuGet packages",
    "IA útil": "Useful AI",
    "Cómo funciona por dentro": "How it works inside",
    "Tu primer juego": "Your first game",
    "Proyectos de un fin de semana": "Weekend projects",
    "Portafolio en tres proyectos": "A three-project portfolio",

    // Colección, historial y copias
    "{n} repo mejorado de {total}.": "{n} repo improved out of {total}.", "{n} repos mejorados de {total}.": "{n} repos improved out of {total}.",
    "{n} abandonado en el historial.": "{n} abandoned in your history.", "{n} abandonados en el historial.": "{n} abandoned in your history.",
    "Mejorado": "Improved", "Sin mejorar": "Not improved yet", "{n} mejoras": "{n} improvements",
    "Idea": "Idea", "Repo pendiente": "Repo in progress", "Repo cumplido": "Repo improved", "Repo abandonado": "Repo abandoned", "Repo": "Repo",
    "Aún no has abierto ninguna caja.": "You haven't opened any cases yet.",
    "Copia descargada.": "Copy downloaded.", "Copia en el portapapeles.": "Copied to the clipboard.",
    "El navegador no dejó copiar. El texto quedó seleccionado en el cuadro.": "The browser blocked copying. The text is selected in the box.",
    "Archivo listo: {f}. Pulsa Restaurar.": "File ready: {f}. Press Restore.", "Espera a que termine de abrirse la caja.": "Wait until the case finishes opening.",
    "Reemplazar mi progreso": "Replace my progress", "La copia es válida. Va a reemplazar el progreso de {u}.": "The copy is valid. It will replace the progress of {u}.", "este navegador": "this browser",
    "Progreso restaurado.": "Progress restored.", "Ese texto no es una copia válida.": "That text is not a valid copy.", "Esa copia no es de Pagurus.": "That copy is not from Pagurus.",

    // GitHub
    "Actividad medida con los commits de cada repo, contados el {fecha}.": "Activity measured from each repo's commits, counted on {fecha}.",
    "Actividad estimada con el tamaño de cada repo y la fecha de su último push.": "Activity estimated from each repo's size and the date of its last push.",
    "Buscando los repos de {u}…": "Looking up {u}'s repos…", "Se usa la última lista guardada.": "Using the last saved list.",
    "{n} repo público de {u}": "{n} public repo by {u}", "{n} repos públicos de {u}": "{n} public repos by {u}", "{u} no tiene repos públicos.": "{u} has no public repos.",
    "Escribe un usuario de GitHub, por ejemplo octocat.": "Type a GitHub username, for example octocat.",
    "Funciona con cualquier perfil. Solo se leen repos públicos.": "Works with any profile. Only public repos are read.",
    "No hay conexión con GitHub.": "Can't reach GitHub.", "GitHub no encuentra ese usuario o repo. Revisa cómo está escrito.": "GitHub can't find that user or repo. Check the spelling.",
    "GitHub llegó al límite de consultas por hora.": "GitHub's hourly request limit was reached.",
    "GitHub llegó al límite de consultas por hora. Vuelve a las {hora}.": "GitHub's hourly request limit was reached. It resets at {hora}.",
    "Quedan {n} consultas a GitHub hasta las {hora}.": "{n} GitHub requests left until {hora}.", "GitHub respondió con el error {n}.": "GitHub answered with error {n}.",

    // Niveles y primer paso
    "Olvidado": "Forgotten", "Poco trabajado": "Barely touched", "A medio camino": "Halfway there", "Trabajado": "Well worked", "De los más trabajados": "Among the most worked",
    "Un fin de semana": "A weekend", "Una o dos semanas": "One or two weeks", "Cerca de un mes": "About a month", "Varios meses": "Several months", "Se puede vender": "Could be sold",
    "Escribe en una frase qué debe hacer la primera versión.": "Write one sentence on what the first version must do.",
    "Deja una primera versión que corra de principio a fin.": "Get a first version running from start to finish.",
    "Elige una sola mejora, ciérrala y publica una versión.": "Pick a single improvement, finish it and publish a release.",
    "Haz que vuelva a correr y decide: seguir, reescribir o archivar.": "Get it running again and decide: continue, rewrite or archive.",
  };

  // Traduce y completa los datos entre llaves: t("Abrir {n} cajas", { n: 3 })
  P.t = (texto, datos = {}) => (P.idioma === "en" ? P.EN[texto] ?? texto : texto).replace(/\{(\w+)\}/g, (todo, k) => datos[k] ?? todo);

  // Una idea en el idioma actual. El nombre original sigue siendo su identidad.
  P.enIdioma = (x) => {
    const en = P.idioma === "en" && P.ideasEn?.[x.nombre];
    return en ? { ...x, nombre: en[0], que: en[1], primera: en[2], demuestra: en[3], grupo: P.t(x.grupo) } : x;
  };

  // Traduce lo que ya viene escrito en la página.
  P.traducirPagina = (raiz) => {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode()); ) {
      const s = n.data.trim();
      if (s && n.parentElement.tagName !== "SCRIPT") n.data = n.data.replace(s, () => P.t(s));
    }
    raiz.querySelectorAll("[placeholder],[aria-label]").forEach((e) => ["placeholder", "aria-label"].forEach((a) => {
      if (e.hasAttribute(a)) e.setAttribute(a, P.t(e.getAttribute(a)));
    }));
  };
})();
