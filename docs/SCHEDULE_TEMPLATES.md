# 08.01 — Plantillas reutilizables de programación

Estado: VALIDADA(software). Fuente03b2c56 / Actions47034581288 verify+deploy SUCCESS;102backend+11navegadores, health0045_return_pairs/workspace-schedule-templates-v1/D1/R2true/pagosdisabled; tres assets exactos y Pages intacto. Base6ed1314. Dependencias: creación/publicación y rutas reutilizables ya verificadas. Sin cierre global de Fase08.

## Diferencia y reutilización
La configuración ya persiste en standard_recurring_schedules y sus viajes son departures ordinarias. Se reutilizan handleRecurring, planSchedule, validación de conductores, slots, comandos idempotentes y la base existente. Faltaba recuperar la programación desde el espacio actual de la operadora.

Operación → Programación muestra las configuraciones guardadas con recorrido, unidad, frecuencia, horarios, periodo y salidas próximas. «Usar como plantilla» abre un editor contextual: nuevo periodo elegido por el operador, días/mes, hasta12 horarios y política de conductor recuperada. La unidad y tarifa provienen de la misma ruta; no se duplican vehículos ni ofertas. La renovación automática requiere elección explícita para la nueva programación. Nueva programación abre el creador existente con frecuencia semanal elegida, sin crear viajes por defecto.

Revisar usa el endpoint existente de preview sin escrituras. Confirmar crea una programación y salidas independientes con el mismo offer_id/vehicle_id, resolución de conductor por fecha y reservas propias. La fuente y sus viajes no se modifican. Errores conservan el formulario; cierre con cambios pide descartar. El editor/lista mantiene navegación contextual y límites de viewport.

## API y archivos
GET /api/recurring-schedules conserva respuesta y límite predeterminados100. Añade limit1–100, búsqueda q y nextCursor opaco ligado a empresa/búsqueda; nuevo espacio usa40 por página. GET /{id}, POST /preview y POST / permanecen como fuente de datos/validación/publicación. Permisos trips.write y aislamiento existentes se conservan. Cursors codificados UTF-8; sin nueva infraestructura ni migración.

Archivos: standard-recurring.mjs; pilot/schedule-templates.mjs, app.mjs y pilot.css. No se reconstruye la recurrencia ni se altera inventario/QR/GPS.08.03 intervalos,08.04–08.06 y restantes criterios conservan su validación posterior en orden.

## Pruebas y correcciones
- Dirigidas9/9PASS42.106s: recuperación persistente, dos horarios y nuevas fechas, misma ruta/unidad/conductor, revisión sin escrituras, publicación simultánea con la misma clave sin duplicados, conflicto horario y contenido distinto409, fuente conservada, aislamiento403,105configuraciones recorridas sin pérdida, clientes anteriores100 y cursor ligado al filtro.
- Fallo reproducido: búsqueda de unidad🚌 devolvía503 al codificar el cursor con btoa de texto Unicode. Corregido mediante TextEncoder/TextDecoder UTF-8; el nuevo caso comprueba primera y segunda página.
- Fallo local de escritura: la hoja CSS se sobrescribió con contenido JS al guardar el módulo; el control de viewport existente falló a390 antes de publicar. Restaurada íntegramente desde HEAD y añadidos solo estilos nuevos(2líneas); workspace finalPASS110.800s, todos los casos anteriores y flujo nuevo. No se retiró ni debilitó la aserción, se añadieron diagnósticos de desbordamiento.
- Workspace conserva todos los casos anteriores y añade selección de plantilla, periodo elegido, horarios/conductor recuperados,503/reintento con campos conservados, revisión/edición sin escrituras y publicación de4salidas sin cambiar la fuente.

Capturas finales390/1280 inspeccionadas y archivadas en docs/evidence/2026-12-03/schedule-template-*.webp. Acción principal siempre visible, campos con scroll interno. GroundPASS30.387s. Suite local102/102PASS533.355s; CI102/102y11/11 y despliegue/publicación comprobados. Verifyjob144007459893; deployjob144010229939; restauración no ejecutada. Pruebas físicas no realizadas. Rollback por versión anterior de Workers; sin restauración/migración de datos. Pagos reales deshabilitados.

Integridad verificada frente a6ed1314: AGENTS/comandos/workflow y todos los IDs del plan intactos; todos los casos workspace previos se conservan literalmente, añadiendo solo08.01 y diagnósticos de fallo.
