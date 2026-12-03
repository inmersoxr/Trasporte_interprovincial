# Integridad de generación — 08.10

Estado08.10: VALIDADA(software). Verificación sobre código de producto faecc73eaf4ab982fc9be8869f7c9e7486d6985f, ya publicado y probado. No cambios de producto, UI, esquema, configuración ni infraestructura.

## Prevención de duplicados reutilizada

-`standard-api.mjs:command()` conserva la misma entidad para user_id/request_id/kind/fingerprint idénticos. Contenido distinto409. Consulta inicial y recuperación tras conflicto de batch; operaciones, comando y auditoría quedan en una transacción. `0002_standard.sql` impone PK(user_id,request_id), no depende del botón deshabilitado. `commandCapability` protege publicaciones con trips.write también dentro de transacción.
-`0016_standard_recurring.sql` impone índice único departures(schedule_id,depart_at). Los slots existentes impiden ocupar el mismo vehículo/intervalo con otra clave o programación. Diferentes vehículos pueden publicar legítimamente el mismo recorrido/hora.
-`standard-program-groups.mjs` valida vehículos distintos y usa el mismo command/batch; no crea un grupo parcial al reintentar ni ante un cruce. `standard-recurring.mjs` reutiliza el protocolo. Renovaciones conservan ancla/intervalo y usan el índice de ocurrencias; horizontes con MAX no retroceden.
-`standard-schedule-return-renewal.mjs` genera ambos trayectos en un batch y vincula regreso únicamente con el ID de ida creado por ese batch. Conflicto en el regreso revierte ambos; no deja marcadores ni viajes a medias. Pares0045 únicos.
-`pilot/app.mjs` conserva pendingPublish y su requestId si falla confirmar. Busy deshabilita doble clic como ayuda; la garantía sigue siendo D1. Plantillas conservan su requestId al reintentar confirmar y lo regeneran al editar. No se añadieron mecanismos paralelos de deduplicación.

## Evidencia ya ejecutada, no repetida sin cambios

Actions47219873356: verify144658969931/deploy144663449243SUCCESS;122/122backendPASS169.706s +11recorridos navegadorPASS. Suite local122/122PASS664.677s. Publicación comprobada0048/workspace-scheduling-diagnostics-v1/D1/R2true/paymentsdisabled, siete assets exactos y Pages intacto; detalle operativo en docs/SCHEDULING_DIAGNOSTICS.md.

Casos verificables incluidos en esa ejecución:

| Prueba existente | Comprobación |
| --- | --- |
| `tests/program-groups.test.mjs` primer caso | Dos solicitudes simultáneas con misma clave devuelven mismo grupo; nuevo reintento conserva28departures; misma clave/otro precio409; otra clave/mismo horario409; vehículo repetido400; cuatro rutas/un grupo/cuatro schedules sin huérfanos. |
| Mismo archivo, escala |100unidades/700departures; dos publicaciones con distinta clave dan200/409 y solo700salidas. Fallo tardío revierte rutas/schedules/slots/departures. |
| `tests/recurring.test.mjs` | Reintento conserva ID; cambiar times con misma clave409; permisos ajenos403; siete salidas persistentes y asientos/cancelación independientes; cruces sin programación parcial. |
| `tests/recurrence-intervals.test.mjs` | Renovaciones concurrentes con horizontes distintos no duplican ocurrencias ni acortan periodo; conserva ancla. |
| `tests/recurring-returns.test.mjs` | Repetir publicación mantiene56salidas/28pares; renovación concurrente5idas+5vueltas sin duplicación; fallo tardío revierte ambos trayectos/horizontes/markers. |
| `tests/schedule-templates.test.mjs` | Copia a nuevas fechas con publicación concurrente idempotente, sin alterar original ni generar duplicados. |

El reintento tras un commit se valida desde el servidor; no equivale a certificar una interrupción física de red en teléfonos. Esa aceptación conserva estado pendiente. No se marca completa la fase08 ni se certifica producción.

Solo documentación nueva para08.10. No hay una nueva compilación/despliegue que verificar por este commit: se conserva la entrega funcional validada indicada arriba. Todas las suites/fixtures/CI se mantienen íntegramente.
