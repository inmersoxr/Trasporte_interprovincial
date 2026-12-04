# 08.15 — Cambios en salidas futuras publicadas

Estado: VALIDADA(software). Fuente4c902780ca85207dd5f55bbb43c852e937b8b4c6 publicada y comprobada.

## Alcance y reutilización

Se modifican instancias **ya publicadas** de una unidad/trayecto, horario y periodo elegidos; la plantilla y la renovación automática se conservan. Las salidas iniciadas, finalizadas, canceladas, pasadas o con embarques quedan excluidas. No se crean nuevas salidas ni se cambia su identificador. La edición individual y copia de programación continúan disponibles.

`pilot/future-schedule-editor.mjs` está dentro de «Más opciones» de Programación. Permite nueva hora, vehículo, conductor y duración, con motivo, vista previa y resultados por salida. Conservar asignación/duración/vehículo es el valor inicial. Mantiene navegación y componentes de la aplicación. Agrupa campos secundarios y usa scroll interno/acciones persistentes.

Reutiliza `POST /api/departure-change`, sus revisiones optimistas, idempotencia, historial, slots, asignaciones, notificaciones, layouts y boletos. Cada salida se confirma mediante esa operación existente. **No se promete atomicidad global del conjunto**: si falla una salida, se muestran confirmadas y pendientes; reintentar usa los mismos cuerpos y claves de solicitud y omite las confirmadas. Un error de conexión no se interpreta como ausencia de cambios en el servidor. El mensaje pide confirmar las pendientes mediante reintento. No se duplica lógica de escritura ni se agrega un sistema de trabajos/base de datos.

## Backend

- `GET /api/recurring-schedules/:id?includeDepartures=1&from=YYYY-MM-DD&to=YYYY-MM-DD`: extensión optativa del endpoint existente; lista hasta90salidas en hasta90días, con revisión, horario, unidad, conductor, cantidad de reservas y elegibilidad. Sin nombres de pasajeros. Acceso `trips.write` de su empresa; respuesta heredada sin parámetro intacta.
- `POST /api/departure-change` con `preview:true`: usa la misma preparación/validación sin ejecutar operaciones ni registrar comandos/historial. Rechaza preview en otras acciones para evitar escrituras engañosamente etiquetadas como revisión. Precheck de estado/embarques, vehículo habilitado y cruce de calendario, además de los controles de conductor/layout existentes; DB mantiene todas las guardas de commit.
- La elegibilidad de vehículo reutiliza las condiciones de0043: aprobado, activo, QA, documentación o habilitación piloto correspondiente. El primer intento omitía esa excepción y la regresión lo detectó; se corrigió sin debilitar la prueba.
- `prepareDriverChange` devuelve nombres anterior/nuevo a la vista previa, conservando sus operaciones anteriores.
- Sin nuevas rutas de endpoint, tablas, migraciones ni infraestructura. Revisión prevista workspace-future-changes-v1, esquema0048. Pagos reales deshabilitados.

## Evidencias

Dos pruebas nuevas `tests/future-schedule-changes.test.mjs` PASS14.209s: exclusión de finalizadas/en curso/canceladas/embarcadas; revisión de solo lectura; periodo y permisos; rechazo de falsa revisión de precio; cambio persistente con QR, asientos, tarifa y plantilla intactos; repetición sin historia duplicada; edición intermedia devuelve409 y otras fechas pendientes permanecen intactas.

Regresión inicial11casos:10PASS/1fallo por elegibilidad piloto. Corregida para coincidir con guarda0043; reasignación de conductor PASS9.631s después.

Workspace ampliado en curso: prueba revisión de dos fechas y exclusión de una cancelada, pérdida de respuesta **después de commit real**, reintento con cuerpo/clave idénticos, solo dos cambios guardados y calendario original intacto. Capturas360/390/1280 previstas.

## Cierre

Workspace/capturas, suite completa128/128, once navegadores, CI y despliegue efectivo, health/archivos/Pages comprobados. No certificar pruebas físicas. Rollback mediante versión anterior de aplicación, sin restaurar ni eliminar datos. Coste de infraestructura adicional: ninguno; peticiones de guardado acotadas por salida.


Regresión de navegador: primer workspace FALLÓ152.060s al reabrir cancelación tras Conservar: la recarga innecesaria reemplazaba el menú durante el click. Se conserva la prueba y se corrige departure-cancellation: recargar al cerrar solo tras un error/estado incierto; confirmar con éxito conserva su recarga explícita.

El editor recupera los horarios realmente publicados al abrir/cambiar unidad o periodo, con control de respuestas obsoletas. Permite volver a editar un grupo ya movido de08:00a09:00 sin usar como fuente la hora antigua de la plantilla. La prueba ampliada comprueba esa reapertura.


Diez navegadores adicionales locales PASS (/tmp/future-changes-browsers.log). Build final regenerado después de terminar esos navegadores; workspace final en curso /tmp/future-changes-workspace-final.log.


Workspace final PASS126.473s (/tmp/future-changes-workspace-final.log), sin errores JavaScript. Capturas360/390/1280 revisadas, acciones visibles y sin desbordamiento. Prueba perdida respuesta confirma commit real200, respuesta503 al cliente, mismo cuerpo/clave en retry y solo dos cambios para dos fechas; cancelada y plantilla intactas. Reapertura recupera09:00 aunque plantilla conserva08:00. [Campos móvil](evidence/08.15/future-schedule-fields-390.png), [revisión escritorio](evidence/08.15/future-schedule-review-1280.png). Después se ajustó únicamente concordancia singular del contador y anuncio inmediato de carga; CI comprobará el árbol final.


08.15 VALIDADA(software): fuente4c902780ca85207dd5f55bbb43c852e937b8b4c6 / Actions47238818385 push verify144724731128 y deploy144727479161 SUCCESS;128backend+11navegadores. Local128/128PASS739.405s; CI128/128PASS132.858s; workspace126.473s.0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md.

Confirmado después del reinicio del entorno: suite local completa128/128PASS739.405s, cero fallos/omitidas. El push tardó en aparecer en las consultas; se verificó el evento real y head_sha del run47238818385. Otro run47238864655 verificó, pero omitió deploy: no se usa como evidencia de publicación. Health real revisionworkspace-future-changes-v1/schema0048_recurring_returns/D1/R2true/paymentsdisabled, diez assets byteexactos y PagesSHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 intacto. Restore-check omitido, no restauración ejecutada. No cambios de esquema, infraestructura o datos históricos.

URL: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/
Siguiente08.16.


## 08.16 — Conservar reservas al modificar · VALIDADA(software)

Reutiliza íntegramente el producto desplegado15. Revisión acotada de aserciones en future-schedule-changes, service-changes y driver-reassignment confirma QR/precio/asiento/posición/historial conservados, revisiones concurrentes, notificaciones y permisos; guardas0043 protegen claims confirmados/retenidos y capacidad/layout. No se reconstruye el módulo.

Brecha de prueba cubierta por `tests/reservation-preservation.test.mjs`: asiento4 comprado en van4; van2 y van4 con asiento4bloqueado rechazan preview y commit409, y D1 rechaza modificaciones directas, sin alterar snapshots de salida/slots/claims/layout/booking/historial. Van6 compatible permite cambio: IDs, claims exactos, posición, QR, tarifa y reserva confirmada intactos; horario/vehículo del boleto sincronizados. Repetir mismo comando no duplica historial; asiento4 sigue no revendible y asiento5 puede venderse. Prueba PASS9.660s (/tmp/reservation-preservation-directed.log).

Sin cambios de frontend/backend, esquema, infraestructura o datos reales. No nuevas pruebas visuales locales porque UI idéntica y verificada15; conservar capturas y11navegadores locales de15. Se ejecuta suite completa129 y CI con11navegadores, sin reducir ni modificar suites previas. Resultados completos y CI/deploy/health/10assets/Pages comprobados. Aceptación física independiente sigue pendiente.


08.16 VALIDADA(software): fuente de pruebasb645b10cd5300eafbc8629252153fb1b36e88201 / Actions47261863508 verify144802988327 y deploy144805555115 SUCCESS;129backend+11navegadores. Local129/129PASS661.766s; CI129/129PASS146.850s. Producto/UI/esquema idénticos a15;0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.

Prueba dirigida PASS9.660s. Comparación del producto con fuente15: única diferencia bajo cloudflare-dev es el nuevo archivo de pruebas, sin alteraciones funcionales ni visuales. Se reutiliza evidencia visual15; CIejecutó129casos y11navegadores completos. Publicación ejecutada y comprobación pública repetida: salud0048 y diez assets byteexactos; PagesSHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 intacto. Sin restauración; restore-check omitido. Siguiente08.17 real; no sustituir aceptación física por fixtures.


Aclaración del inventario04dic: ya existía tests/vehicle-reassignment-seats.test.mjs con cobertura de sustitución compatible/incompatible y QR. La prueba08.16solapa parte de ella y añade otras aserciones. Se conservan ambas; no inferir ausencia previa por la nota histórica de brecha. Ver docs/EXISTING_FUNCTIONAL_COVERAGE.md para reutilizar evidencia por comportamiento.
