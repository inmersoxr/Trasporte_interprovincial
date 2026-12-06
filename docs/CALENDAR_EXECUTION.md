# B1 — Calendario y agenda sobre la aplicación existente

Estado: EN DESARROLLO/EN PRUEBAS. IDs09.01–09.12;12.18planificado después de reconciliar datos empresariales, no se da por completo. No nueva aplicación, base o infraestructura.08.17real sigue pendiente y ya no bloquea software por instrucción del propietario04dic.

## Reutilización y brechas reales

Existían permisos por empresa/conductor, lista semanal, dashboard, slots, edición/asignación/cancelación individual, publicación y biblioteca de rutas. No existía un calendario navegable día/semana/mes y la agenda truncaba en300salidas. Se reutilizan tripRows, departure-editor, departure-cancellation, formulario/wizard de publicación y route-library. Se añaden rango contextual y fechas conservadas en URL, filtros por recurso/estado y paginación.

`standard-agenda.mjs` proporciona páginas1–300, cursor vinculado a empresa/actor/rango/filtros, resumen diario real y totales de la selección, sin datos ficticios. `standard-pilot.mjs` lo activa optativamente con pagedTrips=1; clientes anteriores conservan su respuesta. Valida fechas reales, recursos propios y límites; mantiene viajes activos que cruzan medianoche. `pilot/operation-calendar.mjs` implementa periodos, navegación mensual con día ajustado, selector de fecha y filtros progresivos. La lista existente conserva todas sus acciones y carga páginas adicionales.

Inicio del conductor usa título Mi jornada; operación Mi agenda, misma base de código/datos y autorización. Crear desde calendario recupera fecha seleccionada. Duplicar salida recupera la ruta guardada en el formulario existente, exige elección de fecha y publicación explícita; no copia boletos ni publica al abrir. GET de ruta por id reutiliza selección/scopes existentes, sin nueva ruta de endpoint.

## Evidencia dirigida

- operation-calendar.test y overnight-dashboard:3PASS15.510s. Bisiesto, cambio de año, fin de mes,360salidas sin duplicados, todos los días/totales, filtros, cursor por actor/rango, aislamiento, contrato anterior y viaje nocturno activo.
- Fixture inicial se corrigió para usar sesión verificada/origen del piloto; no se debilitaron permisos ni pruebas.
- Workspace inicial falló al esperar filtrado síncrono tras introducir servidor paginado; se restableció filtrado inmediato sobre datos visibles y después actualización del servidor, preservando la aserción.
- Otra ejecución detectó fallo al publicar ruta reutilizada; se añadió diagnóstico de error de formulario. En investigación con la ejecución completa actual; no se marca validada.
- Duplication/rutaid y calendario visual se verifican en la misma suite workspace; conservar casos previos.

## Pendientes del bloque

Resultado workspace ampliado, capturas móvil/escritorio, prueba idruta/aislamiento, revisión completa de coberturas09/12.18individual, suite completa/CI/deploy una vez al cerrar hito funcional. No cerrar solo por sintaxis o por nombres de módulo. Validaciones físicas se mantienen separadas. docs/EXECUTION_BATCHES.md conserva el resto del plan y su clasificación, sin generar otro ciclo por ID.


Workspace ampliado PASS109.869s y111.218s: calendario día/semana/mes, filtros, fecha en URL, creación contextual y duplicación explícita. Se conservan todas las aserciones previas. Fallo de publicación de ruta diagnosticado como fixture dependiente del reloj: hora predeterminada09:07chocaba con viaje existente; fijado19:00antes de recuperar ruta, sin alterar guardas de conflicto. Agenda de conductor Hoy/Mi semana ya existía: se reutiliza y amplía paginación, sin crear una interfaz duplicada. Build final incorporará fecha de foco segura, contraste/estado seleccionado y cabeceras de días; comprobar de nuevo UI afectada, suite completa una vez por bloque y CI.


La lista ampliada por paginación conserva sus páginas en lugar de perderlas con el refresco automático de8segundos. Ofrece Actualizar lista explícito; las listas normales mantienen sincronización automática. Cantidad cargada visible y totales reales del periodo separados. No se altera la autorización ni la fuente D1.


## Hito agrupado listo para CI

Workspace final PASS131.897s y paginación grande PASS135.756s. Navegación inferior visible comprobada por posición y altura a360/390, lateral escritorio1280; controles día/semana/mes, filtros, fecha de creación, URL y duplicación explícita.360nuevas salidas aisladas permiten comprobar100→más páginas y actualización explícita. Reloj del caso se instala antes de cargar app para que CI verifique el intervalo automático real del navegador controlado. No se quitó ninguna aserción anterior. Dirigidas finales de cursor/ocupación:2PASS15.821s. Suite completa131en curso, una vez para el bloque.

Capturas: [mes móvil](evidence/calendar-batch/operation-calendar-month-390.png), [día escritorio](evidence/calendar-batch/operation-calendar-day-1280.png). Los otros tamaños están comprobados en el script, sin certificar teléfonos físicos.

Se agrupan09.01–09.12 como aceptación software del calendario/agenda;12.18conserva integración empresarial pendiente con B4. No cerrar el bloque entero ni la aceptación real por estas capturas. Antes de VALIDADA: resultado de suite completa, CI11navegadores, despliegue efectivo, health/12assets/Pages. Revisionworkspace-calendar-v1, esquema0048sin migraciones. Cambios de metodología + hito funcional se revisan en un commit conjunto, no un ciclo por cada ID.


Fuente bb0a00a21c4788593bbab31086209f98f0ffc13a, Actions47351723014 en curso. Suite local completa131/131PASS753.553s, cero fallos/omitidas. Se ejecutó una regresión completa por bloque, no por cada ID; CI mantiene todos sus11navegadores. Health/deploy aún pendientes de confirmar.

## Validación y publicación comprobadas

Fuente bb0a00a21c4788593bbab31086209f98f0ffc13a. Actions47351723014: verify145105622292 SUCCESS; deploy145110829224 SUCCESS; restore-check omitido según flujo habitual. Regresión local131/131PASS, cero fallos/omitidas; CI backend y11 suites de navegador satisfactorias. Publicación comprobada: health revisionworkspace-calendar-v1, schema0048_recurring_returns, D1/R2true, paymentsdisabled;12assets idénticos al código publicado. Pages conserva SHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17. Sin migraciones.

09.01–09.12: aceptación software VALIDADA con evidencia compartida; no certifica pruebas físicas.12.18 permanece pendiente enB4. Reutilizar esta evidencia para funciones sin cambios; no ejecutar otro despliegue por cierre documental.
