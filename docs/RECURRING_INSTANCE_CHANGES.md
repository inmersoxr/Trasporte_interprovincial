# 08.14 — Cambiar o cancelar una instancia

Estado: EN PRUEBAS. Cambios aún sin publicar.

## Reutilización y alcance

La edición individual ya existe en `standard-changes.mjs` (`POST /api/departure-change`) y `pilot/departure-editor.mjs`: revisión optimista, asignaciones, horario, slots, manifiesto, notificaciones, datos del boleto y QR estable. `standard-operations.mjs` (`POST /api/operations`, kind departure/action cancel) ya cancela una salida, libera asientos y registra reembolsos/eventos. Se conserva ese circuito. No se modifican calendarios futuros ni entidades de flota.

Faltaba acceder a la cancelación desde la app del operador. `pilot/departure-cancellation.mjs` se integra en «Opciones de la salida» junto a la edición: identifica recorrido/fecha/unidad, explica que otras fechas no cambian, permite conservar la salida y pide confirmación expresa. Reutiliza diálogo, formulario y estilos actuales. Conserva contexto tras errores y permite reintentar; al cerrar recupera datos actualizados.

## Integridad

- Cancelación requiere `trips.write` en precheck y dentro del batch, además del alcance de operación. Un administrador degradado a conductor asignado antes del commit no puede cancelar.
- `recurring_stop` ahora utiliza la misma comprobación transaccional de capacidad en `commandCapability`. Detener una programación sigue siendo una acción diferente de cancelar una instancia.
- El editor envía `expectedRevision`. Backend valida antes y dentro del UPDATE; una ficha desactualizada no cancela silenciosamente una salida modificada. Clientes existentes sin revisión siguen compatibles. Cancelar incrementa la revisión.
- Se cancelan reservas pendientes y confirmadas de esa salida. Reintentos no duplican reembolsos. Las demás instancias, calendario y horarios permanecen intactos.
- Sin esquema nuevo ni migraciones; pagos reales deshabilitados.

## Pruebas

`tests/recurring-instance-changes.test.mjs`: dos casos PASS34.724s. Cambio individual conserva tarifa/QR y sincroniza horario; cancelación individual conserva el resto del calendario, libera slots, invalida boleto y reembolsa una sola vez; versión errónea y cuenta ajena rechazadas. Adaptador D1 real introduce degradación entre precheck y batch: captura `organization_permission_changed`, devuelve403 y comprueba que conductor sigue autorizado para operar, pero no para cancelar/detener. Cero escrituras parciales.

Primer intento del caso de carrera falló en preparación: asignación de conductor exige rol driver, no admin. Fixture corregido registrando conductor/asignación antes de simular promoción/degradación. No se relajaron aserciones.

Workspace ampliado PASS141.548s antes del ajuste final de revisión/cierre: confirma conservar salida, error503/reintento, cancelación con reserva, dos fechas restantes publicadas y programación activa; capturas360/390/1280 y acción visible sin desbordamiento. Repetición sobre build final PASS117.603s; capturas revisadas y acción principal accesible en360/390/1280.

Diez navegadores adicionales PASS: Alpha, correo, plataforma, GPS emulado, identidad, gestión, piloto, presentación, GROUND y equipo. Suite backend completa126esperadas en curso; no sustituye dispositivos/GPS físicos.

## Pendiente de cierre

Pendientes: suite backend completa, commit, CI, despliegue real y health/archivos/Pages. Revisión prevista `workspace-instance-changes-v1`, esquema0048. Rollback: versión anterior de aplicación, sin restauración o eliminación de datos. No coste adicional de infraestructura.


Capturas finales: [móvil](evidence/08.14/instance-cancellation-390.png), [escritorio](evidence/08.14/instance-cancellation-1280.png). Interacción real de navegador, no sustituyen aceptación con teléfonos/vehículos físicos.
