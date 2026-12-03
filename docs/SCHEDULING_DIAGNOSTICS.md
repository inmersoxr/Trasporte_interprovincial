# 08.09 — Conflictos y asignaciones pendientes

Estado: EN PRUEBAS; CI/despliegue pendientes. Base001563c692bb99f79ec1aad9ec843c198f893c30. Sin migración, nuevas APIs ni cambios de autorización o atomicidad.

## Diferencia y solución

La detección ya impedía cruces y publicaciones parciales, pero los errores de programación no identificaban unidad/fecha; la revisión tampoco resumía cuántas salidas quedaban sin conductor.

`standard-schedule-drivers.mjs` conserva resolución/validaciones/queries en bloque. Añade contexto de nombre propio (conductor/unidad) y hora de Ecuador a conflictos externos/internos y licencias propias. Los nombres proceden de recursos previamente autorizados en la empresa; los recursos ajenos siguen produciendo mensajes genéricos403, sin revelar nombres ni IDs técnicos.

`vehicleConflictMessage` se comparte por grupos, recurrencia, creador y par individual: indica unidad y fecha/hora que hay que revisar. Los guards SQL y la revalidación de publicación conservan sus409 y atomicidad. Los conflictos que aparecen concurrentemente después del preflight mantienen el rechazo seguro existente; no se vuelve a publicar automáticamente.

`pilot/publication-review.mjs` comparte `updateAssignmentNotice` con grupos/plantillas: cuenta solo driverId nulo resuelto por el backend y muestra una nota informativa. No bloquea la confirmación ni exige ficha/cuenta de conductor. En grupos cuenta cada salida pendiente, incluidas asignaciones parciales y regresos. La nota anterior desaparece al volver a revisar con todas las asignaciones completas.

`pilot/app.mjs` conserva el formulario al fallar. En el creador lleva el foco al error y lo muestra una sola vez en su contexto; al editar retira el error obsoleto. Los demás formularios mantienen su comportamiento anterior. No añade pantallas, menús ni acciones primarias.

## Pruebas y evidencias en curso

`tests/scheduling-diagnostics.test.mjs`: conflicto de unidad, externo de conductor e interno entre dos unidades con nombres/fecha/hora legibles y sin UUIDs; ningún cambio de rutas/salidas/programaciones/comandos tras rechazo. Recursos de otra empresa403 sin revelar nombres. Revisión con pendientes sin escrituras y publicación válida sin conductor, sin snapshots ficticios. Diez dirigidas10/10PASS88.708s incluyendo grupos, conductor y pares individuales existentes.

Workspace ampliado primera ejecuciónPASS106.492s: conflicto real persistido, formulario conservado, error visible360/390/1280, revisión sin conductor con confirmación habilitada, grupo parcialmente asignado con conteo correcto y retirada del aviso al completar. Primera captura mostró error duplicado (estado global y formulario); se corrigió solo en creador y se añadió aserción de estado global vacío. Segunda ejecución completaPASS123.624s; capturas360/390/1280 de conflicto y pendientes revisadas y preservadas en docs/evidence/2026-12-03/scheduling-*.png. Un solo error en su contexto, sin duplicarlo en estado global. GROUND navegadorPASS25.100s.

Suite completa122casos en ejecución; CI/despliegue/comprobación pública pendientes. Worker preparado workspace-scheduling-diagnostics-v1, esquema0048 sin cambios. No certifica vehículos, conductores ni GPS físicos. V1/V2/Pages, datos y pagos deshabilitados conservados.
