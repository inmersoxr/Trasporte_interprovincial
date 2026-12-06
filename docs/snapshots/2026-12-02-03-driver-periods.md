# Asignaciones temporales de conductor

Estado: EN PRUEBAS locales. Fuente base desplegada09dd21d/documentación, funcional d973af6/esquema0043. Este incremento0044 todavía no está publicado.

## Alcance06.02/06.04/06.07
Desde Flota → más opciones de una unidad → Gestionar periodos, seleccionar conductor existente y fechas inclusivas. La revisión indica qué salidas automáticas futuras cambiarán; guardar aplica el periodo y las reasignaciones en una sola transacción. Editar o cancelar conserva el historial y vuelve a resolver la asignación correspondiente. No crea vehículos, perfiles ni cuentas duplicadas, ni concede roles.

Prioridad: elección específica de la salida(incluida sin asignar) > periodo temporal aplicable a la unidad/fecha > conductor habitual. Conserva los overrides históricos como elecciones explícitas. Para nuevas publicaciones, Automático según la fecha omite el override; seleccionar un nombre constituye elección específica. La revisión de publicación identifica el conductor efectivo de cada fecha.

No modifica salidas iniciadas/finalizadas, elecciones específicas ni datos de reservas. La asignación automática ya publicada se materializa por salida; el periodo se aplica a futuras salidas publicadas únicamente mediante esta revisión/confirmación, y también se resuelve al generar nuevas salidas/renovaciones. El fin del periodo recupera al habitual para fechas posteriores; no reescribe el historial pasado.

## Reutilización
Mismos vehicles, standard_drivers, departures, plantillas0041, slots, historial de conductor0043, standard_service_changes y notificaciones. Vista SQL standard_vehicle_driver_windows constituye el criterio compartido de prioridad para validación y trigger de publicación. standard-driver-resolution.mjs, validateScheduleDriver y la reasignación individual utilizan esta resolución por fecha.

## Persistencia y permisos
Migración0044 aditiva: standard_driver_periods y standard_driver_period_events. Claves de organización/unidad/conductor; intervalos UTC semiabiertos con fechas locales Ecuador. Guards SQL rechazan solapamientos activos en la misma unidad, cambios de identidad/empresa y licencia no vigente hasta el último día. Cancelar conserva filas y auditoría.

GET/POST /api/driver-periods requieren fleet.write y trips.write. Validación de ambos permisos dentro de la transacción. No hay nuevos endpoints públicos ni identificadores que deba introducir una persona. Las agendas y el acceso utilizan el conductor efectivo de cada salida mediante las vistas de organización existentes.

Vista previa sin escrituras; hash de revisión del vehículo, periodos y salidas afectadas. Guard SQL del evento verifica estas revisiones y el conjunto completo de salidas, incluso si se añade una entre la revisión y la transacción. Detecta también un embarque concurrente. Claves de idempotencia existentes evitan repetir el periodo, historial o reasignaciones al reintentar.

## Integridad y rendimiento
Se desactivan temporalmente los slots afectados dentro del lote, se conserva cada asignación anterior en0043, se actualizan asociaciones y se reactivan los slots con los guards de vehículo/conductor vigentes. Cualquier conflicto revierte también el periodo y los eventos. No altera asientos, precio pagado, QR ni identidad del viaje. Una notificación informa a las reservas confirmadas.

Consultas agrupadas de perfiles, conflictos y pasajeros; escrituras por JSON/bulk en lugar de consultas por cada salida. Límite de revisión500salidas por unidad/periodo; pide dividir periodos mayores. Cada parámetro JSON conserva límites de bindings D1. Periodos de hasta366días y licencia vigente para su fecha final.

## UX
Editor con cabecera/acciones persistentes y scroll interior. Lista de periodos e historial; una acción principal por estado: Nuevo periodo → Revisar cambios → Guardar asignación. Edición/cancelación contextual, confirmación con conductor anterior/nuevo por salida y retorno a los campos conservados. Los errores mantienen el formulario y la vista de revisión; reintento de guardar conserva la clave del comando. Mantiene cinco familias y no añade otra pestaña principal.

## Verificación y límites
Pruebas Worker/SQLite: prioridad, fechas locales, override/sin asignar, nuevas publicaciones, recurrencia y renovación, licencia, otra organización, conflictos, vistas previas obsoletas, dos cambios concurrentes, SQL directo de solapamiento y embarque, QR/asiento/precio/historial y cuentas independientes. Resultados finales de navegador y publicación se registrarán en TESTS/PROGRESS.

No representa validación de conductores/vehículos físicos ni Android/GPS de fondo. No reinterpreta publicaciones históricas explícitas; modificar su asignación requiere la herramienta individual existente. Asignaciones de perfiles de conductor para servicios privados sin departure, y la edición masiva general de calendarios, mantienen su alcance pendiente del plan.

## Continuidad de implementación
Checkout /workspace/rutasec-active; rama codex/cloudflare-standard-junior. HEAD canónico09dd21d72cfb692776ff8c4476389058a380cc79(documentación del cierre0043); funcional desplegado d973af688dceb83739b6ccf89f964c5d4548150b. Cambios0044 sin commit ni despliegue al crear este snapshot.

Evidencia local: /tmp/driver-periods-boarding-guard.log2/2PASS19.85s, /tmp/driver-periods-browser-v2.log workspacePASS84.35s, capturas390/1280 en docs/evidence/2026-12-02. /tmp/driver-periods-full-suite.log en curso(suite prevista92tests); esperar resultado antes de commit. Worker/health/verificador de restauración ya apuntan a0044, pero salud remota sigue0043 hasta publicación. No reconstruir out durante pruebas de navegador.

Siguiente: completar suite, corregir fallos si aparecen, documentar resultado, commit y publicar objetos vía conexión GitHub autorizada usando expected_sha sin force. CLIpush403 de otra cuenta no es vía de publicación. Confirmar Actions verify+deploy, salud0044 y módulos públicos exactos; listas de runs pueden estar cacheadas, consultar check-runs o runID directo con parámetros frescos. GitHub Pages conserva sha2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17.

Después:06.05 asignaciones pendientes y06.08 cambio de habitual con alcance de futuras salidas explícito; revisar estado del plan, sin cerrar globalmente fase06 ni pruebas físicas. No ampliar limpieza de vocabulario.

Actualización local:92/92suitePASS429.02s. Ajustes finales posteriores comprobados6/6PASS18.71s: hash vinculado a identidad, revisión obsoleta recuperable sin perder campos, auditoría antes/después del periodo. Workspace previo84.22sPASS con aborto de red/503/concurrencia. Última compilación de UI de historial en validación; log /tmp/driver-periods-history-browser.log. Código congelado hasta cerrar pruebas/commit/CI/deploy0044; no abrir otra tarea todavía.

Cierre local0044: fuente definitiva congelada. Último workspacePASS79.77s incluye red interrumpida/503, revisión obsoleta, nueva confirmación, guardado/cancelación y lectura del historial con configuraciones conservadas. Pruebas finales6/6PASS18.71s y suite previa92/92PASS429.02s. Listo para commit/CI; no declarar deploy hasta Actions y salud0044.

Actions46960058546:92/92backendPASS y10recorridos de navegadorPASS; Equipo se detuvo en una aserción antigua que esperaba el UUID en el selector y recibió auto. Deploy omitido; público continúa0043. Se corrige la expectativa y se añade comprobación del conductor real y overrideNULL enD1; se conservan aceptación de invitación, agenda independiente, roles y revocación. No se omite ninguna prueba. Revalidación focalizada y nueva publicación pendientes.

Equipo corregido: recorrido completoPASS15.46s, invitación/aceptación/cuenta independiente, publicación automática con snapshot real, múltiples roles y revocación. Solo cambia la prueba y sus evidencias; código funcional0044 conserva la fuente740bd3d. Nueva ejecuciónCI necesaria para desplegar.

Continuidad de publicación: HEAD canónicoe561e7bc19d6af883170c47ffa51e71ae8fb7809, fuente funcional740bd3d. Actions46961760192(push) y46961770750(PR) en curso. La primera ejecución46960058546 no desplegó por la expectativa antigua de Equipo; prueba corregida y revalidada15.46s. Esperar estos runs, comprobar verify+deploy SUCCESS y salud0044/archivos públicos antes de cerrar. Último entorno público comprobado0043/d973af6. No reconstruir ni reimplementar periodos; fuente congelada.

Cierre remoto0044: e561e7bc19d6af883170c47ffa51e71ae8fb7809(funcional740bd3d), Actions46961760192 verify+deploy SUCCESS;92/92backend y11/11recorridos de navegador. D1 migrada0044_driver_periods; salud pública workspace-driver-periods-v1/D1true/R2true/pagosdisabled. Cinco archivos públicos(driver-periods/resources/app/trip-fields/pilot.css) idénticos byte a byte a fuente. Pages200/sha2566501902d…f5c17 sin cambios. No se crearon datos públicos ni infraestructura duplicada. Pruebas físicas y resto de fase06 permanecen pendientes.
