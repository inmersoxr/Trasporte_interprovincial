# 08.08 — Vista previa completa de generación

Estado: VALIDADA(software). Fuente c4908a54989236d93fe88420d0a18999d6f9c3f1 / Actions47173746427 verify+deploySUCCESS;121backend+11navegadores. Local121/121PASS658.338s; CI121/121PASS163.733s. Health0048/workspace-generation-preview-v1/D1/R2true/paymentsdisabled; siete assets exactos y Pages intacto. Evidencia única docs/GENERATION_PREVIEW.md. Base13f093668d11f026eade0e40571551bb00abe9ea. Sin migraciones ni nuevas APIs.

## Diferencia y solución

La revisión publicada ya impedía crear viajes hasta confirmar y recuperaba recursos persistentes. La inspección acotada encontró un límite de UX: creador y plantillas mostraban doce fechas y un texto con el resto, sin permitir consultarlas; grupos mostraban solo resumen por unidad. El endpoint legacy resolvía conductores pero descartaba esos nombres de su respuesta de preview.

Se reutilizan componentes y endpoints existentes. `pilot/publication-review.mjs` exporta `occurrenceLine` y `occurrenceDetails`: detalle nativo desplegable, filas creadas al abrir por primera vez y reutilizadas al cerrar/abrir. Muestra fecha, llegada y conductor de cada ocurrencia real. Sin consultas adicionales ni datos inventados. Creador/plantillas conservan primeras doce fechas y permiten abrir las restantes; grupos permiten consultar todas las fechas de cada unidad/trayecto. `program-units.mjs` y `schedule-templates.mjs` comparten ese render. `standard-recurring.mjs` incluye driverAssignments ya resueltos en el DTO de preview, igual que los otros flujos.

`pilot.css` mantiene encabezado/resumen/confirmación y desplaza únicamente la lista interna. Detalle opcional sin añadir navegación ni acciones primarias. Conserva revisión/volver a editar, precios, validaciones, campos y confirmación explícita. No modifica creación/publicación, asientos, pagos, QR, GPS, datos, roles ni identidad.

## Evidencia en curso

`tests/generation-preview.test.mjs`: crea recursos propios con habitual A y periodo B en el segundo día. Compara las16fechas y asignaciones correctas en `/recurring-schedules/preview`, `/pilot/preview` y `/program-groups/preview`. Verifica403 para otra cuenta/empresa y compara rutas, programaciones, departures, slots, grupos, comandos y auditoría antes/después: no se alteran datos de dominio. La prueba no certifica vehículos/conductores físicos.

Pruebas dirigidas9/9PASS45.227s: nuevo caso + recurrencia/plantillas existentes. Mantiene pruebas de idempotencia, conflictos atómicos,90salidas, cancelación con reservas, paginación y permisos.

Workspace ampliadoPASS124.777s: despliegue de fechas por unidad y regreso, cierre/reapertura sin duplicar filas, fechas después de las primeras12 en plantilla y creador, persistencia al volver a editar, ausencia de escrituras y confirmación visible360/390/1280. Capturas360/390/1280 revisadas y preservadas en docs/evidence/2026-12-03/generation-preview-*.png; filas restantes legibles y confirmación visible con scroll interno. Primera iteraciónPASS103.783s; se compactaron fechas repetidas, numeración13–16 y texto de restantes; se volvió a ejecutar el recorrido completo. GROUND navegadorPASS32.094s. Suite completa local121/121PASS658.338s; CI121/121PASS163.733s y11recorridos navegadorPASS. Verifyjob144493842075 y deployjob144499001440SUCCESS; restore-check144499003581omitido porque no se solicitó restauración. Publicación0048/workspace-generation-preview-v1/D1/R2true/paymentsdisabled comprobada y siete assets byteexactos. Pages SHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17sin cambios. Revisión workspace-generation-preview-v1, esquema0048 conservado. No marcar validado por compilación ni por capturas solamente.
