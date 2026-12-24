// Packs: de dónde sale la idea. Las categorías se arman solas con el grupo de cada idea; los planes se escriben aquí.
(() => {
  const P = (globalThis.Pagurus ??= {});

  // cuales: lista de nombres en orden, o una condición.
  P.PLANES = [
    { nombre: "Buenas para empezar", cuales: (x) => x.prioridad },
    { nombre: "Portafolio en tres proyectos", cuales: ["Envíos con sagas", "Clínica de consultas lentas", "Auditoría OWASP publicada"] },
    { nombre: "Backend en C#, paso a paso", cuales: ["Operaciones largas", "Registros sin datos personales", "Plantilla .NET de producción", "Outbox e inbox para EF Core", "Trazas de punta a punta", "API en Kubernetes", "Envíos con sagas"] },
    { nombre: "SQL Server a fondo", cuales: ["Clínica de consultas lentas", "Carga masiva comparada", "Viaje en el tiempo de registros", "Radar de bloqueos", "Aislamiento por cliente", "Migración sin apagar", "Reglas de calidad de datos", "Diff de esquemas SQL Server"] },
    { nombre: "Azure desde cero", cuales: ["Identidad sin secretos", "Azure como código", "Documentos por eventos", "Rescate de mensajes muertos", "Correo a tareas", "Entorno por cada rama", "Dos regiones"] },
    { nombre: "Seguridad práctica", cuales: ["Registro que no se puede alterar", "Cabeceras seguras para ASP.NET", "Ingreso con passkeys", "Permisos por relación", "Cifrado por campo", "Auditoría OWASP publicada", "Servidor de identidad"] },
    { nombre: "Paquetes para NuGet", cuales: ["Dinero sin errores", "Registros sin datos personales", "Cabeceras seguras para ASP.NET", "Filtros seguros para APIs", "Outbox e inbox para EF Core", "Reglas propias para C#", "Mapeador sin reflexión"] },
    { nombre: "Cómo funciona por dentro", cuales: ["Servidor HTTP desde cero", "Redis en miniatura", "Compresor de archivos", "Buscador de texto propio", "Lenguaje pequeño", "Git por dentro", "Tu propia base de datos"] },
    { nombre: "IA útil", cuales: ["MCP para SQL Server", "Examen para respuestas de IA", "Asistente con citas", "Preguntas a la base de datos", "Lector de documentos escaneados", "Predicción con explicación"] },
    { nombre: "Tu primer juego", cuales: ["Juego de un solo botón", "Mazmorra infinita", "Diálogos con memoria", "Enemigos que aprenden el mapa", "Repetición de partidas"] },
    { nombre: "Proyectos de un fin de semana", cuales: (x) => x.nivel === 0 },
    { nombre: "Con base en C#", cuales: (x) => x.tec?.includes("C#") },
  ];

  // Todos los packs con sus ideas ya resueltas. propios: [{ id, nombre, ideas: [ids] }]
  P.armarPacks = (ideas, propios = []) => {
    const porNombre = new Map(ideas.map((x) => [x.nombre, x])), porId = new Map(ideas.map((x) => [x.id, x]));
    const grupos = [...new Set(ideas.map((x) => x.grupo).filter(Boolean))];
    return [
      { id: "", tipo: "todas", nombre: "Todas las ideas", ideas },
      ...P.PLANES.map((p) => ({ id: "p:" + p.nombre, tipo: "plan", nombre: p.nombre, ideas: Array.isArray(p.cuales) ? p.cuales.map((n) => porNombre.get(n)).filter(Boolean) : ideas.filter(p.cuales) })),
      ...grupos.map((g) => ({ id: "c:" + g, tipo: "categoria", nombre: g, ideas: ideas.filter((x) => x.grupo === g) })),
      ...propios.map((p) => ({ ...p, tipo: "propio", ideas: p.ideas.map((id) => porId.get(id)).filter(Boolean) })),
    ];
  };
})();
