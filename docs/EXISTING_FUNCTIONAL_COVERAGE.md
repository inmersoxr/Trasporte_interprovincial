# Cobertura existente — reutilización para B2/B3/B4

Clasificación sobre producto existente, no una nueva implementación. Base131pruebas locales del hito calendario y evidencia anterior129/11CI. No cerrar aceptaciones físicas/externas con esta tabla. La evidencia se consulta por comportamiento, no solo por nombre de módulo; se conservan todas las pruebas aunque haya solapamiento.

## B2 — Reservas y embarques

|IDs|Estado software y reutilización|Fuentes/evidencia existente|
|---|---|---|
|10.01–10.03|Operativas comprobadas: búsqueda de salidas persistentes, disponibilidad por salida/tramo, selección individual, bloqueo de asiento y capacidad100/dos pisos|standard-reservations.mjs; standard/seat-map.mjs; tests/standard.test.mjs; ground-transport.test.mjs; alpha-local/presentation-local|
|10.04|Pago de piloto integrado y probado; no cobra dinero real|standard reservas/pagos existentes; checkout-identity.test.mjs y flujos Alpha/presentación|
|10.05|Carrera de último asiento y venta oficina/web protegidas en D1|standard.test.mjs Promise.all200/409; ground-transport.test.mjs; triggers de inventario por tramo|
|10.06–10.07|Boletos por pasajero, posiciones/QR persistentes, manifiesto por empresa/asignación|boarding.test.mjs; standard.test.mjs; operator-workspace-local; permisos organization scopes|
|10.08–10.10|Escáner y validación backend conectados; boleto ajeno/servicio incorrecto y segundo embarque rechazados|boarding.test.mjs; presentation-local.e2e.mjs; tests de roles/scopes. Cámara/teléfonos físicos pendientes|
|10.11|Estados de embarque y reserva provienen del servidor, visibles entre sesiones|Alpha/presentación/workspace, D1 y APIs sin caché privada|
|13.04–13.07,13.12|Cobertura software compartida de reservas/reasignación/recurrentes/QR/persistencia|FUTURE_SCHEDULE_CHANGES, driver-reassignment, vehicle-reassignment-seats y workspace. Conexiones/QR físicos separados|

No hay una brecha demostrada que justifique reescribir este circuito. Reconciliar cierre software conjunto con CI del hito y conservar verificaciones humanas separadas. Si aparece una regresión real, abrir únicamente ese caso.

### Corrección del inventario de pruebas

`tests/vehicle-reassignment-seats.test.mjs` ya comprobaba sustitución compatible/incompatible, snapshot del viaje, QR/asientos vendidos y archivo de configuración. La prueba posterior `reservation-preservation.test.mjs` solapa esa cobertura y añade comprobaciones directas D1/reintento. Se conservan ambas íntegramente. La nota histórica08.16de «brecha de prueba» no demuestra ausencia previa: el inventario acotado no había localizado ese archivo. Esta aclaración preserva historia y evita repetir el trabajo.

## B3 — Ejecución y GPS

Existente y comprobado: inicio/fin de servicios, registro de horas/eventos, recepción GPS autorizada, historial/reintento, cola offline, mapa, enlaces revocables/caducados, privacidad y cuatro unidades simultáneas. Evidencia: standard-operations.mjs, standard-gps.mjs, gps.test/gps-local, premium.test y workspace. Movimiento/sincronización con dispositivos emulados no certifica carretera, cámara ni segundo plano nativo.

Brechas concretas localizadas en el flujo de viaje:11.01lectura inicial y11.15final por viaje no están en start/finish;11.02preparación contextual falta. El perfil manual y `premium_odometer_history` ya existen con monotonicidad e historial (premium-api.mjs,0028); reutilizarlos al vincular lecturas de salida/llegada.11.17historial de vehículo/estimaciónGPS existente, falta el vínculo explícito de lecturas manuales por viaje. No crear otro sistema de kilometraje.

## B4 — Gestión empresarial

ENTERPRISE_PILOT.md y enterprise/finance/premium/enterprise-local acreditan personal, turnos, mantenimiento, ventas directas, directorios, AR/AP, pagos parciales internos, gastos, nómina, liquidaciones y reportes. No reconstruir. Verificar únicamente relaciones que falten y alcance de cada criterio.

Brechas:12.05ausencias/vacaciones no localizadas en frontend/backend actuales; integración empresarial12.18sobre el calendario nueva pendiente.12.08/11/14/15/17requieren reconciliación específica del alcance y cálculos existentes. La facturación actual prepara documentos sin autorización SRI; falta el adaptador/firma SRI además del certificado y configuración externos. No clasificarlo como completo ni como un problema únicamente de credenciales. Nómina de gestión no equivale a cálculo IESS/impuestos. No activar pagos reales.

## Regla de cierre

El mapa individual remaining-task-map.json mantiene IDs/estado y aceptación humana/externa. Esta revisión reutiliza evidencia, no ejecuta otra suite ni otro despliegue por cada fila. Una regresión completa/CI por cambio funcional agrupado y evidencias específicas cuando haya brechas.


Dependencia técnica para B3: start/finish de standard-operations preparan cambios tras autorización previa; revisar la guarda transaccional de servicio ante revocación concurrente, reutilizando transactionService ya usado por cancelación. No declarar completada esa carrera a partir de otras pruebas de permisos. Al vincular odómetro manual, conciliar con aplicación de estimación GPS para impedir contabilizar dos veces una misma distancia.

## Arrastres anteriores al corte

Los76IDs desde08.17 no certifican automáticamente los95anteriores. Conservar la cobertura parcial de asignaciones privadas/personalizadas sin salida descrita en ASSIGNMENT_STATUS, HABITUAL_DRIVER y DRIVER_PERIODS. La deuda09.03-PAG sí queda cubierta por la paginación del calendarioB1. Revisar únicamente esos arrastres concretos, sin repetir la auditoría completa.


## Incremento B3 de esta sesión
Las brechas de preparación y lecturas por viaje se implementan en docs/SERVICE_EXECUTION.md, EN PRUEBAS con guardas y formulario compartido. Las estimaciones GPS existentes son de consulta, no se aplican al perfil manual. La clasificación anterior se conserva como base; este incremento no certifica H8 ni toda gestión empresarial.


Cierre del incremento B3: preparación/lecturas y guardas VALIDADA(software), fuente8694184/CI47411319451 y deploy confirmados;135backend+11suites. Evidencia única docs/SERVICE_EXECUTION.md. Aceptación física/alcance restante separados; continuar B4.
