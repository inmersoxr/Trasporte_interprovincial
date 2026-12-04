> Ejecución vigente: [bloques y brechas reales](../EXECUTION_BATCHES.md), [mapa de76tareas](remaining-task-map.json). Reutilizar evidencia, separar validación física y no repetir ciclos por ID; AGENTS.md tiene autoridad actual.

# Índice de contexto selectivo

Este índice es una ruta de lectura excepcional, no una lista de documentos obligatorios ni un nuevo plan. La ficha activa de CURRENT_STATE.md tiene prioridad. Las filas no relacionadas con la tarea están fuera de contexto. Abrir solo la fila necesaria. Buscar por ID/título con rg/grep y leer rangos breves. Si una referencia histórica contiene órdenes incompatibles, aplicar la instrucción directa más reciente y AGENTS.md. No volver a ejecutar pruebas/auditorías anteriores sin motivo; sí mantener todos los comandos, suites y regresiones exigidos actualmente; no reducir su ejecución.

| Área | Referencia primaria |
| --- | --- |
| Estado y prioridad | CURRENT_STATE.md; encabezado de PROGRESS.md; commits posteriores |
| Plan maestro | PLAN.md: buscar ID o fase; 171 tareas y GROUND1–8 intactas |
| Nueve tareas y correspondencia | docs/NEXT_PHASE_SPEC.md, docs/NEXT_PHASE_MAPPING.md; orden actualizado en AGENTS.md |
| UX pasajero, operadora, crear viaje | docs/UI_REFERENCES_2026-12-01.md; tareas 02, 09 y 13 |
| Transporte, tipos, asientos, tramos | docs/GROUND_TRANSPORT.md; GROUND y fase10 |
| Identidad, equipo y permisos | fases03–04; buscar documentos/snapshots por identity/team y últimos commits |
| Vehículos/propietarios | docs/VEHICLE_RECORDS.md, docs/VEHICLE_OWNERS.md; fase05 |
| Asignación individual y periodos | docs/DRIVER_REASSIGNMENT.md, docs/DRIVER_PERIODS.md, docs/ASSIGNMENT_STATUS.md, docs/HABITUAL_DRIVER.md; fase06 |
| Programación y retorno | docs/TRIP_PLANNING.md, docs/ROUND_TRIPS.md; fases07–08 |
| Calendario | fase09; 09.03-PAG |
| Compra, QR, GPS, seguimiento | fases10–11; docs/PRESENTATION_PILOT.md como evidencia histórica, no objetivo actual |
| Gestión empresarial | fase12; docs/PREMIUM_ROADMAP.md si aplica |
| Validación integral | fase13, TESTS.md por ID, Actions y snapshots relevantes |
| Decisiones históricas | PROJECT_MEMORY.md por término/fecha; docs/context/archive/2026-12-02-agent-instructions.md |
| Registro de ejecución | PROGRESS.md y TESTS.md: consultar sección/ID, no cargar entero |
| V1/V2, mockup-v2, demo y arquitectura anterior | **No consultar por defecto.** Solo solicitud expresa o dependencia/regresión demostrada; no usar como referencia rutinaria ni repetir su verificación manual. |

## Regla de mantenimiento
AGENTS.md es estable. CURRENT_STATE.md es el único resumen breve de continuidad; reemplazar su estado, no anexar páginas. PROGRESS, TESTS, PROJECT_MEMORY y snapshots se preservan como historial consultable y evidencias. Actualizar encabezado de PROGRESS por compatibilidad, no copiarlo repetidamente en AGENTS. No crear otro plan ni marcar tareas completadas sin prueba. Usar enlaces a evidencias en vez de duplicar su contenido.

Las instrucciones previas de AGENTS se conservan íntegramente en el archivo histórico; las restantes fuentes históricas permanecen en sus rutas originales para no romper referencias ni trabajo paralelo.

- **07.02** rutas reutilizables del creador: [contexto y evidencia únicos](../REUSABLE_ROUTES.md). Estado/siguiente paso en [CURRENT_STATE.md](../../CURRENT_STATE.md); no volver a auditar rutas existentes.

- **08.01** plantillas de programación: [contexto y evidencia únicos](../SCHEDULE_TEMPLATES.md). Estado operativo en [CURRENT_STATE.md](../../CURRENT_STATE.md).

- **08.03** intervalos y bordes de fecha: [contexto/evidencia](../RECURRENCE_INTERVALS.md); estado y siguiente paso en [CURRENT_STATE.md](../../CURRENT_STATE.md).
