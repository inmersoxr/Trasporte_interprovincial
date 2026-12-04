# B3 — Preparación y kilometraje por servicio

Estado: EN PRUEBAS. Base `1a91674`; rama `codex/cloudflare-standard-junior`. Incremento de las brechas de B3, sin reconstruir reservas, embarques, GPS ni flota. IDs de esta entrega: 11.01, 11.02, 11.03 (software), 11.14–11.17 y cobertura compartida de 13.09. No declara completa la fase 11 ni la aceptación física H8/13.08.

## Comportamiento y reutilización

El inicio confirma la unidad y su preparación, solicita lectura del odómetro y guarda hora del servidor y actor. La llegada registra lectura final, hora y actor; termina el servicio, libera el slot y revoca los enlaces públicos existentes dentro de la misma transacción. El formulario permite justificar una lectura indisponible, sin inventar kilómetros. Conserva valores ante desconexión o rechazo del servidor y permite reintentar.

Un mismo diálogo sirve al workspace piloto, manifiestos Standard (compartido, privado fijo, personalizado) y cierre desde seguimiento GPS. El registro del viaje permite consultar horas, preparación, lecturas y diferencia manual. El historial empresarial incluye servicios incluso sin muestras GPS.

Se reutilizan `standard_tracking`, `transactionService`, `premium_vehicle_profiles`, sus guardas monotónicas y `premium_odometer_history`. Migración aditiva `0049_service_execution`: relación con la unidad al iniciar, actores, horas y lecturas/notas. Conserva tablas/datos anteriores, bindings y las tres modalidades. No exige Premium para registrar la ejecución Standard. Las estimaciones de `gpsDistances` solo se muestran y **no actualizan el odómetro**; no se suman a lecturas manuales.

Compatibilidad explícita: clientes anteriores que omiten el sobre `execution` pueden iniciar/finalizar; sus lecturas y preparación quedan nulas, nunca certificadas. Los clientes actuales solicitan lectura o motivo y confirmación de preparación. Un inicio anterior a esta migración conserva horas/lecturas desconocidas; no se rellenan retrospectivamente con datos supuestos.

## Integridad

- Se comprueba permiso de operación en backend y nuevamente dentro de `DB.batch`; una revocación concurrente revierte estado, perfil de kilometraje, eventos y slots.
- La unidad capturada al iniciar debe coincidir con la asignación persistente en el momento de insertar seguimiento. Un cambio de unidad entre lectura y commit rechaza el inicio; también se rechaza una unidad distinta de la confirmada al abrir el formulario.
- Lecturas enteras 0–10000000; descenso frente al inicio o al último perfil se rechaza sin cerrar viaje. Se conserva `next_service_km`.
- Reintentos de inicio devuelven el seguimiento existente; cierre concurrente usa revisión y un identificador de comando para que solo su transacción modifique odómetro/eventos/slots. No hay eventos ni incremento de kilometraje duplicados.
- Contexto/registro accesible solo a operadores autorizados para ese servicio; no se publica kilometraje/actores en GPS público.

## Evidencia y aceptación

Dirigidas: `service-execution.test.mjs`, 4 PASS/34.467 s (persistencia, validación, concurrencia/reintento, indisponibilidad, compatibilidad, aislamiento, revocación antes del commit, reasignación concurrente, descenso frente al perfil y cierre de enlace). Dependencias `gps.test.mjs` + `operating-access.test.mjs`: 2 PASS/17.874 s. No se han quitado casos previos.

`execution-form.mjs` amplía los recorridos existentes Alpha, presentación y cuatro unidades del workspace. Comprueba conservación de campos tras 503 en inicio/cierre; interacción y ausencia de desbordamiento a 360/390/1280. Capturas de inicio/llegada en `docs/evidence/execution-batch`. Dispositivos y geolocalización emulados; no prueban kilómetros ni GPS de carretera.

Workspace ampliado PASS131.062s; Alpha/presentación PASS2/90.345s. Regresión completa local y CI con las 11 suites existentes: pendientes de terminar antes de marcar VALIDADA. Publicación prevista solo en Workers de desarrollo, revisión `service-execution-v1`, health exige `0049_service_execution`. El mockup V2, Pages y main no forman parte del cambio.

## Límites y siguiente bloque

No se fabricaron operadoras, vehículos, viajes ni posiciones en D1 remoto. 08.17/H8 y GPS/cámaras/teléfonos físicos permanecen pendientes. 11.13 gastos/incidencias y otros criterios reutilizados conservan su alcance previo; este incremento no certifica por asociación toda función empresarial. B4 debe reconciliar ausencias/vacaciones, capas de calendario y cálculos concretos; SRI requiere implementación/adaptador y configuración externa.

Rollback: volver a los Workers anteriores conserva las columnas aditivas y los registros; no borrar la migración ni restablecer D1. Coste: mismas consultas D1 y hosting existentes, sin nuevo servicio de pago o infraestructura.
