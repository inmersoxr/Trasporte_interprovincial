# Publicación de ida y regreso — 07.07/07.08

Estado: VALIDADA(software); ad70600 / Actions47021697508 verify+deploy SUCCESS;98backend+11navegadores. Salud pública0045_return_pairs/workspace-roundtrip-publish-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto. Recurrencia pareada08.06 pendiente, sin declarar completada por este incremento.

## Reutilización y funcionamiento
El creador existente permite activar «Incluir viaje de regreso» al publicar una vez. Recupera vehículo, capacidad y conductor, pero resuelve la asignación en la fecha de cada trayecto. Admite tarifa y embarque diferentes. Reutiliza editor de paradas; invertir paradas es explícito y requiere revisar tiempos y tarifas. La revisión no escribe registros. Los campos se conservan al volver a editar o cambiar frecuencia.

Backend: /api/pilot/preview y /api/pilot/publish reutilizan standard-route-offers.mjs, standard-pilot-roundtrip.mjs, ventanas de conductor, slots e inventario existentes. La publicación incluye ambas ofertas, salidas, asignaciones y vínculo en una única operación idempotente. Un conflicto revierte todo. Cada salida tiene identidad, tarifa, asientos, reservas y QR independientes. Editar/cancelar una no modifica automáticamente su pareja.

Migración compatible0045_return_pairs: vínculo inmutable standard_return_pairs y validación de pertenencia/orden. Sin eliminación ni modificación de datos anteriores. También protege el inicio real por vehículo mediante standard_tracking_vehicles y triggers: nunca dos seguimientos reales activos para una unidad, incluso entre modalidades. No impide cuatro vehículos distintos activos.

## Evidencias locales
Pruebas dirigidas8/8PASS58.2s: cinco casos de ida/regreso, embarque, GPS y circuito piloto. Incluyen publicación concurrente, repetición idempotente, conflicto sin media publicación, conductor resuelto por fecha, licencia/pertenencia, inventario por tramos, QR cruzado rechazado y dos inicios simultáneos con un solo ganador. Tras finalizar puede iniciar el siguiente viaje. Suite general final98/98PASS490.208s.

Chromium: workspace final con guard operativoPASS92.4s; ground final con guardPASS18.647s. Capturas390/1280 inspeccionadas: navegación conservada, campos condicionales y revisión legible. Ver docs/evidence/2026-12-03/. No son pruebas de teléfonos o GPS físicos.

## Pendientes
Recurrencia pareada08.06 y aceptación física. No cerrar toda la fase07/08 por estas dos tareas.
