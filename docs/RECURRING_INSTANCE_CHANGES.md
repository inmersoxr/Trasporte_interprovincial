# 08.14 — Cambiar o cancelar una instancia

Estado: VALIDADA(software). Fuente de7b5a57f1aa0178dbe79c100dcdc31956cd001f, Actions47234124481 verify y deploy SUCCESS.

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

Diez navegadores adicionales PASS: Alpha, correo, plataforma, GPS emulado, identidad, gestión, piloto, presentación, GROUND y equipo. Suite backend completa PASS126/126, cero fallos/omitidas, 748.195s; no sustituye dispositivos/GPS físicos.

## Cierre

CI, despliegue real y health/archivos/Pages comprobados. Revisión prevista `workspace-instance-changes-v1`, esquema0048. Rollback: versión anterior de aplicación, sin restauración o eliminación de datos. No coste adicional de infraestructura.


Capturas finales: [móvil](evidence/08.14/instance-cancellation-390.png), [escritorio](evidence/08.14/instance-cancellation-1280.png). Interacción real de navegador, no sustituyen aceptación con teléfonos/vehículos físicos.


Backend local completo PASS126/126, 748.195s (/tmp/instance-changes-full.log). No se redujeron suites ni aserciones. Fuente de7b5a57f1aa0178dbe79c100dcdc31956cd001f, Actions47234124481.


08.14 VALIDADA(software): fuentede7b5a57f1aa0178dbe79c100dcdc31956cd001f / Actions47234124481 verify144708597374 y deploy144712228085 SUCCESS;126backend+11navegadores. Local126/126PASS748.195s; CI126/126PASS131.964s; workspace final117.603s.0048/workspace-instance-changes-v1/D1/R2true/paymentsdisabled/nueve assets exactos/Pages intacto. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md.

Health público: schema0048_recurring_returns, revisionworkspace-instance-changes-v1, D1/R2true, paymentsdisabled. Nueve assets exactos. PagesSHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 intacto. Restore-check omitido, no restauración ejecutada. Aceptación con teléfonos/vehículos físicos pendiente.

URL: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/
Siguiente08.15.
